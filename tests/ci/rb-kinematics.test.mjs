/*
 * RB-KINEMATICS — the D5 geometry laws as a test (Director R4 + §5
 * rb-kinematics + the D4 seed conventions: one clock per loop,
 * geometry laws pinned in CI).
 *
 *   Run: bun tests/ci/rb-kinematics.test.mjs   (bun imports TS natively)
 *
 * One arm — [0.42, 0.34, 0.23] m — two truth surfaces:
 *
 *   A. GUIDED SCENE (rb-kinematics-poses.ts): every authored pose
 *      (REST/TARGET/CHAIN/SWAY0, every anchor, ~13 samples of each
 *      clock) keeps q1 inside the floor-mount limit [0, π]; every
 *      exported joint position equals an INDEPENDENT exact-trig
 *      recomputation (own naive fk, kit VIEW mapping, D2b-derived
 *      view) inside the q2 hydration floor; the readout truths
 *      REST (0.42, 0.81) and TARGET (0.63, 0.67) m are recomputed,
 *      never trusted; TRAJ/pointAt/DOME/CHAIN term math re-derived
 *      by hand.
 *   B. AMBIENT LOOP (rb-kinematics-loop-samples.ts): ONE JOINT AT A
 *      TIME — every keyTime interval moves at most one joint, the
 *      three sweep supports are pairwise disjoint inside their own
 *      beats; the wrap is seamless (L4); the SMIL strings ARE the
 *      y-down negation of the degree arrays; an independent
 *      exact-trig screen chain over the J strings lands on the
 *      published jointsPx inside the kit's documented q2 floor
 *      (0.005 m/axis = 1.025 px at 205 px/m + 2-dec px ≈ 1.04 px;
 *      measured worst 0.89 px), while the re-derivation
 *      fk(q, LINKS_M) → (BX + x·PX_PER_M, BY − y·PX_PER_M)
 *      reproduces every published pixel to 0.05 px (measured 0.0000).
 *   C. LABELS: no ASCII hyphen-minus before a digit in any string
 *      literal (U+2212 law); the label trees carry no minus glyph at
 *      all — negatives render at ONE display boundary, and this test
 *      proves that boundary (deg/fmtNum) emits U+2212; ar/en trees
 *      mirror key-for-key.
 *
 * Measured deviations worth knowing (all inside their floors):
 *   - DOME radius gap worst 0.68 px (the 0.5 px wish is UNDER the
 *     hydration floor: two q2-rounded axes move the radius by up to
 *     √2·0.005 m = 1.01 px at 142.34 px/m — the honest floor is
 *     asserted, the measured value reported).
 *   - drawn chain vs published px worst 0.89 px (floor 1.04 px).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import { fk, Q1_LIMIT } from "../../src/components/animations/robotics/rb-kit/fk.ts";
import { fitView, q2 } from "../../src/components/animations/robotics/rb-kit/units.ts";
import {
  LINKS, DEG, REACH, REST_Q, TARGET_Q, CHAIN_Q, SWAY0_Q, ANCHORS,
  sway, sweep, poseAt, DOME, TRAJ, pointAt, CHAIN,
} from "../../src/components/animations/robotics/rb-kinematics-poses.ts";
import {
  VIEW, deg as sceneDeg, fmtNum as sceneFmtNum,
} from "../../src/components/animations/robotics/rb-kinematics-kit.tsx";
import {
  DUR, BX, BY, PX_PER_M, LINKS_M, L_PX, REACH_PX, N, KT, KT_LIST,
  BEATS, CAPS, Q1_DEG, Q2_DEG, Q3_DEG, Q1_REST, Q1_PEAK, Q2_PEAK, Q3_PEAK,
  J1, J2, J3, B2C, B3C, ARC_R, ARC1_D, ARC2_D, ARC3_D,
  DASH1, DASH2, DASH3, TRAIL1, TRAIL2, TRAIL3,
  RING_D, RAIL1_D, RAIL2_D, RAIL3_D, ELBOW_REST, WRIST_REST, SAMPLES,
} from "../../src/components/animations/ambient/robotics/rb-kinematics-loop-samples.ts";
import { RB_KINEMATICS_SCENE_LABELS } from "../../src/components/animations/robotics/rb-kinematics-scene-labels.ts";
import {
  RB_KINEMATICS_LOOP_TEXTS, RB_KINEMATICS_LOOP_LABELS,
} from "../../src/components/animations/ambient/robotics/rb-kinematics-loop-texts.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const near = (a, b, eps) => Math.abs(a - b) <= eps;
/* the INDEPENDENT degree boundary — the poses module's own rad() is
   deliberately NOT imported for expected values */
const rad = (d) => (d * Math.PI) / 180;
const f2 = (n) => n.toFixed(2);
/* assertion counter for the closing "N assertions green" line */
let total = 0;
const law = (name, cond) => { total++; return ok(name, cond); };
const lawEq = (name, got, want) => { total++; return strictEq(name, got, want); };

/* the q2 hydration floor: every trig-derived coordinate carries 2
   decimals, so an independent recomputation may differ by 0.005 m per
   axis (a wrong sign or axis misses by O(link) ≥ 0.1 m — twentyfold
   beyond this floor). At 205 px/m that is 1.025 px/axis. */
const Q2_M = 0.005;

/* naive exact-trig FK — no shared code, no rounding anywhere:
   relative angles, CCW from +x, y-up (the kit's documented semantics,
   rebuilt from scratch; the rb-kit.test.mjs D2 pattern) */
function exactFk(q, links) {
  const joints = [{ x: 0, y: 0 }];
  const abs = [];
  let a = 0;
  let x = 0;
  let y = 0;
  for (let i = 0; i < links.length; i++) {
    a += q[i];
    abs.push(a);
    x += links[i] * Math.cos(a);
    y += links[i] * Math.sin(a);
    joints.push({ x, y });
  }
  return { joints, abs };
}

/* ============================================================
   A. POSES MODULE — the guided scene truth
   ============================================================ */

/* ---------- the arm + the reach ---------- */
lawEq("the lesson arm is [0.42, 0.34, 0.23] m (old proportions, Σ 0.99)",
  JSON.stringify(LINKS), JSON.stringify([0.42, 0.34, 0.23]));
lawEq("DEG is the single deg↔rad boundary: 180/π", DEG, 180 / Math.PI);
law("REACH = reachAnnulus(LINKS): inner 0 (3-link), outer Σ = 0.99 m",
  REACH.inner === 0 && near(REACH.outer, 0.99, 1e-12));

/* ---------- the floor-mount law (D2b): q1 of EVERY pose in [0, π] ---------- */
const inFloor = (name, q) =>
  law(`${name}: q1 inside the floor-mount limit [0, π]`,
    Number.isFinite(q[0]) && q[0] >= Q1_LIMIT.min && q[0] <= Q1_LIMIT.max);
inFloor("REST_Q (shoulder 42°)", REST_Q);
inFloor("TARGET_Q (shoulder 22°)", TARGET_Q);
inFloor("CHAIN_Q (shoulder 38°)", CHAIN_Q);
inFloor("SWAY0_Q (the sway at t=0)", SWAY0_Q);
const STEP_NAMES = ["0 meet", "1 dof", "2 fk", "3 chain", "4 workspace", "5 why"];
ANCHORS.forEach((q, i) => inFloor(`ANCHORS[${i}] (${STEP_NAMES[i]})`, q));
for (let i = 0; i <= 12; i++) {
  const t = i / 12;
  inFloor(`poseAt(t=${t.toFixed(4)})`, poseAt(t));
  inFloor(`sway(t=${t.toFixed(4)})`, sway(t));
}

/* ---------- the clocks land on their anchors ---------- */
lawEq("poseAt(0) lands exactly on REST_Q (the morph anchor)",
  JSON.stringify(poseAt(0)), JSON.stringify([...REST_Q]));
lawEq("poseAt(1) lands exactly on TARGET_Q (the sweep end)",
  JSON.stringify(poseAt(1)), JSON.stringify([...TARGET_Q]));
lawEq("sweep(0) = 0 (the ramp starts at rest)", sweep(0), 0);
lawEq("sweep(1) = 1 (the ramp reaches TARGET by stepT 1 — smooth clamps past 1/1.15)", sweep(1), 1);
let mono = true;
for (let i = 1; i <= 12; i++) if (sweep(i / 12) < sweep((i - 1) / 12) - 1e-12) mono = false;
law("sweep is monotone non-decreasing over the step (an ease ramp, never backward)", mono);

/* ---------- the fk-truth readouts, recomputed ---------- */
const restTool = fk(REST_Q, LINKS).joints[3];
law("REST_Q tool = (0.42, 0.81) m from the base frame — the scene readout's fk-truth, recomputed",
  restTool.x === 0.42 && restTool.y === 0.81);
const targetTool = fk(TARGET_Q, LINKS).joints[3];
law("TARGET_Q tool = (0.63, 0.67) m — recomputed, never trusted",
  targetTool.x === 0.63 && targetTool.y === 0.67);

/* ---------- TRAJ: the tool path vs an independent exact fk ---------- */
lawEq("TRAJ samples the REST→TARGET tool path at 31 world-metre points", TRAJ.length, 31);
let worstTraj = 0;
let worstTrajI = -1;
for (let i = 0; i < TRAJ.length; i += 2) {
  const mine = exactFk(poseAt(i / 30), LINKS).joints[3];
  const d = Math.max(Math.abs(mine.x - TRAJ[i].x), Math.abs(mine.y - TRAJ[i].y));
  if (d > worstTraj) { worstTraj = d; worstTrajI = i; }
  law(`TRAJ[${i}] (t=${(i / 30).toFixed(3)}): tool == independent exact fk within the q2 floor (0.005 m/axis)`,
    d <= Q2_M + 1e-9);
}
law(`TRAJ worst independent-fk gap ${worstTraj.toFixed(5)} m at i=${worstTrajI} (≤ ${Q2_M} hydration floor)`,
  worstTraj <= Q2_M + 1e-9);

/* ---------- the ONE view is DERIVED (D2b), and the mapping is the y-flip ---------- */
/* rebuild the kit's fitView call from the module's own REACH plus the
   documented constants (0.12 m label margin; header band y ≤ 152, area
   height 376, pad 30 — rb-kinematics-kit.tsx header) */
const MARGIN = 0.12;
const AREA_Y = 152;
const rebuilt = fitView({
  minX: -REACH.outer - MARGIN, minY: -REACH.outer - MARGIN,
  maxX: REACH.outer + MARGIN, maxY: REACH.outer + MARGIN,
}, 960, 376, 30);
law("VIEW is the derived fitView of the reach bounds (D2b): scale + x origin exact",
  VIEW.pxPerM === rebuilt.pxPerM && VIEW.origin.x === rebuilt.origin.x);
law("VIEW origin = the fitted origin translated below the header band (+152 px)",
  VIEW.origin.y === rebuilt.origin.y + AREA_Y);
/* the mapping itself: exactly the documented y-flip affine, q2 to 0.01 px */
const affine = (p) => ({
  x: q2(VIEW.origin.x + p.x * VIEW.pxPerM),
  y: q2(VIEW.origin.y - p.y * VIEW.pxPerM),
});
let viewOk = true;
for (const p of [restTool, targetTool, CHAIN[2].sum, DOME[0], DOME[12], DOME[24], TRAJ[15]]) {
  const s = VIEW.toScreen(p);
  const m = affine(p);
  if (Math.abs(s.x - m.x) > 0.01 || Math.abs(s.y - m.y) > 0.01) viewOk = false;
}
law("VIEW.toScreen == the y-flip affine (origin + x·pxPerM, origin − y·pxPerM) to 0.01 px on 7 probes", viewOk);
/* the module's world points, mapped through the kit VIEW, must equal
   the independent fk mapped through the same view — the q2 world floor
   projects to 0.005 m · 142.34 px/m ≈ 0.712 px per axis */
let worstScreen = 0;
let worstScreenI = -1;
for (let i = 0; i < TRAJ.length; i += 2) {
  const mine = exactFk(poseAt(i / 30), LINKS).joints[3];
  const a = VIEW.toScreen(mine);
  const b = VIEW.toScreen(TRAJ[i]);
  const d = Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
  if (d > worstScreen) { worstScreen = d; worstScreenI = i; }
}
law(`TRAJ through the kit VIEW: worst independent-fk gap ${worstScreen.toFixed(4)} px at i=${worstScreenI}` +
    ` (≤ 0.72 px = the 0.005 m floor at ${VIEW.pxPerM} px/m)`,
  worstScreen <= Q2_M * VIEW.pxPerM + 0.01);

/* ---------- DOME: the painted reach ring ---------- */
lawEq("DOME paints the upper semicircle at 25 samples", DOME.length, 25);
let worstDome = 0;
let worstDomeI = -1;
let worstR = 0;
let worstRI = -1;
for (let i = 0; i < DOME.length; i++) {
  const a = Math.PI - (Math.PI * i) / 24;
  const d = Math.max(
    Math.abs(REACH.outer * Math.cos(a) - DOME[i].x),
    Math.abs(REACH.outer * Math.sin(a) - DOME[i].y),
  );
  if (d > worstDome) { worstDome = d; worstDomeI = i; }
  const r = Math.abs(Math.hypot(DOME[i].x, DOME[i].y) - REACH.outer);
  if (r > worstR) { worstR = r; worstRI = i; }
}
law(`DOME: every point == the exact outer-reach semicircle (worst ${worstDome.toFixed(5)} m at i=${worstDomeI} ≤ 0.005 m/axis)`,
  worstDome <= Q2_M + 1e-9);
/* the 0.5 px wish is under the hydration floor (see header); the honest
   law: ON the reach circle within √2·0.005 m — measured worst reported */
law(`DOME[${worstRI}]: worst radius gap ${(worstR * VIEW.pxPerM).toFixed(3)} px` +
    ` ≤ the ${(Math.SQRT2 * Q2_M * VIEW.pxPerM).toFixed(2)} px hydration floor (√2·0.005 m)`,
  worstR <= Math.SQRT2 * Q2_M + 1e-9);

/* ---------- pointAt: the lerp contract ---------- */
law("pointAt(TRAJ, 0) == the first trajectory point",
  near(pointAt(TRAJ, 0).x, TRAJ[0].x, 1e-9) && near(pointAt(TRAJ, 0).y, TRAJ[0].y, 1e-9));
law("pointAt(TRAJ, 1) == the last trajectory point",
  near(pointAt(TRAJ, 1).x, TRAJ[TRAJ.length - 1].x, 1e-9) && near(pointAt(TRAJ, 1).y, TRAJ[TRAJ.length - 1].y, 1e-9));
let cont = true;
let contSeg = -1;
for (let i = 0; i < TRAJ.length - 1; i++) {
  const p = pointAt(TRAJ, (i + 0.5) / (TRAJ.length - 1));
  const l = { x: (TRAJ[i].x + TRAJ[i + 1].x) / 2, y: (TRAJ[i].y + TRAJ[i + 1].y) / 2 };
  if (Math.abs(p.x - l.x) > Q2_M + 1e-9 || Math.abs(p.y - l.y) > Q2_M + 1e-9) { cont = false; contSeg = i; }
}
law(`pointAt is the segment lerp (mid-segment continuity holds on all 30 segments${contSeg >= 0 ? `, worst seg ${contSeg}` : ""})`, cont);

/* ---------- CHAIN: the term-by-term FK ledger ---------- */
lawEq("CHAIN carries three terms (one per joint)", CHAIN.length, 3);
law("CHAIN term numbers are 1, 2, 3", CHAIN[0].n === 1 && CHAIN[1].n === 2 && CHAIN[2].n === 3);
const chainSol = fk(CHAIN_Q, LINKS);
for (let i = 0; i < 3; i++) {
  const a = CHAIN_Q.slice(0, i + 1).reduce((s, v) => s + v, 0);
  let hx = 0;
  let hy = 0;
  for (let k = 0; k <= i; k++) {
    const ak = CHAIN_Q.slice(0, k + 1).reduce((s, v) => s + v, 0);
    hx += LINKS[k] * Math.cos(ak);
    hy += LINKS[k] * Math.sin(ak);
  }
  law(`CHAIN[${i + 1}].sum == fk(CHAIN_Q).joints[${i + 1}] exactly (the running sum IS the joint)`,
    CHAIN[i].sum.x === chainSol.joints[i + 1].x && CHAIN[i].sum.y === chainSol.joints[i + 1].y);
  law(`CHAIN[${i + 1}].sum == hand cumulative Σ l·cos/sin(q1+…+q${i + 1}) within the q2 floor`,
    Math.abs(hx - CHAIN[i].sum.x) <= Q2_M + 1e-9 && Math.abs(hy - CHAIN[i].sum.y) <= Q2_M + 1e-9);
  /* d carries TWO roundings (the q2'd absolute angle feeds cos/sin, then
     the product is q2'd): l·0.005 + 0.005 ≈ 0.0075 m is the honest floor */
  law(`CHAIN[${i + 1}].d == hand increment l${i + 1}·(cos, sin)(q1+…+q${i + 1}) within the two-rounding floor (0.0075 m)`,
    Math.abs(LINKS[i] * Math.cos(a) - CHAIN[i].d.x) <= 0.0075 && Math.abs(LINKS[i] * Math.sin(a) - CHAIN[i].d.y) <= 0.0075);
  law(`CHAIN[${i + 1}] rotates FROM the previous link's direction (${i === 0 ? "0 at the base" : `term ${i}'s to`})`,
    i === 0 ? CHAIN[i].from === 0 : CHAIN[i].from === CHAIN[i - 1].to);
  law(`CHAIN[${i + 1}].to == hand absolute direction q1+…+q${i + 1} within the q2 floor`,
    Math.abs(CHAIN[i].to - a) <= Q2_M + 1e-9);
}

/* ============================================================
   B. LOOP SAMPLES — the ambient truth (one joint at a time)
   ============================================================ */

/* ---------- the clock ---------- */
lawEq("DUR = 24 s (three 8 s beats, inside the 20–40 s rhythm)", DUR, 24);
const loopSrc = readFileSync(join(HERE, "../../src/components/animations/ambient/robotics/rb-kinematics-loop.tsx"), "utf8");
const durInTsx = Number((loopSrc.match(/export const DUR = (\d+)/) || [])[1]);
lawEq("the loop tsx declares the SAME DUR (the manifest greps it — lockstep law)", durInTsx, DUR);
lawEq("13 keyTimes (hold · sweep-out · return · hold ×3 + the wrap)", N, 13);
law("KT_LIST spans [0,1]: starts at 0, ends at 1", KT_LIST[0] === 0 && KT_LIST[N - 1] === 1);
law("KT_LIST strictly increasing, all inside [0,1]",
  KT_LIST.every((t, i) => i === 0 || (t > KT_LIST[i - 1] && t >= 0 && t <= 1)));
lawEq("KT string == KT_LIST at SMIL's 4-decimal keyTimes", KT, KT_LIST.map((t) => t.toFixed(4)).join(";"));
law("the beat boundaries (0.3333/0.6667) sit ON keyTimes",
  KT_LIST.includes(BEATS[0][1]) && KT_LIST.includes(BEATS[1][1]));

/* ---------- the seamless wrap (L4) ---------- */
lawEq("Q1 wrap: first == last (seamless L4)", Q1_DEG[N - 1], Q1_DEG[0]);
lawEq("Q2 wrap: first == last", Q2_DEG[N - 1], Q2_DEG[0]);
lawEq("Q3 wrap: first == last", Q3_DEG[N - 1], Q3_DEG[0]);

/* ---------- ONE JOINT AT A TIME (the §5 fix) ---------- */
const QD = { 1: Q1_DEG, 2: Q2_DEG, 3: Q3_DEG };
const supports = { 1: [], 2: [], 3: [] };
for (let i = 0; i < N - 1; i++) {
  const movers = [1, 2, 3].filter((j) => QD[j][i] !== QD[j][i + 1]);
  movers.forEach((j) => supports[j].push(i));
  law(`interval ${i} [${KT_LIST[i]}, ${KT_LIST[i + 1]}]: at most ONE joint moves (${movers.length ? `joint ${movers.join(",")}` : "hold"})`,
    movers.length <= 1);
}
const allMoving = [...supports[1], ...supports[2], ...supports[3]];
law("the three sweep supports are pairwise disjoint (one joint at a time, globally)",
  allMoving.length === new Set(allMoving).size);
law("exactly 6 of the 12 intervals move a joint (sweep-out + return per beat)", allMoving.length === 6);
[1, 2, 3].forEach((j) =>
  law(`joint ${j}'s sweep stays inside its own beat window ${JSON.stringify(BEATS[j - 1])}`,
    supports[j].length > 0 && supports[j].every((i) =>
      KT_LIST[i] >= BEATS[j - 1][0] - 1e-12 && KT_LIST[i + 1] <= BEATS[j - 1][1] + 1e-12)));

/* ---------- beats + captions ---------- */
lawEq("BEATS are the exact thirds", JSON.stringify(BEATS), JSON.stringify([[0, 0.3333], [0.3333, 0.6667], [0.6667, 1]]));
law("each caption window sits inside its beat and holds ≥ 2.5 s at full contrast after the 3 % fades (L3)",
  CAPS.every(([s, e], i) => s >= BEATS[i][0] && e <= BEATS[i][1] && (e - s - 0.06) * DUR >= 2.5));

/* ---------- the degree ranges ---------- */
law("q1 sweep stays inside [0, 180]° (the floor-mount law in degrees)",
  Q1_DEG.every((d) => d >= 0 && d <= 180));
law("q2/q3 sweeps stay inside [−180, 180]°",
  [...Q2_DEG, ...Q3_DEG].every((d) => d >= -180 && d <= 180));
law("every published degree is a finite number",
  [...Q1_DEG, ...Q2_DEG, ...Q3_DEG].every(Number.isFinite));
law("rest/peak constants == the §5 beat plan (15→165 · 0→95 · 0→75)",
  Q1_REST === 15 && Q1_PEAK === 165 && Q2_PEAK === 95 && Q3_PEAK === 75);
law("the sweeps actually reach their peaks (max Q1 == Q1_PEAK, max Q2 == Q2_PEAK, max Q3 == Q3_PEAK)",
  Math.max(...Q1_DEG) === Q1_PEAK && Math.max(...Q2_DEG) === Q2_PEAK && Math.max(...Q3_DEG) === Q3_PEAK);

/* ---------- the SMIL strings: the y-down sign law ---------- */
const j1s = J1.split(";");
const j2s = J2.split(";");
const j3s = J3.split(";");
law("J1/J2/J3 carry exactly one value per keyTime", j1s.length === N && j2s.length === N && j3s.length === N);
lawEq("J1 == f2(−q1) per keyTime (screen rotate = −q: the y-down sign law)",
  J1, Q1_DEG.map((d) => f2(-d)).join(";"));
lawEq("J2 == f2(−q2) per keyTime", J2, Q2_DEG.map((d) => f2(-d)).join(";"));
lawEq("J3 == f2(−q3) per keyTime", J3, Q3_DEG.map((d) => f2(-d)).join(";"));
/* the upright badges: counter-rotate by the negated INHERITED screen
   angle — badge 2 rides link 1's tip (inherited −q1, so +q1), badge 3
   inherits −q1−q2 (so q1+q2 = the ABSOLUTE link-2 direction) */
law("B2C == q1 per sample (badge 2's counter-rotation; tol 0.01)",
  B2C.split(";").every((v, i) => Math.abs(parseFloat(v) - Q1_DEG[i]) <= 0.01));
law("B3C == q1+q2 per sample (badge 3's counter-rotation = the absolute link-2 direction; tol 0.01)",
  B3C.split(";").every((v, i) => Math.abs(parseFloat(v) - (Q1_DEG[i] + Q2_DEG[i])) <= 0.01));
lawEq("B2C string == f2(Q1) per field", B2C, Q1_DEG.map((d) => f2(d)).join(";"));
lawEq("B3C string == f2(Q1+Q2) per field", B3C, Q1_DEG.map((d, i) => f2(d + Q2_DEG[i])).join(";"));

/* ---------- the published samples ---------- */
lawEq("one published sample per keyTime", SAMPLES.length, N);
let qOk = true;
let absOk = true;
let beatOk = true;
let tipOk = true;
for (let i = 0; i < N; i++) {
  const s = SAMPLES[i];
  const degs = [Q1_DEG, Q2_DEG, Q3_DEG];
  if (!s.q.every((v, j) => Math.abs(v - rad(degs[j][i])) <= 1e-6)) qOk = false;
  if (Math.abs(s.abs[0] - s.q[0]) > 0.0051
    || Math.abs(s.abs[1] - (s.q[0] + s.q[1])) > 0.0051
    || Math.abs(s.abs[2] - (s.q[0] + s.q[1] + s.q[2])) > 0.0051) absOk = false;
  if (s.beat !== (s.t <= 0.3333 ? 1 : s.t <= 0.6667 ? 2 : 3)) beatOk = false;
  if (s.tipPx !== s.jointsPx[3]) tipOk = false;
}
law("sample.q == the keyed degrees in radians (6-dec published)", qOk);
law("sample.abs == the running sum of q (the absolute link directions, q2 floor)", absOk);
law("sample.beat == the beat at its keyTime", beatOk);
law("sample.tipPx IS jointsPx[3] (the drawn TCP)", tipOk);

/* ---------- screen truth, tier 1: the re-derivation (≤ 0.05 px) ---------- */
const lpx = LINKS_M.map((l) => l * PX_PER_M); /* my own link px — independent of L_PX */
let worstRe = 0;
for (let i = 0; i < N; i++) {
  const q = [rad(Q1_DEG[i]), rad(Q2_DEG[i]), rad(Q3_DEG[i])];
  const sol = fk(q, LINKS_M);
  let w = 0;
  sol.joints.forEach((p, j) => {
    w = Math.max(w,
      Math.abs(BX + p.x * PX_PER_M - SAMPLES[i].jointsPx[j].x),
      Math.abs(BY - p.y * PX_PER_M - SAMPLES[i].jointsPx[j].y));
  });
  worstRe = Math.max(worstRe, w);
  law(`sample t=${KT_LIST[i].toFixed(4)}: all 4 joints re-derive from fk(q, LINKS_M) → (BX + x·PX_PER_M, BY − y·PX_PER_M) within 0.05 px (worst ${w.toFixed(4)})`,
    w <= 0.05);
}
law(`re-derivation worst axis over all 13 samples: ${worstRe.toFixed(4)} px (the published pixels are fk, nothing hand-placed)`,
  worstRe <= 0.05);

/* ---------- screen truth, tier 2: the DRAWN chain over the strings ----------
   What the browser interpolates at every keyed frame: rotate −q1 about
   the base, then −q2/−q3 about the child-g pivots — an independent
   exact-trig accumulation of the J-string angles in SCREEN space
   (y-down). The published px carry the kit's q2 hydration floor
   (0.005 m/axis = 1.025 px at 205 px/m) plus their 2-decimal px
   rounding → the honest per-axis bound is 1.04 px (the module's own
   header documents the 1.45 px distance form of the same floor). */
let worstDrawn = 0;
let worstDrawnT = -1;
for (let i = 0; i < N; i++) {
  const a1 = rad(parseFloat(j1s[i]));
  const a2 = a1 + rad(parseFloat(j2s[i]));
  const a3 = a2 + rad(parseFloat(j3s[i]));
  const x1 = lpx[0] * Math.cos(a1);
  const y1 = lpx[0] * Math.sin(a1);
  const x2 = x1 + lpx[1] * Math.cos(a2);
  const y2 = y1 + lpx[1] * Math.sin(a2);
  const x3 = x2 + lpx[2] * Math.cos(a3);
  const y3 = y2 + lpx[2] * Math.sin(a3);
  const mine = [[x1, y1], [x2, y2], [x3, y3]];
  let w = 0;
  mine.forEach(([x, y], j) => {
    w = Math.max(w,
      Math.abs(BX + x - SAMPLES[i].jointsPx[j + 1].x),
      Math.abs(BY + y - SAMPLES[i].jointsPx[j + 1].y));
  });
  if (w > worstDrawn) { worstDrawn = w; worstDrawnT = KT_LIST[i]; }
  law(`drawn chain over the J strings lands on the published joints at t=${KT_LIST[i].toFixed(4)} (worst ${w.toFixed(3)} px ≤ 1.04 = the q2 hydration floor at 205 px/m)`,
    w <= 1.04);
}
law(`drawn-chain worst axis over all 13 samples: ${worstDrawn.toFixed(3)} px at t=${worstDrawnT} (≤ 1.04 px floor)`,
  worstDrawn <= 1.04);

/* ---------- the stage geometry constants ---------- */
lawEq("LINKS_M == the guided scene's LINKS (ONE arm across both scenes)",
  JSON.stringify(LINKS_M), JSON.stringify(LINKS));
law("L_PX == LINKS_M · PX_PER_M per axis (86.1 / 69.7 / 47.15)",
  L_PX.every((v, i) => near(v, lpx[i], 1e-9)));
law("REACH_PX == Σ L_PX (the TRUE outer reach on stage, 202.95 px)",
  near(REACH_PX, lpx.reduce((a, b) => a + b, 0), 0.01));
const restSol = fk([rad(Q1_REST), 0, 0], LINKS_M);
const toPx = (p) => ({ x: BX + p.x * PX_PER_M, y: BY - p.y * PX_PER_M });
law("ELBOW_REST == the frozen beat-2 pivot fk([15°,0,0]).joints[1] → px",
  near(ELBOW_REST.x, toPx(restSol.joints[1]).x, 0.05) && near(ELBOW_REST.y, toPx(restSol.joints[1]).y, 0.05));
law("WRIST_REST == the frozen beat-3 pivot fk([15°,0,0]).joints[2] → px",
  near(WRIST_REST.x, toPx(restSol.joints[2]).x, 0.05) && near(WRIST_REST.y, toPx(restSol.joints[2]).y, 0.05));

/* ---------- ring, rails, arcs, dashes, trails (rebuilt strings) ---------- */
const myReach = lpx.reduce((a, b) => a + b, 0);
lawEq("RING_D is the upper semicircle at the TRUE reach about the base (SVG sweep 1)",
  RING_D, `M ${f2(BX - myReach)} ${BY} A ${f2(myReach)} ${f2(myReach)} 0 0 1 ${f2(BX + myReach)} ${BY}`);
const ptAt = (c, r, degv) => ({ x: c.x + r * Math.cos(rad(degv)), y: c.y - r * Math.sin(rad(degv)) });
const railD = (c, r, a0, a1) => {
  const p0 = ptAt(c, r, a0);
  const p1 = ptAt(c, r, a1);
  return `M ${f2(p0.x)} ${f2(p0.y)} A ${f2(r)} ${f2(r)} 0 0 0 ${f2(p1.x)} ${f2(p1.y)}`;
};
lawEq("RAIL1 is the tip's beat-1 rail: radius REACH_PX about the base, 15°→165° (SVG sweep 0)",
  RAIL1_D, railD({ x: BX, y: BY }, myReach, Q1_REST, Q1_PEAK));
lawEq("RAIL2 is the beat-2 rail: the (l2+l3) chain about the FROZEN elbow, 15°→110°",
  RAIL2_D, railD(ELBOW_REST, (LINKS_M[1] + LINKS_M[2]) * PX_PER_M, Q1_REST, Q1_REST + Q2_PEAK));
lawEq("RAIL3 is the beat-3 rail: the l3 chain about the FROZEN wrist, 15°→90°",
  RAIL3_D, railD(WRIST_REST, LINKS_M[2] * PX_PER_M, Q1_REST, Q1_REST + Q3_PEAK));
lawEq("ARC_R = [20, 17, 14] px (the per-joint arc radii)", JSON.stringify(ARC_R), JSON.stringify([20, 17, 14]));
const arcD = (r, peakDeg) =>
  `M ${f2(r)} 0 A ${f2(r)} ${f2(r)} 0 0 0 ${f2(r * Math.cos(rad(peakDeg)))} ${f2(-r * Math.sin(rad(peakDeg)))}`;
lawEq("ARC1_D spans local 0 → q1 peak on r=20 (the arc drawn in the BASE frame)", ARC1_D, arcD(20, Q1_PEAK));
lawEq("ARC2_D spans local 0 → q2 peak on r=17 (drawn in link 1's frame)", ARC2_D, arcD(17, Q2_PEAK));
lawEq("ARC3_D spans local 0 → q3 peak on r=14 (drawn in link 2's frame)", ARC3_D, arcD(14, Q3_PEAK));
const dashD = (qs, r, peakDeg) => qs.map((d) => `${f2(r * rad(Math.abs(d)))} ${f2(r * rad(peakDeg))}`).join(";");
lawEq("DASH1 reveals r·|q1| per keyTime (the visible arc IS the current angle)", DASH1, dashD(Q1_DEG, 20, Q1_PEAK));
lawEq("DASH2 reveals r·|q2| per keyTime", DASH2, dashD(Q2_DEG, 17, Q2_PEAK));
lawEq("DASH3 reveals r·|q3| per keyTime", DASH3, dashD(Q3_DEG, 14, Q3_PEAK));
law("no dash field exceeds its gap (the reveal never wraps)",
  [DASH1, DASH2, DASH3].every((str) => str.split(";").every((f) => {
    const [d, g] = f.split(" ").map(Number);
    return d <= g + 1e-9;
  })));
const trailD = (qs, r, restDeg, peakDeg) =>
  qs.map((d) => `${f2(r * rad(Math.max(0, d - restDeg)))} ${f2(r * rad(peakDeg - restDeg))}`).join(";");
lawEq("TRAIL1 dash == REACH_PX·(q1−15) (the trail's leading edge IS the tip on the ring)",
  TRAIL1, trailD(Q1_DEG, myReach, Q1_REST, Q1_PEAK));
lawEq("TRAIL2 dash == (l2+l3)·px·q2 about the frozen elbow", TRAIL2,
  trailD(Q2_DEG, (LINKS_M[1] + LINKS_M[2]) * PX_PER_M, 0, Q2_PEAK));
lawEq("TRAIL3 dash == l3·px·q3 about the frozen wrist", TRAIL3,
  trailD(Q3_DEG, LINKS_M[2] * PX_PER_M, 0, Q3_PEAK));

/* ============================================================
   C. LABEL HYGIENE (bilingual)
   ============================================================ */

/* extract ONLY string literals (comments may legitimately contain
   hyphen-digits, e.g. "(ADR-0015)"); template ${} nesting is not
   needed for these two files */
function stringLiterals(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (c === "/" && src[i + 1] === "*") {
      i += 2;
      while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++;
      i += 2;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      let body = "";
      i++;
      while (i < src.length && src[i] !== c) {
        if (src[i] === "\\") { body += src[i + 1] ?? ""; i += 2; continue; }
        body += src[i];
        i++;
      }
      i++;
      out.push(body);
      continue;
    }
    i++;
  }
  return out;
}
const sceneLabelSrc = readFileSync(join(HERE, "../../src/components/animations/robotics/rb-kinematics-scene-labels.ts"), "utf8");
const loopTextsSrc = readFileSync(join(HERE, "../../src/components/animations/ambient/robotics/rb-kinematics-loop-texts.ts"), "utf8");
const hyphenDigit = (src) => stringLiterals(src).filter((s) => /-\d/.test(s));
lawEq("scene labels: no ASCII hyphen-minus before a digit in ANY string literal (U+2212 law)",
  hyphenDigit(sceneLabelSrc).length, 0);
lawEq("loop texts: no ASCII hyphen-minus before a digit in ANY string literal",
  hyphenDigit(loopTextsSrc).length, 0);
/* measured truth: the label trees carry NO minus glyph at all — every
   negative is rendered at ONE display boundary (the kit's deg/fmtNum),
   which is where the U+2212 law lives (asserted below by behaviour) */
const sceneMinusGlyphs = stringLiterals(sceneLabelSrc).join("").split("").filter((ch) => ch === "-" || ch === "\u2212").length;
lawEq("scene labels carry zero minus glyphs of any kind (negatives render via the formatter)", sceneMinusGlyphs, 0);
const MINUS = String.fromCharCode(0x2212);
const negReadout = sceneDeg(REST_Q[2], "en"); /* REST q3 = −0.66 rad → −38° */
lawEq("the negative sweep readout renders U+2212, never an ASCII hyphen: deg(REST_Q[2]) == −38°",
  negReadout, `${MINUS}38°`);
lawEq("the negative readout in Arabic: deg(REST_Q[2], ar) == −٣٨° (U+2212 + Arabic-Indic digits)",
  sceneDeg(REST_Q[2], "ar"), `${MINUS}\u0663\u0668\u00B0`);
law("fmtNum(−0.42) renders U+2212 and no ASCII hyphen (en + ar)",
  sceneFmtNum(-0.42, "en") === `${MINUS}0.42` && sceneFmtNum(-0.42, "ar") === `${MINUS}\u0660.\u0664\u0662`);
/* the structural mirror: every key in both trees */
const keyMirror = (a, b) => JSON.stringify(Object.keys(a).sort()) === JSON.stringify(Object.keys(b).sort());
law("scene labels: ar and en trees mirror key-for-key",
  keyMirror(RB_KINEMATICS_SCENE_LABELS.ar, RB_KINEMATICS_SCENE_LABELS.en));
law("loop texts: ar and en trees mirror key-for-key",
  keyMirror(RB_KINEMATICS_LOOP_TEXTS.ar, RB_KINEMATICS_LOOP_TEXTS.en));
law("loop ARIA labels: non-empty ar and en strings present",
  typeof RB_KINEMATICS_LOOP_LABELS.ar === "string" && typeof RB_KINEMATICS_LOOP_LABELS.en === "string"
  && RB_KINEMATICS_LOOP_LABELS.ar.length > 0 && RB_KINEMATICS_LOOP_LABELS.en.length > 0);
law("each label tree knows its own language (the formatters depend on it)",
  RB_KINEMATICS_SCENE_LABELS.ar.lang === "ar" && RB_KINEMATICS_SCENE_LABELS.en.lang === "en");

/* ============================================================
   N. PHONE S3 — the «الزوايا تدخل» chip arrow vs the base joint's
      number badge (FL17-r2, ORDERS 06:58 item 2: the arrow tip
      ended ON the badge and hid its digit). The law: the arrow
      stops at the badge rim — tip keeps >= 16 px (the 14 px
      badge circle + 2 px air) from the badge centre at EVERY
      pose of the REST->TARGET sweep, the deep-link pause
      (stepT 0 = REST) included. The badge centre is re-derived
      here from the MOBILE module's own constants + the kit's
      ArmGlyph badge geometry, never from a hand number.
   ============================================================ */
const mobileStepsSrc = readFileSync(join(HERE, "../../src/components/animations/robotics/rb-kinematics-mobile-steps.tsx"), "utf8");
const mobileSceneSrc = readFileSync(join(HERE, "../../src/components/animations/robotics/rb-kinematics-scene-mobile.tsx"), "utf8");
const arrowLineM = mobileStepsSrc.match(
  /<Chip x=\{108\} y=\{190\} label=\{L\.anglesIn\}[\s\S]*?<line x1=\{148\} y1=\{205\} x2=\{([\d.]+)\} y2=\{([\d.]+)\}/
);
law("phone s3: the anglesIn chip (x 108 y 190) is followed by the arrow line (x1 148 y1 205) with a numeric tip", !!arrowLineM);
const arrowHeadM = arrowLineM ? mobileStepsSrc.slice(arrowLineM.index).match(/<path d="M ([\d.]+) ([\d.]+)/) : null;
law("phone s3: the arrowhead path sits right after the line and its M point is the tip", !!arrowHeadM);
const mAreaY = Number(mobileSceneSrc.match(/const M_AREA_Y = (\d+)/)[1]);
const mAreaH = Number(mobileSceneSrc.match(/const M_AREA_H = (\d+)/)[1]);
const mMargin = Number(mobileSceneSrc.match(/const MARGIN = ([\d.]+)/)[1]);
const mPad = Number(mobileSceneSrc.match(/fitView\(M_BOUNDS, 390, M_AREA_H, (\d+)\)/)[1]);
const mFit = fitView(
  { minX: -REACH.outer - mMargin, minY: -REACH.outer - mMargin, maxX: REACH.outer + mMargin, maxY: REACH.outer + mMargin },
  390, mAreaH, mPad,
);
/* ArmGlyph badge geometry (rb-kit): joint circle r = max(6.5, w*0.62)
   with w = max(7, 0.14*l*px); the badge circle (r 14) rides at dist
   r+18 on the UP-half perpendicular to link 1, pol() carries the y-flip */
const mW0 = Math.max(7, 0.14 * LINKS[0] * mFit.pxPerM);
const mBadgeDist = Math.max(6.5, mW0 * 0.62) + 18;
const BADGE_RIM_PX = 16; /* the 14 px badge circle + 2 px of air */
const s3TipWorst = (tipX, tipY) => {
  let worst = Infinity;
  for (let i = 0; i <= 24; i++) {
    const abs0 = fk(poseAt(i / 24), LINKS).abs[0];
    const dir = abs0 < Math.PI / 2 ? abs0 + Math.PI / 2 : abs0 - Math.PI / 2;
    const bx = mFit.origin.x + mBadgeDist * Math.cos(dir); /* world (0,0) is the MVIEW origin */
    const by = mFit.origin.y + mAreaY - mBadgeDist * Math.sin(dir);
    worst = Math.min(worst, Math.hypot(tipX - bx, tipY - by));
  }
  return worst;
};
const s3LineWorst = s3TipWorst(Number(arrowLineM[1]), Number(arrowLineM[2]));
const s3HeadWorst = s3TipWorst(Number(arrowHeadM[1]), Number(arrowHeadM[2]));
law(`phone s3: the arrow LINE tip keeps >= ${BADGE_RIM_PX} px from the badge centre across the whole REST->TARGET sweep (worst ${s3LineWorst.toFixed(1)} px)`, s3LineWorst >= BADGE_RIM_PX);
law(`phone s3: the arrowHEAD tip keeps >= ${BADGE_RIM_PX} px from the badge centre across the whole sweep (worst ${s3HeadWorst.toFixed(1)} px)`, s3HeadWorst >= BADGE_RIM_PX);


/* ============================================================
   O. PHONE CARDS — every step card clears the DWG plate (ORDERS
      10:17 item 3 for the DOF card + ORDERS 15:03 fleet lift:
      the s1–s4 cards shared the SAME 0 px touch — the shared
      Panel bottom sat ON the plate top). The law has two halves:
      (a) EVERY MStep* card's bottom keeps >= PLATE_AIR px above
      the plate's top edge; (b) each touched card's DEEPEST drawn
      element keeps >= CONTENT_AIR px inside the card's bottom
      border (a lift must not create a new touch). Every number
      is derived from source: the shared Panel rect's authored
      top y and height=h (rb-kinematics-scene-mobile), each
      step's own <Panel h={…}> in rb-kinematics-mobile-steps,
      the phone Scene h declared on the 390 branch, the
      BlueprintFrame plate rule (plate box top = h minus 44, in
      stage.tsx), the Lbl middle-baseline half-em box, and the
      Chip h/2 rect — never a hand-measured pixel.
      PLATE_AIR = 4 px and CONTENT_AIR = 4 px (the L77 S5
      plate-air precedent: GREEN >= 4 px per cell).
   ============================================================ */
const stageFrameSrc = readFileSync(join(HERE, "../../src/components/animations/stage.tsx"), "utf8");
const sceneRootSrc = readFileSync(join(HERE, "../../src/components/animations/robotics/rb-kinematics-scene.tsx"), "utf8");
const mPanelRect = mobileSceneSrc.match(/<rect x=\{16\} y=\{(\d+)\} width=\{358\} height=\{h\}/);
law("phone: the shared Panel rect is authored at one fixed top y with height h", !!mPanelRect);
const mPanelTop = mPanelRect ? Number(mPanelRect[1]) : NaN;
const mSceneHMatch = sceneRootSrc.match(/dwg="DWG RBT-07 \u00b7 DOF FK" accentVar=\{ACC\} w=\{390\} h=\{(\d+)\}/);
law("phone: the rb-kinematics Scene declares its phone height on the 390 branch", !!mSceneHMatch);
const mSceneH = mSceneHMatch ? Number(mSceneHMatch[1]) : NaN;
const plateRule = stageFrameSrc.match(/const tbY = h - (\d+);/);
law("stage: the plate box top is derived as the scene height minus 44 (BlueprintFrame rule)", !!plateRule && plateRule[1] === "44");
const PLATE_TOP = mSceneH - 44;
const PLATE_AIR = 4;
const CONTENT_AIR = 4;
const fnBody = (name) => mobileStepsSrc.slice(mobileStepsSrc.indexOf(`export function ${name}`));
const panelHOf = (name) => {
  const m = fnBody(name).match(/<Panel h=\{(\d+)\}/);
  return m ? Number(m[1]) : NaN;
};
const CARD_TOP = mPanelTop;
for (const name of ["MStepMeet", "MStepDof", "MStepFk", "MStepChain", "MStepWorkspace", "MStepWhy"]) {
  const h = panelHOf(name);
  const bottom = CARD_TOP + h;
  const gap = PLATE_TOP - bottom;
  law(`phone ${name}: card bottom (y ${CARD_TOP} + h ${h} = ${bottom}) keeps >= ${PLATE_AIR} px of air above the plate top (y ${PLATE_TOP}); gap ${gap} px`,
    Number.isFinite(gap) && gap >= PLATE_AIR);
}
/* (b) the deepest drawn element per touched card, parsed from that
   function's own source: Lbl boxes extend half an em below y
   (dominantBaseline middle), Chip rects extend h/2 below y. */
const HALF_EM = (u) => u / 2;
const deepestOf = (name, re, label, extend) => {
  const m = fnBody(name).match(re);
  law(`phone ${name}: the deepest card element ${label} is parseable (per-card content clearance)`, !!m);
  if (!m) return NaN;
  const y = Number(m[1]);
  return y + extend;
};
const s1Deep = deepestOf("MStepMeet", /<DotRow y=\{(\d+)\} label=\{`l1 =/, "the l1 DotRow", HALF_EM(16));
const s2Deep = deepestOf("MStepDof", /<Lbl x=\{195\} y=\{(\d+)\} size=\{16\} fill=\{AMBER\}/, "the oneArc Lbl", HALF_EM(16));
const s3Deep = deepestOf("MStepFk", /<Lbl x=\{195\} y=\{(\d+)\} size=\{16\} fill="var\(--ink-2\)">\{L\.oneAnswer\}/, "the oneAnswer Lbl", HALF_EM(16));
const s4Deep = deepestOf("MStepChain", /<Chip x=\{183\} y=\{(\d+)\} label=\{L\.chainDone\}/, "the chainDone Chip", 24 / 2);
const s6Deep = deepestOf("MStepWhy", /<Chip x=\{(\d+)\} y=\{(\d+)\} label=\{L\.verdict\}/, "the verdict Chip", 26 / 2);
for (const [name, deep, h] of [["MStepMeet", s1Deep, panelHOf("MStepMeet")], ["MStepDof", s2Deep, panelHOf("MStepDof")], ["MStepFk", s3Deep, panelHOf("MStepFk")], ["MStepChain", s4Deep, panelHOf("MStepChain")], ["MStepWhy", s6Deep, panelHOf("MStepWhy")]]) {
  const bottom = CARD_TOP + h;
  const air = bottom - deep;
  law(`phone ${name}: the deepest card element sits >= ${CONTENT_AIR} px inside the card's bottom border (y ${CARD_TOP} + h ${h}); air ${air} px`,
    Number.isFinite(air) && air >= CONTENT_AIR);
}
/* (c) the verdict pair: the chip's measured width is runtime truth, so
   the width is PINNED with w={…} (>= the widest locale's text pill) and
   the check must keep >= PAIR_AIR px from the chip's right rim, both
   locales, one geometry (ORDERS 15:03: the EN rim touched the check).
   Check geometry: circle r 11 scaled by size/18 (marks.tsx). */
const PAIR_AIR = 4;
const CARD_RIGHT = 374;
const CARD_INNER = 16;
const verdictChipM = fnBody("MStepWhy").match(/<Chip x=\{(\d+)\} y=\{\d+\} label=\{L\.verdict\} color=\{GREEN\} fontSize=\{16\} h=\{26\}(?: w=\{(\d+)\})? \/>/);
law("phone s6: the verdict Chip pins its width with w={…} (one geometry, no runtime surprise)", !!verdictChipM && verdictChipM[2] != null);
const vChipX = verdictChipM ? Number(verdictChipM[1]) : NaN;
const vChipW = verdictChipM ? Number(verdictChipM[2]) : NaN;
const vCheckM = fnBody("MStepWhy").match(/<Check x=\{(\d+)\} y=\{596\} size=\{(\d+)\} color=\{GREEN\} \/>/);
law("phone s6: the verdict Check is parseable with its size", !!vCheckM);
const vCheckX = vCheckM ? Number(vCheckM[1]) : NaN;
const vCheckR = vCheckM ? (11 * Number(vCheckM[2])) / 18 : NaN;
const pairGap = vCheckX - vCheckR - (vChipX + vChipW / 2);
law(`phone s6: the check's left rim (x ${vCheckX} − r ${vCheckR.toFixed(2)}) keeps >= ${PAIR_AIR} px from the chip's right rim (x ${vChipX} + w/2 ${vChipW / 2}); gap ${pairGap.toFixed(2)} px`,
  Number.isFinite(pairGap) && pairGap >= PAIR_AIR);
const vRightRim = vCheckX + vCheckR;
law(`phone s6: the check's right rim (${vRightRim.toFixed(2)}) stays >= ${CARD_INNER} px inside the card's right edge (${CARD_RIGHT})`,
  Number.isFinite(vRightRim) && CARD_RIGHT - vRightRim >= CARD_INNER);
const vLeftRim = vChipX - vChipW / 2;
law(`phone s6: the chip's left rim (${vLeftRim.toFixed(2)}) stays >= ${CARD_INNER} px inside the card's left edge (${CARD_TOP * 0 + 16})`,
  Number.isFinite(vLeftRim) && vLeftRim - 16 >= CARD_INNER);
/* (c2) the SAME pair law for the s4 chainDone chip (ORDERS 15:03 class:
   the EN pill "three terms, one certain position" measured 237.4 u and its
   rim reached the check). One geometry, w pinned >= the widest locale. */
const chainChipM = fnBody("MStepChain").match(/<Chip x=\{(\d+)\} y=\{\d+\} label=\{L\.chainDone\} color=\{GREEN\} fontSize=\{16\} h=\{24\}(?: w=\{(\d+)\})? \/>/);
law("phone s4: the chainDone Chip pins its width with w={…} (same pair law as the verdict)", !!chainChipM && chainChipM[2] != null);
const cChipX = chainChipM ? Number(chainChipM[1]) : NaN;
const cChipW = chainChipM ? Number(chainChipM[2]) : NaN;
const cCheckM = fnBody("MStepChain").match(/<Check x=\{(\d+)\} y=\{608\} size=\{(\d+)\} color=\{GREEN\} \/>/);
law("phone s4: the chainDone Check is parseable with its size", !!cCheckM);
const cCheckX = cCheckM ? Number(cCheckM[1]) : NaN;
const cCheckR = cCheckM ? (11 * Number(cCheckM[2])) / 18 : NaN;
const cPairGap = cCheckX - cCheckR - (cChipX + cChipW / 2);
law(`phone s4: the check's left rim (x ${cCheckX} − r ${cCheckR.toFixed(2)}) keeps >= ${PAIR_AIR} px from the chip's right rim (x ${cChipX} + w/2 ${cChipW / 2}); gap ${cPairGap.toFixed(2)} px`,
  Number.isFinite(cPairGap) && cPairGap >= PAIR_AIR);
const cRightRim = cCheckX + cCheckR;
law(`phone s4: the check's right rim (${cRightRim.toFixed(2)}) stays >= ${CARD_INNER} px inside the card's right edge (${CARD_RIGHT})`,
  Number.isFinite(cRightRim) && CARD_RIGHT - cRightRim >= CARD_INNER);
const cLeftRim = cChipX - cChipW / 2;
law(`phone s4: the chip's left rim (${cLeftRim.toFixed(2)}) stays >= ${CARD_INNER} px inside the card's left edge (16)`,
  Number.isFinite(cLeftRim) && cLeftRim - 16 >= CARD_INNER);

/* ---------- the verdict ---------- */
const fails = failures();
console.log(fails === 0 ? `${total} assertions green` : `${total} assertions, ${fails} FAILED`);
process.exit(fails === 0 ? 0 : 1);
