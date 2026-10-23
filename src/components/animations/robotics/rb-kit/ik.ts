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
     for an unreachable OUTER target (a1 = bearing, rel2 = 0) */
  stretched: IkSolution;
  /** fully FOLDED fallback toward the target (a1 = bearing, rel2 = π) —
     the honest closest pose for an unreachable INNER target: the tip
     parks at |l1−l2| from the base ON the base→target ray, the minimum
     reach, as close to the target as this arm can ever get (00:24 #6) */
  folded: IkSolution;
  /** workspace radii: outer = l1+l2, inner = |l1−l2| (q2) */
  outer: number;
  inner: number;
}

const clamp1 = (v: number): number => Math.max(-1, Math.min(1, v));

/* ONE law-of-cosines core, two roundings: solveIK2 keeps the q2
   hydration law (2-decimal trig outputs — stable rendering/dedup);
   solveIK2Exact skips the rounding for consumers that must draw
   sub-millimetre truth (the rb-ik loop's SMIL strings — the Director's
   tip==target-within-1 mm law, 00:04 #3). Decisions (reachable, reason,
   branch signs) are identical — only float rounding differs. */
function solve2(b: WorldPt, t: WorldPt, arm: IkArm, exact: boolean): IkStatus {
  const r = exact ? (v: number): number => v : q2;
  const dx = t.x - b.x;
  const dy = t.y - b.y;
  const d = r(Math.hypot(dx, dy));
  const outer = r(arm.l1 + arm.l2);
  const inner = r(Math.abs(arm.l1 - arm.l2));
  const base = r(Math.atan2(dy, dx));
  const stretched: IkSolution = { branch: 1, a1: base, rel2: 0 };
  /* the folded mirror: rel2 = π reverses link 2 back along link 1, so the
     tip lands at l1 − l2 along the bearing — the inner hole's closest pose */
  const folded: IkSolution = { branch: 1, a1: base, rel2: r(Math.PI) };

  const EPS = 1e-9;
  if (d > outer + EPS || d < inner - EPS || d < EPS) {
    /* d < EPS covers the degenerate equal-link case (l1 === l2, target on
       the base): φ would divide by zero — fold it into the inner hole
       (both solutions collapse to a point anyway) */
    return {
      reachable: false,
      reason: d > outer ? "outer" : "inner",
      d, solutions: [], stretched, folded, outer, inner,
    };
  }

  /* the target bearing, then the base interior angle φ (between
     base→elbow and base→target) and the elbow interior angle γ
     (opposite d) — both from the law of cosines */
  const phi = r(Math.acos(clamp1((d * d + arm.l1 * arm.l1 - arm.l2 * arm.l2) / (2 * d * arm.l1))));
  const gam = r(Math.acos(clamp1((arm.l1 * arm.l1 + arm.l2 * arm.l2 - d * d) / (2 * arm.l1 * arm.l2))));

  const solutions: IkSolution[] = ([-1, 1] as IkBranch[]).map((s) => ({
    branch: s,
    a1: r(base + s * phi),
    /* elbow folds by the supplement of γ — on the OPPOSITE side of the
       branch sign (this sign is what puts the tip ON the target; the
       old scene's +s(π−γ) flung it away, the §5 "visibly broken") */
    rel2: r(-s * (Math.PI - gam)),
  }));

  return { reachable: true, reason: "ok", d, solutions, stretched, folded, outer, inner };
}

/** 2-link planar IK by the law of cosines. Never throws: an
 *  unreachable target reports why and hands back the stretched pose. */
export function solveIK2(b: WorldPt, t: WorldPt, arm: IkArm): IkStatus {
  return solve2(b, t, arm, false);
}

/** The same law, FULL PRECISION (no q2 rounding on d/base/φ/γ and the
 *  emitted angles) — the drawn truth the loop's 1 mm law needs. */
export function solveIK2Exact(b: WorldPt, t: WorldPt, arm: IkArm): IkStatus {
  return solve2(b, t, arm, true);
}

/** Direct pose → points for a 2R arm (the drawn truth the solver must
 *  round-trip to). Metres, world frame, q2 on every emitted point. */
export function fk2Points(b: WorldPt, s: IkSolution, arm: IkArm): { elbow: WorldPt; tip: WorldPt } {
  const elbow: WorldPt = { x: q2(b.x + arm.l1 * Math.cos(s.a1)), y: q2(b.y + arm.l1 * Math.sin(s.a1)) };
  const a2 = s.a1 + s.rel2;
  const tip: WorldPt = { x: q2(elbow.x + arm.l2 * Math.cos(a2)), y: q2(elbow.y + arm.l2 * Math.sin(a2)) };
  return { elbow, tip };
}
