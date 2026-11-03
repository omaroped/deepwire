/* FL40 §11 derivation audit — extract the REAL numbers from the three
   concepts' own modules (the same modules the scenes render). Read-only. */
import { solveIK2 } from "../src/components/animations/robotics/rb-kit/ik";
import { ARM, GEO, GEO_TGT } from "../src/components/animations/robotics/rb-ik-scene-parts";
import {
  buildGuidedRun, buildRepeatRun, LANDMARKS, N_PARTICLES, SIGMA_SENSE, SIGMA_MEAS, START, MOVE_LEG,
} from "../src/lib/localization/scenario";
import { senseWeights } from "../src/lib/localization/particle-filter";
import {
  PATH_LEN_M, DRIFT_MAX_M, GRID_CELLS, GRID_STAGES, mapCoverage, LOOP_ERROR_M, relaxError,
  STATIONS, DRIFTED_STATIONS, STATION_ARC, GRAPH_NODES_RELAXED, RANGE_M, RAYS_PER_SCAN, SCAN_FOV_DEG,
} from "../src/lib/slam/slam";

const r2 = (v: number) => Math.round(v * 100) / 100;

console.log("=== RB-IK ===");
console.log("ARM:", ARM);
console.log("GEO_TGT (s2 pinned):", GEO_TGT);
console.log("GEO (what the s2 law panel shows):", {
  d: GEO.d, cosG: Number(GEO.cosG.toFixed(2)), gam: Number(GEO.gam.toFixed(1)),
  th2: Number((-GEO.th2).toFixed(1)), th1: Number(GEO.th1.toFixed(1)),
});
const s1Tgt = { x: 0.38, y: 0.28 };
const st1 = solveIK2({ x: 0, y: 0 }, s1Tgt, ARM);
const up1 = st1.solutions.find((s) => s.branch === 1)!;
console.log("s1 default drag target (0.38, 0.28): d =", st1.d,
  "| cosG =", r2((ARM.l1 ** 2 + ARM.l2 ** 2 - st1.d ** 2) / (2 * ARM.l1 * ARM.l2)),
  "| gamDeg =", Number((Math.acos((ARM.l1 ** 2 + ARM.l2 ** 2 - st1.d ** 2) / (2 * ARM.l1 * ARM.l2)) * 180 / Math.PI).toFixed(1)),
  "| th1Deg =", Number((up1.a1 * 180 / Math.PI).toFixed(1)),
  "| th2Deg =", Number((up1.rel2 * 180 / Math.PI).toFixed(1)));
const s3Tgt = { x: 0.36, y: 0.22 };
const st3 = solveIK2({ x: 0, y: 0 }, s3Tgt, ARM);
console.log("s3 pinned TGT (0.36, 0.22): d =", st3.d, "| outer =", st3.outer, "| inner =", st3.inner);

console.log("\n=== RB-LOCALIZATION ===");
const G = buildGuidedRun();
console.log("N_PARTICLES:", N_PARTICLES, "| SIGMA_SENSE:", SIGMA_SENSE, "| SIGMA_MEAS:", SIGMA_MEAS);
console.log("START:", START, "| MOVE_LEG:", MOVE_LEG);
console.log("truth1:", G.truth1);
console.log("ranges (L1..L4):", G.ranges);
console.log("errors uniform/moved/sensed/resampled:", G.errors);
console.log("r60:", G.r60, "| within10cm of estimate:", G.within10);
const movedCopy = buildGuidedRun().moved.map((p) => ({ ...p, w: 1 / N_PARTICLES }));
const weighted = senseWeights(movedCopy, LANDMARKS, G.ranges, SIGMA_SENSE);
const sorted = [...weighted].sort((a, b) => b.w - a.w);
const predL1 = (p: { x: number; y: number }) => r2(Math.hypot(p.x - LANDMARKS[0].x, p.y - LANDMARKS[0].y));
for (const tag of [0, 1, 2, 100, 199] as const) {
  const p = sorted[tag];
  console.log(`weight rank ${tag}: pos=(${p.x}, ${p.y}) predL1=${predL1(p)} vs meas ${G.ranges[0]} w=${p.w.toExponential(2)}`);
}
const R = buildRepeatRun();
console.log("repeat cycles errBefore-errAfter:", R.cycles.map((c) => `${c.errBefore}-${c.errAfter}`).join("  "));

console.log("\n=== RB-SLAM ===");
console.log("GRID_CELLS:", GRID_CELLS, "| PATH_LEN_M:", PATH_LEN_M, "| DRIFT_MAX_M:", DRIFT_MAX_M);
console.log("RANGE_M:", RANGE_M, "| RAYS_PER_SCAN:", RAYS_PER_SCAN, "| SCAN_FOV_DEG:", SCAN_FOV_DEG);
console.log("coverage: after station 1 =", mapCoverage(GRID_STAGES[1]), "| after all 10 =", mapCoverage(GRID_STAGES[GRID_STAGES.length - 1]));
console.log("LOOP_ERROR_M (S9 believed-vs-true):", LOOP_ERROR_M);
console.log("relaxError (worst node after pull):", relaxError());
const dS9 = DRIFTED_STATIONS[9], tS9 = STATIONS[9], tS0 = STATIONS[0];
const driftDelta = Math.hypot((tS9.x - tS0.x) - (dS9.x - tS0.x), (tS9.y - tS0.y) - (dS9.y - tS0.y));
console.log("drifted S9 vs true S9 offset:", r2(Math.hypot(dS9.x - tS9.x, dS9.y - tS9.y)));
console.log("loop-delta contradiction:", r2(driftDelta));
const beforeWorst = Math.max(...STATIONS.map((s, k) => Math.hypot(
  DRIFTED_STATIONS[k].x - s.x, DRIFTED_STATIONS[k].y - s.y)));
console.log("worst node error BEFORE relax:", r2(beforeWorst));
console.log("station arcs:", STATION_ARC.map((a) => r2(a)).join(","));
console.log("relaxed residuals per node:", GRAPH_NODES_RELAXED.map((n, k) =>
  r2(Math.hypot(n.x - STATIONS[k].x, n.y - STATIONS[k].y))).join(","));
