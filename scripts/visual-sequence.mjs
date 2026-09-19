#!/usr/bin/env node

/* ============================================================
   Step 9 / Part 1 — VLM MOTION review (frame sequences).

   Upgrades the VLM loop from frozen stills to TEMPORAL SEQUENCES:
     - guided scene : 10 frames in temporal order
                      (every step × stepT {0.3, 0.8})
     - ambient loop : 12 frames in temporal order
                      (SMIL phases 0.5s → 6.0s @ 0.5s)
   Frames are labeled F01..F12 with their time position so the
   model can reason about ORDER, not just appearance. The prompt
   asks sequence questions the still-review cannot answer:
     · does the cause precede the effect (request → response)?
     · do moving elements pass THROUGH static structures?
     · do elements appear/vanish mid-air instead of at endpoints?
     · is the loop seam invisible (frame F12 → F01 continuity)?

   Every FLAWED verdict is a CLAIM, not a verdict: it must be
   disproven with measured geometry or fixed (the Step 8 law —
   VLM claims need geometry).

   Usage:
     node scripts/visual-sequence.mjs                     # all 45 × ar,en
     node scripts/visual-sequence.mjs --concepts=dns,tls
     node scripts/visual-sequence.mjs --langs=ar          # single lang
     node scripts/visual-sequence.mjs --theme=terminal
     node scripts/visual-sequence.mjs --mode=guided       # guided only
     node scripts/visual-sequence.mjs --no-vlm            # capture only
     node scripts/visual-sequence.mjs --vlm-only          # judge existing frames
     node scripts/visual-sequence.mjs --fresh             # wipe sequences dir first
   Env: AUDIT_BASE_URL (default http://localhost:3100)
   ============================================================ */

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";

let ZAI = null;
try {
  ZAI = require("z-ai-web-dev-sdk").default;
} catch {
  console.error("z-ai-web-dev-sdk not found — sequence review needs it (or run --no-vlm)");
  process.exit(2);
}

/* ---------- CLI ---------- */
const argv = process.argv.slice(2);
const flag = (name) => argv.find((a) => a.startsWith(`--${name}=`));
const val = (name, dflt) => {
  const f = flag(name);
  return f ? f.split("=").slice(1).join("=") : dflt;
};
const NO_VLM = argv.includes("--no-vlm");
const LANGS = val("langs", "ar,en").split(",");
const THEME = val("theme", "paper");
const MODES = val("mode", "guided,loop").split(",");
const VLM_CONCURRENCY = Number(val("vlm-concurrency", "1"));
const VLM_PACE_MS = Number(val("vlm-pace", "6000"));
const GUIDED_TS = [0.3, 0.8];
/* 12 loop frames INCLUDING t=0 (F01) so the F12→F01 wrap is the TRUE
   loop restart seam; frames span each loop's full SMIL period
   (manifest loopPeriodSec — 9-14s), not the old fixed 6s half-window */
const LOOP_FRAMES = 12;

/* ---------- manifest auto-discovery ---------- */
const MANIFEST_PATH = path.resolve(__dirname, "../tests/audit/concept-manifest.json");
if (!fs.existsSync(MANIFEST_PATH)) {
  console.error("✗ concept-manifest.json missing — run bun run manifest:gen");
  process.exit(2);
}
const MANIFEST = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
const CONCEPTS = flag("concepts")
  ? val("concepts").split(",")
  : MANIFEST.concepts.map((c) => c.id);
const STEP_COUNTS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.steps]));
const LOOP_PERIODS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.loopPeriodSec ?? 12]));
function loopPhasesFor(concept) {
  const period = LOOP_PERIODS[concept] ?? 12;
  return Array.from({ length: LOOP_FRAMES }, (_, i) => Math.round((i * period / LOOP_FRAMES) * 100) / 100);
}
const META = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c]));

const runnerFn = require("../tests/audit/in-page-audit.js");

const SHOTS = path.resolve(__dirname, "../tests/visual/sequences");
const VLM_ONLY = argv.includes("--vlm-only");
const FRESH = argv.includes("--fresh");
if (FRESH && !VLM_ONLY) fs.rmSync(SHOTS, { recursive: true, force: true });

/* ---------- sequence prompt (STRICT format for parsing) ---------- */
const SEQUENCE_PROMPT = `You are a brutally honest animation director reviewing a TEMPORAL SEQUENCE of frames from an Arabic-first bilingual learning platform. The frames are in strict temporal order, labeled F01 (earliest) to F12 (latest). Each label includes its time position. The animation is a blueprint-style SVG scene (960x540 guided, or 480x270 ambient loop).

These are SEQUENCE questions — answer them by comparing frames IN ORDER, which a single still cannot answer:
1. CAUSALITY: Does every effect appear AFTER its cause? (A response must never depart before its request arrives; a result must not exist before its computation.)
2. GHOSTING: Do elements appear or vanish MID-AIR (not at their origin/endpoint)? Things should fade at arrival, not mid-flight.
3. PASS-THROUGH: Do moving elements (arms, packets, envelopes) ever pass THROUGH static structures (tables, machines, floors, walls)?
4. SEAM: For loop sequences, is the last frame consistent with a seamless restart into the first (no element teleporting, no flash)?
5. LIFECYCLE: Do elements enter AND exit the composition cleanly (no half-drawn states lingering across frames)?

Arabic text should render connected and natural; Latin technical tokens (TCP, SYN, 1000) are LTR islands by convention.

Output format — strict, exactly this shape:
SEQVERDICT: PASS | FLAWED
CAUSALITY: <one line: what moves, and does cause precede effect>
ISSUES: <numbered list with frame references (e.g. "F05→F07: ..."), or "none">
Do not praise. Report only problems. If flawless: SEQVERDICT: PASS and ISSUES: none.`;

/* ---------- capture core (same deterministic contract) ---------- */
async function captureSequence(browser, concept, lang, mode, results) {
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 800 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const files = [];
  const dir = path.join(SHOTS, `${concept}-${lang}-${mode}`);
  try {
    if (mode === "guided") {
      const steps = STEP_COUNTS[concept] ?? 5;
      let idx = 0;
      for (let step = 0; step < steps; step++) {
        for (const stepT of GUIDED_TS) {
          idx += 1;
          const url = `${BASE_URL}/audit?scene=${concept}&lang=${lang}&theme=${THEME}&mode=guided&step=${step}&stepT=${stepT}`;
          await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
          await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
          const audit = await page.evaluate(runnerFn, { mode: "guided", phase: 0, tol: 2 });
          if (audit.fatal) throw new Error(`audit fatal: ${audit.fatal}`);
          const bad = (audit.violations || []).filter((v) => v.type !== "page-error");
          if (bad.length) throw new Error(`state not clean: ${bad[0].type} ${bad[0].element ?? ""}`);
          const f = path.join(dir, `F${String(idx).padStart(2, "0")}-step${step}-t${stepT}.png`);
          await page.locator("[data-audit-root] > svg").first().screenshot({ path: f, type: "png" });
          files.push({ file: f, label: `F${String(idx).padStart(2, "0")} (step ${step}, t=${stepT})` });
        }
      }
    } else {
      const url = `${BASE_URL}/audit?scene=${concept}&lang=${lang}&theme=${THEME}&mode=loop`;
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
      const phases = loopPhasesFor(concept);
      for (let i = 0; i < phases.length; i++) {
        const phase = phases[i];
        const audit = await page.evaluate(runnerFn, { mode: "loop", phase, tol: 2 });
        if (audit.fatal) throw new Error(`audit fatal: ${audit.fatal}`);
        const bad = (audit.violations || []).filter((v) => v.type !== "page-error");
        if (bad.length) throw new Error(`state not clean at ${phase}s: ${bad[0].type} ${bad[0].element ?? ""}`);
        const f = path.join(dir, `F${String(i + 1).padStart(2, "0")}-t${phase}s.png`);
        await page.locator("[data-audit-root] > svg").first().screenshot({ path: f, type: "png" });
        files.push({ file: f, label: `F${String(i + 1).padStart(2, "0")} (loop t=${phase}s of 6s cycle)` });
      }
    }
    results.push({ concept, lang, mode, theme: THEME, frames: files.map((f) => path.basename(f.file)), status: "ok" });
  } catch (err) {
    results.push({ concept, lang, mode, theme: THEME, status: "error", error: String(err).split("\n")[0] });
  } finally {
    await ctx.close().catch(() => {});
  }
}

/* ---------- VLM call ---------- */
async function vlmReview(zai, concept, lang, mode, files) {
  const content = [{ type: "text", text: SEQUENCE_PROMPT }];
  content.push({
    type: "text",
    text: `SEQUENCE: ${concept} [${lang}] [${mode}] — ${META[concept]?.title ?? ""} / ${META[concept]?.titleEn ?? ""}`,
  });
  for (const f of files) {
    const b64 = fs.readFileSync(f.file).toString("base64");
    content.push({ type: "text", text: `--- FRAME ${f.label} ---` });
    content.push({ type: "image_url", image_url: { url: `data:image/png;base64,${b64}` } });
  }
  let res = null;
  const backoffs = [0, 12000, 30000, 60000, 120000];
  for (let attempt = 0; attempt < backoffs.length; attempt++) {
    if (backoffs[attempt]) await new Promise((r) => setTimeout(r, backoffs[attempt]));
    try {
      res = await zai.chat.completions.createVision({
        model: "glm-4.6v",
        messages: [{ role: "user", content }],
        thinking: { type: "disabled" },
      });
      break;
    } catch (e) {
      const msg = String(e?.message ?? e);
      const rateLimited = /429|Too many requests/i.test(msg);
      if (!rateLimited || attempt === backoffs.length - 1) throw e;
      /* 429 — back off and retry */
    }
  }
  const text = res.choices?.[0]?.message?.content ?? "";
  const verdict = /SEQVERDICT:\s*(PASS|FLAWED)/i.exec(text)?.[1]?.toUpperCase() ?? "UNPARSED";
  const causality = /CAUSALITY:\s*(.+)/i.exec(text)?.[1]?.trim() ?? "";
  const issuesRaw = text.split(/\n(?=ISSUES:)/i)[1] ?? "";
  const issues = issuesRaw
    .replace(/^ISSUES:\s*/i, "")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !/^none$/i.test(l))
    .slice(0, 10);
  return { concept, lang, mode, theme: THEME, verdict, causality, issues, raw: text.slice(0, 2000) };
}

/* ---------- main ---------- */
const jobs = [];
for (const concept of CONCEPTS) {
  for (const lang of LANGS) {
    for (const mode of MODES) jobs.push({ concept, lang, mode });
  }
}
console.log(`\n▶ VLM sequence review — ${jobs.length} sequences (${CONCEPTS.length} concepts × ${LANGS.length} langs × ${MODES.join("+")}, theme=${THEME})`);
console.log(`  guided: 10 frames (every step × t{0.3,0.8}) · loop: 12 frames (0.5s→6.0s)\n`);

try {
  const res = await fetch(`${BASE_URL}/audit?scene=ip-address`, { method: "GET" });
  if (res.status >= 500) throw new Error(String(res.status));
} catch {
  console.error(`✗ server not healthy at ${BASE_URL}`);
  process.exit(2);
}

const t0 = Date.now();
const zai = NO_VLM ? null : await ZAI.create();
const browser = VLM_ONLY ? null : await chromium.launch();
const captureResults = [];

/* phase 1 — capture every sequence (Chromium-bound) */
if (VLM_ONLY) {
  for (const job of jobs) {
    const dir = path.join(SHOTS, `${job.concept}-${job.lang}-${job.mode}`);
    const frames = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort() : [];
    if (!frames.length) {
      captureResults.push({ concept: job.concept, lang: job.lang, mode: job.mode, status: "error", error: "no captured frames on disk" });
    } else {
      captureResults.push({ concept: job.concept, lang: job.lang, mode: job.mode, frames, status: "ok" });
    }
  }
} else {
  const CAPTURE_WORKERS = Number(val("capture-workers", "2"));
  let done = 0;
  const queue = [...jobs];
  await Promise.all(
    Array.from({ length: Math.min(CAPTURE_WORKERS, queue.length) }, async () => {
      while (queue.length) {
        const job = queue.shift();
        if (!job) break;
        await captureSequence(browser, job.concept, job.lang, job.mode, captureResults);
        done++;
        process.stdout.write(`  captured ${done}/${jobs.length} sequences\r`);
      }
    })
  );
  await browser.close();
  console.log("");
}

/* phase 2 — VLM sequence judgment (network-bound, pooled) */
const vlmResults = [];
if (!NO_VLM) {
  const pending = captureResults
    .filter((r) => r.status === "ok")
    .map((r) => {
      const dir = path.join(SHOTS, `${r.concept}-${r.lang}-${r.mode}`);
      const per = LOOP_PERIODS[r.concept] ?? 12;
      const files = r.frames.map((f, i) => {
        const m = /F(\d+)-step(\d+)-t([\d.]+)/.exec(f);
        if (m) return { file: path.join(dir, f), label: `F${m[1]} (step ${m[2]}, t=${m[3]})` };
        const l = /F(\d+)-t([\d.]+)s/.exec(f);
        const mark = i === 0 ? " — cycle START" : i === LOOP_FRAMES - 1 ? " — wraps to F01" : "";
        return { file: path.join(dir, f), label: l ? `F${l[1]} (loop t=${l[2]}s of ${per}s cycle${mark})` : f };
      });
      return { concept: r.concept, lang: r.lang, mode: r.mode, files };
    });

  let vlmDone = 0;
  const total = pending.length;
  async function worker() {
    while (pending.length) {
      const job = pending.shift();
      if (!job) break;
      try {
        const r = await vlmReview(zai, job.concept, job.lang, job.mode, job.files);
        vlmResults.push(r);
        const mark = r.verdict === "PASS" ? "✓" : r.verdict === "FLAWED" ? "✗" : "?";
        console.log(`  ${mark} ${job.concept}-${job.lang}-${job.mode}: ${r.verdict}${r.issues.length ? ` (${r.issues.length} issues)` : ""}`);
      } catch (e) {
        vlmResults.push({ concept: job.concept, lang: job.lang, mode: job.mode, verdict: "VLM-ERROR", issues: [String(e).split("\n")[0]], causality: "" });
        console.log(`  ! ${job.concept}-${job.lang}-${job.mode}: VLM call failed`);
      }
      vlmDone++;
      process.stdout.write(`  VLM ${vlmDone}/${total}\r`);
      if (VLM_PACE_MS && pending.length) await new Promise((r) => setTimeout(r, VLM_PACE_MS));
    }
  }
  console.log(`  VLM phase: ${total} sequences, ${VLM_CONCURRENCY} concurrent calls\n`);
  await Promise.all(Array.from({ length: Math.min(VLM_CONCURRENCY, total) }, worker));
  console.log("");
}

/* ---------- report ---------- */
const errs = captureResults.filter((r) => r.status === "error");
const flawed = vlmResults.filter((r) => r.verdict === "FLAWED");
const unparsed = vlmResults.filter((r) => r.verdict === "UNPARSED");
const vlmErrors = vlmResults.filter((r) => r.verdict === "VLM-ERROR");
const secs = ((Date.now() - t0) / 1000).toFixed(1);

const pad = (n) => String(n).padStart(2, "0");
const d = new Date();
const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;

const report = {
  generatedAt: new Date().toISOString(),
  theme: THEME,
  sequences: jobs.length,
  captured: captureResults.filter((r) => r.status === "ok").length,
  captureErrors: errs.length,
  vlmReviewed: NO_VLM ? 0 : vlmResults.length,
  pass: vlmResults.filter((r) => r.verdict === "PASS").length,
  flawed: flawed.length,
  unparsed: unparsed.length,
  vlmErrors: vlmErrors.length,
  durationSec: Number(secs),
  captures: captureResults,
  reviews: vlmResults,
};

const reportDir = path.resolve(__dirname, "../tests/visual/reports");
fs.mkdirSync(reportDir, { recursive: true });
const reportPath = path.join(reportDir, `sequence-${stamp}.json`);
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

console.log(`\n`);
console.log(`══════════════════════════════════════════════`);
console.log(`  VLM SEQUENCE REVIEW — ${jobs.length} sequences in ${secs}s`);
console.log(`  captured: ${report.captured}  capture-errors: ${errs.length}`);
if (!NO_VLM) {
  console.log(`  VLM: PASS ${report.pass} · FLAWED ${flawed.length} · unparsed ${unparsed.length} · errors ${vlmErrors.length}`);
  for (const f of flawed) {
    console.log(`  ✗ ${f.concept}-${f.lang}-${f.mode}`);
    for (const i of f.issues) console.log(`      · ${i.slice(0, 140)}`);
  }
  console.log(`\n  Every FLAWED is a CLAIM — disprove with geometry or fix.`);
}
console.log(`  report: ${reportPath}`);
console.log(`  frames: tests/visual/sequences/`);
console.log(`══════════════════════════════════════════════\n`);

process.exit(errs.length === 0 && (NO_VLM || (flawed.length === 0 && unparsed.length === 0 && vlmErrors.length === 0)) ? 0 : 1);
