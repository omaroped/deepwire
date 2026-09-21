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

   S103: selection, frame naming and the frame matrix come from
   scripts/visual-matrix.mjs (ONE definition shared with the
   capture engine — there is no "must mirror" copy anymore). The
   capture contract itself (audit route, __AUDIT_MOUNTED gate,
   fonts.ready → SMIL freeze → settle → 0-violation state) lives
   there too, documented once.

   Usage:
     bun run visual:regress                     # full matrix
     node scripts/visual-regress.mjs --module=drones
     node scripts/visual-regress.mjs --only=dns,tls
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

/* S103: selection + frame matrix — ONE shared definition. */
const { loadManifest, selectConcepts, buildFrames } = await import("./visual-matrix.mjs");

/* pixel-truth layer */
const pixelmatch = require("pixelmatch").default ?? require("pixelmatch");
const { PNG } = require("pngjs");

/* ---------- CLI ---------- */
const argv = process.argv.slice(2);
const PROMOTE = argv.includes("--promote");

/* ---------- S114: promotion governance ----------
   A promotion without a recorded reason is how bad goldens are born (D-023).
   --promote therefore REQUIRES --reason (who/what/why, ≥ 10 chars) and
   --tag ∈ {intended-change, toolkit-change, dependency-update}. The tag
   `unexplained` is refused outright: drift found in review without a reason
   fails the PR — it never gets to silently become the new truth. Every
   promotion appends a row to tests/visual/PROMOTIONS.md (date, tag, frames,
   reason, report, revert command). Branch protection (no remote yet) makes
   direct-to-main impossible later; this gate is the local half of that law. */
const PROMOTE_TAGS = ["intended-change", "toolkit-change", "dependency-update"];
const flagVal = (name) => {
  const f = argv.find((a) => a.startsWith(`--${name}=`));
  return f ? f.split("=").slice(1).join("=") : null;
};
const PROMOTE_REASON = flagVal("reason");
const PROMOTE_TAG = flagVal("tag");
if (PROMOTE) {
  const problems = [];
  if (!PROMOTE_REASON || PROMOTE_REASON.trim().length < 10)
    problems.push("--reason=<who/what/why, ≥ 10 chars> is required for every promotion");
  if (!PROMOTE_TAG) problems.push(`--tag=<${PROMOTE_TAGS.join("|")}> is required`);
  else if (PROMOTE_TAG === "unexplained")
    problems.push('tag "unexplained" can never be promoted — investigate the drift first, then re-run with the real tag (or fix the code)');
  else if (!PROMOTE_TAGS.includes(PROMOTE_TAG))
    problems.push(`unknown tag "${PROMOTE_TAG}" — valid: ${PROMOTE_TAGS.join(" | ")}`);
  if (problems.length) {
    console.error("✗ promotion refused (S114 governance):");
    for (const p of problems) console.error(`  · ${p}`);
    console.error("\n  a golden is a contract with every future reviewer — promote with a reason or do not promote.");
    process.exit(2);
  }
}
const PROMOTIONS_LEDGER = path.resolve(__dirname, "../tests/visual/PROMOTIONS.md");

/* per-pixel YIQ distance threshold — small enough to catch a 2px
   label shift, loose enough to survive AA rasterization variance
   between identical Chromium builds */
const MATCH_THRESHOLD = Number(val("pixelThreshold", "0.1"));
/* fraction of pixels allowed to differ before drift is declared.
   Calibrated: identical-machine re-capture measures ~0.00–0.02%. */
const NOISE_FLOOR = Number(val("noise", "0.0015"));

function flag(name) {
  return argv.find((a) => a.startsWith(`--${name}=`));
}
function val(name, dflt) {
  const f = flag(name);
  return f ? f.split("=").slice(1).join("=") : dflt;
}

const GOLDENS = path.resolve(__dirname, "../tests/visual/goldens");
const CURRENT = path.resolve(__dirname, "../tests/visual/current");
const DIFFS = path.resolve(__dirname, "../tests/visual/diffs");

const MANIFEST = loadManifest();
const { MODULE, EXPLICIT, CONCEPTS } = selectConcepts(MANIFEST);
const { frames } = buildFrames(MANIFEST, CONCEPTS);

/* ---------- capture (reuses the golden engine) ---------- */
const { spawnSync } = require("node:child_process");
console.log(`\n▶ visual regression — ${frames.length} frames vs committed goldens`);
console.log(`  selection: ${MODULE ? `module=${MODULE} · ` : ""}${EXPLICIT ? "only=" + EXPLICIT : "full manifest"} — ${CONCEPTS.length} concepts`);
console.log(`  pixelmatch threshold ${MATCH_THRESHOLD} · noise floor ${(NOISE_FLOOR * 100).toFixed(2)}%${PROMOTE ? " · PROMOTE MODE" : ""}\n`);

/* S101/S115: refuse an environment that disagrees with render-pin.json.
   The skip-is-honest rule: --skip-if-unpinned exits 0 with a loud SKIPPED
   annotation (the CI answer when the pinned runner is down); --unpinned
   proceeds WITHOUT golden comparability but may NEVER promote (refused
   below, after the gate); a plain mismatched env still refuses (exit 3). */
const pin = await assertPinnedOrFlag(argv, "visual-regress");
if (!pin.pinned && argv.includes("--skip-if-unpinned")) {
  console.log("\n⏭  SKIPPED (honest annotation): renderer is UNPINNED — visual regression not run.");
  console.log("   The pinned runner is down or the environment drifted; an unpinned golden run");
  console.log("   manufactures false confidence. Fix the environment (docker/render/) and re-run.");
  process.exit(0);
}
if (PROMOTE && !pin.pinned) {
  console.error("✗ promotion refused (S115): this run is UNPINNED — its captures are not");
  console.error("  comparable to committed goldens, so they can never become goldens.");
  console.error("  Re-run promotion on the pinned renderer (or fix render-pin.json first).");
  process.exit(2);
}

/* capture current frames into tests/visual/current/ */
const capArgs = [
  process.execPath,
  path.resolve(__dirname, "visual-capture.mjs"),
  "--current",
  `--concepts=${CONCEPTS.join(",")}`,
  `--langs=${val("langs", "ar,en")}`,
  `--themes=${val("themes", "paper,terminal")}`,
  `--guided-ts=${val("guided-ts", "0.5")}`,
  `--loop-fractions=${val("loop-fractions", "0.1,0.35,0.6,0.85")}`,
  ...(flag("workers") ? [`--workers=${val("workers", "2")}`] : []),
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
for (const frame of frames) {
  const name = frame.name;
  const goldenPath = path.join(GOLDENS, name + ".png");
  const currentPath = path.join(CURRENT, name + ".png");

  if (!fs.existsSync(goldenPath)) {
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

/* ---------- S112: drift evidence as artifacts, not re-run hope ----------
   Every drifted frame gets a golden|current|diff triptych sheet per concept,
   composed by the SAME montage engine the review walls use. */
let triptych = null;
if (drift.length && !PROMOTE) {
  const { spawnSync: spawn2 } = require("node:child_process");
  const tri = spawn2(process.execPath, [
    path.resolve(__dirname, "montage.mjs"),
    "--triptych",
    `--base=${path.relative(path.resolve(__dirname, ".."), GOLDENS)}`,
    `--head=${path.relative(path.resolve(__dirname, ".."), CURRENT)}`,
    `--diffs=${path.relative(path.resolve(__dirname, ".."), DIFFS)}`,
    "--out=tests/visual/diffs/triptychs",
    `--frames=${drift.map((r) => r.frame).join(",")}`,
  ], { stdio: "inherit" });
  /* the report records the artifact so CI and humans can find the evidence
     without re-running anything (debug from artifacts, not from hope) */
  triptych = {
    emitted: tri.status === 0,
    dir: "tests/visual/diffs/triptychs",
    frames: drift.map((r) => r.frame),
  };
  if (tri.status !== 0) console.error("  ⚠ triptych emission failed (diffs still on disk)");
}


const tStamp = new Date();
const pad = (n) => String(n).padStart(2, "0");
const stamp = `${tStamp.getFullYear()}${pad(tStamp.getMonth() + 1)}${pad(tStamp.getDate())}-${pad(tStamp.getHours())}${pad(tStamp.getMinutes())}${pad(tStamp.getSeconds())}`;

const report = {
  generatedAt: tStamp.toISOString(),
  mode: PROMOTE ? "promote" : "regress",
  baseUrl: BASE_URL,
  pinned: pin.pinned,
  selection: { module: MODULE, only: EXPLICIT ? EXPLICIT.split(",") : null, concepts: CONCEPTS.length },
  frames: frames.length,
  pass: pass.length,
  drift: drift.length,
  promoted: promoted.length,
  triptych,
  missingGolden: missingGolden.length,
  missingCurrent: missingCurrent.length,
  sizeDrift: sizeDrift.length,
  pixelThreshold: MATCH_THRESHOLD,
  noiseFloor: NOISE_FLOOR,
  maxPassRatio: pass.reduce((m, r) => Math.max(m, r.ratio ?? 0), 0),
  /* S105: every frame's ratio — the noise-floor protocol needs the full
     distribution across consecutive zero-code-change runs, not just failures */
  ratios: Object.fromEntries(results.map((r) => [r.frame, Number((r.ratio ?? 0).toFixed(6))])),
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
console.log(`    intentional? → bun run visual:regress -- --promote --reason="..." --tag=<intended-change|toolkit-change|dependency-update>`);
console.log(`    regression?  → fix the code, re-run.`);
console.log(`  report: ${reportPath}`);
console.log(`  diffs:  tests/visual/diffs/ (golden vs current, red = changed)`);

/* ---------- S114: the promotion ledger row is written by the tool, not by memory ---------- */
if (PROMOTE && promoted.length) {
  const stampHuman = tStamp.toISOString().slice(0, 10);
  const frameList = promoted.map((r) => r.frame).join(", ");
  const revertCmd = `git checkout HEAD~1 -- tests/visual/goldens/${promoted[0].frame.split("/")[0]}/  # per-frame: git show HEAD~1:<golden-path> > <golden-path>`;
  const row = `| ${stampHuman} | ${PROMOTE_TAG} | ${promoted.length} | ${frameList} | ${PROMOTE_REASON.replace(/\|/g, "\\|")} | \`${path.basename(reportPath)}\` | ${revertCmd} |`;
  if (!fs.existsSync(PROMOTIONS_LEDGER)) {
    fs.writeFileSync(
      PROMOTIONS_LEDGER,
      [
        "# PROMOTIONS — every golden that changed and why",
        "",
        "> Law (S114): a promotion without a reason row is a defect even when nobody is watching",
        "> (D-023). Rows are appended mechanically by `visual:regress -- --promote --reason=… --tag=…`.",
        "> Tag vocabulary: `intended-change` (designed visual change) · `toolkit-change` (shared",
        "> animation/render pipeline) · `dependency-update` (upstream). `unexplained` can never be",
        "> promoted — the gate refuses it. Branch protection (when a remote exists, S041) is the",
        "> other half: direct-to-main promotions become impossible there.",
        "",
        "| date | tag | frames | frame ids | reason | report | revert |",
        "|------|-----|--------|-----------|--------|--------|--------|",
        "",
      ].join("\n"),
    );
  }
  fs.appendFileSync(PROMOTIONS_LEDGER, row + "\n");
  console.log(`  ledger: tests/visual/PROMOTIONS.md ← ${promoted.length} row(s) [${PROMOTE_TAG}]`);
}
console.log(`══════════════════════════════════════════════\n`);

const fail = drift.length > 0 || missingGolden.length > 0 || missingCurrent.length > 0 || sizeDrift.length > 0;
process.exit(PROMOTE ? (missingCurrent.length ? 1 : 0) : fail ? 1 : 0);
