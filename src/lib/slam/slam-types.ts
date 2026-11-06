/* ============================================================
   RB-SLAM — public shapes (the D18 file-budget split).
   Type-only module: Pose3, Cell, GridSpec, PoseGraphEdge.
   No runtime code. Reached through the slam.ts barrel, exactly
   as before the split — the law files' import surface is
   unchanged.
   ============================================================ */

import type { WorldPt } from "@/components/animations/robotics/rb-kit/units";

export interface Pose3 { x: number; y: number; th: number }

export type Cell = 0 | 1 | 2; /* 0 unknown · 1 free · 2 occupied */

export interface GridSpec { cols: number; rows: number; res: number; origin: WorldPt }

export interface PoseGraphEdge {
  i: number;
  j: number;
  /** measured translation delta (node_j − node_i) in the world frame, metres */
  dx: number;
  dy: number;
  /** odom: consecutive odometry · loop: the start revisit · match:
   *  a retrace scan-match (S8↔S2, S7↔S3, S6↔S4 — the robot drives
   *  the same corridor twice, so scan matching pins the chain at
   *  three places before the final start recognition) */
  kind: "odom" | "loop" | "match";
  /** information weight — odometry accumulates error along the ride
   *  (weak), scan matching re-observes the same geometry (strong);
   *  this is the standard g2o/GTSAM covariance ratio, 0.25 vs 1.0 */
  w: number;
}
