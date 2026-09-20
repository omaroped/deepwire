#!/usr/bin/env node

/* ============================================================
   Step 9 / Part 1 — Golden baseline capture engine.

   Captures deterministic, pixel-truth screenshots through the
   SAME contract as the deterministic audit:
     - /audit probe route (fixed step/stepT/lang/theme props)
     - document.fonts.ready
     - SMIL frozen: stage.pauseAnimations() + setCurrentTime(phase)
     - settle detection (framer springs quiesced)
     - bounds/text-overlap clean state REQUIRED (a golden may
       only be certified from a 0-violation frame)

   Golden matrix (default):
     guided : every step × stepT=0.5      (mid-flight, richest)
     loop   : phases {1, 2.5, 4, 5.5}s    (mid-cycle, away from
                                            restart seams at t=0/6)
   × lang {ar,en} × theme {paper,terminal}

   Writes to tests/visual/goldens/<concept>/<name>.png
   (mode=capture) or tests/visual/current/ (mode=current for
   regression comparison).

   Usage:
     node scripts/visual-capture.mjs                    # goldens
     node scripts/visual-capture.mjs --concepts=dns,tls
     node scripts/visual-capture.mjs --current          # regression frames
     node scripts/visual-capture.mjs --guided-ts=0,0.5  # richer matrix
     node scripts/visual-capture.mjs --loop-phases=0.5,1.5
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

/* S101: every rendering-relevant constant lives in render-env.mjs — the
   pinned renderer as code. This script may not pick its own flags. */
const { launchOptions, contextOptions, assertPinnedOrFlag } = await import("./render-env.mjs");

/* ---------- CLI ---------- */
const argv = process.argv.slice(2);
const flag = (name) => argv.find((a) => a.startsWith(`--${name}=`));
const val = (name, dflt) => {
  const f = flag(name);
  return f ? f.split("=").slice(1).join("=") : dflt;
};
const CURRENT = argv.includes("--current");
/* S100: selection is manifest-driven ONLY — filters compose, no hand-kept
   concept list exists anywhere. `--module=` filters by manifest module;
   `--only=` / `--concepts=` pin explicit ids (alias of each other). */
const MODULE = flag("module") ? val("module") : null;
const EXPLICIT = (flag("only") ? val("only") : flag("concepts") ? val("concepts") : null);
const LANGS = val("langs", "ar,en").split(",");
const THEMES = val("themes", "paper,terminal").split(",");
const GUIDED_TS = val("guided-ts", "0.5").split(",").map(Number);
/* loop phases are RELATIVE fractions of each loop's period (manifest
   loopPeriodSec) so goldens cover the FULL cycle — the fixed absolute
   {1..5.5}s set only saw the first half of 9-14s loops. */
const LOOP_FRACTIONS = val("loop-fractions", "0.1,0.35,0.6,0.85").split(",").map(Number);
const WORKERS = Number(val("workers", "2"));

/* ---------- manifest auto-discovery ---------- */
const MANIFEST_PATH = path.resolve(__dirname, "../tests/audit/concept-manifest.json");
if (!fs.existsSync(MANIFEST_PATH)) {
  console.error("✗ concept-manifest.json missing — run bun run manifest:gen");
  process.exit(2);
}
const MANIFEST = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
const MODULES = [...new Set(MANIFEST.concepts.map((c) => c.module))];
if (MODULE && !MODULES.includes(MODULE)) {
  console.error(`✗ unknown module '${MODULE}' — manifest modules: ${MODULES.join(", ")}`);
  process.exit(2);
}
let CONCEPTS = MANIFEST.concepts.map((c) => c.id);
if (MODULE) CONCEPTS = CONCEPTS.filter((id) => MANIFEST.concepts.find((c) => c.id === id).module === MODULE);
if (EXPLICIT) {
  const wanted = EXPLICIT.split(",");
  const unknown = wanted.filter((id) => !CONCEPTS.includes(id));
  if (unknown.length) {
    console.error(`✗ --only/--concepts ids not in the ${MODULE ? MODULE + " module " : "manifest"}: ${unknown.join(", ")}`);
    process.exit(2);
  }
  CONCEPTS = wanted;
}
if (!CONCEPTS.length) {
  console.error("✗ concept selection is empty — nothing to capture");
  process.exit(2);
}
const STEP_COUNTS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.steps]));
const LOOP_PERIODS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.loopPeriodSec ?? 12]));
function loopPhasesFor(concept) {
  const period = LOOP_PERIODS[concept] ?? 12;
  return LOOP_FRACTIONS.map((f) => Math.round(period * f * 100) / 100);
}

/* ---------- audit runner (shared with the deterministic audit) ----------
   page.evaluate(runnerFn, …) performs the deterministic freeze
   (fonts.ready → pauseAnimations → setCurrentTime(phase) → settle)
   AND verifies the state is 0-violation clean — a golden frame is
   only certified from a clean deterministic state. */
const runnerFn = require("../tests/audit/in-page-audit.js");
if (typeof runnerFn !== "function") throw new Error("in-page-audit.js must export a function");

/* ---------- naming ---------- */
function frameName(concept, kind, lang, theme, extra) {
  if (kind === "guided") {
    const t = String(extra.stepT).replace("0.", "t").replace(".", "p");
    return `${concept}/guided-${lang}-${theme}-s${extra.step}-${t === "0" ? "t0" : t.startsWith("t") ? t : "t" + t}`;
  }
  const p = String(extra.phase).replace(".", "p");
  return `${concept}/loop-${lang}-${theme}-p${p}`;
}
function frameUrl(concept, kind, lang, theme, extra) {
  if (kind === "guided") {
    return `${BASE_URL}/audit?scene=${concept}&lang=${lang}&theme=${theme}&mode=guided&step=${extra.step}&stepT=${extra.stepT}`;
  }
  return `${BASE_URL}/audit?scene=${concept}&lang=${lang}&theme=${theme}&mode=loop`;
}

/* ---------- task matrix ---------- */
const tasks = [];
for (const concept of CONCEPTS) {
  const steps = STEP_COUNTS[concept] ?? 5;
  for (const lang of LANGS) {
    for (const theme of THEMES) {
      for (let step = 0; step < steps; step++) {
        for (const stepT of GUIDED_TS) tasks.push({ concept, kind: "guided", lang, theme, step, stepT });
      }
      for (const phase of loopPhasesFor(concept)) tasks.push({ concept, kind: "loop", lang, theme, phase });
    }
  }
}

const OUT_ROOT = CURRENT
  ? path.resolve(__dirname, "../tests/visual/current")
  : path.resolve(__dirname, "../tests/visual/goldens");

/* ---------- worker ---------- */
async function shoot(browser, task, results) {
  const ctx = await browser.newContext(contextOptions());
  const page = await ctx.newPage();
  const rec = { ...task, file: frameName(task.concept, task.kind, task.lang, task.theme, task.kind === "guided" ? { step: task.step, stepT: task.stepT } : { phase: task.phase }) };
  try {
    await page.goto(frameUrl(task.concept, task.kind, task.lang, task.theme, task), { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });

    /* the audit pass both freezes SMIL and verifies 0 violations —
       a golden is only certified from a CLEAN deterministic state */
    const phase = task.kind === "loop" ? task.phase : 0;
    const audit = await page.evaluate(runnerFn, { mode: task.kind, phase, tol: 2 });
    if (audit.fatal) throw new Error(`audit fatal: ${audit.fatal}`);
    const bad = (audit.violations || []).filter((v) => v.type !== "page-error");
    if (bad.length) throw new Error(`state not clean: ${bad.length} violations (${bad[0].type})`);

    const el = page.locator("[data-audit-root] > svg").first();
    await el.screenshot({ path: path.join(OUT_ROOT, rec.file + ".png"), type: "png" });
    rec.status = "ok";
  } catch (err) {
    rec.status = "error";
    rec.error = String(err).split("\n")[0];
  } finally {
    results.push(rec);
    await ctx.close().catch(() => {});
  }
}

/* ---------- main ---------- */
console.log(`\n▶ visual capture — ${tasks.length} frames → ${path.relative(process.cwd(), OUT_ROOT)}`);
console.log(`  selection: ${MODULE ? `module=${MODULE} · ` : ""}${EXPLICIT ? "only=" + EXPLICIT : "full manifest"} — ${CONCEPTS.length} concepts`);
console.log(`  matrix: ${CONCEPTS.length} concepts × ${LANGS} × ${THEMES} | guided stepT ${GUIDED_TS} | loop fractions ${LOOP_FRACTIONS}×period | workers ${WORKERS}\n`);

try {
  const res = await fetch(`${BASE_URL}/audit?scene=ip-address`, { method: "GET" });
  if (res.status >= 500) throw new Error(String(res.status));
} catch {
  console.error(`✗ server not healthy at ${BASE_URL} — start the production server first.`);
  process.exit(2);
}

/* S101/S115: refuse an environment that disagrees with the committed
   render-pin.json — an unpinned golden run manufactures false confidence. */
await assertPinnedOrFlag(argv, "visual-capture");

const t0 = Date.now();
const browser = await chromium.launch(launchOptions());
const results = [];
const queue = [...tasks];
let done = 0;

const workers = Array.from({ length: Math.min(WORKERS, queue.length) }, async () => {
  while (queue.length) {
    const task = queue.shift();
    if (!task) break;
    await shoot(browser, task, results);
    done++;
    if (done % 25 === 0 || done === tasks.length) {
      const errs = results.filter((r) => r.status === "error").length;
      process.stdout.write(`  progress ${done}/${tasks.length} — ${errs} errors\r`);
    }
  }
});
await Promise.all(workers);
await browser.close();

const errs = results.filter((r) => r.status === "error");
const secs = ((Date.now() - t0) / 1000).toFixed(1);

const summary = {
  generatedAt: new Date().toISOString(),
  mode: CURRENT ? "current" : "goldens",
  baseUrl: BASE_URL,
  frames: tasks.length,
  ok: results.filter((r) => r.status === "ok").length,
  errors: errs.length,
  durationSec: Number(secs),
  matrix: { concepts: CONCEPTS.length, langs: LANGS, themes: THEMES, guidedTs: GUIDED_TS, loopFractions: LOOP_FRACTIONS },
  failed: errs,
};
const reportDir = path.resolve(__dirname, "../tests/visual/reports");
fs.mkdirSync(reportDir, { recursive: true });
fs.writeFileSync(path.join(reportDir, `capture-${CURRENT ? "current" : "goldens"}-${Date.now()}.json`), JSON.stringify(summary, null, 2));

console.log(`\n`);
console.log(`══════════════════════════════════════════════`);
console.log(`  CAPTURE COMPLETE — ${tasks.length} frames in ${secs}s`);
console.log(`  ok: ${summary.ok}  errors: ${errs.length}`);
if (errs.length) {
  for (const e of errs.slice(0, 20)) console.log(`  ✗ ${e.file} — ${e.error}`);
}
console.log(`  → ${OUT_ROOT}`);
console.log(`══════════════════════════════════════════════\n`);

process.exit(errs.length === 0 ? 0 : 1);
