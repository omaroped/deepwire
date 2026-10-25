/*
 * RB-SENSORS — the D10 laws as a test (master contract: agent-ctx/d10-contract.md).
 *
 *   Run: bun tests/ci/rb-sensors.test.mjs   (bun imports TS natively)
 *
 * The scenes draw ONLY from src/lib/sensors/sensors.ts (authored in
 * parallel against the same D10 contract export list), so these asserts
 * pin the module itself — the corridor geometry it prints and the five
 * sensor fields its steps render:
 *   - GEOMETRY TRUTH: lidarAt at the design stop pose (1.60, 0.60)
 *     equals the kit's own ray–segment hit over CORRIDOR within 1 mm
 *     (recomputed here with raySegmentHit — never by calling lidarAt),
 *     the +x ray lands on the x = 2.00 wall exactly, the ultrasonic
 *     cone's min never exceeds the lidar ray (the cone contains the
 *     pose axis) and reads the true stop gap inside [0.30, 0.60] m,
 *     and camSees agrees EXACTLY with an independently recomputed 60°
 *     wedge test at start/mid/stop (landmark (1.85, 0.95): whatever
 *     the geometry says, the boolean must say the same);
 *   - ENCODER: ticks(0) == 0, ticks(t) == floor(V·t/(2π·WHEEL_R)·TICKS
 *     + 1e-9) exactly at t ∈ {0.5, 1, 2, 3, 4}, s(t) == V·t ± 1e-9,
 *     and the stop time (1.60 − 0.40)/V covers exactly 1.20 m;
 *   - IMU: |θ| ≤ 8° + 0.01 rad across the drive, θ(0) == 0 ± 1e-9,
 *     and the wander is continuous (|θ(t+0.01) − θ(t)| ≤ 0.03);
 *   - NOISE: 20 seeded samples, elementwise identical across calls
 *     (same NOISE_SEED), mean within 0.02 of the true 0.40 m gap,
 *     0 < std ≤ 0.015, noiseStats == the hand-computed mean/std
 *     (≤ 1e-9), every sample inside 0.40 ± 3·0.015;
 *   - HYDRATION: every float the module exports (numbers, arrays,
 *     objects — functions skipped) passes q2 (v·100 integral within
 *     1e-6);
 *   - HYGIENE: /drone/i → zero in the sensors module + the rb-sensors
 *     scene/loop files that exist.
 *
 * The sensors module is written in parallel; until it lands the test
 * prints one loud SKIP line and exits 0 — the rb-slam test's
 * section-G pattern. The parent re-runs after the merge. A module that
 * exists but misses contract exports is a HARD failure (only a
 * missing module may skip).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import { raySegmentHit } from "../../src/components/animations/robotics/rb-kit/geometry.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const near = (a, b, eps) => Math.abs(a - b) <= eps;
/* the q2 hydration law: v·100 integral within 1e-6 (the slam test's twoDec) */
const twoDec = (v) => Math.abs(v * 100 - Math.round(v * 100)) <= 1e-6;

/* ---------- the module under test (authored in parallel) ---------- */
let S;
try {
  S = await import("../../src/lib/sensors/sensors.ts");
} catch (err) {
  console.log("— SKIP — rb-sensors laws: src/lib/sensors/sensors.ts is not importable yet");
  console.log(`  reason: ${String(err && err.message ? err.message : err).split("\n")[0]}`);
  console.log("  the sensors module is authored in parallel against the same D10 contract");
  console.log("  (agent-ctx/d10-contract.md); the parent re-runs this test after the merge. 0 asserts ran.");
  process.exit(0);
}

/* contract export gate — present-but-incomplete is a hard failure */
const CONTRACT_EXPORTS = ["CORRIDOR", "START", "WALL_X", "poseAlong", "WHEEL_R", "TICKS", "OMEGA",
  "V", "encoderAt", "imuAt", "lidarAt", "ultraAt", "camSees", "NOISE_SEED", "noiseSamples", "noiseStats"];
const missing = CONTRACT_EXPORTS.filter((k) => !(k in S));
if (missing.length > 0) {
  for (const k of missing) ok(`contract export present: ${k}`, false);
  console.log(`— ABORT — ${missing.length}/${CONTRACT_EXPORTS.length} contract exports missing from sensors.ts; the parent re-runs after the merge`);
  process.exit(1);
}

/* ---------- the design constants this test owns (from the contract) ---------- */
const STOP = { x: 1.6, y: 0.6, th: 0 }; /* the s4 stop pose: wall gap exactly 0.40 m; θ(t_stop) = 8°·sin(2π·4) = 0 */
const LANDMARK = { x: 1.85, y: 0.95 };  /* the kit Landmark the camera must (or must not) see */
const HALF_FOV = (60 / 2) * (Math.PI / 180); /* the 60° camera wedge, half angle */
const T_STOP = (1.6 - 0.4) / S.V;       /* the drive time that covers exactly the 1.20 m start→stop gap */

/* ---------- contract constant pins ---------- */
strictEq("WALL_X == 2.0 (the contract wall the lidar reads)", S.WALL_X, 2);
strictEq("V == 0.3 m/s (the contract cruise speed)", S.V, 0.3);
strictEq("WHEEL_R == 0.06 m (the contract wheel radius)", S.WHEEL_R, 0.06);
strictEq("TICKS == 12 (the contract wheel ticks)", S.TICKS, 12);
ok(`OMEGA == v/r = ${(S.V / S.WHEEL_R).toFixed(1)} rad/s (the wheel inset spin rate)`,
  typeof S.OMEGA === "number" && near(S.OMEGA, S.V / S.WHEEL_R, 1e-9) && near(S.OMEGA, 5, 1e-9));
ok(`START is the contract start (0.40, 0.60) (got ${S.START && S.START.x}, ${S.START && S.START.y})`,
  !!S.START && typeof S.START.x === "number" && typeof S.START.y === "number"
  && near(S.START.x, 0.4, 1e-9) && near(S.START.y, 0.6, 1e-9));

/* ---------- A. GEOMETRY TRUTH: the lidar is the kit's own raycast ---------- */

/* (1) the +x ray from the stop pose, recomputed INDEPENDENTLY with the
   kit's raySegmentHit over the module's CORRIDOR segments (never via
   lidarAt): the ray must hit something, and that something is the
   x = 2.00 wall. */
const fwd = { x: 1, y: 0 };
let hit = null;
for (const seg of S.CORRIDOR) {
  const h = raySegmentHit(STOP, fwd, seg);
  if (h && (!hit || h.t < hit.t)) hit = h;
}
ok(`independent +x ray from the stop pose hits the corridor (t = ${hit ? hit.t.toFixed(3) : "null"})`, hit !== null);
ok(`the +x ray's hit is ON the x = 2.00 wall (hit.p.x = ${hit ? hit.p.x.toFixed(3) : "none"} ± 0.001)`,
  hit !== null && near(hit.p.x, 2.0, 0.001));

/* (2) the module's lidar at the stop pose IS that raycast, within 1 mm */
const lidarStop = S.lidarAt(STOP);
ok(`lidarAt(stop pose) == the kit's own ray hit within 1 mm (module ${lidarStop}, kit ${hit ? hit.t.toFixed(4) : "null"})`,
  typeof lidarStop === "number" && Number.isFinite(lidarStop) && hit !== null && near(lidarStop, hit.t, 0.001));

/* (3) the ultrasonic cone's min can only be closer than the lidar ray:
   the cone contains the pose axis, so at every poseAlong sample with
   an ultrasonic reading (cone range 0.60 < lidar range 2.2) the cone's
   min must not exceed the lidar ray + 1 mm */
const SWEEP_TS = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, T_STOP];
let sweepViolations = 0;
let sweepChecked = 0;
let sweepBeyondCone = 0;
let worstUltraMinusLidar = -Infinity;
for (const t of SWEEP_TS) {
  const pose = S.poseAlong(t);
  const u = S.ultraAt(pose);
  const l = S.lidarAt(pose);
  if (u == null) { sweepBeyondCone++; continue; } /* nothing inside the 0.60 m cone — legal */
  if (!Number.isFinite(u) || l == null || !Number.isFinite(l)) { sweepViolations++; continue; }
  sweepChecked++;
  worstUltraMinusLidar = Math.max(worstUltraMinusLidar, u - l);
  if (u > l + 0.001) sweepViolations++;
}
ok(`ultraAt ≤ lidarAt + 1 mm at every in-range poseAlong sample (${sweepChecked} checked, ${sweepBeyondCone} beyond the 0.60 m cone, worst u-l ${worstUltraMinusLidar === -Infinity ? "n/a" : worstUltraMinusLidar.toFixed(4)} m)`,
  sweepViolations === 0 && sweepChecked >= 2);

/* (4) at the stop pose the wall is exactly 0.40 m ahead — inside the
   cone's 0.60 m range, and the flat wall keeps every oblique cone ray
   at-or-beyond the axis ray, so the min reading lands in [0.30, 0.60] */
const ultraStop = S.ultraAt(STOP);
ok(`ultraAt(stop pose) = ${ultraStop} m within [0.30, 0.60] (the true 0.40 m gap, cone-min bounded)`,
  typeof ultraStop === "number" && Number.isFinite(ultraStop) && ultraStop >= 0.30 && ultraStop <= 0.60);

/* (5) camSees is the 60° wedge test, recomputed independently: the
   landmark is in FOV iff the bearing to (1.85, 0.95) sits within ±30°
   of the pose heading. The expected boolean comes from THIS math, not
   from the module — at the contract poses the geometry says
   start/mid in-FOV, stop out-of-FOV, and camSees must say the same. */
for (const [name, t] of [["start", 0], ["mid", 2], ["stop", T_STOP]]) {
  const pose = S.poseAlong(t);
  const bearing = Math.atan2(LANDMARK.y - pose.y, LANDMARK.x - pose.x);
  const rel = Math.atan2(Math.sin(bearing - pose.th), Math.cos(bearing - pose.th)); /* wrap to (−π, π] */
  const want = Math.abs(rel) <= HALF_FOV;
  const got = S.camSees(pose);
  ok(`camSees at ${name} (t=${t.toFixed(2)}): bearing ${(rel * 180 / Math.PI).toFixed(1)}° off heading → want ${want ? "IN" : "OUT"}, got ${got ? "IN" : "OUT"}`,
    got === want);
}

/* ---------- B. ENCODER: dead-reckoning arithmetic, exactly ---------- */
const e0 = S.encoderAt(0);
strictEq("encoderAt(0) ticks == 0 (the register starts empty)", e0 && e0.ticks, 0);
for (const t of [0.5, 1, 2, 3, 4]) {
  const e = S.encoderAt(t);
  const want = Math.floor(((S.V * t) / (2 * Math.PI * S.WHEEL_R)) * S.TICKS + 1e-9);
  strictEq(`encoder ticks(${t}) == floor(V·t/(2π·WHEEL_R)·TICKS + 1e-9)`, e && e.ticks, want);
  ok(`encoder s(${t}) == V·t = ${(S.V * t).toFixed(2)} m ± 1e-9`,
    !!e && typeof e.s === "number" && Number.isFinite(e.s) && near(e.s, S.V * t, 1e-9));
}
const eStop = S.encoderAt(T_STOP);
ok(`encoder s(t_stop = (1.60-0.40)/V = ${T_STOP.toFixed(2)} s) == 1.20 m ± 1e-6 (the exact wall-gap drive)`,
  !!eStop && typeof eStop.s === "number" && Number.isFinite(eStop.s) && near(eStop.s, 1.2, 1e-6));

/* ---------- C. IMU: the analytic wander, bounded and continuous ---------- */
const IMU_BOUND = (8 * Math.PI) / 180 + 0.01;
let imuWorst = 0;
let imuWorstT = 0;
let imuBad = 0;
for (const t of [0, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 3.25, 3.5, 3.75, T_STOP]) {
  const th = S.imuAt(t);
  if (typeof th !== "number" || !Number.isFinite(th)) { imuBad++; continue; }
  if (Math.abs(th) > imuWorst) { imuWorst = Math.abs(th); imuWorstT = t; }
}
ok(`|imuAt(t)| ≤ 8° + 0.01 rad across the drive (worst ${imuWorst.toFixed(4)} rad at t=${imuWorstT}, ${imuBad} non-finite)`,
  imuBad === 0 && imuWorst <= IMU_BOUND);
ok(`imuAt(0) == 0 ± 1e-9 (the rover starts straight)`, typeof S.imuAt(0) === "number" && Math.abs(S.imuAt(0)) <= 1e-9);
let stepWorst = 0;
let stepBad = 0;
for (const t of [0, 0.2, 0.45, 0.7, 1, 1.5, 2, 2.5, 3, 3.5, 3.95]) {
  const d = Math.abs(S.imuAt(t + 0.01) - S.imuAt(t));
  if (!Number.isFinite(d)) { stepBad++; continue; }
  stepWorst = Math.max(stepWorst, d);
}
ok(`imuAt is continuous: |θ(t+0.01) − θ(t)| ≤ 0.03 (worst ${stepWorst.toFixed(4)} rad, ${stepBad} non-finite)`,
  stepBad === 0 && stepWorst <= 0.03);

/* ---------- D. NOISE: one reading is never the truth — but it IS repeatable ---------- */
const xs = S.noiseSamples(20);
strictEq("noiseSamples(20) returns 20 samples", xs && xs.length, 20);
strictEq("noiseSamples() defaults to 20 (the contract signature)", S.noiseSamples() && S.noiseSamples().length, 20);
const xs2 = S.noiseSamples(20);
ok("determinism: two noiseSamples(20) calls are elementwise identical (same NOISE_SEED)",
  Array.isArray(xs) && Array.isArray(xs2) && xs.length === xs2.length && xs.every((v, i) => v === xs2[i]));
const xsOk = Array.isArray(xs) && xs.every((v) => typeof v === "number" && Number.isFinite(v));
if (!xsOk) {
  ok("noise samples are 20 finite numbers (the mean/std/band laws need them)", false);
} else {
  const n = xs.length;
  const handMean = xs.reduce((a, b) => a + b, 0) / n;
  const sq = xs.reduce((a, b) => a + (b - handMean) * (b - handMean), 0);
  const handStdPop = Math.sqrt(sq / n);
  const handStdSamp = Math.sqrt(sq / (n - 1));
  const st = S.noiseStats(xs);
  ok(`sample mean within 0.02 of the true 0.40 m stop gap (mean ${handMean.toFixed(4)} m)`,
    Math.abs(handMean - 0.4) <= 0.02);
  ok(`sample std in (0, 0.015] (module ${st && typeof st.std === "number" ? st.std.toFixed(4) : "n/a"}, hand ${handStdPop.toFixed(4)}; the σ ≈ 0.006 contract)`,
    !!st && typeof st.std === "number" && Number.isFinite(st.std) && st.std > 0 && st.std <= 0.015
    && handStdPop > 0 && handStdPop <= 0.015);
  const meanAgrees = !!st && typeof st.mean === "number" && Math.abs(st.mean - handMean) <= 1e-9;
  const stdAgrees = !!st && typeof st.std === "number"
    && (Math.abs(st.std - handStdPop) <= 1e-9 || Math.abs(st.std - handStdSamp) <= 1e-9);
  ok("noiseStats == the hand-computed mean/std of the 20 samples (≤ 1e-9, population or sample convention)",
    meanAgrees && stdAgrees);
  ok(`all 20 samples within 0.40 ± 3·0.015 (worst |x − 0.40| = ${Math.max(...xs.map((v) => Math.abs(v - 0.4))).toFixed(4)} m)`,
    xs.every((v) => Math.abs(v - 0.4) <= 0.045));
}

/* ---------- E. HYDRATION: every exported float carries ≤ 2 decimals (q2) ---------- */
let floatCount = 0;
let badFloats = 0;
let fnSkipped = 0;
const seen = new WeakSet();
const walk = (v, depth) => {
  if (typeof v === "number") {
    floatCount++;
    if (!Number.isFinite(v) || !twoDec(v)) badFloats++;
    return;
  }
  if (typeof v === "function") { fnSkipped++; return; }
  if (v === null || typeof v !== "object" || depth > 8 || seen.has(v)) return;
  seen.add(v);
  for (const e of Object.values(v)) walk(e, depth + 1);
};
for (const v of Object.values(S)) walk(v, 0);
ok(`all ${floatCount} exported floats (constants, poses, corridor segments — ${fnSkipped} functions skipped) pass q2: v·100 integral within 1e-6`,
  badFloats === 0 && floatCount > 0);

/* ---------- F. HYGIENE: no "drone" in the sensors module or rb-sensors scene/loop files ---------- */
{
  const sceneDir = join(ROOT, "src/components/animations/robotics");
  const loopDir = join(ROOT, "src/components/animations/ambient/robotics");
  const sceneFiles = existsSync(sceneDir)
    ? readdirSync(sceneDir).filter((f) => f.startsWith("rb-sensors-scene") && f.endsWith(".tsx")).map((f) => join(sceneDir, f))
    : [];
  const loopFiles = existsSync(loopDir)
    ? readdirSync(loopDir).filter((f) => f.startsWith("rb-sensors-loop") && f.endsWith(".tsx")).map((f) => join(loopDir, f))
    : [];
  const scanned = [];
  let droneHits = 0;
  for (const f of [join(ROOT, "src/lib/sensors/sensors.ts"), ...sceneFiles, ...loopFiles]) {
    if (!existsSync(f)) continue; /* skip files not landed yet */
    const hits = (readFileSync(f, "utf8").match(/drone/gi) ?? []).length;
    droneHits += hits;
    scanned.push(`${f.replace(`${ROOT}/`, "")} (${hits})`);
  }
  ok(`hygiene: /drone/i → 0 matches across sensors module + rb-sensors scene/loop files [${scanned.join(", ")}]`, droneHits === 0);
}


/* ---------- CAMERA-CARD BBOX CLEARANCE (Director 08:03 defect 1) ----------
   The seen-Check once sat ON the ٦٠° FOV label (only a stray ° showed
   beside it). Law: every <Lbl> in the MCamCard source clears the
   <Check> by ≥ 60 u centre-to-centre, and the Check bbox stays inside
   the card rect. The geometry is parsed from the component literals —
   the same numbers the svg renders, so drawing and law cannot drift. */
{
  const cardsSrc = readFileSync(join(ROOT, "src/components/animations/robotics/rb-sensors-scene-mobile-cards.tsx"), "utf8");
  const body = cardsSrc.slice(cardsSrc.indexOf("export function MCamCard"), cardsSrc.indexOf("export function MScatterCard"));
  const cardConst = cardsSrc.match(/const CARD = \{ x: (\d+), y: (\d+), w: (\d+), h: (\d+) \}/);
  ok("camera card: CARD rect constants found", !!cardConst);
  if (cardConst) {
    const CARD_CX = Number(cardConst[1]) + Number(cardConst[3]) / 2;
    const resolve = (expr) => {
      const v = String(expr).trim();
      if (v === "CARD_CX") return CARD_CX;
      const m = v.match(/^CARD_CX \+ (\d+)$/);
      if (m) return CARD_CX + Number(m[1]);
      const m2 = v.match(/^CARD_CX - (\d+)$/);
      if (m2) return CARD_CX - Number(m2[1]);
      return Number(v);
    };
    const lblRe = /<Lbl x=\{([^}]+)\} y=\{([^}]+)\} size=\{([\d.]+)\}/g;
    const checkRe = /<Check x=\{([^}]+)\} y=\{([^}]+)\} size=\{([\d.]+)\}/;
    const cm = body.match(checkRe);
    ok("camera card: exactly one seen-Check with literal geometry", !!cm);
    if (cm) {
      const chk = { x: resolve(cm[1]), y: resolve(cm[2]), half: Number(cm[3]) / 2 };
      const card = { x: Number(cardConst[1]), y: Number(cardConst[2]), w: Number(cardConst[3]), h: Number(cardConst[4]) };
      ok(`camera card: the Check bbox stays inside the card (x ${chk.x - chk.half}..${chk.x + chk.half} in ${card.x}..${card.x + card.w}, y ${chk.y - chk.half}..${chk.y + chk.half} in ${card.y}..${card.y + card.h})`,
        chk.x - chk.half >= card.x && chk.x + chk.half <= card.x + card.w &&
        chk.y - chk.half >= card.y && chk.y + chk.half <= card.y + card.h);
      let lbls = 0;
      let worst = Infinity;
      let m2;
      while ((m2 = lblRe.exec(body)) !== null) {
        lbls++;
        const lx = resolve(m2[1]);
        const ly = resolve(m2[2]);
        const half = Number(m2[3]) / 2;
        const dist = Math.hypot(lx - chk.x, ly - chk.y) - half - chk.half;
        if (dist < worst) worst = dist;
      }
      ok(`camera card: all ${lbls} labels clear the Check (worst edge gap ${worst.toFixed(0)} u ≥ 20 u ≈ 8 rendered px)`,
        lbls >= 3 && worst >= 20);
    }
  }
}

/* ---------- SCATTER CARD LEGEND PITCH (Director 18:01, R7) ----------
   The old 428/462/496 rows pitched 35 u apart while 36 u em boxes are
   ~51 u tall — the trials caption collided with the true-gap legend
   value (vt overlap 22 %, AR+EN s5). The fix: the trials row moved to
   the panel, the plot gives back 20 u (Y1 380), and the two legend
   rows sit at 424/480. Law, parsed from the component literals (the
   same numbers the svg renders): the legend rows are ≥ 51 u apart and
   every legend text box (top = y − 30) clears the plot area's Y1.
   Red on the old rows: the pitch leg reads 34 < 51. */
{
  const cardsSrc = readFileSync(join(ROOT, "src/components/animations/robotics/rb-sensors-scene-mobile-cards.tsx"), "utf8");
  const scatter = cardsSrc.slice(cardsSrc.indexOf("export function MScatterCard"));
  const y1 = scatter.match(/const Y1 = (\d+)/);
  const legendRows = [...scatter.matchAll(/<Lbl x=\{830\} y=\{(\d+)\} size=\{44\}/g)].map((m) => Number(m[1]));
  ok("scatter card: plot Y1 and both legend rows found with literal geometry", !!y1 && legendRows.length === 2);
  if (y1 && legendRows.length === 2) {
    const [green, amber] = legendRows;
    ok(`scatter card: legend rows ≥ 51 u apart (${amber} − ${green} = ${amber - green}; the old 462/496 pitched 34 — must-fail)`,
      amber - green >= 51);
    ok(`scatter card: no legend text box overlaps the plot area (tops ${green - 30} / ${amber - 30} ≥ Y1 ${y1[1]})`,
      green - 30 >= Number(y1[1]) && amber - 30 >= Number(y1[1]));
    ok("scatter card: the trials caption no longer renders in-svg (it lives in the panel as an MRow — the old 428 row and its composed numIn line are gone)",
      !/y=\{428\}/.test(scatter) && !/numIn\(lang, "1"\)/.test(scatter));
  }
}

process.exit(failures() === 0 ? 0 : 1);
