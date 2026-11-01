/* rb-kit/vision-arm — LAW §8: the rb-kit is the only robot drawing code.
 * The rb-vision scene carried its own local FK (fk2) with hand-placed px
 * constants. The MATH now lives here, implemented ON TOP of the kit's one
 * FK module (fk.ts `fk`), so the repo keeps exactly ONE forward-kinematics
 * implementation. The pose JSX moved here 2026-11-01 per ORDERS 02:20
 * (owner g2 RETIRED — Director messaged first,
 * msgs/20261101T0250Z-w8-to-director.md): the shared `Bearing` joint disc
 * is replicated kit-side as JointDisc (geometry byte-identical to
 * marks.tsx's passive variant — the scene used neither the active halo nor
 * the numbered tag), so the kit still imports nothing shared. File renamed
 * .ts → .tsx for the JSX. */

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


/* ---------- the pose drawing (moved from rb-vision-scene.tsx) ---------- */

/* JointDisc: the kit's own revolute-bearing disc — the passive variant of
 * the shared marks.tsx Bearing, geometry byte-identical (outer race card /
 * ink-2 ×2, hub ring at 0.42 r ink-3 ×1.1 0.85, quadrant crosshair at
 * 0.6 r ink-3 ×1.2 0.8). Parametrised disc per the vision-arm header law:
 * the kit cannot import the shared component, so the disc rides in here. */
function JointDisc({ x, y, r }: { x: number; y: number; r: number }) {
  const hub = r * 0.42;
  const q = r * 0.6;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <circle cx={x} cy={y} r={hub} fill="none" stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.85} />
      <g stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.8}>
        <line x1={x - q} y1={y} x2={x + q} y2={y} />
        <line x1={x} y1={y - q} x2={x} y2={y + q} />
      </g>
    </g>
  );
}

/* VisionArmPose: the mini 2R arm at Step 5 — pedestal, two links (ACC
 * outline + card core each), the two joint discs, the gripper plate and
 * its closing fingers. JSX verbatim from rb-vision-scene.tsx
 * StepDecide (identifiers preserved: the caller passes its consts and
 * its visionFk2 pose + grip derivatives). The floor line and the mug
 * prop are scene chrome and stay scene-side. */
export function VisionArmPose({
  BASE,
  j,
  w,
  px,
  py,
  gx,
  gy,
  gap,
  dx,
  dy,
  ACC,
}: {
  BASE: { x: number; y: number };
  j: { x: number; y: number };
  w: { x: number; y: number };
  px: number;
  py: number;
  gx: number;
  gy: number;
  gap: number;
  dx: number;
  dy: number;
  ACC: string;
}) {
  return (
    <>
      <rect x={BASE.x - 35} y={BASE.y} width={70} height={14} rx={3} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
      <line x1={BASE.x} y1={BASE.y} x2={j.x} y2={j.y} stroke={ACC} strokeWidth={11} strokeLinecap="round" />
      <line x1={BASE.x} y1={BASE.y} x2={j.x} y2={j.y} stroke="var(--card)" strokeWidth={6} strokeLinecap="round" />
      <line x1={j.x} y1={j.y} x2={w.x} y2={w.y} stroke={ACC} strokeWidth={9} strokeLinecap="round" />
      <line x1={j.x} y1={j.y} x2={w.x} y2={w.y} stroke="var(--card)" strokeWidth={4.5} strokeLinecap="round" />
      <JointDisc x={BASE.x} y={BASE.y} r={9} />
      <JointDisc x={j.x} y={j.y} r={8} />
      {/* gripper: plate across the approach, fingers closing on the wall */}
      <line x1={w.x - px * 20} y1={w.y - py * 20} x2={w.x + px * 20} y2={w.y + py * 20} stroke={ACC} strokeWidth={5} strokeLinecap="round" />
      <line x1={gx + px * (gap / 2)} y1={gy + py * (gap / 2)} x2={gx + dx * 34 + px * (gap / 2)} y2={gy + dy * 34 + py * (gap / 2)} stroke="var(--ink-2)" strokeWidth={3.5} strokeLinecap="round" />
      <line x1={gx - px * (gap / 2)} y1={gy - py * (gap / 2)} x2={gx + dx * 34 - px * (gap / 2)} y2={gy + dy * 34 - py * (gap / 2)} stroke="var(--ink-2)" strokeWidth={3.5} strokeLinecap="round" />
    </>
  );
}
