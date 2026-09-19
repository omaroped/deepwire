#!/usr/bin/env node

/* ============================================================
   Step 9 / Part 1 — The all-day loop (`bun run visual:watch`).

   Walks concepts round-robin forever (or --rounds=N): for each,
   re-captures its golden matrix, pixel-diffs against the
   committed goldens, optionally asks the VLM for a sequence
   critique, and APPENDS a structured record to
   tests/visual/reports/watch-log.jsonl. Zero human effort.

   Designed for: a terminal left open, a cron job, a CI
   scheduled workflow, or an agent session babysitting itself.

   Usage:
     bun run visual:watch                          # forever, no VLM
     node scripts/visual-watch.mjs --rounds=45     # one full round
     node scripts/visual-watch.mjs --vlm           # + VLM critique per concept
     node scripts/visual-watch.mjs --interval=30   # pause between concepts
     node scripts/visual-watch.mjs --strict        # exit non-zero on drift (gate mode)
   Env: AUDIT_BASE_URL (default http://localhost:3100)
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";

const pixelmatch = require("pixelmatch").default ?? require("pixelmatch");
const { PNG } = require("pngjs");

/* ---------- CLI ---------- */
const argv = process.argv.slice(2);
const flag = (name) => argv.find((a) => a.startsWith(`--${name}=`));
const val = (name, dflt) => {
  const f = flag(name);
  return f ? f.split("=").slice(1).join("=") : dflt;
};
const VLM = argv.includes("--vlm");
const STRICT = argv.includes("--strict");
const ROUNDS = flag("rounds") ? Number(val("rounds", "1")) : Infinity;
const INTERVAL = Number(val("interval", "2"));
const THEME_ROTATE = argv.includes("--rotate-themes"); /* alternate paper/terminal per round */

const LOOP_FRACTIONS = val("loop-fractions", "0.1,0.35,0.6,0.85").split(",").map(Number);
const NOISE_FLOOR = Number(val("noise", "0.0015"));
const MATCH_THRESHOLD = Number(val("pixelThreshold", "0.1"));

const GOLDENS = path.resolve(__dirname, "../tests/visual/goldens");
const CURRENT = path.resolve(__dirname, "../tests/visual/current");
const REPORTS = path.resolve(__dirname, "../tests/visual/reports");
const WATCH_STATE = path.join(REPORTS, "watch-state.json");
const WATCH_LOG = path.join(REPORTS, "watch-log.jsonl");

/* ---------- manifest auto-discovery ---------- */
const MANIFEST_PATH = path.resolve(__dirname, "../tests/audit/concept-manifest.json");
if (!fs.existsSync(MANIFEST_PATH)) {
  console.error("✗ concept-manifest.json missing — run bun run manifest:gen");
  process.exit(2);
}
const MANIFEST = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
const CONCEPTS = MANIFEST.concepts.map((c) => c.id);
const STEP_COUNTS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.steps]));
const LOOP_PERIODS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.loopPeriodSec ?? 12]));
function loopPhasesFor(concept) {
  const period = LOOP_PERIODS[concept] ?? 12;
  return LOOP_FRACTIONS.map((f) => Math.round(period * f * 100) / 100);
}

fs.mkdirSync(REPORTS, { recursive: true });

/* ---------- state ---------- */
let state = { cursor: 0, round: 1, ticks: 0, startedAt: new Date().toISOString(), driftCaught: 0 };
if (fs.existsSync(WATCH_STATE)) {
  try { state = { ...state, ...JSON.parse(fs.readFileSync(WATCH_STATE, "utf8")) }; } catch { /* fresh */ }
}

function saveState() {
  fs.writeFileSync(WATCH_STATE, JSON.stringify(state, null, 2));
}

/* ---------- one concept: capture → diff → (vlm) ---------- */
function captureCurrent(concept, theme) {
  return new Promise((resolve, reject) => {
    const args = [
      process.execPath,
      path.resolve(__dirname, "visual-capture.mjs"),
      "--current",
      `--concepts=${concept}`,
      `--langs=ar,en`,
      `--themes=${theme}`,
      `--guided-ts=${GUIDED_TS.join(",")}`,
      `--loop-fractions=${LOOP_FRACTIONS.join(",")}`,
    ];
    const child = spawn(args[0], args.slice(1), { env: { ...process.env, AUDIT_BASE_URL: BASE_URL } });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (out += d));
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(out.split("\n").filter(Boolean).pop() ?? `exit ${code}`))));
  });
}

function frameName(concept, kind, lang, theme, extra) {
  if (kind === "guided") {
    const t = String(extra.stepT).replace("0.", "t").replace(".", "p");
    return `${concept}/guided-${lang}-${theme}-s${extra.step}-${t === "0" ? "t0" : t.startsWith("t") ? t : "t" + t}`;
  }
  const p = String(extra.phase).replace(".", "p");
  return `${concept}/loop-${lang}-${theme}-p${p}`;
}

function pixelDiff(concept, theme) {
  const steps = STEP_COUNTS[concept] ?? 5;
  const frames = [];
  for (const lang of ["ar", "en"]) {
    for (let step = 0; step < steps; step++) {
      for (const stepT of GUIDED_TS) frames.push(frameName(concept, "guided", lang, theme, { step, stepT }));
    }
    for (const phase of loopPhasesFor(concept)) frames.push(frameName(concept, "loop", lang, theme, { phase }));
  }
  const rows = [];
  for (const name of frames) {
    const goldenPath = path.join(GOLDENS, name + ".png");
    const currentPath = path.join(CURRENT, name + ".png");
    if (!fs.existsSync(goldenPath) || !fs.existsSync(currentPath)) {
      rows.push({ frame: name, status: fs.existsSync(currentPath) ? "missing-golden" : "missing-current", ratio: null });
      continue;
    }
    const golden = PNG.sync.read(fs.readFileSync(goldenPath));
    const current = PNG.sync.read(fs.readFileSync(currentPath));
    if (golden.width !== current.width || golden.height !== current.height) {
      rows.push({ frame: name, status: "size-drift", ratio: 1 });
      continue;
    }
    const diffPixels = pixelmatch(golden.data, current.data, null, golden.width, golden.height, {
      threshold: MATCH_THRESHOLD,
      includeAA: false,
    });
    const ratio = diffPixels / (golden.width * golden.height);
    rows.push({ frame: name, status: ratio <= NOISE_FLOOR ? "pass" : "drift", ratio, diffPixels });
  }
  return rows;
}

async function vlmCritique(concept) {
  const { spawn } = require("node:child_process");
  return new Promise((resolve) => {
    const args = [process.execPath, path.resolve(__dirname, "visual-sequence.mjs"), `--concepts=${concept}`, "--theme=paper"];
    const child = spawn(args[0], args.slice(1), { env: { ...process.env, AUDIT_BASE_URL: BASE_URL } });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (out += d));
    child.on("exit", () => {
      /* pull the review from the newest sequence report */
      try {
        const files = fs.readdirSync(REPORTS).filter((f) => f.startsWith("sequence-")).sort();
        const last = JSON.parse(fs.readFileSync(path.join(REPORTS, files[files.length - 1]), "utf8"));
        resolve(last.reviews?.[0] ?? null);
      } catch {
        resolve(null);
      }
    });
  });
}

/* ---------- main loop ---------- */
console.log(`\n▶ visual:watch — round-robin over ${CONCEPTS.length} concepts (cursor=${state.cursor}, round=${state.round})`);
console.log(`  pixel goldens every tick${VLM ? " · VLM sequence critique every tick" : ""}${STRICT ? " · STRICT (exit on drift)" : ""}\n`);

let running = true;
process.on("SIGINT", () => {
  console.log("\n… SIGINT — saving state and exiting");
  running = false;
});

while (running && state.round <= ROUNDS) {
  const concept = CONCEPTS[state.cursor % CONCEPTS.length];
  const theme = THEME_ROTATE ? (state.round % 2 === 1 ? "paper" : "terminal") : "paper,terminal";
  const tick = {
    ts: new Date().toISOString(),
    round: state.round,
    concept,
    theme,
  };
  try {
    await captureCurrent(concept, theme);
    const rows = pixelDiff(concept, theme);
    const drift = rows.filter((r) => r.status === "drift" || r.status === "size-drift");
    tick.pixel = {
      frames: rows.length,
      pass: rows.filter((r) => r.status === "pass").length,
      drift: drift.length,
      missing: rows.filter((r) => String(r.status).startsWith("missing")).length,
      maxNoise: rows.reduce((m, r) => (r.status === "pass" ? Math.max(m, r.ratio) : m), 0),
      driftFrames: drift.map((r) => ({ frame: r.frame, ratio: r.ratio })),
    };
    if (VLM) {
      const review = await vlmCritique(concept);
      if (review) tick.vlm = { verdict: review.verdict, issues: review.issues };
    }
    const mark = tick.pixel.drift === 0 ? "✓" : "✗";
    console.log(
      `${mark} [r${state.round}] ${concept} — pixel ${tick.pixel.pass}/${tick.pixel.frames}${tick.pixel.drift ? ` DRIFT ${tick.pixel.drift}` : ""}${tick.vlm ? ` · vlm ${tick.vlm.verdict}` : ""}`
    );
    if (tick.pixel.drift) state.driftCaught += tick.pixel.drift;
  } catch (e) {
    tick.error = String(e).split("\n")[0];
    console.log(`! [r${state.round}] ${concept} — ${tick.error}`);
  }

  fs.appendFileSync(WATCH_LOG, JSON.stringify(tick) + "\n");
  state.ticks++;
  state.cursor++;
  if (state.cursor % CONCEPTS.length === 0) {
    state.round++;
    console.log(`  — round complete, starting round ${state.round} —`);
  }
  saveState();

  if (STRICT && tick.pixel?.drift) {
    console.log(`\n✗ STRICT mode: drift detected in ${concept} — see tests/visual/diffs/ & watch-log.jsonl`);
    process.exit(1);
  }
  if (state.ticks % 10 === 0) saveState();
  if (INTERVAL > 0 && running) await new Promise((r) => setTimeout(r, INTERVAL * 1000));
}

saveState();
console.log(`\n══════════════════════════════════════════════`);
console.log(`  watch paused — ${state.ticks} ticks, cursor ${state.cursor}, drift caught: ${state.driftCaught}`);
console.log(`  log: ${WATCH_LOG}`);
console.log(`══════════════════════════════════════════════\n`);
