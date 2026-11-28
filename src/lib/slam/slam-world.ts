/* ============================================================
   RB-SLAM — the TRUE WORLD (the D18 file-budget split):
   the apartment geometry, the 10-station patrol, the closed
   path polyline, arc length and the pose-along-path walk.
   All q2 (hydration law). Reached through the slam.ts barrel.
   ============================================================ */

import { q2, type WorldPt } from "@/components/animations/robotics/rb-kit/units";
import type { Segment } from "@/components/animations/robotics/rb-kit/geometry";
import type { Pose3 } from "./slam-types";

/* ---------- the apartment (true geometry, y-up metres) ---------- */

export const WALL_A_X = 2.2;
export const WALL_B_Y = 1.9;
export const DOOR_A_MIN = 0.0; /* wall A gap: y 0 → 1.0 */
export const DOOR_A_MAX = 1.0;
export const GAP_B_MIN = 4.2; /* wall B gap: x 4.2 → 5.2 */
export const GAP_B_MAX = 5.2;

export const ROOM_W = 5.2;
export const ROOM_H = 3.2;

/* outer walls clockwise (y-up) so the kit's hatches land outside;
   interior walls get one consistent hatch side each */
export const WALLS: readonly Segment[] = [
  { a: { x: 0, y: 0 }, b: { x: ROOM_W, y: 0 } },
  { a: { x: ROOM_W, y: 0 }, b: { x: ROOM_W, y: ROOM_H } },
  { a: { x: ROOM_W, y: ROOM_H }, b: { x: 0, y: ROOM_H } },
  { a: { x: 0, y: ROOM_H }, b: { x: 0, y: 0 } },
  { a: { x: WALL_A_X, y: DOOR_A_MAX }, b: { x: WALL_A_X, y: ROOM_H } },
  { a: { x: WALL_A_X, y: WALL_B_Y }, b: { x: GAP_B_MIN, y: WALL_B_Y } },
];

/* ---------- the patrol: 10 stations = 10 polyline vertices ---------- */

type StationDef = [number, number];

/* out: S0 L-room → S1 → door A → S2 BR → S3 east → north through
   gap B → S4 TR → S5 turn; back: S6 gap → S7 BR → door A → S8 → S9 */
const STATION_XY: readonly StationDef[] = [
  [0.6, 0.6],
  [1.6, 0.6],
  [2.75, 0.55],
  [4.65, 0.55],
  [4.7, 2.5],
  [3.2, 2.5],
  [4.7, 2.5],
  [4.65, 0.55],
  [2.75, 0.55],
  [1.0, 0.6],
];

function segHeading(k: number): number {
  /* heading LEAVING vertex k (the return leg drives the reverse way) */
  const a = STATION_XY[k];
  if (k === STATION_XY.length - 1) {
    const p = STATION_XY[k - 1];
    return q2(Math.atan2(a[1] - p[1], a[0] - p[0]));
  }
  const b = STATION_XY[k + 1];
  return q2(Math.atan2(b[1] - a[1], b[0] - a[0]));
}

/** the 10 true scan stations (th = heading leaving the vertex) */
export const STATIONS: readonly Pose3[] = STATION_XY.map(([x, y], k) => ({
  x: q2(x),
  y: q2(y),
  th: segHeading(k),
}));

/** the closed patrol polyline (true path), per vertex + back to S0 */
export const PATH_LOOP: readonly WorldPt[] = [
  ...STATION_XY.map(([x, y]) => ({ x: q2(x), y: q2(y) })),
  { x: q2(STATION_XY[0][0]), y: q2(STATION_XY[0][1]) },
];

/* ---------- arc length + pose-along-path ---------- */

const SEG_LEN: number[] = [];
let PATH_LEN = 0;
for (let k = 0; k < PATH_LOOP.length - 1; k++) {
  const d = Math.hypot(PATH_LOOP[k + 1].x - PATH_LOOP[k].x, PATH_LOOP[k + 1].y - PATH_LOOP[k].y);
  SEG_LEN.push(q2(d));
  PATH_LEN = q2(PATH_LEN + d);
}
/** total patrol length, metres (worked-example number) */
export const PATH_LEN_M = PATH_LEN;

/** cumulative arc length at each station */
export const STATION_ARC: readonly number[] = (() => {
  const out: number[] = [0];
  for (let k = 1; k < STATION_XY.length; k++) out.push(q2(out[k - 1] + SEG_LEN[k - 1]));
  return out;
})();

/** lerp in q2 — shared with the pose-graph module (graphPoseAt tween) */
export function lerp(a: number, b: number, t: number): number {
  return q2(a + (b - a) * t);
}

/** True pose at patrol fraction t ∈ [0,1] (polyline walk; heading =
 *  direction of travel). Deterministic, q2-safe. */
export function poseAlongPath(t: number): Pose3 {
  const s = Math.min(Math.max(t, 0), 1) * PATH_LEN;
  let acc = 0;
  for (let k = 0; k < SEG_LEN.length; k++) {
    const L = SEG_LEN[k];
    if (s <= acc + L || k === SEG_LEN.length - 1) {
      const u = L === 0 ? 0 : Math.min(1, (s - acc) / L);
      const a = PATH_LOOP[k];
      const b = PATH_LOOP[k + 1];
      return {
        x: lerp(a.x, b.x, u),
        y: lerp(a.y, b.y, u),
        th: q2(Math.atan2(b.y - a.y, b.x - a.x)),
      };
    }
    acc += L;
  }
  return { x: PATH_LOOP[0].x, y: PATH_LOOP[0].y, th: 0 };
}
