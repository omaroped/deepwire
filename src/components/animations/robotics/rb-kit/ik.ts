/* ============================================================
   RB-KIT inverse kinematics — the REAL 2-link solver (§5 rb-ik).
   Law of cosines on the base–elbow–target triangle; both mirror
   branches come back together so the scene can pick one by rule
   (joint limits, collision, shortest move) and toggle freely.
   Metres in, radians out; trig outputs pass q2 (hydration law).
   Pure + deterministic — the loop runs the same module (L5/R4).
   ============================================================ */

import { q2, type WorldPt } from "./units";

export interface IkArm {
  /** shoulder→elbow link, metres */
  l1: number;
  /** elbow→tool link, metres */
  l2: number;
}

/** The two mirror branches of a 2R solution. Which one reads "elbow
 *  up" is the renderer's screen-space choice (rb-ik draws y-down). */
export type IkBranch = 1 | -1;

export interface IkSolution {
  branch: IkBranch;
  /** shoulder angle, radians (world frame, CCW positive) */
  a1: number;
  /** elbow angle RELATIVE to link 1, radians */
  rel2: number;
}

export type IkReason = "ok" | "outer" | "inner";

export interface IkStatus {
  reachable: boolean;
  /** ok · outside l1+l2 · inside the |l1−l2| hole */
  reason: IkReason;
  /** base→target distance, metres (q2) */
  d: number;
  /** both branches when reachable, else [] */
  solutions: IkSolution[];
  /** straightened fallback toward the target — what the scene draws
     for an unreachable target (a1 = bearing, rel2 = 0) */
  stretched: IkSolution;
  /** workspace radii: outer = l1+l2, inner = |l1−l2| (q2) */
  outer: number;
  inner: number;
}

const clamp1 = (v: number): number => Math.max(-1, Math.min(1, v));

/** 2-link planar IK by the law of cosines. Never throws: an
 *  unreachable target reports why and hands back the stretched pose. */
export function solveIK2(b: WorldPt, t: WorldPt, arm: IkArm): IkStatus {
  const dx = t.x - b.x;
  const dy = t.y - b.y;
  const d = q2(Math.hypot(dx, dy));
  const outer = q2(arm.l1 + arm.l2);
  const inner = q2(Math.abs(arm.l1 - arm.l2));
  const base = q2(Math.atan2(dy, dx));
  const stretched: IkSolution = { branch: 1, a1: base, rel2: 0 };

  const EPS = 1e-9;
  if (d > outer + EPS || d < inner - EPS || d < EPS) {
    /* d < EPS covers the degenerate equal-link case (l1 === l2, target on
       the base): φ would divide by zero — fold it into the inner hole
       (both solutions collapse to a point anyway) */
    return {
      reachable: false,
      reason: d > outer ? "outer" : "inner",
      d, solutions: [], stretched, outer, inner,
    };
  }

  /* the target bearing, then the base interior angle φ (between
     base→elbow and base→target) and the elbow interior angle γ
     (opposite d) — both from the law of cosines */
  const phi = q2(Math.acos(clamp1((d * d + arm.l1 * arm.l1 - arm.l2 * arm.l2) / (2 * d * arm.l1))));
  const gam = q2(Math.acos(clamp1((arm.l1 * arm.l1 + arm.l2 * arm.l2 - d * d) / (2 * arm.l1 * arm.l2))));

  const solutions: IkSolution[] = ([-1, 1] as IkBranch[]).map((s) => ({
    branch: s,
    a1: q2(base + s * phi),
    /* elbow folds by the supplement of γ — on the OPPOSITE side of the
       branch sign (this sign is what puts the tip ON the target; the
       old scene's +s(π−γ) flung it away, the §5 "visibly broken") */
    rel2: q2(-s * (Math.PI - gam)),
  }));

  return { reachable: true, reason: "ok", d, solutions, stretched, outer, inner };
}

/** Direct pose → points for a 2R arm (the drawn truth the solver must
 *  round-trip to). Metres, world frame, q2 on every emitted point. */
export function fk2Points(b: WorldPt, s: IkSolution, arm: IkArm): { elbow: WorldPt; tip: WorldPt } {
  const elbow: WorldPt = { x: q2(b.x + arm.l1 * Math.cos(s.a1)), y: q2(b.y + arm.l1 * Math.sin(s.a1)) };
  const a2 = s.a1 + s.rel2;
  const tip: WorldPt = { x: q2(elbow.x + arm.l2 * Math.cos(a2)), y: q2(elbow.y + arm.l2 * Math.sin(a2)) };
  return { elbow, tip };
}
