#!/usr/bin/env node
/* ============================================================
   run-motion-quality.mjs — Gate E (S302): the motion-quality gate.

   Runtime instrument for GUIDED scenes (the learning surface):
   per concept × lang × step, loads the /audit probe with &live=1
   (framer animations RUN — the S163 freeze applies only to capture
   legs, which never pass live=1), samples the real render at the
   browser's native frame rate for ~2.2 s (entrance + settle), and
   analyzes per element:

     · velocity-spike      |v| > 3× median outside the boundaries
     · direction-reversal  ≥2 dominant-axis flips in a one-shot
     · overshoot           >4% of travel past the rest pose
     · declared-static     a Gate-D claim carrier that never moves

   Loops (ambient) are NOT sampled here: they already carry Gate A
   (period truth), Gate B (seam continuity), Gate C (velocity
   continuity, spec-exact spline analysis) and the visual goldens —
   Gate E exists to measure what none of those can see: the framer
   choreography of guided scenes.

   RATCHET (S300 pattern, WARN phase):
     tests/motion/motion-quality-baseline.json maps finding-key →
     first-sighting detail. A finding present in the baseline is
     ACKED (WARN — exit 0). A finding NOT in the baseline is NEW:
     exit 1, listed (regressions fail even in WARN). Findings that
     disappeared are improvements: reported, and dropped from the
     baseline by --update-baseline (auto-tighten on improvement is
     a local, intended action — the nightly never writes).

   PER-CONCEPT REPORT: docs/motion-quality/{concept}.md regenerated
   for every measured concept (generated header convention) plus
   tests/motion/reports/motion-quality-<ts>.json with the full
   per-state data (perElement rows included for triage).

   Usage:
     node tests/motion/run-motion-quality.mjs                  # default slice (3 concepts/module × ar)
     node tests/audit/run-motion-quality.mjs --concepts=dns,tls
     node tests/motion/run-motion-quality.mjs --langs=ar,en
     node tests/motion/run-motion-quality.mjs --all            # full catalog (nightly)
     node tests/motion/run-motion-quality.mjs --update-baseline
   Env:
     AUDIT_BASE_URL (default http://localhost:3000)
   ============================================================ */

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3000";
const REPO = path.join(__dirname, "..", "..");
const BASELINE = path.join(__dirname, "motion-quality-baseline.json");
const REPORTS = path.join(__dirname, "reports");
const DOCS = path.join(REPO, "docs", "motion-quality");

/* ---------- CLI ---------- */
const argv = process.argv.slice(2);
const flag = (name) => argv.find((a) => a.startsWith(`--${name}=`));
const val = (name, dflt) => {
  const f = flag(name);
  return f ? f.split("=").slice(1).join("=") : dflt;
};
const UPDATE = argv.includes("--update-baseline");
const ALL = argv.includes("--all");
const CONCEPTS = flag("concepts") ? val("concepts", "").split(",").filter(Boolean) : null;
const LANGS = val("langs", "ar").split(",").filter(Boolean);

const runnerFn = (await import("./in-page-motion.js")).default;
if (typeof runnerFn !== "function") throw new Error("in-page-motion.js must export a function");

/* ---------- manifest (auto-discovery, never hand-maintained) ---------- */
const MANIFEST = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "audit", "concept-manifest.json"), "utf8"));
const byModule = new Map();
for (const c of MANIFEST.concepts) {
  if (!byModule.has(c.module)) byModule.set(c.module, []);
  byModule.get(c.module).push(c);
}
let selected;
if (CONCEPTS) {
  selected = MANIFEST.concepts.filter((c) => CONCEPTS.includes(c.id));
  if (selected.length !== CONCEPTS.length) {
    console.error(`✗ unknown concepts: ${CONCEPTS.filter((id) => !MANIFEST.concepts.some((c) => c.id === id)).join(", ")}`);
    process.exit(2);
  }
} else if (ALL) {
  selected = MANIFEST.concepts;
} else {
  /* default WARN slice: the first 3 manifest-ordered concepts per module
     PLUS every ANNOTATED concept (the claims are Gate E's subjects —
     an annotated concept absent from the slice would be a blind spot) */
  const slice = new Map();
  for (const [, list] of byModule) for (const c of list.slice(0, 3)) slice.set(c.id, c);
  for (const c of MANIFEST.concepts) {
    if (slice.has(c.id)) continue;
    const contentPath = path.join(REPO, "src", "content", c.module, `${c.id}.ts`);
    if (!fs.existsSync(contentPath)) continue;
    const src = fs.readFileSync(contentPath, "utf8");
    if (/motionIdeas\s*:/.test(src)) slice.set(c.id, c);
  }
  selected = [...slice.values()];
}

/* ---------- ratchet ---------- */
function loadBaseline() {
  if (!fs.existsSync(BASELINE)) return {};
  return JSON.parse(fs.readFileSync(BASELINE, "utf8"));
}
function writeBaseline(b) {
  fs.writeFileSync(BASELINE, JSON.stringify(b, null, 2) + "\n");
}

/* ---------- helpers ---------- */
function ts() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}
const DEV_NOISE = [/Download the React DevTools/i, /\[Fast Refresh\]/i, /webpack/i, /hmr/i];

/* ---------- run ---------- */
const baseline = loadBaseline();
const seen = new Map(); /* key → {detail, acked} this run */
const perConcept = new Map(); /* concept → states[] */
let states = 0;
let fatal = 0;

const browser = await chromium.launch();
console.log(`▸ Gate E (S302) motion-quality — ${selected.length} concepts × [${LANGS.join(",")}] @ ${BASE_URL}`);

for (const c of selected) {
  const steps = c.steps || 5;
  const conceptRows = [];
  for (const lang of LANGS) {
    /* one context per concept×lang (the run-audit M15 granularity):
       states reuse the page via client-side URL navigation — the probe
       re-arms __AUDIT_MOUNTED per state, so per-state context churn
       (~2-3 s of teardown each) is pure waste */
    const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
    const page = await ctx.newPage();
    for (let step = 0; step < steps; step++) {
      const pageErrors = [];
      page.on("pageerror", (err) => pageErrors.push(`pageerror: ${String(err).split("\n")[0]}`));
      page.on("console", (msg) => {
        if (msg.type() === "error" && !DEV_NOISE.some((re) => re.test(msg.text()))) {
          pageErrors.push(`console.error: ${msg.text().split("\n")[0]}`);
        }
      });
      const url = `${BASE_URL}/audit?scene=${c.id}&lang=${lang}&mode=guided&step=${step}&stepT=0.5&live=1`;
      try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
        await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
        const res = await page.evaluate(runnerFn, { sampleMs: 2200 });
        if (res.fatal) {
          fatal++;
          console.error(`  ✗ ${c.id}/${lang}/step${step}: FATAL ${res.fatal}`);
          conceptRows.push({ lang, step, fatal: res.fatal, findings: [] });
        } else {
          states++;
          /* dedupe group members sharing a claim: one finding per (type, claim||element) */
          const dedup = new Map();
          for (const f of res.findings) {
            /* group motion duplicates across member elements with the
               IDENTICAL detail (same velocity, same frame) — one motion
               event, one finding; claims still key their own row */
            const k = `${f.type}|${f.detail}`;
            if (!dedup.has(k)) dedup.set(k, f);
          }
          const stateFindings = [...dedup.values()];
          for (const f of stateFindings) {
            const key = `${f.type}|${c.id}|${lang}|${step}|${f.claim || f.element}`;
            if (seen.has(key)) continue;
            seen.set(key, { detail: f.detail, acked: key in baseline });
          }
          conceptRows.push({ lang, step, fps: res.fps, tracked: res.tracked, findings: stateFindings });
        }
        for (const e of pageErrors) {
          fatal++;
          console.error(`  ✗ ${c.id}/${lang}/step${step}: ${e}`);
        }
      } catch (err) {
        fatal++;
        console.error(`  ✗ ${c.id}/${lang}/step${step}: harness ${String(err).split("\n")[0]}`);
        conceptRows.push({ lang, step, fatal: String(err).split("\n")[0], findings: [] });
      }
    }
    await ctx.close();
  }
  perConcept.set(c.id, { module: c.module, title: c.title, titleEn: c.titleEn, states: conceptRows });
  const nFindings = conceptRows.reduce((a, s) => a + (s.findings?.length || 0), 0);
  console.log(`  · ${c.id}: ${conceptRows.length} states, ${nFindings} finding${nFindings === 1 ? "" : "s"}`);
}
await browser.close();

/* ---------- ratchet verdict ---------- */
const newFindings = [...seen.entries()].filter(([, v]) => !v.acked);
const improvements = Object.keys(baseline).filter((k) => ![...seen.keys()].includes(k));

if (UPDATE) {
  const next = {};
  for (const [k, v] of seen.entries()) next[k] = baseline[k] ?? v.detail;
  writeBaseline(next);
  console.log(`▸ baseline ${UPDATE ? "updated" : "read"}: ${Object.keys(next).length} entries (${improvements.length} tightened out)`);
} else if (improvements.length) {
  console.log(`▸ ${improvements.length} improvement${improvements.length === 1 ? "" : "s"} detected (run --update-baseline to tighten):`);
  for (const k of improvements.slice(0, 10)) console.log(`    − ${k}`);
}

/* ---------- per-concept report + run report ---------- */
fs.mkdirSync(REPORTS, { recursive: true });
fs.mkdirSync(DOCS, { recursive: true });

for (const [conceptId, data] of perConcept) {
  const lines = [];
  lines.push(`<!-- generated by tests/motion/run-motion-quality.mjs (Gate E, S302) — edit scenes, not this file (rerun: node tests/motion/run-motion-quality.mjs --concepts=${conceptId}) -->`);
  lines.push("");
  lines.push(`# Motion-quality · ${data.module} · ${conceptId} — ${data.title}`);
  lines.push("");
  lines.push(`Gate E samples each guided step LIVE (framer + in-scene SMIL at native fps, ${LANGS.join("/")}):`);
  lines.push(`velocity spikes · one-shot reversals · overshoot > 4% · declared-but-static (docs/motion-quality-gates.md, Gate E).`);
  lines.push("");
  lines.push(`| lang | step | fps | tracked | findings |`);
  lines.push(`|---|---|---|---|---|`);
  for (const s of data.states) {
    const ftypes = (s.findings || []).map((f) => `\`${f.type}\``).join(", ") || (s.fatal ? `FATAL` : "—");
    lines.push(`| ${s.lang} | ${s.step} | ${s.fps ?? "—"} | ${s.tracked ?? "—"} | ${ftypes} |`);
  }
  lines.push("");
  const detail = data.states.flatMap((s) => (s.findings || []).map((f) => ({ ...f, lang: s.lang, step: s.step })));
  if (detail.length) {
    lines.push(`## Findings`);
    lines.push("");
    for (const f of detail) {
      lines.push(`- **${f.type}** · \`${f.claim || f.element}\` · ${f.lang} step ${f.step} — ${f.detail}`);
    }
    lines.push("");
  }
  fs.writeFileSync(path.join(DOCS, `${conceptId}.md`), lines.join("\n") + "\n");
}

const reportPath = path.join(REPORTS, `motion-quality-${ts()}.json`);
fs.writeFileSync(
  reportPath,
  JSON.stringify(
    {
      gate: "motion-quality (E)",
      step: "S302",
      phase: "WARN",
      when: new Date().toISOString(),
      baseUrl: BASE_URL,
      langs: LANGS,
      concepts: selected.map((c) => c.id),
      states,
      fatal,
      findings: [...seen.entries()].map(([key, v]) => ({ key, ...v })),
      improvements: improvements.length,
    },
    null,
    2
  ) + "\n"
);

console.log(`▸ report: ${path.relative(REPO, reportPath)} · per-concept docs: docs/motion-quality/`);

if (fatal) {
  console.error(`✗ Gate E: ${fatal} fatal harness/page error(s) — fix the harness before trusting absence of findings.`);
  process.exit(1);
}
if (newFindings.length) {
  console.error(`✗ Gate E (WARN): ${newFindings.length} NEW finding(s) not in the baseline:`);
  for (const [k, v] of newFindings.slice(0, 20)) console.error(`    + ${k} — ${v.detail}`);
  if (newFindings.length > 20) console.error(`    … and ${newFindings.length - 20} more`);
  process.exit(1);
}
console.log(`✓ Gate E (WARN): ${states} states, ${seen.size} acked finding(s), ${improvements.length} improvement(s) — no regressions.`);
