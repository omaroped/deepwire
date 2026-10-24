/* ============================================================
   Rb-kinematics POSES — the authored truth of the guided scene
   (Director §5 rb-kinematics rebuild + R4). PURE module: zero
   React, zero DOM, zero randomness — the CI laws assert here.

   Convention (R4, the rb-kit law): q is RELATIVE to the previous
   link, CCW from +x, y-up. Angles are authored in degrees via
   rad() but STORED as radians; links are metres. Proportions of
   the old scene kept: 0.42 + 0.34 + 0.23 = 0.99 m outer reach.

   Mount limit (D2b): the arm is floor-mounted, so q1 of every
   pose stays inside Q1_LIMIT [0, π] — the old REST (q1 = −78°)
   drew below the ground plane and was rejected:
     REST 42° · TARGET 22° · CHAIN 38° · SWAY 10..90°.
   Every trig-derived coordinate passes through q2 (hydration law).
   ============================================================ */

import { fk, reachAnnulus } from "./rb-kit/fk";
import { q2, type WorldPt } from "./rb-kit/units";

/** the lesson arm — metres (old proportions, sum 0.99) */
export const LINKS: readonly number[] = [0.42, 0.34, 0.23];

/** 180/π — the degrees↔radians boundary lives in THIS module */
export const DEG = 180 / Math.PI;

/** degrees → radians, q2-quantized so authored poses are exact on
 *  Node and browser alike (hydration law starts at the authoring).
 *  d / DEG === d·π/180 — the π boundary is DEG itself, no second π. */
export const rad = (d: number): number => q2(d / DEG);

/* ---------- the authored poses (relative, CCW, y-up, rad) ---------- */

/** rest: shoulder 42°, elbow +52°, wrist −38° — a relaxed folded
 *  pose; the anchor of steps meet/dof and the sweep start */
export const REST_Q: readonly number[] = [rad(42), rad(52), rad(-38)];

/** the fk-step end pose: reaching up-right; fk() puts the tool at
 *  (0.63, 0.67) m from the base frame (computed, never a literal) */
export const TARGET_Q: readonly number[] = [rad(22), rad(36), rad(18)];

/** the chain-step anchor: mid reach, so the three partial sums
 *  stamp well apart on the stage: (0.33, 0.26) → (0.32, 0.60) → (0.37, 0.82) */
export const CHAIN_Q: readonly number[] = [rad(38), rad(54), rad(-14)];

/* ---------- the step-4 sway clock + the anchor table ---------- */

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

/** the workspace sway — deterministic pure function of stepT,
 *  q2-quantized; q1 sweeps ≈[10°, 90°] (the q2 radian grid lands the
 *  minimum at 0.17 rad), never below the mount limit. The per-joint
 *  phases differ so the TIP sweeps the ring (in-phase joints would
 *  only breathe along one radius). */
export const sway = (stepT: number): number[] => [
  q2(rad(50 + 40 * Math.sin(2 * Math.PI * stepT))),
  q2(rad(30 + 14 * Math.sin(2 * Math.PI * stepT + 1.1))),
  q2(rad(25 + 10 * Math.sin(2 * Math.PI * stepT + 2.3))),
];

/** the pose the workspace step ENTERS on (the sway at t = 0): the
 *  morph lands exactly here and the sway clock takes over, no jump */
export const SWAY0_Q: readonly number[] = sway(0);

/** per-step anchor poses, index = step:
 *  0 meet · 1 dof · 2 fk · 3 chain · 4 workspace · 5 why */
export const ANCHORS: ReadonlyArray<readonly number[]> = [
  REST_Q, REST_Q, TARGET_Q, CHAIN_Q, SWAY0_Q, REST_Q,
];

/* ---------- the sweep interpolator (the fk-step clock) ---------- */

const smooth = (t: number): number => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};

/** the joint-sweep ramp — deterministic pure function of stepT */
export const sweep = (stepT: number): number => smooth(stepT * 1.15);

const lerpQ = (a: readonly number[], b: readonly number[], k: number): number[] =>
  a.map((v, i) => q2(v + (b[i] - v) * k));

/** REST → TARGET along the sweep ramp; q2-quantized (hydration law) */
export const poseAt = (stepT: number): number[] => lerpQ(REST_Q, TARGET_Q, sweep(stepT));

/* ---------- the reach (the dome) ---------- */

/** inner 0 · outer 0.99 m (reachAnnulus of LINKS — never a magic number) */
export const REACH: { inner: number; outer: number } = reachAnnulus(LINKS);

/** the painted reach-dome samples: the UPPER semicircle at the outer
 *  reach (a floor-mounted arm cannot reach below ground), world
 *  metres, q2'd, 25 points from (−R, 0) over (0, R) to (R, 0) */
export const DOME: WorldPt[] = Array.from({ length: 25 }, (_, i) => {
  const a = Math.PI - (Math.PI * i) / 24;
  return { x: q2(REACH.outer * Math.cos(a)), y: q2(REACH.outer * Math.sin(a)) };
});

/* ---------- the fk-step tool trajectory ---------- */

/** the tool-tip path REST→TARGET: 31 world-metre samples through the
 *  REAL fk (never pixels); the scene maps them through the view */
export const TRAJ: WorldPt[] = Array.from({ length: 31 }, (_, i) =>
  fk(poseAt(i / 30), LINKS).joints[3],
);

/** point at fraction u along a sampled polyline (lerp only — q2'd) */
export function pointAt(pts: ReadonlyArray<WorldPt>, u: number): WorldPt {
  const t = clamp01(u) * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(t));
  const f = t - i;
  return {
    x: q2(pts[i].x + f * (pts[i + 1].x - pts[i].x)),
    y: q2(pts[i].y + f * (pts[i + 1].y - pts[i].y)),
  };
}

/* ---------- the chain step: the term-by-term chain data ---------- */

export interface ChainTerm {
  /** 1-based term number (the joint driving it) */
  n: number;
  /** the rotation the term applies: from the previous link's
   *  direction (0 at the base) to this link's absolute direction */
  from: number;
  to: number;
  /** this term's contribution lᵢ·cos/sin (the increment) */
  d: WorldPt;
  /** the running partial sum after this term (= the fk joint) */
  sum: WorldPt;
  /** the ledger's math token — Latin symbols, language-neutral */
  token: string;
}

/** R(q1)·l1 → R(q2)·l2 → R(q3)·l3 at the CHAIN_Q anchor. Every
 *  number is fk-computed here — the scene carries no literals that
 *  can drift from the drawing. */
export const CHAIN: ChainTerm[] = (() => {
  const sol = fk(CHAIN_Q, LINKS);
  const tokens = ["l1·cos q1", "+ l2·cos(q1+q2)", "+ l3·cos(q1+q2+q3)"];
  return tokens.map((token, i) => ({
    n: i + 1,
    from: i === 0 ? 0 : sol.abs[i - 1],
    to: sol.abs[i],
    d: {
      x: q2(LINKS[i] * Math.cos(sol.abs[i])),
      y: q2(LINKS[i] * Math.sin(sol.abs[i])),
    },
    sum: sol.joints[i + 1],
    token,
  }));
})();
