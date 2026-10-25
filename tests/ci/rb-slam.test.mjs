/*
 * RB-SLAM — the D7 laws as a test (master contract: agent-ctx/d7-contract.md).
 *
 *   Run: bun tests/ci/rb-slam.test.mjs   (bun imports TS natively)
 *
 * The scenes draw ONLY from src/lib/slam/slam.ts, so these asserts
 * pin the module itself — the worked-example numbers it prints and
 * the map/graph semantics its steps render:
 *   - GRID TRUTH: scanning really maps — every beam's sampled cells
 *     are free-or-occupied (never unknown after the ray passes),
 *     every occupied cell lies ON a WALLS segment (≤ res·1.5), and
 *     the rover's 0.25 m footprint is FREE at every station in the
 *     map as of its own scan (the kit's D2c occupancy guard);
 *   - RAY STOP (Director 03:19/06:15): at every sampled time (10
 *     stations + 10 drifted + 41 fan-step path poses) every one of
 *     the 24 beams stops at its FIRST wall hit or the max range —
 *     the straight ray crosses no wall before its endpoint, the
 *     endpoint is inside the grid, reported hits sit ON a wall, and
 *     no beam walks through a phantom occupied cell mid-room;
 *   - COVERAGE: the map only grows — 0 at stage 0, non-decreasing,
 *     final inside (0.6, 0.95);
 *   - DRIFT: the analytic envelope starts exactly at (0,0,0), grows
 *     monotonically along STATION_ARC, lands at LOOP_ERROR_M by the
 *     last station, never exceeds DRIFT_MAX_M + 0.01, and the start
 *     is the gauge (DRIFTED_STATIONS[0] == STATIONS[0]);
 *   - GRAPH: 10 nodes; 9 odom + 3 retrace match + 1 loop edges; the
 *     loop edge measures the TRUE S9→S0 delta and the match edges
 *     the true pair deltas (scan-match truth); odom edges measure
 *     the DRIFTED deltas (what odometry actually reports);
 *   - CLOSURE: relaxation lands within one 10 cm cell of truth
 *     (relaxError < 0.10 < LOOP_ERROR_M) and an odometry-only graph
 *     relaxes to exactly the drifted chain (no constraints, no
 *     correction — the gauge node never moves);
 *   - HYDRATION: every exported float carries ≤ 2 decimals (q2) and
 *     every grid cell is the int 0|1|2;
 *   - LOOP CLOCK: rb-slam-loop-samples.ts (agent 3-b) — DUR 24, KT
 *     strictly increasing 0→1, the L4 rover seam (t=0 == t=1 within
 *     1 px), caption windows ≥ 2.5 s. Skipped loudly until that
 *     module lands; the parent re-runs this test after the merge.
 *   - HYGIENE: /drone/i → zero in the slam module + slam scenes.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  WALLS, STATIONS, STATION_ARC, GRID, GRID_STAGES, GRID_CELLS,
  mapCoverage, driftAt, DRIFT_MAX_M, DRIFTED_STATIONS, PATH_LEN_M,
  buildPoseGraph, relaxGraph, relaxError, LOOP_ERROR_M,
  GRAPH_NODES_DRIFTED, GRAPH_NODES_RELAXED, GRAPH_EDGES,
  TRAIL_TRUE, TRAIL_DRIFTED, RAYS_PER_SCAN, SCAN_FOV_DEG, RANGE_M,
  poseAlongPath, scanHits,
} from "../../src/lib/slam/slam.ts";
import { rayHits, footprintInOccupied } from "../../src/components/animations/robotics/rb-kit/geometry.ts";
import { q2 } from "../../src/components/animations/robotics/rb-kit/units.ts";

const near = (a, b, eps) => Math.abs(a - b) <= eps;
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const FOOTPRINT_R = 0.25; /* the D2c footprint radius the scenes guard with */

/* ---------- A. GRID TRUTH: scanning really maps the room ---------- */
strictEq("11 grid snapshots (all-unknown stage 0 + one per station)", GRID_STAGES.length, STATIONS.length + 1);
ok("stage 0 is the all-unknown grid (GRID_CELLS cells, every one 0)",
  GRID_STAGES[0].length === GRID_CELLS && GRID_STAGES[0].every((c) => c === 0));

/* (1) the beam law. Walk every beam of every station INDEPENDENTLY —
   re-derived FOV angles, the kit's real ray–wall hit (itself pinned
   by rb-kit.test.mjs), re-implemented cell indexing — and require
   every cell the beam's sampling touches to be known in
   GRID_STAGES[k+1]. The walk runs at the module's documented res/2
   sampling cadence (the D2 naive-recomputation pattern): a finer
   walk would demand the impossible, since a ray clipping a cell
   corner leaves a < res/2 chord sliver that NO point sampler can
   stamp (206 such slivers measured across this world at a 1 cm
   walk). A broken stamping loop — wrong index math, inverted break,
   stage off by one — still leaves whole unknown runs, which this
   walk catches. The hit cell is asserted occupied too. */
const cellAt = (x, y) => {
  const col = Math.floor((x - GRID.origin.x) / GRID.res);
  const row = Math.floor((y - GRID.origin.y) / GRID.res);
  if (col < 0 || col >= GRID.cols || row < 0 || row >= GRID.rows) return -1;
  return row * GRID.cols + col;
};
let beamsWalked = 0;
let unknownAlongBeams = 0;
let hitCellMisses = 0;
for (let k = 0; k < STATIONS.length; k++) {
  const pose = STATIONS[k];
  const cells = GRID_STAGES[k + 1]; /* stage k+1 = after station k's scan */
  const half = ((SCAN_FOV_DEG / 2) * Math.PI) / 180;
  let stationUnknown = 0;
  let stationHitMisses = 0;
  for (let i = 0; i < RAYS_PER_SCAN; i++) {
    const a = pose.th - half + (2 * half * i) / (RAYS_PER_SCAN - 1);
    const h = rayHits({ x: pose.x, y: pose.y }, a, WALLS);
    const tEnd = h && h.t <= RANGE_M ? h.t : RANGE_M;
    beamsWalked++;
    /* free zone: d = res/2 · s, stopping just short of the hit */
    const steps = Math.floor(tEnd / (GRID.res / 2));
    for (let s = 1; s <= steps; s++) {
      const d = s * (GRID.res / 2);
      if (h && d > tEnd - GRID.res * 0.5) break;
      const idx = cellAt(pose.x + d * Math.cos(a), pose.y + d * Math.sin(a));
      if (idx >= 0 && cells[idx] === 0) stationUnknown++;
    }
    /* the hit cell itself must be OCCUPIED after this scan */
    if (h && h.t <= RANGE_M) {
      const idx = cellAt(h.p.x, h.p.y);
      if (idx >= 0 && cells[idx] !== 2) stationHitMisses++;
    }
  }
  unknownAlongBeams += stationUnknown;
  hitCellMisses += stationHitMisses;
  ok(`station ${k}: all ${RAYS_PER_SCAN} beams stamped known along the walk, hit cells occupied`,
    stationUnknown === 0 && stationHitMisses === 0);
}
ok(`beam law over all ${beamsWalked} beams: 0 unknown cells, 0 unmarked hit cells`,
  unknownAlongBeams === 0 && hitCellMisses === 0);

/* (2) hit cells lie ON the walls: every occupied cell centre in the
   final map sits within res·1.5 of some WALLS segment */
const ptSegDist = (p, seg) => {
  const ex = seg.b.x - seg.a.x;
  const ey = seg.b.y - seg.a.y;
  const l2 = ex * ex + ey * ey;
  let t = l2 === 0 ? 0 : ((p.x - seg.a.x) * ex + (p.y - seg.a.y) * ey) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p.x - (seg.a.x + t * ex), p.y - (seg.a.y + t * ey));
};
let occupiedCells = 0;
let worstWallDist = 0;
{
  const cells = GRID_STAGES[STATIONS.length];
  for (let row = 0; row < GRID.rows; row++) {
    for (let col = 0; col < GRID.cols; col++) {
      if (cells[row * GRID.cols + col] !== 2) continue;
      occupiedCells++;
      const centre = {
        x: GRID.origin.x + (col + 0.5) * GRID.res,
        y: GRID.origin.y + (row + 0.5) * GRID.res,
      };
      worstWallDist = Math.max(worstWallDist, Math.min(...WALLS.map((w) => ptSegDist(centre, w))));
    }
  }
}
ok(`all ${occupiedCells} occupied cells lie ON wall segments (worst ${worstWallDist.toFixed(3)} m ≤ res·1.5)`,
  occupiedCells > 0 && worstWallDist <= GRID.res * 1.5);

/* (2b) THE RAY-STOP LAW (Director 03:19 + 03:56 + 06:15): a lidar ray
   stops at the FIRST occupied cell or the max range — cast in the pure
   module through the kit's rayHits (rb-kit.test.mjs pins the
   intersection math) — so at every sampled time:
   (a) the straight ray origin→endpoint crosses NO wall segment before
       the endpoint (0.011 m tolerance = the q2 display quantisation
       the module reports hits at, ±0.005 per axis — ≪ half a cell);
   (b) the endpoint is inside the grid (0.011 m = the same quantisation
       on the grid rect);
   (c) every REPORTED hit sits ON the wall it claims (≤ 0.02 m);
   (d) the cell shadow: marching the beam at the stamping cadence
       (res/2, the same walk law (1) uses), no cell strictly before the
       endpoint's own cell is occupied unless it is a wall-face cell
       (within res·1.5 of a segment — the tolerance law (2) already
       grants the map). A phantom occupied cell mid-room that a beam
       walks through is exactly the drawn lie the 03:19 review caught.
   Sampled times: the 10 stations + the 10 drifted stations (the
   drifted map's own rays) + 41 poses along the live fan-step path
   poseAlongPath(k/40) — 61 poses × 24 beams. */
{
  const half = ((SCAN_FOV_DEG / 2) * Math.PI) / 180;
  const FINAL = GRID_STAGES[STATIONS.length];
  const poses = [
    ...STATIONS.map((p, k) => [`S${k}`, p]),
    ...DRIFTED_STATIONS.map((p, k) => [`D${k}`, p]),
    ...Array.from({ length: 41 }, (_, k) => [`t${k / 40}`, poseAlongPath(k / 40)]),
  ];
  let raysChecked = 0;
  let throughWalls = 0;
  let outsideGrid = 0;
  let offWallHits = 0;
  let phantomCells = 0;
  for (const [, pose] of poses) {
    const hits = scanHits(pose);
    for (let i = 0; i < RAYS_PER_SCAN; i++) {
      const a = pose.th - half + (2 * half * i) / (RAYS_PER_SCAN - 1);
      const h = hits[i];
      const dx = Math.cos(a);
      const dy = Math.sin(a);
      const tEnd = h ? Math.hypot(h.x - pose.x, h.y - pose.y) : RANGE_M;
      const ex = h ? h.x : pose.x + RANGE_M * dx;
      const ey = h ? h.y : pose.y + RANGE_M * dy;
      raysChecked++;
      /* (b) the endpoint is inside the grid */
      if (
        ex < GRID.origin.x - 0.011 || ex > GRID.origin.x + GRID.cols * GRID.res + 0.011 ||
        ey < GRID.origin.y - 0.011 || ey > GRID.origin.y + GRID.rows * GRID.res + 0.011
      ) outsideGrid++;
      /* (c) a reported hit sits ON the wall it claims */
      if (h && Math.min(...WALLS.map((w) => ptSegDist(h, w))) > 0.02) offWallHits++;
      /* (a) no wall crossing strictly before the endpoint */
      let crossed = false;
      for (const w of WALLS) {
        const segx = w.b.x - w.a.x;
        const segy = w.b.y - w.a.y;
        const denom = dx * segy - dy * segx;
        if (Math.abs(denom) < 1e-12) continue;
        const wx = w.a.x - pose.x;
        const wy = w.a.y - pose.y;
        const t = (wx * segy - wy * segx) / denom;
        const u = (wx * dy - wy * dx) / denom;
        if (t > 0.011 && t < tEnd - 0.011 && u >= -1e-9 && u <= 1 + 1e-9) crossed = true;
      }
      if (crossed) throughWalls++;
      /* (d) the cell shadow: no occupied cell strictly before the
         endpoint's cell unless it is a wall-face cell */
      const idxEnd = cellAt(ex, ey);
      if (!crossed) {
        for (let s = 1; s * (GRID.res / 2) < tEnd - 0.005; s++) {
          const d = s * (GRID.res / 2);
          const idx = cellAt(pose.x + d * dx, pose.y + d * dy);
          if (idx < 0 || idx === idxEnd || FINAL[idx] !== 2) continue;
          const cx = GRID.origin.x + ((idx % GRID.cols) + 0.5) * GRID.res;
          const cy = GRID.origin.y + (Math.floor(idx / GRID.cols) + 0.5) * GRID.res;
          if (Math.min(...WALLS.map((w) => ptSegDist({ x: cx, y: cy }, w))) > GRID.res * 1.5) {
            phantomCells++;
            break;
          }
        }
      }
    }
  }
  ok(`ray-stop law over ${raysChecked} rays (10 stations + 10 drifted + 41 path samples × ${RAYS_PER_SCAN} beams): 0 rays through walls, 0 endpoints outside the grid, 0 hits off-wall, 0 phantom occupied cells walked through`,
    throughWalls === 0 && outsideGrid === 0 && offWallHits === 0 && phantomCells === 0);
}

/* (3) the rover's own footprint is FREE at every station, in the map
   AS OF ITS OWN SCAN — the kit's D2c occupancy guard, radius 0.25 */
for (let k = 0; k < STATIONS.length; k++) {
  const g = { cells: GRID_STAGES[k + 1], cols: GRID.cols, rows: GRID.rows, res: GRID.res, origin: GRID.origin };
  strictEq(`station ${k}: footprint (r ${FOOTPRINT_R}) clear of occupied cells`,
    footprintInOccupied(STATIONS[k], FOOTPRINT_R, g), null);
}

/* ---------- B. COVERAGE: the map only grows ---------- */
const covs = GRID_STAGES.map((g) => mapCoverage(g));
strictEq("stage 0 coverage = 0 (nothing known)", covs[0], 0);
let coverageMonotone = true;
for (let k = 1; k < covs.length; k++) if (covs[k] < covs[k - 1]) coverageMonotone = false;
ok("coverage is non-decreasing across all 11 stages", coverageMonotone);
ok(`final coverage ${covs[covs.length - 1]} inside (0.6, 0.95)`,
  covs[covs.length - 1] > 0.6 && covs[covs.length - 1] < 0.95);

/* ---------- C. DRIFT: the analytic envelope ---------- */
const d0 = driftAt(0);
ok("driftAt(0) is exactly (0, 0, 0)", d0.dx === 0 && d0.dy === 0 && d0.dth === 0);
ok("STATION_ARC starts at 0 and grows station by station to the patrol length",
  STATION_ARC.length === STATIONS.length && STATION_ARC[0] === 0
  && STATION_ARC.every((s, i) => i === 0 || s > STATION_ARC[i - 1])
  && STATION_ARC[STATION_ARC.length - 1] <= PATH_LEN_M);
const driftMags = STATION_ARC.map((s) => Math.hypot(driftAt(s).dx, driftAt(s).dy));
ok("drift magnitude grows monotonically (non-decreasing) along STATION_ARC",
  driftMags.every((m, i) => i === 0 || m >= driftMags[i - 1] - 1e-9));
ok(`drift stays in the envelope (max ${Math.max(...driftMags).toFixed(3)} ≤ DRIFT_MAX_M + 0.01)`,
  Math.max(...driftMags) <= DRIFT_MAX_M + 0.01);
ok(`drift is real: the last station's offset ${driftMags[driftMags.length - 1].toFixed(3)} ≈ LOOP_ERROR_M ${LOOP_ERROR_M} (± 0.01, the closure must eat it)`,
  near(driftMags[driftMags.length - 1], LOOP_ERROR_M, 0.01));
ok("DRIFTED_STATIONS[0] == STATIONS[0] (the start pose is the SLAM gauge)",
  DRIFTED_STATIONS[0].x === STATIONS[0].x && DRIFTED_STATIONS[0].y === STATIONS[0].y && DRIFTED_STATIONS[0].th === STATIONS[0].th);

/* ---------- D. GRAPH: odometry + retrace scan-matches + loop truth ---------- */
const graph = buildPoseGraph();
const odomEdges = graph.edges.filter((e) => e.kind === "odom");
const matchEdges = graph.edges.filter((e) => e.kind === "match");
const loopEdge = graph.edges.find((e) => e.kind === "loop");
strictEq("10 graph nodes (one per station)", graph.nodes.length, STATIONS.length);
strictEq("13 edges = 9 odom + 3 match + 1 loop",
  `${odomEdges.length}+${matchEdges.length}+${graph.edges.filter((e) => e.kind === "loop").length}`, "9+3+1");
ok("graph nodes are the DRIFTED stations (the believed chain the scene draws)",
  graph.nodes.every((p, k) => p.x === DRIFTED_STATIONS[k].x && p.y === DRIFTED_STATIONS[k].y && p.th === DRIFTED_STATIONS[k].th));
ok("odometry edges chain 0→1→…→9", odomEdges.every((e, i) => e.i === i && e.j === i + 1));
strictEq("match edges are the retrace pairs S8↔S2, S7↔S3, S6↔S4",
  JSON.stringify(matchEdges.map((e) => [e.i, e.j])), JSON.stringify([[2, 8], [3, 7], [4, 6]]));
ok("one loop edge S9→S0", !!loopEdge && loopEdge.i === 9 && loopEdge.j === 0);
ok("loop edge measures the TRUE S9→S0 delta exactly (scan-match truth)",
  !!loopEdge && loopEdge.dx === q2(STATIONS[0].x - STATIONS[9].x) && loopEdge.dy === q2(STATIONS[0].y - STATIONS[9].y));
ok("match edges measure the TRUE pair deltas exactly (scan matching pins the retrace)",
  matchEdges.every((e) => e.dx === q2(STATIONS[e.j].x - STATIONS[e.i].x) && e.dy === q2(STATIONS[e.j].y - STATIONS[e.i].y)));
ok("odometry edges measure the DRIFTED deltas exactly (what odometry reports, not truth)",
  odomEdges.every((e) => e.dx === q2(DRIFTED_STATIONS[e.j].x - DRIFTED_STATIONS[e.i].x)
    && e.dy === q2(DRIFTED_STATIONS[e.j].y - DRIFTED_STATIONS[e.i].y)));
ok("information weights: odometry weak (0.25), scan-match + loop strong (1)",
  graph.edges.every((e) => (e.kind === "odom" ? e.w === 0.25 : e.w === 1)));

/* ---------- E. CLOSURE: relaxation pulls the loop tight ---------- */
const residual = relaxError();
ok(`relaxError ${residual} < 0.10: the pulled-tight graph lands within one 10 cm cell of truth`, residual < 0.1);
ok(`closure tightened, not loosened: relaxError ${residual} < LOOP_ERROR_M ${LOOP_ERROR_M}`, residual < LOOP_ERROR_M);
ok("relaxed S0 == true S0 (the anchored gauge never moves)",
  GRAPH_NODES_RELAXED[0].x === STATIONS[0].x && GRAPH_NODES_RELAXED[0].y === STATIONS[0].y);
/* no constraints → no correction: drop the match + loop edges and the
   relaxation must reproduce the odometry chain EXACTLY (each odom
   edge's measured delta re-demands the drifted position it came from) */
const loose = relaxGraph(graph.nodes, odomEdges, 80);
ok("odom-only relaxation leaves the chain == DRIFTED_STATIONS (odometry alone cannot fix drift)",
  loose.every((p, k) => p.x === DRIFTED_STATIONS[k].x && p.y === DRIFTED_STATIONS[k].y && p.th === DRIFTED_STATIONS[k].th));

/* ---------- F. HYDRATION: every float carries ≤ 2 decimals (q2) ---------- */
const twoDec = (v) => Math.abs(v * 100 - Math.round(v * 100)) <= 1e-6;
const ptOk = (p) => Number.isFinite(p.x) && Number.isFinite(p.y) && twoDec(p.x) && twoDec(p.y);
const poseOk = (p) => ptOk(p) && Number.isFinite(p.th) && twoDec(p.th);
let floatCount = 0;
let badFloats = 0;
const checkPts = (pts) => pts.forEach((p) => { floatCount += 2; if (!ptOk(p)) badFloats++; });
const checkPoses = (ps) => ps.forEach((p) => { floatCount += 3; if (!poseOk(p)) badFloats++; });
checkPts(TRAIL_TRUE);
checkPts(TRAIL_DRIFTED);
checkPoses(STATIONS);
checkPoses(DRIFTED_STATIONS);
checkPoses(GRAPH_NODES_DRIFTED);
checkPoses(GRAPH_NODES_RELAXED);
graph.edges.forEach((e) => { floatCount += 2; if (!twoDec(e.dx) || !twoDec(e.dy)) badFloats++; });
ok(`all ${floatCount} exported floats (trails, stations, graph nodes, edge deltas) pass q2 — v·100 integral within 1e-6`,
  badFloats === 0);
strictEq("true and drifted trails are index-aligned (same sample count)", TRAIL_DRIFTED.length, TRAIL_TRUE.length);
let cellCount = 0;
let badCells = 0;
for (const stage of GRID_STAGES) {
  for (const c of stage) {
    cellCount++;
    if (c !== 0 && c !== 1 && c !== 2) badCells++;
  }
}
ok(`all ${cellCount} grid cells across the 11 stages are the ints 0|1|2`, badCells === 0 && cellCount === 11 * GRID_CELLS);

/* ---------- G. LOOP CLOCK (agent 3-b's samples module) ---------- */
const SAMPLES_TS = "src/components/animations/ambient/robotics/rb-slam-loop-samples.ts";
if (!existsSync(join(ROOT, SAMPLES_TS))) {
  console.log(`— SKIP — G loop-clock: ${SAMPLES_TS} not present yet (agent 3-b); the parent re-runs this test after the merge`);
} else {
  const mod = await import("../../src/components/animations/ambient/robotics/rb-slam-loop-samples.ts");
  strictEq("loop clock DUR == 24 s", mod.DUR, 24);
  const kt = typeof mod.KT === "string" ? mod.KT.split(";").map(Number) : mod.KT;
  ok("KT spans [0, 1] strictly increasing",
    Array.isArray(kt) && kt.length >= 2 && kt[0] === 0 && kt[kt.length - 1] === 1
    && kt.every((v, i) => i === 0 || v > kt[i - 1]));
  /* L4 seam: the rover's screen position at t=0 and t=1 coincide */
  const screenPt = (s) => {
    if (s && Number.isFinite(s.px) && Number.isFinite(s.py)) return { x: s.px, y: s.py };
    if (s && Number.isFinite(s.x) && Number.isFinite(s.y)) return { x: s.x, y: s.y };
    if (s && s.pos && Number.isFinite(s.pos.x) && Number.isFinite(s.pos.y)) return { x: s.pos.x, y: s.pos.y };
    if (s && s.rover && Number.isFinite(s.rover.x) && Number.isFinite(s.rover.y)) return { x: s.rover.x, y: s.rover.y };
    return null;
  };
  const samples = mod.SAMPLES;
  const first = samples && samples.length > 1 ? screenPt(samples[0]) : null;
  const last = samples && samples.length > 1 ? screenPt(samples[samples.length - 1]) : null;
  ok("rover screen positions found at t=0 and t=1 (SAMPLES[0]/[last], px/py-like screen coords)",
    first !== null && last !== null);
  if (first !== null && last !== null) {
    const seamPx = Math.hypot(first.x - last.x, first.y - last.y);
    ok(`L4 seam: the rover at t=0 == t=1 (gap ${seamPx.toFixed(3)} px ≤ 1)`, seamPx <= 1);
  }
  /* caption windows: every window ≥ 2.5 s of the 24 s cycle (L3) */
  const isPairList = (v) => Array.isArray(v) && v.length > 0
    && v.every((w) => Array.isArray(w) && w.length === 2 && w.every((n) => typeof n === "number" && Number.isFinite(n)));
  const namedWindows = Object.entries(mod)
    .filter(([name, v]) => /cap|window/i.test(name) && isPairList(v));
  const caps = isPairList(mod.CAPS) ? mod.CAPS : namedWindows.length > 0 ? namedWindows[0][1] : null;
  ok("caption windows found (CAPS-like [start, end] pairs)", caps !== null);
  if (caps !== null) {
    const vals = caps.flat();
    const fractions = vals.every((n) => n >= 0 && n <= 1);
    const seconds = !fractions && vals.every((n) => n >= 0 && n <= mod.DUR);
    ok(`caption windows lie inside the ${mod.DUR} s cycle (fractions or seconds)`, fractions || seconds);
    if (fractions || seconds) {
      const shortest = Math.min(...caps.map(([a, b]) => (fractions ? (b - a) * mod.DUR : b - a)));
      ok(`every caption window ≥ 2.5 s of the cycle (shortest ${shortest.toFixed(2)} s across ${caps.length} windows)`,
        shortest >= 2.5);
    }
  }
}

/* ---------- H. HYGIENE: no "drone" in the slam module or scenes ---------- */
{
  const sceneDir = join(ROOT, "src/components/animations/robotics");
  const loopDir = join(ROOT, "src/components/animations/ambient/robotics");
  const sceneFiles = existsSync(sceneDir)
    ? readdirSync(sceneDir).filter((f) => f.startsWith("rb-slam-scene") && f.endsWith(".tsx")).map((f) => join(sceneDir, f))
    : [];
  const loopFiles = existsSync(loopDir)
    ? readdirSync(loopDir).filter((f) => f.startsWith("rb-slam-loop") && f.endsWith(".tsx")).map((f) => join(loopDir, f))
    : [];
  const scanned = [];
  let droneHits = 0;
  for (const f of [join(ROOT, "src/lib/slam/slam.ts"), ...sceneFiles, ...loopFiles]) {
    if (!existsSync(f)) continue; /* skip missing files */
    const n = (readFileSync(f, "utf8").match(/drone/gi) ?? []).length;
    droneHits += n;
    scanned.push(`${f.replace(`${ROOT}/`, "")} (${n})`);
  }
  ok(`hygiene: /drone/i → 0 matches across slam module + slam scenes [${scanned.join(", ")}]`, droneHits === 0);
}

process.exit(failures() === 0 ? 0 : 1);
