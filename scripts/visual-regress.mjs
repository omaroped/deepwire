#!/usr/bin/env node

/* ============================================================
   Step 9 / Part 1 — Visual regression harness (pixel truth).

   Re-captures the golden matrix through the same deterministic
   pipeline (audit probe → freeze → settle → 0-violation gate),
   then diffs every frame against the committed golden with
   pixelmatch. Drift is a NUMBER, not an opinion.

   Classification:
     ratio ≤ noiseFloor  → PASS (rasterization noise)
     ratio > noiseFloor  → DRIFT — fail the gate.
       Intentional (new feature / accepted change)?
         bun run visual:regress -- --promote   # re-certify goldens
       Unintentional (regression)? fix the code.

   Diff images for drifted frames land in tests/visual/diffs/
   so the failure is SEEN, not just counted.

   Usage:
     bun run visual:regress                     # full matrix
     node scripts/visual-regress.mjs --concepts=dns,tls
     node scripts/visual-regress.mjs --promote  # accept drift → golden
   Env: AUDIT_BASE_URL (default http://localhost:3100)
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";

/* S101: the pinned renderer as code — regress checks the environment
   fingerprint before spending a capture, and forwards --unpinned. */
const { assertPinnedOrFlag } = await import("./render-env.mjs");

/* pixel-truth layer */
const pixelmatch = require("pixelmatch").default ?? require("pixelmatch");
const { PNG } = require("pngjs");

/* ---------- CLI ---------- */
const argv = process.argv.slice(2);
const flag = (name) => argv.find((a) => a.startsWith(`--${name}=`));
const val = (name, dflt) => {
  const f = flag(name);
  return f ? f.split("=").slice(1).join("=") : dflt;
};
const PROMOTE = argv.includes("--promote");
/* S100: selection is manifest-driven ONLY — filters compose, no hand-kept
   concept list exists anywhere. `--module=` filters by manifest module;
   `--only=` / `--concepts=` pin explicit ids (alias of each other). */
const MODULE = flag("module") ? val("module") : null;
const EXPLICIT = (flag("only") ? val("only") : flag("concepts") ? val("concepts") : null);
const LANGS = val("langs", "ar,en").split(",");
const THEMES = val("themes", "paper,terminal").split(",");
const GUIDED_TS = val("guided-ts", "0.5").split(",").map(Number);
const LOOP_FRACTIONS = val("loop-fractions", "0.1,0.35,0.6,0.85").split(",").map(Number);

/* per-pixel YIQ distance threshold — small enough to catch a 2px
   label shift, loose enough to survive AA rasterization variance
   between identical Chromium builds */
const MATCH_THRESHOLD = Number(val("pixelThreshold", "0.1"));
/* fraction of pixels allowed to differ before drift is declared.
   Calibrated: identical-machine re-capture measures ~0.00–0.02%. */
const NOISE_FLOOR = Number(val("noise", "0.0015"));

const GOLDENS = path.resolve(__dirname, "../tests/visual/goldens");
const CURRENT = path.resolve(__dirname, "../tests/visual/current");
const DIFFS = path.resolve(__dirname, "../tests/visual/diffs");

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
  console.error("✗ concept selection is empty — nothing to regress");
  process.exit(2);
}
const STEP_COUNTS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.steps]));
const LOOP_PERIODS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.loopPeriodSec ?? 12]));
function loopPhasesFor(concept) {
  const period = LOOP_PERIODS[concept] ?? 12;
  return LOOP_FRACTIONS.map((f) => Math.round(period * f * 100) / 100);
}

/* ---------- frame matrix (must mirror visual-capture.mjs) ---------- */
function frameName(concept, kind, lang, theme, extra) {
  if (kind === "guided") {
    const t = String(extra.stepT).replace("0.", "t").replace(".", "p");
    return `${concept}/guided-${lang}-${theme}-s${extra.step}-${t === "0" ? "t0" : t.startsWith("t") ? t : "t" + t}`;
  }
  const p = String(extra.phase).replace(".", "p");
  return `${concept}/loop-${lang}-${theme}-p${p}`;
}

const frames = [];
for (const concept of CONCEPTS) {
  const steps = STEP_COUNTS[concept] ?? 5;
  for (const lang of LANGS) {
    for (const theme of THEMES) {
      for (let step = 0; step < steps; step++) {
        for (const stepT of GUIDED_TS) frames.push(frameName(concept, "guided", lang, theme, { step, stepT }));
      }
      for (const phase of loopPhasesFor(concept)) frames.push(frameName(concept, "loop", lang, theme, { phase }));
    }
  }
}

/* ---------- capture (reuses the golden engine) ---------- */
const { spawnSync } = require("node:child_process");
console.log(`\n▶ visual regression — ${frames.length} frames vs committed goldens`);
console.log(`  selection: ${MODULE ? `module=${MODULE} · ` : ""}${EXPLICIT ? "only=" + EXPLICIT : "full manifest"} — ${CONCEPTS.length} concepts`);
console.log(`  pixelmatch threshold ${MATCH_THRESHOLD} · noise floor ${(NOISE_FLOOR * 100).toFixed(2)}%${PROMOTE ? " · PROMOTE MODE" : ""}\n`);

/* S101/S115: refuse an environment that disagrees with render-pin.json */
await assertPinnedOrFlag(argv, "visual-regress");

/* capture current frames into tests/visual/current/ */
const capArgs = [
  process.execPath,
  path.resolve(__dirname, "visual-capture.mjs"),
  "--current",
  `--concepts=${CONCEPTS.join(",")}`,
  `--langs=${LANGS.join(",")}`,
  `--themes=${THEMES.join(",")}`,
  `--guided-ts=${GUIDED_TS.join(",")}`,
  `--loop-fractions=${LOOP_FRACTIONS.join(",")}`,
  ...(argv.includes("--unpinned") ? ["--unpinned"] : []),
];
const cap = spawnSync(capArgs[0], capArgs.slice(1), { stdio: "inherit", env: { ...process.env, AUDIT_BASE_URL: BASE_URL } });
if (cap.status !== 0) {
  console.error(`✗ current-frame capture failed (exit ${cap.status}) — cannot regress`);
  process.exit(2);
}

/* ---------- pixel diff ---------- */
fs.rmSync(DIFFS, { recursive: true, force: true });
fs.mkdirSync(DIFFS, { recursive: true });

const results = [];
let missing = 0;
for (const name of frames) {
  const goldenPath = path.join(GOLDENS, name + ".png");
  const currentPath = path.join(CURRENT, name + ".png");

  if (!fs.existsSync(goldenPath)) {
    missing++;
    results.push({ frame: name, status: "missing-golden", ratio: null });
    if (PROMOTE && fs.existsSync(currentPath)) {
      fs.mkdirSync(path.dirname(goldenPath), { recursive: true });
      fs.copyFileSync(currentPath, goldenPath);
      results[results.length - 1] = { frame: name, status: "promoted-new-golden", ratio: null };
    }
    continue;
  }
  if (!fs.existsSync(currentPath)) {
    results.push({ frame: name, status: "missing-current", ratio: null });
    continue;
  }

  const golden = PNG.sync.read(fs.readFileSync(goldenPath));
  const current = PNG.sync.read(fs.readFileSync(currentPath));
  if (golden.width !== current.width || golden.height !== current.height) {
    results.push({ frame: name, status: "size-drift", ratio: 1, detail: `${golden.width}×${golden.height} → ${current.width}×${current.height}` });
    if (PROMOTE) fs.copyFileSync(currentPath, goldenPath);
    continue;
  }

  const diff = new PNG({ width: golden.width, height: golden.height });
  const diffPixels = pixelmatch(golden.data, current.data, diff.data, golden.width, golden.height, {
    threshold: MATCH_THRESHOLD,
    includeAA: false,
    alpha: 0.25,
  });
  const ratio = diffPixels / (golden.width * golden.height);
  const status = ratio <= NOISE_FLOOR ? "pass" : PROMOTE ? "promoted" : "drift";
  if (status !== "pass") {
    fs.mkdirSync(path.dirname(path.join(DIFFS, name)), { recursive: true });
    fs.writeFileSync(path.join(DIFFS, name + ".png"), PNG.sync.write(diff));
  }
  if (status === "promoted") fs.copyFileSync(currentPath, goldenPath);
  results.push({ frame: name, status, ratio, diffPixels, w: golden.width, h: golden.height });
}

/* ---------- reporting ---------- */
const pass = results.filter((r) => r.status === "pass");
const drift = results.filter((r) => r.status === "drift");
const promoted = results.filter((r) => r.status === "promoted" || r.status === "promoted-new-golden");
const missingGolden = results.filter((r) => r.status === "missing-golden");
const missingCurrent = results.filter((r) => r.status === "missing-current");
const sizeDrift = results.filter((r) => r.status === "size-drift");

const tStamp = new Date();
const pad = (n) => String(n).padStart(2, "0");
const stamp = `${tStamp.getFullYear()}${pad(tStamp.getMonth() + 1)}${pad(tStamp.getDate())}-${pad(tStamp.getHours())}${pad(tStamp.getMinutes())}${pad(tStamp.getSeconds())}`;

const report = {
  generatedAt: tStamp.toISOString(),
  mode: PROMOTE ? "promote" : "regress",
  baseUrl: BASE_URL,
  selection: { module: MODULE, only: EXPLICIT ? EXPLICIT.split(",") : null, concepts: CONCEPTS.length },
  frames: frames.length,
  pass: pass.length,
  drift: drift.length,
  promoted: promoted.length,
  missingGolden: missingGolden.length,
  missingCurrent: missingCurrent.length,
  sizeDrift: sizeDrift.length,
  pixelThreshold: MATCH_THRESHOLD,
  noiseFloor: NOISE_FLOOR,
  maxPassRatio: pass.reduce((m, r) => Math.max(m, r.ratio ?? 0), 0),
  results: results.filter((r) => r.status !== "pass"),
};

const reportDir = path.resolve(__dirname, "../tests/visual/reports");
fs.mkdirSync(reportDir, { recursive: true });
const reportPath = path.join(reportDir, `regress-${PROMOTE ? "promote" : "check"}-${stamp}.json`);
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

console.log(`\n`);
console.log(`══════════════════════════════════════════════`);
console.log(`  VISUAL REGRESSION — ${frames.length} frames`);
console.log(`  pass: ${pass.length}   drift: ${drift.length}   promoted: ${promoted.length}`);
console.log(`  missing-golden: ${missingGolden.length}   size-drift: ${sizeDrift.length}`);
if (pass.length) console.log(`  max noise within pass: ${(report.maxPassRatio * 100).toFixed(3)}%`);
for (const r of drift.slice(0, 30)) {
  console.log(`  ✗ ${r.frame} — ${(r.ratio * 100).toFixed(2)}% pixels (${r.diffPixels})`);
}
if (missingGolden.length) console.log(`  ⚠ ${missingGolden.length} frames have no golden yet${PROMOTE ? "" : " — run with --promote to certify"}`);
if (drift.length && !PROMOTE) console.log(`\n  drift = pixel truth says the rendering changed.`);
console.log(`    intentional? → bun run visual:regress -- --promote`);
console.log(`    regression?  → fix the code, re-run.`);
console.log(`  report: ${reportPath}`);
console.log(`  diffs:  tests/visual/diffs/ (golden vs current, red = changed)`);
console.log(`══════════════════════════════════════════════\n`);

const fail = drift.length > 0 || missingGolden.length > 0 || missingCurrent.length > 0 || sizeDrift.length > 0;
process.exit(PROMOTE ? (missingCurrent.length ? 1 : 0) : fail ? 1 : 0);
