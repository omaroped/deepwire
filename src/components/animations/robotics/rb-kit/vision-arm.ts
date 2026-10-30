/* rb-kit/vision-arm — LAW §8: the rb-kit is the only robot drawing code.
 * The rb-vision scene carried its own local FK (fk2) with hand-placed px
 * constants. The MATH now lives here, implemented ON TOP of the kit's one
 * FK module (fk.ts `fk`), so the repo keeps exactly ONE forward-kinematics
 * implementation. The pose JSX (links, pedestal, Bearing discs, gripper
 * fingers) stays in the scene for now — it depends on the shared `Bearing`
 * joint disc, which the kit must not import (barrel law); that extraction
 * is g2's next round (tracked in the rb-kit-only ALLOWED ratchet). */

import { fk } from "./fk";

export interface VisionFk {
  /** elbow */
  j: { x: number; y: number };
  /** wrist (end of link 2) */
  w: { x: number; y: number };
  /** unit approach x at the wrist */
  dx: number;
  /** unit approach y at the wrist */
  dy: number;
}

/** planar 2R FK for the vision stage's arm: absolute shoulder angle a1deg,
 * RELATIVE elbow angle a2deg (screen-space degrees, a1 in degrees as the
 * scene's keyframes), lengths in the caller's space (the scene passes its
 * px constants; the math is unit-agnostic). Coordinates carry the kit's q2
 * hydration quantisation — sub-0.01 px versus the old raw float values. */
export function visionFk2(
  base: { x: number; y: number },
  l1: number,
  l2: number,
  a1deg: number,
  a2deg: number,
): VisionFk {
  const RAD = Math.PI / 180;
  const { joints, abs } = fk([a1deg * RAD, a2deg * RAD], [l1, l2]);
  return {
    j: { x: base.x + joints[1].x, y: base.y + joints[1].y },
    w: { x: base.x + joints[2].x, y: base.y + joints[2].y },
    dx: Math.cos(abs[1]),
    dy: Math.sin(abs[1]),
  };
}
