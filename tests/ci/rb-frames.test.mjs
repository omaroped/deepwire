/*
 * RB-FRAMES — the D8 rebuild laws as a test (Director §5 rb-frames
 * rebuild + R4/R5, the accepted D5 pattern: one clock per loop,
 * geometry laws pinned in CI, labels bilingual-hygienic).
 *
 *   Run: bun tests/ci/rb-frames.test.mjs   (bun imports TS natively)
 *
 * One rover — camera mast T_BASE_CAMERA (0.18, +0.10, 0°) — two truth
 * surfaces:
 *
 *   A. GUIDED SCENE (rb-frames-poses.ts): the SE2 algebra is pinned
 *      against an INDEPENDENT hand recomputation (own naive
 *      compose/inverse, no shared code, no rounding) — identity,
 *      associativity, the expressIn ∘ compose round trip over the
 *      room corners + P, the CHAIN law (worldCam == hand
 *      compose of the published base with the mount; baseCamera ==
 *      bolt + live pan), the BALL chain (D8: worldBase · baseCamera ·
 *      cameraBall == worldBall, whose translation IS P — the chain
 *      closes on the ball), pInWorld frozen exactly, pInCam/pInBase ==
 *      hand inverses of the PUBLISHED frames; room/walls/paths/
 *      bounds geometry; the shared rb-kit surface (makeView y-flip,
 *      fitView derivation, fmtLen/fmtAngle U+2212 law, FRAME_COLORS
 *      tokens).
 *   B. AMBIENT LOOP (rb-frames-loop-samples.ts): the CLOSED lap —
 *      position seam exact on the 2-dec px grid, heading exactly one
 *      full +2π unwrapped turn; the SMIL strings ARE the screen
 *      mapping f2(BX + x·95, BY − y·95) and the y-down sign law
 *      (ROT == f2(−th), CROT == f2(+th)); ROVER_PX/CAM_PX re-derive
 *      from the world compose inside 0.05 px; the four riding-chip
 *      takeovers are honest keyed recomputations of expressIn(base
 *      at the takeover keyTime, P) — and, ONE-PLANT (D8), of the
 *      POSES module's expressIn with THE shared P (the loop's P IS
 *      the poses module's P_WORLD object, re-exported: identity of
 *      source, asserted as ===) — while the world chip's P never
 *      moves (grepped in the loop tsx, the DUR-lockstep pattern);
 *      the documented fill metric (285 px = 59.4 % ≥ 55 % of the
 *      480 px stage).
 *   C. LABELS: rb-frames-scene-labels.ts + rb-frames-loop-texts.ts —
 *      no ASCII hyphen-minus before a digit in any string literal
 *      (measured: zero hyphen glyphs of ANY kind); ar/en key trees
 *      mirror; the Latin math tokens (chainEq, R · t) are
 *      language-neutral; each tree knows its own language.
 *   D. FRAME-NAMING LAW (D8 reopen, ORDERS 07:34): every rb-frames
 *      source file — scene, kit, poses, panels, loop, labels, the
 *      content record, the generated record and the courses YAML
 *      sources — names ONLY frames that are nodes of the tree
 *      world→base→camera→ball: every Latin T-token's components are
 *      tree nodes, every AxisTriad identity is a tree node, and the
 *      legacy tool frame appears NOWHERE (no T_*_tool token, no
 *      T_BASE_TOOL/baseTool/worldTool/nTool/toolInWorld/TOOL_RED
 *      identifier, no "tool" word and no «الأداة» in any source —
 *      the equation, the readout row and the lesson text all speak
 *      the ball chain).
 *
 * Measured floors (worst deviations at writing time):
 *   - chain recomposition vs the hand SE2: worst 0.0050 m/axis (the
 *     q2 hydration floor itself; a wrong frame misses by O(0.1 m));
 *   - expressIn → hand-inverse round trip worst 0.0066 m (floor
 *     0.01 = one q2 rounding carried through the rotation);
 *   - module expressW ∘ expressIn worst 0.0100 m (honest two-rounding
 *     floor 0.0121; expressIn ∘ expressW measured 0);
 *   - associativity of the composed chain (base · camera · ball) worst
 *     0.0100 m/axis = one q2 grid step: the two association paths q2
 *     their INTERMEDIATES independently, so 1e-9 is unreachable once
 *     compose quantizes — the grid law is the meaningful truth, see
 *     the header note;
 *   - the BALL chain (D8): hand fold vs the published worldBall worst
 *     0.0074 m ≤ 0.0121 (two independent q2 roundings); worldBall's
 *     translation vs P and expressIn(worldBall, P) both measured 0 at
 *     every sample (the floor stays the honest two-q2 0.0121);
 *   - pInCam vs the hand inverse of the RAW composed worldCam (the
 *     chain carries the composition unrounded; only published fields
 *     quantize — ORDERS 08:19): worst 0.0050 m (one q2 rounding, floor
 *     0.0051); pInBase vs the hand inverse of the PUBLISHED worldBase
 *     (baseAt quantizes its own output): same floor;
 *   - screen truth: ROVER_PX worst 0.0000 px, CAM_PX worst 0.0048 px
 *     (floor 0.05 px);
 *   - riding-chip takeovers vs hand expressIn: worst 0.0000027 m; and
 *     vs the POSES module's expressIn with THE shared P: exactly 0
 *     (ONE-PLANT: same code, same inputs, same doubles);
 *   - lap seam: one full +2π turn measured 6.283188 rad (the 6-dec
 *     unwrap accumulation drifts 2.7e-6 from 2π; floor 1e-3).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  fitView, makeView, q2, fmtLen, fmtAngle,
} from "../../src/components/animations/robotics/rb-kit/units.ts";
import { FRAME_COLORS } from "../../src/components/animations/robotics/rb-kit/frames.tsx";
import {
  DEG, rad, compose, expressIn, expressW, ROOM, ROOM_WALLS, P_WORLD,
  PATH_A, PATH_B, HEADING, DRIVE_PATH, WORLD_BOUNDS,
  T_BASE_CAMERA, MAST_LEN, PAN_REST, PAN_FROM, PAN_TO, panAt, baseAt,
  chainFrom, chainAt, pInWorld, pInCam, pInBase,
} from "../../src/components/animations/robotics/rb-frames-poses.ts";
import {
  DUR, BX, BY, PX_PER_M, KT_LIST, N, KT, X_M, Y_M, TH_RAD, SEAM_TURN,
  POS, ROT, CROT, ROVER_PX, CAM_LOCAL, CAM_PX, BASE_POSE, P_IN_BASE,
  CHIP_TAKEOVER, CHIP_KEYS, P_IN_BASE_CHIP, CAPS, P_PX, START_PX,
  LAP, LAP_RX, LAP_RY, LAP_D, ROOM_PX, STAGE_W, PATH_SPAN_PX,
  P_WORLD as LOOP_P, CAM_MOUNT, ROOM as LOOP_ROOM,
  expressIn as loopExpressIn,
} from "../../src/components/animations/ambient/robotics/rb-frames-loop-samples.ts";
import { RB_FRAMES_SCENE_LABELS } from "../../src/components/animations/robotics/rb-frames-scene-labels.ts";
import {
  RB_FRAMES_LOOP_TEXTS, RB_FRAMES_LOOP_LABELS,
} from "../../src/components/animations/ambient/robotics/rb-frames-loop-texts.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const near = (a, b, eps) => Math.abs(a - b) <= eps;
const f2 = (n) => n.toFixed(2);
/* assertion counter for the closing "N assertions green" line */
let total = 0;
const law = (name, cond) => { total++; return ok(name, cond); };
const lawEq = (name, got, want) => { total++; return strictEq(name, got, want); };

/* the INDEPENDENT degree boundary — the poses module's rad() is
   deliberately NOT used for expected values */
const RAD = (d) => (d * Math.PI) / 180;

/* the q2 hydration floor: every trig-derived coordinate/angle carries
   2 decimals, so an independent recomputation may differ by 0.005 per
   component (a wrong frame or axis misses by O(0.1 m) — twentyfold
   beyond this floor) */
const Q2_M = 0.005;
/* one q2 rounding carried through a rotation/inverse readout: the
   published frame is used as-is, only the readout is quantized */
const Q2_READ = 0.0051;
/* two independent q2 roundings (a quantized intermediate feeds a
   second trig product that is quantized again): 0.005·√2 + 0.005 */
const Q2_TWO = 0.0121;

/* naive exact-trig SE2 toolkit — no shared code, no rounding anywhere:
   the rb-frames algebra rebuilt from scratch (the rb-kit D2 pattern).
   compose: t = t_a + R(th_a)·t_b, th = th_a + th_b (y-up, CCW).
   inverse read: p' = R(th)ᵀ·(p − t) — what a coordinate chip shows. */
function handCompose(a, b) {
  const c = Math.cos(a.th);
  const s = Math.sin(a.th);
  return {
    x: a.x + b.x * c - b.y * s,
    y: a.y + b.x * s + b.y * c,
    th: a.th + b.th,
  };
}
function handInv(T, p) {
  const dx = p.x - T.x;
  const dy = p.y - T.y;
  const c = Math.cos(T.th);
  const s = Math.sin(T.th);
  return { x: dx * c + dy * s, y: -dx * s + dy * c };
}

/* the ~9 chain samples across the scene's step plan: drive start /
   mid / end, the tree-diagram hold at B, and the rotate step's pan */
const CHAIN_SAMPLES = [
  [0, 0], [0, 0.35], [0, 1], [1, 0.5], [2, 0.4],
  [3, 0], [3, 0.4], [3, 0.75], [3, 1],
];

/* ============================================================
   A. POSES MODULE — the guided scene truth
   ============================================================ */

/* ---------- the shared rb-kit surface the scene renders with ---------- */
lawEq("DEG is the single deg↔rad boundary: 180/π", DEG, 180 / Math.PI);
for (const d of [12, 15, 38, 55, 90]) {
  lawEq(`rad(${d}) == q2(d/DEG) — the hydration law starts at the authoring`, rad(d), q2(RAD(d)));
}
lawEq("FRAME_COLORS is the ONE frame code (R5): world amber · base robotics · camera violet — the legacy tool pair is PURGED (D8: every frame is a tree node)",
  JSON.stringify(FRAME_COLORS),
  JSON.stringify({
    world: "var(--net-amber)",
    base: "var(--mod-robotics)",
    camera: "var(--net-violet)",
  }));
const kitView = makeView({ x: BX, y: BY }, PX_PER_M);
law("makeView's toScreen IS the documented y-flip affine (origin + x·s, origin − y·s) to the q2 px floor on 4 probes",
  [{ x: 0, y: 0 }, LOOP_P, { x: LOOP_ROOM.x1, y: LOOP_ROOM.y1 }, { x: 1.8, y: 0.92 }].every((p) => {
    const s = kitView.toScreen(p);
    return Math.abs(s.x - (BX + p.x * PX_PER_M)) <= Q2_M + 1e-9
      && Math.abs(s.y - (BY - p.y * PX_PER_M)) <= Q2_M + 1e-9;
  }));
law("makeView round-trips: toWorld(toScreen(p)) == p within 0.01 m on the same probes",
  [{ x: 0, y: 0 }, LOOP_P, { x: LOOP_ROOM.x1, y: LOOP_ROOM.y1 }, { x: 1.8, y: 0.92 }].every((p) => {
    const w = kitView.toWorld(kitView.toScreen(p));
    return Math.abs(w.x - p.x) <= 0.01 && Math.abs(w.y - p.y) <= 0.01;
  }));
const rebuiltFit = fitView(WORLD_BOUNDS, 960, 356, 28);
const fitScale = q2(Math.min(
  (960 - 2 * 28) / (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX),
  (356 - 2 * 28) / (WORLD_BOUNDS.maxY - WORLD_BOUNDS.minY),
));
lawEq("fitView scale is the largest px/m fitting the bounds with the pad (D2b: exact hand arithmetic)",
  rebuiltFit.pxPerM, fitScale);
lawEq("fitView origin lands the bounds centre at the cell centre (exact hand arithmetic)",
  JSON.stringify(rebuiltFit.origin),
  JSON.stringify({
    x: q2(480 - ((WORLD_BOUNDS.minX + WORLD_BOUNDS.maxX) / 2) * fitScale),
    y: q2(178 + ((WORLD_BOUNDS.minY + WORLD_BOUNDS.maxY) / 2) * fitScale),
  }));
lawEq("fmtLen renders sub-metre lengths in centimetres (en): the mast run reads 21 cm", fmtLen(MAST_LEN, "en"), "21 cm");
lawEq("fmtLen in AR: Arabic-Indic digits + the Arabic unit word", fmtLen(MAST_LEN, "ar"), "\u0662\u0661 \u0633\u0645");
const MINUS = String.fromCharCode(0x2212);
lawEq("fmtAngle renders U+2212 for negatives, never an ASCII hyphen: fmtAngle(−0.5) == −29°", fmtAngle(-0.5, "en"), `${MINUS}29\u00B0`);
lawEq("the negative readout in AR: U+2212 + Arabic-Indic digits", fmtAngle(-0.5, "ar"), `${MINUS}\u0662\u0669\u00B0`);

/* ---------- the mounts: frame geometry bolted ON the rover ---------- */
lawEq("T_BASE_CAMERA == (0.18, +0.10, 0) exactly (the front-left mast; mount yaw zero — the PAN is the live yaw)",
  JSON.stringify(T_BASE_CAMERA), JSON.stringify({ x: 0.18, y: 0.1, th: 0 }));
lawEq("MAST_LEN == 0.21 m (the q2'd |t| of the camera mount)", MAST_LEN, 0.21);
law(`MAST_LEN == |t(T_BASE_CAMERA)| within the q2 floor (measured ${MAST_LEN})`,
  near(MAST_LEN, Math.hypot(T_BASE_CAMERA.x, T_BASE_CAMERA.y), Q2_M));
law(`PAN_REST == 12° within the q2 floor (measured ${PAN_REST})`, near(PAN_REST, RAD(12), Q2_M));
law(`PAN_FROM == 15° within the q2 floor (measured ${PAN_FROM})`, near(PAN_FROM, RAD(15), Q2_M));
law(`PAN_TO == 55° within the q2 floor (measured ${PAN_TO})`, near(PAN_TO, RAD(55), Q2_M));
law("the pan story orders: REST (12°) < FROM (15°) < TO (55°) — the rotate step sweeps 40° across P's bearing",
  PAN_REST < PAN_FROM && PAN_FROM < PAN_TO);
law(`HEADING == the drive line's direction atan2(B−A) within the q2 floor (measured ${HEADING})`,
  near(HEADING, Math.atan2(PATH_B.y - PATH_A.y, PATH_B.x - PATH_A.x), Q2_M));
law("every authored metre is finite (mount, P, path ends, drive, mast)",
  [T_BASE_CAMERA.x, T_BASE_CAMERA.y,
    MAST_LEN, P_WORLD.x, P_WORLD.y, PATH_A.x, PATH_A.y, PATH_B.x, PATH_B.y,
    ...DRIVE_PATH.map((p) => p.x), ...DRIVE_PATH.map((p) => p.y)].every(Number.isFinite));

/* ---------- SE2 algebra (the chaining equation's rules) ---------- */
const ID = { x: 0, y: 0, th: 0 };
let worstIdL = 0;
let worstIdR = 0;
for (const T of [T_BASE_CAMERA, baseAt(0, 0.3), baseAt(3, 0.9)]) {
  const l = compose(T, ID);
  const r = compose(ID, T);
  worstIdL = Math.max(worstIdL, Math.abs(l.x - T.x), Math.abs(l.y - T.y), Math.abs(l.th - T.th));
  worstIdR = Math.max(worstIdR, Math.abs(r.x - T.x), Math.abs(r.y - T.y), Math.abs(r.th - T.th));
}
law(`compose identity (right): compose(T, I) == T within 1e-9 on 3 authored frames (worst ${worstIdL.toExponential(1)})`,
  worstIdL <= 1e-9);
law(`compose identity (left): compose(I, T) == T within 1e-9 (worst ${worstIdR.toExponential(1)})`,
  worstIdR <= 1e-9);
let worstAssoc = 0;
for (const [s, t] of CHAIN_SAMPLES) {
  const ch = chainAt(s, t);
  const l = compose(compose(ch.worldBase, ch.baseCamera), ch.cameraBall);
  const r = compose(ch.worldBase, compose(ch.baseCamera, ch.cameraBall));
  worstAssoc = Math.max(worstAssoc, Math.abs(l.x - r.x), Math.abs(l.y - r.y), Math.abs(l.th - r.th));
}
law(`associativity of the composed chain (base · camera · ball) holds on the q2 grid: worst ${worstAssoc.toFixed(5)} ≤ 0.01 m/axis`
  + " (each association path q2-rounds its intermediate once; 1e-9 is unreachable with the hydration law — header note)",
  worstAssoc <= 0.01 + 1e-9);

/* ---------- expressIn ∘ compose round trip ---------- */
const TRIP_POINTS = [
  P_WORLD, { x: ROOM.x0, y: ROOM.y0 }, { x: ROOM.x1, y: ROOM.y0 },
  { x: ROOM.x1, y: ROOM.y1 }, { x: ROOM.x0, y: ROOM.y1 },
  PATH_A, PATH_B, { x: 1.8, y: 0.95 }, { x: 1.8, y: 1.4 },
];
const TRIP_NAMES = ["P", "corner (0, 0)", "corner (3.6, 0)", "corner (3.6, 1.9)", "corner (0, 1.9)",
  "PATH_A", "PATH_B", "room centre", "mid-room"];
const tripFrame1 = compose(baseAt(1, 0.5), T_BASE_CAMERA);
let worstTrip1 = 0;
TRIP_POINTS.forEach((p, i) => {
  const back = handCompose({ x: tripFrame1.x, y: tripFrame1.y, th: tripFrame1.th }, expressIn(tripFrame1, p));
  const d = Math.max(Math.abs(back.x - p.x), Math.abs(back.y - p.y));
  worstTrip1 = Math.max(worstTrip1, d);
  law(`round trip ${TRIP_NAMES[i]}: expressIn(compose(base, T_BASE_CAMERA), p) → hand inverse → p within 0.01 m (worst ${d.toFixed(5)})`,
    d <= 0.01);
});
const chainMid = chainAt(3, 0.6);
const tripFrame2 = compose(chainMid.worldBase, chainMid.baseCamera);
let worstTrip2 = 0;
for (const p of TRIP_POINTS) {
  const back = handCompose({ x: tripFrame2.x, y: tripFrame2.y, th: tripFrame2.th }, expressIn(tripFrame2, p));
  worstTrip2 = Math.max(worstTrip2, Math.abs(back.x - p.x), Math.abs(back.y - p.y));
}
law(`round trip through the PANNED camera (base ∘ baseCamera, step 3 @ t=0.6): hand inverse worst ${worstTrip2.toFixed(5)} m over the 9 points (≤ 0.01)`,
  worstTrip2 <= 0.01);
let worstFw = 0;
let worstBk = 0;
for (const T of [tripFrame1, tripFrame2]) {
  for (const p of TRIP_POINTS) {
    const q = expressIn(T, p);
    const fw = expressW(T, q);
    worstFw = Math.max(worstFw, Math.abs(fw.x - p.x), Math.abs(fw.y - p.y));
    const bk = expressIn(T, expressW(T, q));
    worstBk = Math.max(worstBk, Math.abs(bk.x - q.x), Math.abs(bk.y - q.y));
  }
}
law(`expressW ∘ expressIn == identity on both composed frames (worst ${worstFw.toFixed(5)} m ≤ ${Q2_TWO} = the two-q2-rounding floor)`,
  worstFw <= Q2_TWO + 1e-9);
law(`expressIn ∘ expressW == identity on both composed frames (worst ${worstBk.toFixed(5)} m ≤ ${Q2_TWO})`,
  worstBk <= Q2_TWO + 1e-9);
const mirrorProbes = [
  [BASE_POSE[0], LOOP_P], [BASE_POSE[8], LOOP_P], [BASE_POSE[12], LOOP_P],
  [{ x: 0.5, y: 0.5, th: 0.66 }, { x: 1, y: 1 }],
  [chainMid.worldCam, P_WORLD],
];
law("the loop's expressIn is the poses expressIn verbatim (the mirrored inverse read) on 5 probes",
  mirrorProbes.every(([T, p]) => {
    const a = loopExpressIn(T, p);
    const b = expressIn(T, p);
    return a.x === b.x && a.y === b.y;
  }));

/* ---------- the world: room, walls, paths, bounds ---------- */
lawEq("the room is 3.6 × 1.9 m at the origin (metres, y-up)",
  JSON.stringify(ROOM), JSON.stringify({ x0: 0, y0: 0, x1: 3.6, y1: 1.9 }));
law("ROOM_WALLS form a closed 4-wall chain: each wall ends where the next begins, back to the first corner",
  ROOM_WALLS.length === 4
  && ROOM_WALLS.every((w, i) => {
    const nx = ROOM_WALLS[(i + 1) % 4];
    return w.b.x === nx.a.x && w.b.y === nx.a.y;
  }));
law("the hatch law: the room centre is strictly on the LEFT of every wall a→b (hatch ticks land on the RIGHT = outside)",
  ROOM_WALLS.every((w) => {
    const cross = (w.b.x - w.a.x) * ((ROOM.y0 + ROOM.y1) / 2 - w.a.y)
      - (w.b.y - w.a.y) * ((ROOM.x0 + ROOM.x1) / 2 - w.a.x);
    return cross > 0;
  }));
law(`P_WORLD (${P_WORLD.x}, ${P_WORLD.y}) sits strictly inside the room (the ONE point never leaves)`,
  P_WORLD.x > ROOM.x0 && P_WORLD.x < ROOM.x1 && P_WORLD.y > ROOM.y0 && P_WORLD.y < ROOM.y1);
law("PATH_A and PATH_B sit strictly inside the room",
  [PATH_A, PATH_B].every((p) => p.x > ROOM.x0 && p.x < ROOM.x1 && p.y > ROOM.y0 && p.y < ROOM.y1));
lawEq("DRIVE_PATH samples the drive line at 25 world-metre points", DRIVE_PATH.length, 25);
lawEq("DRIVE_PATH lands exactly on its anchors: [0] == PATH_A, [24] == PATH_B",
  JSON.stringify([DRIVE_PATH[0], DRIVE_PATH[24]]), JSON.stringify([PATH_A, PATH_B]));
let worstDrive = 0;
for (let i = 0; i < DRIVE_PATH.length; i++) {
  const t = i / 24;
  worstDrive = Math.max(
    worstDrive,
    Math.abs(DRIVE_PATH[i].x - q2(PATH_A.x + (PATH_B.x - PATH_A.x) * t)),
    Math.abs(DRIVE_PATH[i].y - q2(PATH_A.y + (PATH_B.y - PATH_A.y) * t)),
  );
}
law(`every DRIVE_PATH waypoint == the A→B lerp within the q2 floor (worst ${worstDrive.toFixed(5)} m)`,
  worstDrive <= Q2_M + 1e-9);
law("every DRIVE_PATH waypoint sits strictly inside the room",
  DRIVE_PATH.every((p) => p.x > ROOM.x0 && p.x < ROOM.x1 && p.y > ROOM.y0 && p.y < ROOM.y1));
lawEq("WORLD_BOUNDS == the room + the documented label margins (0.25 m sides, 0.35 m above — the equation band)",
  JSON.stringify(WORLD_BOUNDS),
  JSON.stringify({ minX: ROOM.x0 - 0.25, minY: ROOM.y0 - 0.25, maxX: ROOM.x1 + 0.25, maxY: ROOM.y1 + 0.35 }));
law("WORLD_BOUNDS contains the room, the whole drive and P (the ONE fit sees the whole lesson)",
  WORLD_BOUNDS.minX <= ROOM.x0 && WORLD_BOUNDS.minY <= ROOM.y0
  && WORLD_BOUNDS.maxX >= ROOM.x1 && WORLD_BOUNDS.maxY >= ROOM.y1
  && DRIVE_PATH.every((p) => p.x >= WORLD_BOUNDS.minX && p.x <= WORLD_BOUNDS.maxX
    && p.y >= WORLD_BOUNDS.minY && p.y <= WORLD_BOUNDS.maxY)
  && P_WORLD.x >= WORLD_BOUNDS.minX && P_WORLD.x <= WORLD_BOUNDS.maxX
  && P_WORLD.y >= WORLD_BOUNDS.minY && P_WORLD.y <= WORLD_BOUNDS.maxY);

/* ---------- the CHAIN law: compose the mounts, invert for the readouts ---------- */
let worstCamChain = 0;
let worstInvChain = 0;
for (const [s, t] of CHAIN_SAMPLES) {
  const ch = chainAt(s, t);
  const pan = panAt(s, t);
  law(`chain [step ${s} @ t=${t}]: baseCamera == the bolted mount + the live pan (t == (0.18, 0.10) exactly, th == q2(0 + pan))`,
    ch.baseCamera.x === T_BASE_CAMERA.x && ch.baseCamera.y === T_BASE_CAMERA.y
    && Math.abs(ch.baseCamera.th - (T_BASE_CAMERA.th + pan)) <= 1e-9);
  const cam = handCompose(ch.worldBase, { x: T_BASE_CAMERA.x, y: T_BASE_CAMERA.y, th: T_BASE_CAMERA.th + pan });
  const dC = Math.max(
    Math.abs(cam.x - ch.worldCam.x),
    Math.abs(cam.y - ch.worldCam.y),
    Math.abs(cam.th - ch.worldCam.th),
  );
  worstCamChain = Math.max(worstCamChain, dC);
  law(`chain [step ${s} @ t=${t}]: worldCam == hand compose(worldBase, T_BASE_CAMERA + pan) within the q2 floor (worst ${dC.toFixed(5)})`,
    dC <= Q2_M + 1e-9);
  const mine = handInv(cam, P_WORLD); /* the RAW hand compose — the chain
    carries the composition unrounded and q2's only published fields
    (ORDERS 08:19: the rounded intermediate moved the rest reading a
    full hundredth); the hand mirror uses the same precision policy */
  const pc = pInCam(s, t);
  const dP = Math.max(Math.abs(mine.x - pc.x), Math.abs(mine.y - pc.y));
  worstInvChain = Math.max(worstInvChain, dP);
  law(`chain [step ${s} @ t=${t}]: pInCam == hand inverse of the RAW composed worldCam at P within one q2 rounding (worst ${dP.toFixed(5)})`,
    dP <= Q2_READ);
}
law(`CHAIN recomposition worst axis over all 9 samples: cam ${worstCamChain.toFixed(5)}, `
  + `pInCam ${worstInvChain.toFixed(5)} (≤ ${Q2_M} / ${Q2_READ} — the drawn chain IS the algebra)`,
  worstCamChain <= Q2_M + 1e-9 && worstInvChain <= Q2_READ);
law("pInWorld(step, stepT) == P_WORLD EXACTLY at every sampled moment (the world readout never moves — that is the lesson)",
  CHAIN_SAMPLES.every(([s, t]) => pInWorld(s, t).x === P_WORLD.x && pInWorld(s, t).y === P_WORLD.y));
let worstPBase = 0;
for (const [s, t] of CHAIN_SAMPLES) {
  const mine = handInv(chainAt(s, t).worldBase, P_WORLD);
  const pb = pInBase(s, t);
  worstPBase = Math.max(worstPBase, Math.abs(mine.x - pb.x), Math.abs(mine.y - pb.y));
}
law(`pInBase == hand inverse of the PUBLISHED worldBase within one q2 rounding (worst ${worstPBase.toFixed(5)} ≤ ${Q2_READ})`,
  worstPBase <= Q2_READ);
const parked = chainFrom(baseAt(2, 0.5), 0);
law("pan 0 ⇒ baseCamera IS T_BASE_CAMERA exactly (at rest the mount yaw is the whole story)",
  parked.baseCamera.x === T_BASE_CAMERA.x && parked.baseCamera.y === T_BASE_CAMERA.y
  && parked.baseCamera.th === T_BASE_CAMERA.th);
const parkedCam = handCompose(parked.worldBase, T_BASE_CAMERA);
law("pan 0 ⇒ worldCam == compose(worldBase, T_BASE_CAMERA) recomputed within the q2 floor",
  Math.max(
    Math.abs(parkedCam.x - parked.worldCam.x),
    Math.abs(parkedCam.y - parked.worldCam.y),
    Math.abs(parkedCam.th - parked.worldCam.th),
  ) <= Q2_M + 1e-9);

/* ---------- the BALL chain (D8): the equation names ARE the tree's nodes ----------
   T_world_base · T_base_camera · T_camera_ball = T_world_ball — cameraBall
   is the ball expressed in the camera (expressIn of the composed worldCam,
   as a translation; its yaw unwinds the camera), and the product must map
   P to ITSELF: the chain closes ON the ball. */
let worstBallFold = 0;
let worstBallP = 0;
let worstBallBack = 0;
for (const [s, t] of CHAIN_SAMPLES) {
  const ch = chainAt(s, t);
  law(`ball chain [step ${s} @ t=${t}]: cameraBall's translation IS the published "P in camera" readout (bit-exact — one source)`,
    ch.cameraBall.x === pInCam(s, t).x && ch.cameraBall.y === pInCam(s, t).y);
  law(`ball chain [step ${s} @ t=${t}]: cameraBall yaw == −worldCam yaw EXACTLY (the ball frame stays world-aligned)`,
    ch.cameraBall.th === -ch.worldCam.th);
  const fold = handCompose(handCompose(ch.worldBase, ch.baseCamera), ch.cameraBall);
  worstBallFold = Math.max(
    worstBallFold,
    Math.abs(fold.x - ch.worldBall.x),
    Math.abs(fold.y - ch.worldBall.y),
    Math.abs(fold.th - ch.worldBall.th),
  );
  worstBallP = Math.max(
    worstBallP,
    Math.abs(ch.worldBall.x - P_WORLD.x),
    Math.abs(ch.worldBall.y - P_WORLD.y),
  );
  const back = expressIn(ch.worldBall, P_WORLD);
  worstBallBack = Math.max(worstBallBack, Math.abs(back.x), Math.abs(back.y));
}
law(`BALL chain fold: hand compose(worldBase · baseCamera · cameraBall) == the published worldBall within the two-q2 floor (worst ${worstBallFold.toFixed(5)} ≤ ${Q2_TWO})`,
  worstBallFold <= Q2_TWO + 1e-9);
law(`BALL chain closes ON the ball: worldBall's translation IS P within the two-q2 floor (worst ${worstBallP.toFixed(5)} ≤ ${Q2_TWO})`
  + " — the composed T_world_ball maps P to ITSELF (measured 0 at writing time)",
  worstBallP <= Q2_TWO + 1e-9);
law(`BALL chain, read back: expressIn(worldBall, P) is the ball's own origin within the two-q2 floor (worst ${worstBallBack.toFixed(5)} ≤ ${Q2_TWO}; measured 0 at writing time)`,
  worstBallBack <= Q2_TWO + 1e-9);
law("BALL chain yaw: worldBall.th == 0 EXACTLY at every sample (cameraBall's unwind cancels the composed camera yaw — the ball frame is world-aligned)",
  CHAIN_SAMPLES.every(([s, t]) => chainAt(s, t).worldBall.th === 0));

/* ---------- the heading/pan bounds ---------- */
let headGrid = true;
for (let s = 0; s <= 4; s++) {
  for (let k = 0; k <= 10; k++) {
    const b = baseAt(s, k / 10);
    if (!Number.isFinite(b.th) || b.th !== HEADING) headGrid = false;
  }
}
law("every baseAt heading over the full step×stepT grid is finite and == HEADING (the base TRANSLATES along the line; the rotation story belongs to the pan)",
  headGrid);
let panRange = true;
for (let s = 0; s <= 3; s++) {
  for (let k = 0; k <= 10; k++) {
    const p = panAt(s, k / 10);
    if (!Number.isFinite(p) || p < 0 || p > 2 * Math.PI) panRange = false;
  }
}
law("every pan angle over the step×stepT grid is finite and inside [0, 2π]", panRange);
let panPlan = true;
for (let k = 0; k <= 10; k++) {
  const p = panAt(3, k / 10);
  if (p < PAN_FROM - 1e-12 || p > PAN_TO + 1e-12) panPlan = false;
  if (k > 0 && p < panAt(3, (k - 1) / 10) - 1e-12) panPlan = false;
}
for (const s of [0, 1, 2, 4]) {
  for (let k = 0; k <= 10; k++) if (panAt(s, k / 10) !== PAN_REST) panPlan = false;
}
law("the pan plan: steps ≠ 3 hold PAN_REST; the rotate step sweeps PAN_FROM → PAN_TO monotonically (the 40° beat)",
  panPlan);

/* ============================================================
   B. LOOP SAMPLES — the ambient truth (the closed lap)
   ============================================================ */

/* ---------- the ONE-PLANT law (D8): ONE P for the scene and the loop ----------
   The guided scene's ball and the ambient loop's star are THE SAME point:
   the samples module imports and re-exports rb-frames-poses.ts's P_WORLD
   (the single source) instead of declaring its own — identity of SOURCE,
   not a value comparison. */
law("ONE-PLANT identity: the loop samples' P IS the poses module's P_WORLD — the same re-exported OBJECT, not a copy (LOOP_P === P_WORLD)",
  LOOP_P === P_WORLD);
lawEq("ONE-PLANT value: the ONE P == (2.90, 1.35) m (the scene's ball IS the loop's star)",
  JSON.stringify(LOOP_P), JSON.stringify({ x: 2.9, y: 1.35 }));
const samplesSrc = readFileSync(join(HERE, "../../src/components/animations/ambient/robotics/rb-frames-loop-samples.ts"), "utf8");
law("ONE-PLANT source: the samples module declares NO local P — no `const P_WORLD` anywhere in it (it re-exports the poses module's)",
  !/const\s+P_WORLD\s*[:=]/.test(samplesSrc));
law("ONE-PLANT takeovers: every riding-chip value == the POSES module's expressIn(base at the takeover keyTime, THE shared P_WORLD) bit-exact (same code, same inputs)",
  P_IN_BASE_CHIP.every((chip, k) => {
    const rec = expressIn(BASE_POSE[CHIP_KEYS[k]], P_WORLD);
    return chip.x === rec.x && chip.y === rec.y;
  }));
law("ONE-PLANT star: P_PX maps THE shared P_WORLD within 0.05 px (the star sits where the scene's ball stands)",
  Math.abs(P_PX.x - (BX + P_WORLD.x * PX_PER_M)) <= 0.05
  && Math.abs(P_PX.y - (BY - P_WORLD.y * PX_PER_M)) <= 0.05);

/* ---------- the clock ---------- */
lawEq("DUR = 24 s (three 8 s beats, inside the 20–40 s rhythm)", DUR, 24);
const loopTsx = readFileSync(join(HERE, "../../src/components/animations/ambient/robotics/rb-frames-loop.tsx"), "utf8");
const durInTsx = Number((loopTsx.match(/export const DUR = (\d+)/) || [])[1]);
lawEq("the loop tsx declares the SAME DUR (the manifest greps it — lockstep law)", durInTsx, DUR);
lawEq("17 keyTimes (uniform i/16 — the ≥ 9 stops law)", N, 17);
law("KT_LIST spans [0,1]: starts at 0, ends at 1, strictly increasing",
  KT_LIST[0] === 0 && KT_LIST[N - 1] === 1
  && KT_LIST.every((t, i) => i === 0 || (t > KT_LIST[i - 1] && t >= 0 && t <= 1)));
lawEq("KT string == KT_LIST at SMIL's 4-decimal keyTimes", KT, KT_LIST.map((t) => t.toFixed(4)).join(";"));
law("one published sample per keyTime in EVERY pose array (X_M/Y_M/TH_RAD/ROVER_PX/CAM_PX/BASE_POSE/P_IN_BASE)",
  [X_M, Y_M, TH_RAD, ROVER_PX, CAM_PX, BASE_POSE, P_IN_BASE].every((a) => a.length === N));
law("POS/ROT/CROT carry exactly one field per keyTime",
  [POS, ROT, CROT].every((str) => str.split(";").length === N));
lawEq("CHIP_TAKEOVER is the four quarter-cycle windows", JSON.stringify(CHIP_TAKEOVER),
  JSON.stringify([[0, 0.25], [0.25, 0.5], [0.5, 0.75], [0.75, 1]]));
law("the takeover keyTimes land ON the clock: KT_LIST[CHIP_KEYS[k]] == CHIP_TAKEOVER[k][0]",
  CHIP_KEYS.every((k, i) => KT_LIST[k] === CHIP_TAKEOVER[i][0]));
const BEAT_THIRDS = [[0, 0.3333], [0.3333, 0.6667], [0.6667, 1]];
law("each caption window sits inside its documented 8 s beat and holds ≥ 2.5 s at full contrast after the 3 % fades (L3)",
  CAPS.length === 3 && CAPS.every(([s, e], i) => s >= BEAT_THIRDS[i][0] && e <= BEAT_THIRDS[i][1] && (e - s - 0.06) * DUR >= 2.5));

/* ---------- the CLOSED-lap seam (L4) ---------- */
law("the position seam is EXACT: X_M[0] == X_M[last] && Y_M[0] == Y_M[last] (q2-exact closure)",
  X_M[0] === X_M[N - 1] && Y_M[0] === Y_M[N - 1]);
const posFields = POS.split(";");
law("the position seam is exact on the 2-dec px grid: POS first field == POS last field",
  posFields[0] === posFields[N - 1]);
law(`TH_RAD starts at the north tangent +π/2 (measured ${TH_RAD[0]}, floor 1e-3)`,
  Math.abs(TH_RAD[0] - Math.PI / 2) <= 1e-3);
law(`the seam is EXACTLY ONE FULL +2π turn, CCW (y-up): SEAM_TURN = ${SEAM_TURN}, `
  + `|Δ − 2π| = ${Math.abs(SEAM_TURN - 2 * Math.PI).toExponential(1)} ≤ 1e-3 (the 6-dec unwrap drift)`,
  Math.abs(SEAM_TURN - 2 * Math.PI) <= 1e-3);
lawEq("SEAM_TURN == f6(TH_RAD[last] − TH_RAD[0]) (the published seam)", SEAM_TURN, +(TH_RAD[N - 1] - TH_RAD[0]).toFixed(6));
law("TH_RAD is strictly increasing (one direction of turn all lap — the SMIL rotate never meets a ±180° wrap)",
  TH_RAD.every((v, i) => i === 0 || v > TH_RAD[i - 1]));
const rotFields = ROT.split(";");
law("ROT is published UNWRAPPED −90.00° → −450.00° (the loop header's seam convention)",
  rotFields[0] === "-90.00" && rotFields[N - 1] === "-450.00");
law("the rotation seam at the strings' 0.01° precision: ROT[0] == ROT[last] + 360.00 (the scan-smil rotational-periodicity clause)",
  parseFloat(rotFields[0]) === parseFloat(rotFields[N - 1]) + 360);

/* ---------- the screen mapping law ---------- */
lawEq("POS == the brief's mapping per keyTime: f2(BX + X_M·95) + \" \" + f2(BY − Y_M·95)",
  POS, X_M.map((x, i) => `${f2(BX + x * PX_PER_M)} ${f2(BY - Y_M[i] * PX_PER_M)}`).join(";"));
let worstRover = 0;
for (let i = 0; i < N; i++) {
  worstRover = Math.max(
    worstRover,
    Math.abs(ROVER_PX[i].x - (BX + X_M[i] * PX_PER_M)),
    Math.abs(ROVER_PX[i].y - (BY - Y_M[i] * PX_PER_M)),
  );
}
law(`ROVER_PX == the mapped pose within 0.05 px on all 17 samples (worst ${worstRover.toFixed(4)} px)`,
  worstRover <= 0.05);
let worstCamPx = 0;
for (let i = 0; i < N; i++) {
  const w = handCompose({ x: X_M[i], y: Y_M[i], th: TH_RAD[i] }, { x: CAM_MOUNT.x, y: CAM_MOUNT.y, th: 0 });
  const d = Math.max(
    Math.abs(CAM_PX[i].x - (BX + w.x * PX_PER_M)),
    Math.abs(CAM_PX[i].y - (BY - w.y * PX_PER_M)),
  );
  worstCamPx = Math.max(worstCamPx, d);
  law(`CAM_PX t=${KT_LIST[i].toFixed(4)}: the camera triad lands on compose(base_i, T_BASE_CAMERA) → screen within 0.05 px (worst ${d.toFixed(4)})`,
    d <= 0.05);
}
law(`CAM_PX worst axis over all 17 samples: ${worstCamPx.toFixed(4)} px (the drawn camera is the world compose, nothing hand-placed)`,
  worstCamPx <= 0.05);
lawEq("ROT == f2(−th_deg) per keyTime (screen rotate = −th: the y-down sign law)",
  ROT, TH_RAD.map((th) => f2(-th * (180 / Math.PI))).join(";"));
lawEq("CROT == f2(+th_deg) per keyTime (the counter-rotation string)", CROT, TH_RAD.map((th) => f2(th * (180 / Math.PI))).join(";"));
law("CROT[i] == −ROT[i] within 0.01 (R(−th)·R(+th) = I — the riding chip stays level while it rides)",
  CROT.split(";").every((v, i) => Math.abs(parseFloat(v) + parseFloat(rotFields[i])) <= 0.01));
lawEq("CAM_LOCAL == the mount in local px (17.1, −9.5)", JSON.stringify(CAM_LOCAL), JSON.stringify({ x: 17.1, y: -9.5 }));

/* ---------- the chip truths: takeovers + the constant world chip ---------- */
let worstPib = 0;
for (let i = 0; i < N; i++) {
  const mine = handInv(BASE_POSE[i], LOOP_P);
  worstPib = Math.max(worstPib, Math.abs(P_IN_BASE[i].x - mine.x), Math.abs(P_IN_BASE[i].y - mine.y));
}
law(`P_IN_BASE == hand expressIn(base_i, P) within one q2 rounding on all 17 keyTimes (worst ${worstPib.toFixed(5)} ≤ ${Q2_READ})`,
  worstPib <= Q2_READ);
law("P_IN_BASE_CHIP == P_IN_BASE at the takeover indices (honest keyed truths, never decorations)",
  P_IN_BASE_CHIP.every((v, k) => v === P_IN_BASE[CHIP_KEYS[k]]));
P_IN_BASE_CHIP.forEach((chip, k) => {
  const i = CHIP_KEYS[k];
  const mine = handInv({ x: X_M[i], y: Y_M[i], th: TH_RAD[i] }, LOOP_P);
  const d = Math.max(Math.abs(chip.x - mine.x), Math.abs(chip.y - mine.y));
  law(`riding-chip takeover ${k} (t=${KT_LIST[i].toFixed(2)}): == hand expressIn(base at the takeover keyTime, P) within ${Q2_READ} m (worst ${d.toFixed(6)})`,
    d <= Q2_READ);
});
const chipTravel = Math.hypot(P_IN_BASE_CHIP[3].x - P_IN_BASE_CHIP[0].x, P_IN_BASE_CHIP[3].y - P_IN_BASE_CHIP[0].y);
law(`the contrast is REAL: the riding chip's reading moves ${chipTravel.toFixed(3)} m across the four takeovers (≥ 0.1 m reads at 95 px/m) while the world chip's never moves`,
  chipTravel >= 0.1);
lawEq("the loop tsx has exactly ONE constant chip and it reads P_WORLD (the world chip never takes over)",
  (loopTsx.match(/numStr\(l, P_WORLD/g) || []).length, 1);
lawEq("the riding chip's takeovers read the keyed P_IN_BASE_CHIP truth (never literals)",
  (loopTsx.match(/numStr\(l, P_IN_BASE_CHIP\[k\]/g) || []).length, 1);
law(`the loop's P (${LOOP_P.x}, ${LOOP_P.y}) sits strictly inside the room`,
  LOOP_P.x > LOOP_ROOM.x0 && LOOP_P.x < LOOP_ROOM.x1 && LOOP_P.y > LOOP_ROOM.y0 && LOOP_P.y < LOOP_ROOM.y1);
law(`P_PX == the loop's P mapped within 0.05 px (the star never moves because P never moves)`,
  Math.abs(P_PX.x - (BX + LOOP_P.x * PX_PER_M)) <= 0.05
  && Math.abs(P_PX.y - (BY - LOOP_P.y * PX_PER_M)) <= 0.05);

/* ---------- the fill metric (documented in the module header) ---------- */
lawEq("PATH_SPAN_PX == q2(2·LAP.a·PX_PER_M) == 285 px (the documented fill metric)", PATH_SPAN_PX, 285);
law(`the fill law: the lap fills ${(100 * PATH_SPAN_PX / STAGE_W).toFixed(1)} % of the ${STAGE_W} px stage (≥ 55 %)`,
  PATH_SPAN_PX / STAGE_W >= 0.55);
const pubSpan = (Math.max(...X_M) - Math.min(...X_M)) * PX_PER_M;
law(`the PUBLISHED lap vertices span the same metric: (max−min X_M)·PX_PER_M = ${pubSpan.toFixed(2)} px (≤ 0.05 px from 285)`,
  Math.abs(pubSpan - 285) <= 0.05);

/* ---------- static stage anchors (derived, never hand-placed) ---------- */
lawEq("the loop teaches the SAME room as the guided scene (one world, two scenes)",
  JSON.stringify(LOOP_ROOM), JSON.stringify(ROOM));
law("CAM_MOUNT == T_BASE_CAMERA's translation exactly (one bolt across both scenes)",
  CAM_MOUNT.x === T_BASE_CAMERA.x && CAM_MOUNT.y === T_BASE_CAMERA.y);
law("every published lap vertex stays strictly inside the room (the rover never leaves)",
  X_M.every((x, i) => x > LOOP_ROOM.x0 && x < LOOP_ROOM.x1 && Y_M[i] > LOOP_ROOM.y0 && Y_M[i] < LOOP_ROOM.y1));
lawEq("ROOM_PX == the room mapped (342 × 180.5 px; the 27.5 px top band)",
  JSON.stringify(ROOM_PX),
  JSON.stringify({
    x: q2(BX + LOOP_ROOM.x0 * PX_PER_M),
    y: q2(BY - LOOP_ROOM.y1 * PX_PER_M),
    w: q2((LOOP_ROOM.x1 - LOOP_ROOM.x0) * PX_PER_M),
    h: q2((LOOP_ROOM.y1 - LOOP_ROOM.y0) * PX_PER_M),
  }));
lawEq("LAP_RX/LAP_RY == q2(a·95)/q2(b·95) (142.5 / 39.9)",
  JSON.stringify([LAP_RX, LAP_RY]), JSON.stringify([q2(LAP.a * PX_PER_M), q2(LAP.b * PX_PER_M)]));
lawEq("LAP_D == the exact screen ellipse through the published vertices (two half-arcs, sweep 1)",
  LAP_D,
  `M ${f2(ROVER_PX[0].x)} ${f2(ROVER_PX[0].y)}`
  + ` A ${LAP_RX} ${LAP_RY} 0 0 1 ${f2(ROVER_PX[8].x)} ${f2(ROVER_PX[8].y)}`
  + ` A ${LAP_RX} ${LAP_RY} 0 0 1 ${f2(ROVER_PX[0].x)} ${f2(ROVER_PX[0].y)}`);
law("ROVER_PX[8] is the lap's left vertex (t = 0.5) mapped within 0.05 px",
  Math.abs(ROVER_PX[8].x - (BX + (LAP.cx - LAP.a) * PX_PER_M)) <= 0.05
  && Math.abs(ROVER_PX[8].y - (BY - LAP.cy * PX_PER_M)) <= 0.05);
law("START_PX IS ROVER_PX[0] (the beat-3 closure ring reads the seam vertex)",
  START_PX === ROVER_PX[0]);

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
const sceneLabelSrc = readFileSync(join(HERE, "../../src/components/animations/robotics/rb-frames-scene-labels.ts"), "utf8");
const loopTextsSrc = readFileSync(join(HERE, "../../src/components/animations/ambient/robotics/rb-frames-loop-texts.ts"), "utf8");
const hyphenDigit = (src) => stringLiterals(src).filter((s) => /-\d/.test(s));
lawEq("scene labels: no ASCII hyphen-minus before a digit in ANY string literal (U+2212 law)",
  hyphenDigit(sceneLabelSrc).length, 0);
lawEq("loop texts: no ASCII hyphen-minus before a digit in ANY string literal",
  hyphenDigit(loopTextsSrc).length, 0);
/* measured truth: both label trees carry NO minus glyph at all — the
   loop's negative angles live in the samples module's SMIL strings,
   and every display negative renders at ONE boundary (the kit's
   fmtAngle/fmtNum — asserted by behaviour in group A) */
const minusGlyphs = (src) => stringLiterals(src).join("").split("").filter((ch) => ch === "-" || ch === "\u2212").length;
lawEq("scene labels carry zero minus glyphs of any kind (negatives render via the formatters)", minusGlyphs(sceneLabelSrc), 0);
lawEq("loop texts carry zero minus glyphs of any kind", minusGlyphs(loopTextsSrc), 0);
/* the structural mirror: every key in both trees */
const keyMirror = (a, b) => JSON.stringify(Object.keys(a).sort()) === JSON.stringify(Object.keys(b).sort());
law("scene labels: ar and en trees mirror key-for-key",
  keyMirror(RB_FRAMES_SCENE_LABELS.ar, RB_FRAMES_SCENE_LABELS.en));
law("loop texts: ar and en trees mirror key-for-key",
  keyMirror(RB_FRAMES_LOOP_TEXTS.ar, RB_FRAMES_LOOP_TEXTS.en));
law("each label tree knows its own language (the formatters depend on it)",
  RB_FRAMES_SCENE_LABELS.ar.lang === "ar" && RB_FRAMES_SCENE_LABELS.en.lang === "en");
law("loop ARIA labels: non-empty ar and en strings present",
  typeof RB_FRAMES_LOOP_LABELS.ar === "string" && typeof RB_FRAMES_LOOP_LABELS.en === "string"
  && RB_FRAMES_LOOP_LABELS.ar.length > 0 && RB_FRAMES_LOOP_LABELS.en.length > 0);
lawEq("the chaining equation is language-neutral Latin math (ar == en)",
  RB_FRAMES_SCENE_LABELS.ar.chainEq, RB_FRAMES_SCENE_LABELS.en.chainEq);
lawEq("the chaining equation IS the tree's chain: its Latin T-tokens are the StepTree's node names, world→base→camera→ball (D8 alignment law)",
  RB_FRAMES_SCENE_LABELS.en.chainEq, "T_world_base · T_base_camera · T_camera_ball = T_world_ball");
lawEq("R · t is language-neutral (ar == en)",
  RB_FRAMES_SCENE_LABELS.ar.rDotT, RB_FRAMES_SCENE_LABELS.en.rDotT);
lawEq("scene unit word: ar reads the Arabic meem (U+0645), en reads m (coordinates stay in metres, R4)",
  JSON.stringify([RB_FRAMES_SCENE_LABELS.ar.unitM, RB_FRAMES_SCENE_LABELS.en.unitM]),
  JSON.stringify(["\u0645", "m"]));
lawEq("loop unit word: ar U+0645 / en m",
  JSON.stringify([RB_FRAMES_LOOP_TEXTS.ar.unit, RB_FRAMES_LOOP_TEXTS.en.unit]),
  JSON.stringify(["\u0645", "m"]));

/* ============================================================
   D. FRAME-NAMING LAW (D8 reopen, ORDERS 07:34) — the equation, the
   readout rows and the lesson text all speak the BALL chain: every
   frame a rb-frames source names must be a node of the tree
   world→base→camera→ball. Scans the Latin T-tokens, the AxisTriad
   identities and the forbidden tool-frame identifiers across the
   whole rb-frames surface (src + content record + generated record
   + the courses YAML sources).
   ============================================================ */

const TREE_FRAMES = new Set(["world", "base", "camera", "ball"]);
const NAMING_FILES = [
  "src/components/animations/robotics/rb-frames-kit.tsx",
  "src/components/animations/robotics/rb-frames-poses.ts",
  "src/components/animations/robotics/rb-frames-scene.tsx",
  "src/components/animations/robotics/rb-frames-scene-labels.ts",
  "src/components/animations/robotics/rb-frames-scene-diagrams.tsx",
  "src/components/animations/robotics/rb-frames-scene-mobile.tsx",
  "src/components/animations/robotics/rb-frames-mobile-panels.tsx",
  "src/components/animations/ambient/robotics/rb-frames-loop.tsx",
  "src/components/animations/ambient/robotics/rb-frames-loop-texts.ts",
  "src/components/animations/ambient/robotics/rb-frames-loop-samples.ts",
  "src/content/robotics/rb-frames.ts",
  "src/generated/content/rb-frames.ts",
  "courses/robotics/concepts/rb-frames/content.yaml",
  "courses/robotics/concepts/rb-frames/quiz.yaml",
  "courses/robotics/concepts/rb-frames/scene.yaml",
  "courses/robotics/concepts/rb-frames/meta.yaml",
].map((rel) => join(HERE, "../../", rel));

const namingSrcs = NAMING_FILES.map((p) => [p, readFileSync(p, "utf8")]);

/* every Latin T-token's components are tree nodes */
const badTokens = [];
for (const [p, src] of namingSrcs) {
  for (const m of src.matchAll(/\bT_[a-z]+(?:_[a-z]+)*\b/g)) {
    const frames = m[0].slice(2).split("_");
    if (!frames.every((fr) => TREE_FRAMES.has(fr))) badTokens.push(`${p.split("/").pop()}:${m[0]}`);
  }
}
law(`every Latin T-token in the rb-frames sources names ONLY tree frames (world→base→camera→ball): ${badTokens.length} offenders`,
  badTokens.length === 0);

/* every AxisTriad identity is a tree node */
const badIds = [];
for (const [p, src] of namingSrcs) {
  for (const m of src.matchAll(/identity="([a-z]+)"/g)) {
    if (!TREE_FRAMES.has(m[1])) badIds.push(`${p.split("/").pop()}:${m[1]}`);
  }
}
law(`every AxisTriad identity in the rb-frames sources is a tree node: ${badIds.length} offenders`,
  badIds.length === 0);

/* the legacy tool frame appears NOWHERE: no identifier, no word,
   no Arabic frame name — and the shared rb-kit FRAME_COLORS no
   longer carries the pair either (purged, D8: every frame a
   lesson names is a node of the tree) */
const FORBIDDEN = /T_BASE_TOOL|baseTool|worldTool|nTool|toolInWorld|TOOL_RED|\btool\b|الأداة/i;
const badFiles = namingSrcs.filter(([, src]) => FORBIDDEN.test(src)).map(([p]) => p.split("/").pop());
law(`the legacy tool frame appears NOWHERE in the rb-frames sources (no token, no identifier, no word, no «الأداة»): ${badFiles.length} offenders`,
  badFiles.length === 0);

/* the lesson's equation IS the tree's chain (unchanged alignment law,
   restated here so group D reads alone) */
lawEq("the chaining equation IS the tree's chain: T_world_ball = T_world_base · T_base_camera · T_camera_ball",
  RB_FRAMES_SCENE_LABELS.en.chainEq, "T_world_base · T_base_camera · T_camera_ball = T_world_ball");

/* ============================================================
   E. PHONE 390 GEOMETRY + PROSE-NUMBER LAWS (ORDERS 08:30 / 08:48)

   The 390 mobile layout is authored geometry, not a scaled desktop:
   the frame-name lanes and the s4 captions are pure lane helpers
   (mStageLanes / mRotateNote / mRotLabel in rb-frames-scene-mobile)
   off DERIVED screen points. This group recomputes their EXACT boxes
   from the SAME modules and pins:
     - every frame-label + s4 caption bbox INSIDE the room's inner
       rect with ≥ 4 px clearance past the 5 px wall stroke;
     - no bbox intersects the rover chassis bbox (0.40 × 0.30 m
       through MVIEW, rotated by the heading) across the swept drive
       A→B (the label-vs-rover offset is constant along the drive, so
       the endpoints bound it);
     - no bbox crosses either sight line (base→P, camera→P) at either
       drive end (segment-vs-box clip).
   Text boxes use the documented width model: Arabic 0.52 u/char,
   space 0.30 u/char, other 0.58 u/char at the authored font size,
   ×1.05 for weight ≥ 600 (conservative for the shipped families —
   it measured the ORIGINAL defects: the s4 EN caption box reached
   x 385 past the 355.7 wall, the old camera lane hit the chassis).
   And the PROSE-NUMBER law: every (x, y) m pair in the rb-frames
   prose/labels sources must be a 2-dp value the poses module
   actually computes (ORDERS 08:19: a hand-typed number must never
   drift from the math again).
   ============================================================ */

const {
  MVIEW, mStageLanes, mRotateNote, mRotLabel,
} = await import("../../src/components/animations/robotics/rb-frames-scene-mobile.tsx");

/* --- E1. the MVIEW derivation (D2b: fitView arithmetic, no hand placement) --- */
const M_AREA_Y = 100;
const M_AREA_H = 328; /* the phone band: y 100..428 of the 390×680 composition */
const mfitRe = fitView(WORLD_BOUNDS, 390, M_AREA_H, 12);
law("MVIEW is fitView(WORLD_BOUNDS, 390, 328, 12) shifted into the band — the phone twin of the kit VIEW (D2b)",
  MVIEW.pxPerM === mfitRe.pxPerM
  && MVIEW.toScreen({ x: 0, y: 0 }).x === q2(mfitRe.origin.x + 0 * mfitRe.pxPerM)
  && Math.abs(MVIEW.toScreen({ x: 0, y: 0 }).y - (mfitRe.origin.y + M_AREA_Y)) <= 0.01);

/* --- E2. the arena's inner rect (the room through MVIEW, minus half
   the 5 px wall stroke, minus the 4 px clearance) --- */
const roomA = MVIEW.toScreen({ x: ROOM.x0, y: ROOM.y0 });
const roomB = MVIEW.toScreen({ x: ROOM.x1, y: ROOM.y1 });
const ARENA = {
  x0: Math.min(roomA.x, roomB.x) + 6.5,
  y0: Math.min(roomA.y, roomB.y) + 6.5,
  x1: Math.max(roomA.x, roomB.x) - 6.5,
  y1: Math.max(roomA.y, roomB.y) - 6.5,
};
lawEq("the 390 ARENA (room rect − 2.5 px wall half-stroke − 4 px clearance) is the derived rect (measured at writing time)",
  JSON.stringify({
    x0: f2(ARENA.x0), y0: f2(ARENA.y0), x1: f2(ARENA.x1), y1: f2(ARENA.y1),
  }),
  JSON.stringify({ x0: "40.81", y0: "190.16", x1: "349.18", y1: "346.77" }));

/* --- E3. the rover chassis bbox model (0.40 × 0.30 m through MVIEW) --- */
const roverBox = (base) => {
  const c = MVIEW.toScreen(base);
  const px = MVIEW.pxPerM;
  const hl = (0.4 * px) / 2, hw = (0.3 * px) / 2;
  const cos = Math.abs(Math.cos(base.th)), sin = Math.abs(Math.sin(base.th));
  const hx = hl * cos + hw * sin, hy = hl * sin + hw * cos;
  return { x0: c.x - hx, x1: c.x + hx, y0: c.y - hy, y1: c.y + hy };
};
const baseA = { x: PATH_A.x, y: PATH_A.y, th: HEADING };
const baseB = { x: PATH_B.x, y: PATH_B.y, th: HEADING };
const roverABox = roverBox(baseA);
const roverBBox = roverBox(baseB);
lawEq("the rover chassis bbox at the drive ends is the rotated 0.40×0.30 m rect (measured at writing time)",
  JSON.stringify([roverABox, roverBBox].map((b) => ({ x0: f2(b.x0), x1: f2(b.x1), y0: f2(b.y0), y1: f2(b.y1) }))),
  JSON.stringify([
    { x0: "89.84", x1: "130.54", y0: "291.68", y1: "325.60" },
    { x0: "232.67", x1: "273.37", y0: "260.43", y1: "294.35" },
  ]));

/* --- E4. the bbox model (the documented width estimate) --- */
const lblW = (s, size, bold) => {
  let w = 0;
  for (const ch of s) {
    const code = ch.codePointAt(0);
    const ar = code >= 0x0600 && code <= 0x06ff;
    w += (ar ? 0.52 : ch === " " ? 0.3 : 0.58) * size;
  }
  return bold ? w * 1.05 : w;
};
const textBox = (centre, s, size, bold, anchor) => {
  const w = lblW(s, size, bold);
  /* anchor is the LBL LOGICAL anchor: en "end" and ar "end" (Lbl flips
     ar to physical start) BOTH put the box's reading-start (right)
     edge at x — the box grows leftward; "middle" centres */
  const x0 = anchor === "end" ? centre.x - w : anchor === "start" ? centre.x : centre.x - w / 2;
  return { x0, x1: x0 + w, y0: centre.y - size / 2, y1: centre.y + size / 2 };
};
const insideRect = (b, r) => b.x0 >= r.x0 && b.x1 <= r.x1 && b.y0 >= r.y0 && b.y1 <= r.y1;
const boxesHit = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
/** segment vs box (parametric clip; null = clear) */
function segHitsBox(p, q, b) {
  let t0 = 0, t1 = 1;
  const dx = q.x - p.x, dy = q.y - p.y;
  const clip = (pp, qq) => {
    if (qq === 0) return pp >= 0;
    const r = pp / qq;
    if (qq < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
    else { if (r < t0) return false; if (r < t1) t1 = r; }
    return true;
  };
  return [[-dx, p.x - b.x0], [dx, b.x1 - p.x], [-dy, p.y - b.y0], [dy, b.y1 - p.y]]
    .every(([pp, qq]) => clip(pp, qq));
}

/* --- E5. the lane + caption law: both langs, both drive ends, s4 captions --- */
const camWorldAt = (base, pan) => compose(base, { x: T_BASE_CAMERA.x, y: T_BASE_CAMERA.y, th: pan });
let worstLaneClear = Infinity;
for (const lang of ["ar", "en"]) {
  const lab = RB_FRAMES_SCENE_LABELS[lang];
  for (const [name, base] of [["A", baseA], ["B", baseB]]) {
    const cam = camWorldAt(base, PAN_REST);
    const baseS = MVIEW.toScreen(base);
    const camS = MVIEW.toScreen(cam);
    const pS = MVIEW.toScreen(P_WORLD);
    const wS = MVIEW.toScreen({ x: 0, y: 0 });
    const lanes = mStageLanes(baseS, camS, pS, wS);
    const rb = name === "A" ? roverABox : roverBBox;
    const items = [
      ["world", lanes.world, lab.nWorld, 13.5, true, "middle"],
      ["base", lanes.base, lab.nBase, 13.5, true, "middle"],
      ["camera", lanes.cam, lab.nCamera, 13.5, true, "middle"],
      ["P", lanes.p, lab.pName, 14, true, "middle"],
    ];
    for (const [k, c, s, sz, bd, an] of items) {
      const b = textBox(c, s, sz, bd, an);
      /* clearance margin into ARENA (how far inside, worst edge) */
      const m = Math.min(b.x0 - ARENA.x0, ARENA.x1 - b.x1, b.y0 - ARENA.y0, ARENA.y1 - b.y1);
      worstLaneClear = Math.min(worstLaneClear, m);
      law(`${lang} ${k} @${name}: bbox inside the ARENA (clearance ${m.toFixed(1)} px)`, insideRect(b, ARENA));
      law(`${lang} ${k} @${name}: bbox never intersects the rover chassis`, !boxesHit(b, rb));
      for (const [ln, a, q] of [["base→P", baseS, pS], ["camera→P", camS, pS]]) {
        law(`${lang} ${k} @${name}: bbox clear of the ${ln} sight line`, !segHitsBox(a, q, b));
      }
    }
  }
  /* the s4 captions (the stage parks at B on the rotate step) */
  const cam = camWorldAt(baseB, PAN_REST);
  const baseS = MVIEW.toScreen(baseB);
  const camS = MVIEW.toScreen(cam);
  const pS = MVIEW.toScreen(P_WORLD);
  const rotS = `${lab.rotLabel} ${lang === "ar" ? "٥٥°" : "55°"}`;
  const rotB = textBox(mRotLabel(camS), rotS, 13.5, true, "middle");
  const noteB = textBox(mRotateNote(pS), lab.ballStatic, 13.5, false, "end");
  for (const [k, b] of [["rotLabel", rotB], ["ballStatic", noteB]]) {
    const m = Math.min(b.x0 - ARENA.x0, ARENA.x1 - b.x1, b.y0 - ARENA.y0, ARENA.y1 - b.y1);
    worstLaneClear = Math.min(worstLaneClear, m);
    law(`${lang} s4 ${k}: bbox inside the ARENA (clearance ${m.toFixed(1)} px)`, insideRect(b, ARENA));
    law(`${lang} s4 ${k}: bbox never intersects the rover chassis`, !boxesHit(b, roverBBox));
    for (const [ln, a, q] of [["base→P", baseS, pS], ["camera→P", camS, pS]]) {
      law(`${lang} s4 ${k}: bbox clear of the ${ln} sight line`, !segHitsBox(a, q, b));
    }
  }
}
law(`worst lane clearance into the ARENA across both langs and all checked boxes: ${worstLaneClear.toFixed(1)} px (≥ 0 = inside)`,
  worstLaneClear >= 0);

/* --- E6. the PROSE-NUMBER law (ORDERS 08:19): every (x, y) m in the
   rb-frames prose/labels is a value the poses module computes --- */
const fmtPair = (p) => `${q2(p.x).toFixed(2)}, ${q2(p.y).toFixed(2)}`;
const panRead = (pan) => expressIn(camWorldAt(baseB, pan), P_WORLD);
const naiveSum = {
  x: PATH_B.x + T_BASE_CAMERA.x + pInCam(0, 1).x,
  y: PATH_B.y + T_BASE_CAMERA.y + pInCam(0, 1).y,
};
const VALID_PAIRS = new Set([
  fmtPair(PATH_B), /* the parked rover (2.45, 0.85) */
  fmtPair({ x: T_BASE_CAMERA.x, y: T_BASE_CAMERA.y }), /* the mast (0.18, 0.10) */
  fmtPair(chainAt(0, 1).worldCam), /* the camera in the world (2.60, 0.99) */
  fmtPair(pInCam(0, 1)), /* the rest reading (0.42, 0.21) — ORDERS 08:19 */
  fmtPair(panRead(PAN_FROM)), /* the s4 pan-start reading */
  fmtPair(panRead(PAN_TO)), /* the s4 pan-end reading */
  fmtPair(P_WORLD), /* the ball (2.90, 1.35) */
  fmtPair(pInBase(0, 0.5)), /* q7's mid-drive base reading */
  fmtPair(naiveSum), /* the quiz's documented naive-sum distractor */
]);
const proseSrcs = [
  "courses/robotics/concepts/rb-frames/content.yaml",
  "courses/robotics/concepts/rb-frames/quiz.yaml",
  "src/content/robotics/rb-frames.ts",
  "src/generated/content/rb-frames.ts",
  "src/components/animations/robotics/rb-frames-scene-labels.ts",
  "src/components/animations/ambient/robotics/rb-frames-loop-texts.ts",
];
const pairRe = /\(([-−0-9][0-9]*[0-9.]*), ([-−0-9][0-9]*[0-9.]*)\) m/g;
const drift = [];
for (const rel of proseSrcs) {
  const src = readFileSync(join(HERE, "../..", rel), "utf8").replace(/−/g, "-");
  for (const m of src.matchAll(pairRe)) {
    const key = `${m[1]}, ${m[2]}`;
    if (!VALID_PAIRS.has(key)) drift.push(`${rel.split("/").pop()}: (${key}) m`);
  }
}
law(`every (x, y) m pair in the rb-frames prose/labels is a module-computed value (${VALID_PAIRS.size} valid pairs): ${drift.length} drifters`,
  drift.length === 0);


/* ============================================================
   F. PHONE FOLD LAW (Director IM 15:22 — the rb-frames born-RED
   row of the FL17 §5 walk, next-worst concept after rb-ik).
   MEASURED at 390×844 / 360×844 DPR2 (frame probe, evidence
   docs/evidence/D/FL17/spec-rb-frames/): the d18 stage frame
   shows a 240 css window; the 390×680 stage svg renders at
   ≈0.872 css/u (390) and ≈0.795 css/u (360) → the FIRST VIEW
   ends at ≈275 u (390) / ≈302 u (360). Born RED (measured on
   tip 9b7adac+): the s1 two live P readouts sat in the Panel
   card at y 492/540 (footer 586) and the s3 chaining equation
   + worked rows at y 466..602 — ALL below the fold at BOTH
   widths (probe vis=false, both locales). Law: the §5-critical
   rows must be authored ≤ FOLD_U u and must NOT live in the
   below-fold Panel card; their short hints must wrap to ONE
   line in BOTH locales. Shrink-only: the bound never rises.
   ============================================================ */
const FOLD_U = 255; /* ≈275 u measured 390 fold − 20 u safety; 360 folds lower */
const panelsFoldSrc = readFileSync(join(HERE, "../..", "src/components/animations/robotics/rb-frames-mobile-panels.tsx"), "utf8");
const stepBody = (name) => {
  const start = panelsFoldSrc.indexOf(`export function ${name}`);
  const next = panelsFoldSrc.indexOf("export function", start + 10);
  return panelsFoldSrc.slice(start, next > start ? next : undefined);
};
const foldOf = (name, hintKey) => {
  const b = stepBody(name);
  const ys = [...b.matchAll(/y=\{(\d+)\}/g)].map((m) => +m[1]);
  return { panel: b.includes("<Panel"), maxY: ys.length ? Math.max(...ys) : -1, hint: b.includes(hintKey) };
};
const foldF1 = foldOf("MStepFrames", "s1HintShort");
const foldF2 = foldOf("MStepTree", "s3HintShort");
law(`F1 s1 (frames step): the two live P readouts + footer authored on the FIRST view (max y ${foldF1.maxY} ≤ ${FOLD_U}, no below-fold Panel=${foldF1.panel}, short hint=${foldF1.hint}) — born RED: Panel rows y 492/540, probe vis=false`,
  !foldF1.panel && foldF1.maxY > 0 && foldF1.maxY <= FOLD_U && foldF1.hint);
law(`F2 s3 (tree step): the chaining equation + the worked rows authored on the FIRST view (max y ${foldF2.maxY} ≤ ${FOLD_U}, no below-fold Panel=${foldF2.panel}, short hint=${foldF2.hint}) — born RED: equation y 466/486, rows 508/540/572`,
  !foldF2.panel && foldF2.maxY > 0 && foldF2.maxY <= FOLD_U && foldF2.hint);
const shortHintOk = (loc) =>
  ["s1HintShort", "s3HintShort"].every((k) => {
    const s = RB_FRAMES_SCENE_LABELS[loc][k] ?? "";
    return s.length > 0 && s.length <= 52 && !/: | — /.test(s);
  });
law(`F3 the fold-step hints are ONE-liners (≤ 52 u, no ': '/' — ' splits) in ar+en — born RED: keys absent`,
  shortHintOk("ar") && shortHintOk("en"));

/* Director ORDERS 16:58 (rb-frames r4 follow-up, before rb-slam): the
   s3 equation has THREE factors (T_world_base · T_base_camera ·
   T_camera_ball) but the worked rows showed two factors + the product —
   T_camera_ball had NO row. Law: the tree step renders ONE worked row
   per chain hop in tree order — the factors + the product = 3 + 1 = 4
   rows, T_camera_ball reading the LIVE chain (its translation IS the
   pInCam read, the violet hop's t) — and the two-line equation breaks
   AT «=» (the full factor chain + «=» on line 1, the product alone on
   line 2), never at a middle dot leaving a lone factor on line 1.
   Born RED: 3 rows, split at " · ". */
const treeBody4 = stepBody("MStepTree");
const treeRows = [...treeBody4.matchAll(/<Row y=\{\d+\} label="([^"]+)"/g)].map((m) => m[1]);
const TREE_FACTORS = ["T_world_base", "T_base_camera", "T_camera_ball"];
const eqAtEquals = treeBody4.includes('L.chainEq.split(" = ")[0] + " ="') &&
  treeBody4.includes('L.chainEq.split(" = ")[1]');
law(`F4 s3 worked rows = the chain's factors + the product (${treeRows.length} rows [${treeRows.join(", ")}]; equation breaks at «=»: ${eqAtEquals}) — born RED: two factors + the product, split at the middle dot`,
  treeRows.length === TREE_FACTORS.length + 1 &&
  TREE_FACTORS.every((f, i) => treeRows[i] === f) &&
  treeRows[TREE_FACTORS.length] === "T_world_ball" &&
  eqAtEquals);

/* ---------- the verdict ---------- */
const fails = failures();
console.log(fails === 0 ? `${total} assertions green` : `${total} assertions, ${fails} FAILED`);
process.exit(fails === 0 ? 0 : 1);
