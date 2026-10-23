/* ============================================================
   RB-KIT fk — planar N-joint forward kinematics (R4/R5).
   The ONE arm model every robotics scene shares: angles are
   RELATIVE to the previous link (what a joint motor actually
   reads), CCW from +x, y up, links in metres. Absolute link
   directions are the running sum; the tool pose is the last
   joint frame. Pure + deterministic: every trig-derived
   coordinate passes through q2 (hydration law).
   ============================================================ */

import { q2, type WorldPt } from "./units";

export interface FkSolution {
  /** joint positions in world metres: joints[0] is the base, joints[n] the tool */
  joints: WorldPt[];
  /** absolute link directions (rad, CCW from +x) — abs[i] drives link i */
  abs: number[];
  /** the tool frame's direction = abs[n-1] */
  toolTh: number;
}

/** fk(q, links): the chain of rotations. links.length === q.length. */
export function fk(q: readonly number[], links: readonly number[]): FkSolution {
  const n = links.length;
  if (q.length !== n) throw new Error(`fk: q(${q.length}) ≠ links(${n})`);
  const joints: WorldPt[] = [{ x: 0, y: 0 }];
  const abs: number[] = [];
  let a = 0;
  let x = 0;
  let y = 0;
  for (let i = 0; i < n; i++) {
    a += q[i];
    abs.push(q2(a));
    x += links[i] * Math.cos(a);
    y += links[i] * Math.sin(a);
    joints.push({ x: q2(x), y: q2(y) });
  }
  return { joints, abs, toolTh: n > 0 ? abs[n - 1] : 0 };
}

/** The reachable annulus for a planar chain: outer = Σl, inner = the
 *  gap the chain cannot close (|l1−l2| for two links; generalised as
 *  2·max−Σ clamped at 0). Workspace ghost layers draw exactly this. */
export function reachAnnulus(links: readonly number[]): { inner: number; outer: number } {
  const sum = links.reduce((s, l) => s + l, 0);
  const max = Math.max(...links);
  return { inner: Math.max(0, 2 * max - sum), outer: sum };
}

/** Joint-1 mount limit (D2b): the arm is floor-mounted on a pedestal,
 *  so link 1 cannot rotate below the ground plane. The limit is the
 *  upper half-plane [0, π] (CCW from +x, y-up). ArmGlyph clamps every
 *  pose through clampQ1; authored poses must respect the limit anyway
 *  (the rb-kit test enforces both). */
export const Q1_LIMIT = { min: 0, max: Math.PI } as const;

/** Clamp q[0] into the mount limit; q[1..] pass through untouched.
 *  No q2 here: the clamp is exact min/max of the input, not a
 *  trig-derived value — the limit boundary IS π, exactly. */
export function clampQ1(q: readonly number[]): number[] {
  if (q.length === 0) return [];
  return [Math.min(Math.max(q[0], Q1_LIMIT.min), Q1_LIMIT.max), ...q.slice(1)];
}
