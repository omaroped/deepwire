/* ============================================================
   RB-SLAM — the DRIFT FIELD (the D18 file-budget split): the
   analytic envelope of the odometry error, the believed
   (drifted) poses/stations, and the two trails the scene draws.
   Reached through the slam.ts barrel.
   ============================================================ */

import { q2, type WorldPt } from "@/components/animations/robotics/rb-kit/units";
import type { Pose3 } from "./slam-types";
import { PATH_LEN_M as PATH_LEN, STATIONS, STATION_ARC, poseAlongPath } from "./slam-world";

/* ---------- the drift field (analytic envelope, see header) ---------- */

export const DRIFT_MAX_M = 0.34;
const PHI0 = 1.92; /* rad ≈ 110° */
const KAPPA = 0.12; /* rad per metre — a SLOW direction swing (~103° over
                       the patrol): real odometric drift bends one way
                       consistently; a fast spiral would make the odometry
                       deltas directionally inconsistent and no pose-graph
                       relaxation could explain them */
const THETA_MAX = 0.3; /* rad */

/** odometry error at true arc length s: offset (m) + heading bias (rad) */
export function driftAt(s: number): { dx: number; dy: number; dth: number } {
  const u = PATH_LEN === 0 ? 0 : Math.min(Math.max(s, 0), PATH_LEN) / PATH_LEN;
  const mag = DRIFT_MAX_M * Math.pow(u, 1.6);
  const phi = PHI0 + KAPPA * s;
  return { dx: q2(mag * Math.cos(phi)), dy: q2(mag * Math.sin(phi)), dth: q2(THETA_MAX * u) };
}

/** believed pose at patrol fraction t (arc = t·PATH_LEN — exact) */
export function driftedPoseAlongPath(t: number): Pose3 {
  const p = poseAlongPath(t);
  return driftedPoseAtArc(p, t * PATH_LEN);
}

/** believed pose for a TRUE pose whose arc length along the patrol is
 *  s (stations know their arc exactly; the retrace corridor makes
 *  geometric projection ambiguous, so arcs are always carried, never
 *  re-derived) */
export function driftedPoseAtArc(p: Pose3, s: number): Pose3 {
  const d = driftAt(s);
  return { x: q2(p.x + d.dx), y: q2(p.y + d.dy), th: q2(p.th + d.dth) };
}

/** the 10 stations as the ODOMETRY frame believes them */
export const DRIFTED_STATIONS: readonly Pose3[] = STATIONS.map((p, k) =>
  driftedPoseAtArc(p, STATION_ARC[k])
);

/** true trail, one sample per ~10 cm (drawing polyline) */
export const TRAIL_TRUE: readonly WorldPt[] = (() => {
  const n = Math.max(2, Math.round(PATH_LEN / 0.1));
  return Array.from({ length: n + 1 }, (_, i) => {
    const p = poseAlongPath(i / n);
    return { x: p.x, y: p.y };
  });
})();

/** believed trail — the bent one the scene draws in ink (arc = the
 *  same sample's true arc, so the two trails stay index-aligned) */
export const TRAIL_DRIFTED: readonly WorldPt[] = TRAIL_TRUE.map((p, i) => {
  const d = driftAt((i / (TRAIL_TRUE.length - 1)) * PATH_LEN);
  return { x: q2(p.x + d.dx), y: q2(p.y + d.dy) };
});
