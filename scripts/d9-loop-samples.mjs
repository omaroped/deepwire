#!/usr/bin/env node
/* ============================================================
   D9 — the rb-planning ambient loop's sample GENERATOR.

   Runs the REAL A* search (src/lib/planning/scenario.ts →
   buildAstarRun: 12×8 grid of 0.5 m cells, two staggered walls,
   cost 24, 53 closes / 87 opens) and the kit's ONE world→screen
   conversion (rb-kit/units fitView), then emits the pure-data
   clock module the loop component renders:

     src/components/animations/ambient/robotics/rb-planning-loop-samples.ts

   Run:   bun scripts/d9-loop-samples.mjs
   Verify the release invariant by running it TWICE and diffing —
   the output must be byte-identical (the scenario is authored,
   there is no stochastic source at all).

   Timeline law (task 9-b, per DIRECTOR §5 Loop + §6 L1–L6):
     · DUR = 24 s (L6: within 20–40 s), ONE cycle =
       EXPAND (0–9 s): the frontier floods the grid — the 53
       close events span the phase linearly, cell close time =
       9·(closeOrdinal/53) (ordinal 1-based, so the goal closes
       exactly at 9.0 s); a cell's OPEN tint appears at its first
       open event, mapped to the midpoint of the close interval
       it was born in: openT = 9·((closesBefore+0.5)/53) — strict
       cause→effect (parent closes → neighbours open) and every
       openT < closeT by construction.
       → PATH (9–12 s): the 25 path cells light violet in order
         (pathT = 9 + 3·i/24) while the polyline draws start→goal
         (dashoffset 1→0 over the same window; all segments equal
         length, so the draw tip rides the cell lighting exactly).
       → DRIVE (12–20 s): the robot walks the path cell centres at
         constant speed (one 0.5 m cell per 1/3 s = 1.5 m/s),
         translate linear at the 25 cell-boundary keyTimes (the
         brief's sanctioned alternative to 1 s steps — 1 s steps
         would alias 1/3 s cells), heading turns at corners inside
         ±0.04 s windows; the greedy dashed line slams wall B —
         danger flash + X on the hit cell (3,5) at 12.5 s.
       → RESET (20–24 s): the LIT world (tints + path + greedy)
         fades out over 400 ms (the L4-sanctioned crossfade), the
         robot hands back to its start pose inside the hidden
         window, and the last frame EQUALS the first frame —
         all cells dim, robot at start — so the wrap is seamless
         by construction, not by crossfade.
     · L4 seam, asserted below: every emitted opacity/values
       string satisfies values[0] == values[last]; the robot's
       t=24 pose == its t=0 pose == the start cell centre; the
       two 400 ms masks (LIT world out at 20 s / in at 23.6 s,
       robot out at 20 s / in at 20.9 s) ride the same 24 s clock
       and their endpoints coincide pixel-wise with the static
       frame (everything they hide/fade is at the same composed
       pixels at both ends).
     · Cell tints use calcMode="discrete" (a tint switch is a
       step); the robot and the polyline draw use calcMode=
       "linear"; all movers share DUR with begin at document
       time 0 — ONE clock (L1/L5).

   No user-visible text lives here (the texts law): this script
   prints diagnostics only, the emitted module carries numbers.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildAstarRun,
  buildGreedyRun,
  START,
  GOAL,
  COLS,
  ROWS,
  cellToWorld,
  PLANNING_GRID,
} from "../src/lib/planning/scenario.ts";
import { isBlocked } from "../src/lib/planning/astar.ts";
import { fitView } from "../src/components/animations/robotics/rb-kit/units.ts";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");
const OUT = path.join(
  REPO,
  "src/components/animations/ambient/robotics/rb-planning-loop-samples.ts"
);

/* ---------- the clock ---------- */
const DUR = 24; /* L6: stated period, inside 20–40 s */
const EXPAND_END = 9; /* expansion phase 0–9 s */
const PATH_END = 12; /* path phase 9–12 s */
const DRIVE_END = 20; /* drive phase 12–20 s */
const SNAP_KT = 0.87; /* hidden all-off snap at 20.88 s — inside the
   LIT mask's opacity-0 window (0.85→0.9833), so per-layer strings
   return to their dim t=0 value invisibly (L4 by construction) */
const CLOSES = 53; /* the real run's close count (asserted) */

/* tint strengths (opacity peaks; the fills are static per layer) */
const AMBER_OP = 0.3;
const GREEN_OP = 0.42;
const VIOLET_OP = 0.62;

/* caption windows (seconds → loop fractions): each holds ≥ 2.5 s at
   FULL contrast after Timed's 2×3 % fades (measured below, L3) */
const CAP_S = { flood: [0, 8.7], path: [8.7, 12.7], drive: [12.7, 19.6], reset: [19.6, 24] };
const frac = (s) => Number((s / DUR).toFixed(4));

/* ---------- the screen map: ONE world→stage conversion ---------- */
const VIEW = fitView({ minX: -0.4, minY: -0.4, maxX: 6.4, maxY: 4.4 }, 480, 270, 12);
const PXM = VIEW.pxPerM;
const S = (p) => VIEW.toScreen(p); /* q2'd inside the kit */

const f2 = (v) => {
  const r = Math.round(v * 100) / 100;
  return Object.is(r, -0) ? 0 : r;
};
const f4 = (v) => Number(v.toFixed(4));
const kt4 = (v) => v.toFixed(4);

/* ---------- board + cells ---------- */
const TL = S({ x: 0, y: 4 }); /* world top-left (row 0 is the TOP row) */
const BR = S({ x: 6, y: 0 });
const BOARD = { x: f2(TL.x), y: f2(TL.y), w: f2(BR.x - TL.x), h: f2(BR.y - TL.y) };
const CELL_W = f2(BOARD.w / COLS);
const CELL_H = f2(BOARD.h / ROWS);
const cellRect = (c, r) => ({
  x: f2(BOARD.x + c * (BOARD.w / COLS)),
  y: f2(BOARD.y + r * (BOARD.h / ROWS)),
  w: CELL_W,
  h: CELL_H,
});

/* the static grid: hairline cell borders as ONE path (rundown DOM) */
const segs = [];
for (let c = 1; c < COLS; c++) {
  const x = f2(BOARD.x + c * (BOARD.w / COLS));
  segs.push(`M ${x} ${BOARD.y} L ${x} ${f2(BOARD.y + BOARD.h)}`);
}
for (let r = 1; r < ROWS; r++) {
  const y = f2(BOARD.y + r * (BOARD.h / ROWS));
  segs.push(`M ${BOARD.x} ${y} L ${f2(BOARD.x + BOARD.w)} ${y}`);
}
const GRID_D = segs.join(" ");

/* blocked cells — static wall rects, row-major */
const BLOCKED_S = [];
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    if (PLANNING_GRID.blocked[r * COLS + c]) BLOCKED_S.push(cellRect(c, r));
  }
}

/* ---------- the run ---------- */
const run = buildAstarRun();
const greedy = buildGreedyRun();

/* per-cell event times: openT = 9·((closesBefore+0.5)/53) at the
   cell's FIRST open event; closeT = 9·(closeOrdinal/53) */
let closeCount = 0;
const cellMap = new Map(); /* key → { c, r, openT, closeT } */
for (const e of run.events) {
  const k = `${e.cell.c},${e.cell.r}`;
  if (e.kind === "open") {
    if (!cellMap.has(k))
      cellMap.set(k, { c: e.cell.c, r: e.cell.r, openT: EXPAND_END * ((closeCount + 0.5) / CLOSES), closeT: null });
  } else if (e.kind === "close") {
    closeCount++;
    const rec = cellMap.get(k);
    if (!rec) throw new Error(`close without open @${k}`);
    rec.closeT = EXPAND_END * (closeCount / CLOSES);
  }
}
if (closeCount !== CLOSES) throw new Error(`closes ${closeCount} ≠ ${CLOSES}`);

const pathIdx = new Map(run.path.map((p, i) => [`${p.c},${p.r}`, i]));
const pathTof = (i) => EXPAND_END + (PATH_END - EXPAND_END) * (i / (run.path.length - 1));

/* row-major cell records (deterministic order) */
const recs = [...cellMap.values()].sort((a, b) => a.r * COLS + a.c - (b.r * COLS + b.c));

/* CELLS — the truth table (≤ 96 entries: only cells that opened) */
const CELLS = recs.map((rec) => {
  const rect = cellRect(rec.c, rec.r);
  const i = pathIdx.get(`${rec.c},${rec.r}`);
  const onPath = i !== undefined;
  return {
    c: rec.c,
    r: rec.r,
    x: rect.x,
    y: rect.y,
    w: rect.w,
    h: rect.h,
    openT: f4(rec.openT),
    closeT: rec.closeT == null ? null : f4(rec.closeT),
    onPath,
    pathT: onPath ? f4(pathTof(i)) : null,
  };
});

/* LAYERS — the render-ready projection: one discrete opacity window
   per tint. amber [openT → closeT|snap] · green [closeT → snap] ·
   violet [pathT → snap]; every string starts and ends at 0 (L4). */
const LAYERS = [];
for (const rec of recs) {
  const rect = cellRect(rec.c, rec.r);
  const i = pathIdx.get(`${rec.c},${rec.r}`);
  const kOpen = kt4(f4(rec.openT) / DUR);
  const kClose = rec.closeT == null ? SNAP_KT.toFixed(4) : kt4(f4(rec.closeT) / DUR);
  LAYERS.push({ role: "amber", ...rect, op: `0;${AMBER_OP};0;0`, kt: `0.0000;${kOpen};${kClose};1.0000` });
  if (rec.closeT != null)
    LAYERS.push({ role: "green", ...rect, op: `0;${GREEN_OP};0;0`, kt: `0.0000;${kClose};${SNAP_KT.toFixed(4)};1.0000` });
  if (i !== undefined) {
    const kPath = kt4(f4(pathTof(i)) / DUR);
    LAYERS.push({ role: "violet", ...rect, op: `0;${VIOLET_OP};0;0`, kt: `0.0000;${kPath};${SNAP_KT.toFixed(4)};1.0000` });
  }
}

/* ---------- the path polyline ---------- */
const pathPts = run.path.map((p) => {
  const s = S(cellToWorld(p.c, p.r));
  return [f2(s.x), f2(s.y)];
});
const PATH_D = `M ${pathPts.map(([x, y]) => `${x} ${y}`).join(" L ")}`;

/* the draw-on window (component inlines it so scan-smil verifies the
   dash law statically — keep in sync): dasharray "1 1" on
   pathLength 1, offset 1 = hidden → 0 = drawn over 9–12 s (linear,
   equal-length segments so the tip rides the violet cell order),
   then a snap to −1 (also fully hidden) inside the LIT mask's
   opacity-0 window, holding to the wrap. Span |−1−1| = 2 is a
   multiple of the dash period 2 (scan-smil DASH law). */
const DRAW_V = "1;1;0;0;-1;-1";
const DRAW_KT = "0;0.375;0.5;0.86;0.87;1";

/* ---------- the robot ---------- */
/* screen heading per segment (deg, y-down): E=0 · S=+90 · N=−90 · W=180 */
const dirs = [];
for (let i = 0; i < run.path.length - 1; i++) {
  const dc = run.path[i + 1].c - run.path[i].c;
  const dr = run.path[i + 1].r - run.path[i].r;
  if (dc === 1) dirs.push(0);
  else if (dc === -1) dirs.push(180);
  else if (dr === 1) dirs.push(90);
  else dirs.push(-90);
}
const deg = (v) => `${f2(v)}`;
const pair = (pt) => `${pt[0]} ${pt[1]}`;

/* drive 12→20 s: 24 equal segments → one cell per 1/3 s, constant speed */
function driveKtOf(i) {
  return (PATH_END + (i * (DRIVE_END - PATH_END)) / (run.path.length - 1)) / DUR;
}

/* translate: hold at start until 12 s, ride the 25 cell-boundary
   keyTimes (the brief's sanctioned alternative to 1 s steps — cells
   take 1/3 s, 1 s steps would alias), hold the goal through the
   400 ms fade-out, jump back to the start inside the hidden window,
   hold to the wrap — values[0] == values[last] == start (L4). */
const rtKt = ["0.0000", kt4(driveKtOf(0))];
const rtV = [pair(pathPts[0]), pair(pathPts[0])];
for (let i = 1; i < run.path.length; i++) {
  rtKt.push(kt4(driveKtOf(i)));
  rtV.push(pair(pathPts[i]));
}
rtKt.push("0.8500", "0.8550", "1.0000");
rtV.push(pair(pathPts[pathPts.length - 1]), pair(pathPts[0]), pair(pathPts[0]));
const R_T = rtV.join(";");
const R_T_KT = rtKt.join(";");

/* rotate: constant heading per segment (the honest grid motion),
   90° pivots inside ±0.04 s windows at the corner keyTimes; after
   arrival it holds the final heading through the fade, resets to
   the first heading inside the hidden window — seamed. */
const EPS_S = 0.04; /* half-window of the corner pivot, seconds */
const rrKt = ["0.0000"];
const rrV = [deg(dirs[0])];
for (let i = 1; i < run.path.length - 1; i++) {
  rrKt.push(kt4(driveKtOf(i) - EPS_S / DUR));
  rrV.push(deg(dirs[i - 1]));
  rrKt.push(kt4(driveKtOf(i) + EPS_S / DUR));
  rrV.push(deg(dirs[i]));
}
rrKt.push("0.8500", "0.8550", "1.0000");
rrV.push(deg(dirs[dirs.length - 1]), deg(dirs[0]), deg(dirs[0]));
const R_ROT = rrV.join(";");
const R_ROT_KT = rrKt.join(";");

const START_POSE = { x: pathPts[0][0], y: pathPts[0][1], rot: f2(dirs[0]) };
const START_DOT = { x: pathPts[0][0], y: pathPts[0][1] };
const GOAL_DOT = { x: pathPts[pathPts.length - 1][0], y: pathPts[pathPts.length - 1][1] };

/* robot glyph dims: the kit's metre-true 0.40 × 0.30 m chassis */
const CH_W = f2(0.4 * PXM);
const CH_H = f2(0.3 * PXM);

/* ---------- the greedy foil ---------- */
const gA = S(cellToWorld(START.c, START.r));
const gB = S(cellToWorld(greedy.hit.c, greedy.hit.r));
const GREEDY = {
  x1: f2(gA.x),
  y1: f2(gA.y),
  x2: f2(gB.x),
  y2: f2(gB.y),
  hit: cellRect(greedy.hit.c, greedy.hit.r),
  inT: 12.2, /* the dashed line darts out */
  hitT: 12.5, /* the slam: danger flash + X on the hit cell */
  flashOffT: 13.0, /* the flash is brief; the X stays for the drive */
};

/* ---------- the two opacity masks (component inlines the SAME
   literal strings so scan-smil verifies them statically — keep in
   sync): LIT world fades out 20→20.4 s and back in 23.6→24 s over
   coincident pixels; the robot fades out with it, hands back to the
   start pose hidden, and fades in at the start 20.9→21.3 s.
   KeyTimes carry 5 decimals so the 400 ms windows are exact
   (20/24 rounds to 0.83333, not 0.8333). */
const OP_LIT_V = "1;1;0;0;1";
const OP_LIT_KT = "0;0.83333;0.85;0.98333;1";
const OP_ROB_V = "1;1;0;0;1;1";
const OP_ROB_KT = "0;0.83333;0.85;0.87083;0.8875;1";

/* ---------- the seam & law checks (generator = the assertor) ---------- */
const problems = [];
const notes = [];

if (!run.reachable) problems.push("A* unreachable");
if (run.cost !== 24) problems.push(`cost ${run.cost} ≠ 24`);
if (run.closed !== CLOSES) problems.push(`closed ${run.closed} ≠ ${CLOSES}`);
if (run.path.length !== 25) problems.push(`path ${run.path.length} ≠ 25`);
if (!greedy.hit || greedy.hit.c !== 3 || greedy.hit.r !== 5) problems.push("greedy hit ≠ (3,5)");
if (DUR < 20 || DUR > 40) problems.push(`period ${DUR} outside 20–40 (L6)`);

/* keyTimes shape helper: span [0,1], strictly monotonic AFTER rounding */
function checkKt(name, ktStr, nVals) {
  const parts = ktStr.split(";");
  if (parts.length !== nVals) problems.push(`${name}: ${parts.length} keyTimes vs ${nVals} values`);
  if (Number(parts[0]) !== 0 || Number(parts[parts.length - 1]) !== 1) problems.push(`${name}: span`);
  for (let i = 1; i < parts.length; i++) {
    if (!(Number(parts[i]) > Number(parts[i - 1]))) problems.push(`${name}: mono @${i}`);
  }
}
/* per-string L4 seam: values[0] == values[last] */
function checkSeam(name, vStr) {
  const parts = vStr.split(";");
  if (parts[0] !== parts[parts.length - 1]) problems.push(`${name}: seam (${parts[0]} → ${parts[parts.length - 1]})`);
}

for (const l of LAYERS) {
  checkKt(`layer ${l.role}@${l.x},${l.y}`, l.kt, l.op.split(";").length);
  checkSeam(`layer ${l.role}@${l.x},${l.y}`, l.op);
}
checkKt("R_T", R_T_KT, R_T.split(";").length);
checkSeam("R_T", R_T);
checkKt("R_ROT", R_ROT_KT, R_ROT.split(";").length);
checkSeam("R_ROT", R_ROT);
/* the robot's t=24 pose == its t=0 pose == the start cell centre */
if (rtV[0] !== pair(pathPts[0]) || rtV[rtV.length - 1] !== pair(pathPts[0]))
  problems.push("robot wrap pose ≠ start pose");
if (rrV[0] !== deg(dirs[0]) || rrV[rrV.length - 1] !== deg(dirs[0]))
  problems.push("robot wrap heading ≠ start heading");
if (START_POSE.x !== pathPts[0][0] || START_POSE.y !== pathPts[0][1]) problems.push("START_POSE ≠ pathPts[0]");

/* cell-truth laws */
for (const c of CELLS) {
  if (isBlocked(PLANNING_GRID, c.c, c.r)) problems.push(`opened cell (${c.c},${c.r}) is blocked`);
  if (c.openT <= 0) problems.push(`cell (${c.c},${c.r}) openT ≤ 0`);
  if (c.closeT != null && !(c.openT < c.closeT)) problems.push(`cell (${c.c},${c.r}) openT ≥ closeT`);
  if (c.onPath && !(c.pathT > c.closeT)) problems.push(`cell (${c.c},${c.r}) pathT ≤ closeT`);
}
if (CELLS.length > COLS * ROWS) problems.push("more cell entries than grid cells");
for (const p of run.path) {
  if (!cellMap.has(`${p.c},${p.r}`)) problems.push(`path cell (${p.c},${p.r}) never opened`);
}
/* the goal closes exactly at the end of the expansion phase */
if (f4(cellMap.get(`${GOAL.c},${GOAL.r}`).closeT) !== EXPAND_END) problems.push("goal closeT ≠ 9 s");

/* caption plateaus at full contrast (window − 2 × 3 % fades, L3).
   CAP_S windows are SECONDS: plateau = span − 2·0.03·DUR */
const plateau = (w) => w[1] - w[0] - 2 * 0.03 * DUR;
for (const [name, w] of [["FLOOD", CAP_S.flood], ["PATH", CAP_S.path], ["DRIVE", CAP_S.drive], ["RESET", CAP_S.reset]]) {
  const p = plateau(w);
  notes.push(`caption ${name}: ${(w[1] - w[0]).toFixed(1)} s window → ${p.toFixed(2)} s full contrast (L3 needs ≥ 2.5)`);
  if (p < 2.5) problems.push(`caption ${name} plateau ${p.toFixed(2)} s < 2.5`);
}

/* the 400 ms masks (L4 crossfade allowance), read off the emitted strings */
const fadeMs = (a, b) => Math.round((b - a) * DUR * 1000);
const litKt = OP_LIT_KT.split(";").map(Number);
const robKt = OP_ROB_KT.split(";").map(Number);
checkKt("OP_LIT", OP_LIT_KT, OP_LIT_V.split(";").length);
checkSeam("OP_LIT", OP_LIT_V);
checkKt("OP_ROB", OP_ROB_KT, OP_ROB_V.split(";").length);
checkSeam("OP_ROB", OP_ROB_V);
if (fadeMs(litKt[1], litKt[2]) !== 400) problems.push("LIT fade-out ≠ 400 ms");
if (fadeMs(litKt[3], litKt[4]) !== 400) problems.push("LIT fade-in ≠ 400 ms");
if (fadeMs(robKt[3], robKt[4]) !== 400) problems.push("robot fade-in ≠ 400 ms");

/* the dash draw law (the component inlines DRAW_V/DRAW_KT) */
checkKt("DRAW", DRAW_KT, DRAW_V.split(";").length);
/* scan-smil exempts stroke-dashoffset from the seam rule; the DASH law
   wants the offset span to be a multiple of the dash period (1+1) */
const drawSpan = Math.abs(Number(DRAW_V.split(";")[DRAW_V.split(";").length - 1]) - Number(DRAW_V.split(";")[0]));
if (drawSpan % 2 !== 0) problems.push(`draw offset span ${drawSpan} not a multiple of the dash period 2`);

/* L2: the grid fills the stage */
const fill = BOARD.w / 480;
if (fill < 0.55) problems.push(`L2 grid width ${(fill * 100).toFixed(1)}% < 55%`);
notes.push(`L2: grid ${BOARD.w.toFixed(1)}×${BOARD.h.toFixed(1)} px = ${(fill * 100).toFixed(1)}% of the 480 stage (≥ 55%), PXM = ${PXM}`);

/* masks: snap windows hidden under the LIT mask's opacity-0 span */
if (!(0.85 < SNAP_KT && SNAP_KT < 0.9833)) problems.push("SNAP_KT outside the hidden window");

notes.push(`cells: ${CELLS.length} opened (of ${COLS * ROWS}) → ${LAYERS.length} tint layers (${recs.filter((r) => r.closeT != null).length} green + ${recs.length} amber + ${run.path.length} violet)`);
notes.push(`expansion: closes at 9·k/53 (k = 1..53, goal closes at 9.00 s); opens at 9·(k+0.5)/53 (seed opens at ${(EXPAND_END * 0.5 / CLOSES).toFixed(3)} s)`);
notes.push(`drive: ${run.path.length - 1} segments over ${DRIVE_END - PATH_END} s = 1.5 m/s constant, heading pivots ±${EPS_S}s at corners; robot strings R_T(${rtKt.length} kt) + R_ROT(${rrKt.length} kt)`);
notes.push(`greedy: line (${GREEDY.x1},${GREEDY.y1})→(${GREEDY.x2},${GREEDY.y2}) slams (${greedy.hit.c},${greedy.hit.r}) at ${GREEDY.hitT} s, flash ${GREEDY.hitT}–${GREEDY.flashOffT} s`);

if (problems.length) {
  console.error("✗ d9-loop-samples: the run violates the loop laws — NOT emitted:");
  for (const p of problems) console.error("  ✗ " + p);
  process.exit(1);
}

/* ---------- emit ---------- */
const q = (v) => JSON.stringify(v);
const lines = [];
lines.push("/* ============================================================");
lines.push("   Rb-planning loop samples — GENERATED by");
lines.push("   scripts/d9-loop-samples.mjs (bun scripts/d9-loop-samples.mjs).");
lines.push("   DO NOT HAND-TUNE — regenerate instead; run it twice and diff:");
lines.push("   the output is byte-identical by construction (the scenario is");
lines.push("   authored — no stochastic source at all).");
lines.push("");
lines.push("   Provenance (L5 — the real algorithm, seeded):");
lines.push("   · the search is buildAstarRun() from src/lib/planning/");
lines.push("     scenario.ts — the REAL A* over the 12×8 occupancy grid");
lines.push(`     (cost ${run.cost}, ${run.closed} closes, ${run.opened} opens), with`);
lines.push("     buildGreedyRun() as the foil (slams wall B at (3,5)). The");
lines.push("     guided scene, the CI law and this loop replay the SAME module.");
lines.push("   · the screen map is the kit's ONE conversion (rb-kit/units.ts):");
lines.push("     fitView({minX:-0.4,minY:-0.4,maxX:6.4,maxY:4.4}, 480, 270, 12)");
lines.push(`     → PXM = ${PXM} px/m, ORIGIN = (${q(f2(VIEW.origin.x))}, ${q(f2(VIEW.origin.y))}).`);
lines.push("");
lines.push("   The clock (L1/L5 — ONE clock, §6): DUR = 24 s. ONE cycle =");
lines.push("   EXPAND 0–9 s: the 53 closes span the phase linearly, cell");
lines.push("   closeT = 9·(closeOrdinal/53) (goal closes exactly at 9.00 s),");
lines.push("   a cell's amber OPEN tint appears at 9·((closesBefore+0.5)/53)");
lines.push("   and switches to the green CLOSED tint at its closeT —");
lines.push("   calcMode discrete per tint layer. PATH 9–12 s: the 25 path");
lines.push("   cells light violet in order (pathT = 9+3·i/24) while the");
lines.push("   polyline draws (dashoffset 1→0, linear, equal segments so the");
lines.push("   tip rides the cell order). DRIVE 12–20 s: the robot walks the");
lines.push("   path cell centres at 1.5 m/s (25 boundary keyTimes — cells");
lines.push("   take 1/3 s; the brief's sanctioned alternative to 1 s steps),");
lines.push("   heading pivots ±0.04 s at corners; the greedy dashed line");
lines.push("   slams wall B — danger flash + X on (3,5) at 12.5 s. RESET");
lines.push("   20–24 s: the LIT world fades out 400 ms (the L4-sanctioned");
lines.push("   crossfade), all layers snap dim inside the hidden window,");
lines.push("   the robot hands back to its start pose and fades in there.");
lines.push("");
lines.push("   L4 seam, asserted at generation (construction, not hope):");
lines.push(`   · every tint layer's opacity string satisfies values[0] ==`);
lines.push(`     values[last] == "0" — all ${LAYERS.length} of them;`);
lines.push("   · the robot's t=24 pose == its t=0 pose == the start cell");
lines.push("     centre (translate and heading both seamed);");
lines.push("   · the two 400 ms masks (OP_LIT, OP_ROB — the component inlines");
lines.push("     the same literal strings; keep in sync) end where they start,");
lines.push("     and everything they hide at the wrap sits at the composed");
lines.push("     first-frame pixels — the last frame EQUALS the first.");
lines.push("");
lines.push("   Windows (fractions of the 24 s loop): captions CAP_FLOOD/");
lines.push("   CAP_PATH/CAP_DRIVE/CAP_RESET — ONE centred slot (each holds");
lines.push("   ≥ 2.5 s FULL contrast after Timed's 3 % fades, L3 — measured");
lines.push("   at generation); the LIT/robot masks and the polyline draw");
lines.push("   window are stated above. No user-visible text lives in this");
lines.push("   module (the texts law).");
lines.push("   ============================================================ */");
lines.push("");
lines.push(`export const DUR = ${DUR};`);
lines.push("");
lines.push("/* the fitView map (world m, y-up → stage px, y-down) — for tests */");
lines.push(`export const PXM = ${PXM};`);
lines.push(`export const ORIGIN = { x: ${f2(VIEW.origin.x)}, y: ${f2(VIEW.origin.y)} };`);
lines.push("");
lines.push("/* the board: the 6×4 m grid on screen, its cell size, and the");
lines.push("   static hairline grid (ONE path of cell borders) */");
lines.push(`export const BOARD = { x: ${BOARD.x}, y: ${BOARD.y}, w: ${BOARD.w}, h: ${BOARD.h} };`);
lines.push(`export const CELL_W = ${CELL_W};`);
lines.push(`export const CELL_H = ${CELL_H};`);
lines.push(`export const GRID_D = ${q(GRID_D)};`);
lines.push("/* the blocked cells: static wall rects, row-major */");
lines.push(`export const BLOCKED_S: Array<{ x: number; y: number; w: number; h: number }> = [`);
for (const b of BLOCKED_S) lines.push(`  { x: ${b.x}, y: ${b.y}, w: ${b.w}, h: ${b.h} },`);
lines.push("];");
lines.push("");
lines.push("/* the truth table: every cell that actually opened (≤ 96), with");
lines.push("   its real event times in seconds (openT/closeT/pathT) */");
lines.push(
  "export const CELLS: Array<{ c: number; r: number; x: number; y: number; w: number; h: number; openT: number; closeT: number | null; onPath: boolean; pathT: number | null }> = ["
);
for (const c of CELLS)
  lines.push(
    `  { c: ${c.c}, r: ${c.r}, x: ${c.x}, y: ${c.y}, w: ${c.w}, h: ${c.h}, openT: ${c.openT}, closeT: ${c.closeT == null ? "null" : c.closeT}, onPath: ${c.onPath}, pathT: ${c.pathT == null ? "null" : c.pathT} },`
  );
lines.push("];");
lines.push("/* the render-ready tint layers: one discrete opacity window per");
lines.push("   tint (amber open → green closed → violet path), every string");
lines.push("   seamed (values[0] == values[last] == 0) */");
lines.push(
  'export const LAYERS: Array<{ role: "amber" | "green" | "violet"; x: number; y: number; w: number; h: number; op: string; kt: string }> = ['
);
for (const l of LAYERS)
  lines.push(`  { role: ${q(l.role)}, x: ${l.x}, y: ${l.y}, w: ${l.w}, h: ${l.h}, op: ${q(l.op)}, kt: ${q(l.kt)} },`);
lines.push("];");
lines.push("");
lines.push("/* the path: 25 screen points, the polyline data, and the draw-on");
lines.push("   window (dashoffset on pathLength 1 — span 2 = one dash period) */");
lines.push(`export const PATH_PTS: Array<[number, number]> = [`);
for (const p of pathPts) lines.push(`  [${p[0]}, ${p[1]}],`);
lines.push("];");
lines.push(`export const PATH_D = ${q(PATH_D)};`);
lines.push(`export const DRAW_V = ${q(DRAW_V)};`);
lines.push(`export const DRAW_KT = ${q(DRAW_KT)};`);
lines.push("");
lines.push("/* the robot: translate (screen px) + rotate (screen degrees) over");
lines.push("   the shared 24 s clock; hold-start → drive → hidden handback →");
lines.push("   hold-start (values[0] == values[last] == the start pose) */");
lines.push(`export const R_T = ${q(R_T)};`);
lines.push(`export const R_T_KT = ${q(R_T_KT)};`);
lines.push(`export const R_ROT = ${q(R_ROT)};`);
lines.push(`export const R_ROT_KT = ${q(R_ROT_KT)};`);
lines.push("/* the start pose == the t=0 AND t=24 pose (the seam pin) */");
lines.push(`export const START_POSE = { x: ${START_POSE.x}, y: ${START_POSE.y}, rot: ${START_POSE.rot} };`);
lines.push(`export const START_DOT = { x: ${START_DOT.x}, y: ${START_DOT.y} };`);
lines.push(`export const GOAL_DOT = { x: ${GOAL_DOT.x}, y: ${GOAL_DOT.y} };`);
lines.push("");
lines.push("/* the robot glyph's metre-true chassis, in px (0.40 × 0.30 m) */");
lines.push(`export const CH_W = ${CH_W};`);
lines.push(`export const CH_H = ${CH_H};`);
lines.push("");
lines.push("/* the greedy foil: dashed line start→hit, the hit cell rect, and");
lines.push("   its beat times (line in / slam + flash / flash off), seconds */");
lines.push(
  `export const GREEDY = { x1: ${GREEDY.x1}, y1: ${GREEDY.y1}, x2: ${GREEDY.x2}, y2: ${GREEDY.y2}, hit: { x: ${GREEDY.hit.x}, y: ${GREEDY.hit.y}, w: ${GREEDY.hit.w}, h: ${GREEDY.hit.h} }, inT: ${GREEDY.inT}, hitT: ${GREEDY.hitT}, flashOffT: ${GREEDY.flashOffT} };`
);
lines.push("");
lines.push("/* caption windows (loop fractions) — ONE centred slot */");
lines.push(`export const CAP_FLOOD: [number, number] = [${frac(CAP_S.flood[0])}, ${frac(CAP_S.flood[1])}];`);
lines.push(`export const CAP_PATH: [number, number] = [${frac(CAP_S.path[0])}, ${frac(CAP_S.path[1])}];`);
lines.push(`export const CAP_DRIVE: [number, number] = [${frac(CAP_S.drive[0])}, ${frac(CAP_S.drive[1])}];`);
lines.push(`export const CAP_RESET: [number, number] = [${frac(CAP_S.reset[0])}, ${frac(CAP_S.reset[1])}];`);
lines.push("/* the two 400 ms opacity masks — the component inlines the SAME");
lines.push("   literal strings so scan-smil verifies them statically */");
lines.push(`export const OP_LIT_V = ${q(OP_LIT_V)};`);
lines.push(`export const OP_LIT_KT = ${q(OP_LIT_KT)};`);
lines.push(`export const OP_ROB_V = ${q(OP_ROB_V)};`);
lines.push(`export const OP_ROB_KT = ${q(OP_ROB_KT)};`);
lines.push("");

fs.writeFileSync(OUT, lines.join("\n"), "utf8");
const bytes = Buffer.byteLength(lines.join("\n"), "utf8");

/* ---------- the summary ---------- */
console.log("d9-loop-samples: emitted", path.relative(REPO, OUT));
console.log(`  cells ${CELLS.length} opened · layers ${LAYERS.length} · keyframes R_T ${rtKt.length} / R_ROT ${rrKt.length} · bytes ${bytes}`);
console.log(`  clock: ${DUR} s = expand 0–9 (53 closes linear) → path 9–12 (25 violet + draw) → drive 12–20 (1.5 m/s) → reset 20–24`);
console.log(`  SEAM per-string values[0]==values[last]: ${LAYERS.length + 2}/${LAYERS.length + 2} layer+robot strings (+2 masks by shape)`);
console.log(`  SEAM robot wrap pose: R_T[0] == R_T[last] == ${pair(pathPts[0])} == start cell centre; heading ${deg(dirs[0])}°`);
console.log(`  captions full-contrast plateaus (s): ${[["FLOOD", CAP_S.flood], ["PATH", CAP_S.path], ["DRIVE", CAP_S.drive], ["RESET", CAP_S.reset]].map(([n, w]) => `${n} ${plateau(w).toFixed(2)}`).join(" · ")}`);
for (const n of notes) console.log("  · " + n);
console.log("  ✓ all loop laws checked at generation");
