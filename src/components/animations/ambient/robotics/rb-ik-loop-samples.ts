/* ============================================================
   Rb-ik loop samples — the ONE clock (Director 00:04 #2/#3).
   Pure module (no React, bun-test importable): the target's
   circuit, its keyTimes = 61 uniform samples + the 2 EXACT
   reach-boundary crossings (d = l1+l2, computed — never
   hand-placed), every arm pose from the KIT's real solveIK2,
   and the SMIL value strings (TH1/TH2 arm rotations, TPX the
   target translate) that the loop component, the CI test
   (tests/ci/rb-ik-loop.test.mjs) and the strip script all
   consume — the tip==target law is asserted, not claimed.
   ============================================================ */

import { solveIK2Exact } from "../../robotics/rb-kit/ik";

export const DUR = 24;
/* stage geometry (screen px, y-down) */
export const BX = 150;
export const BY = 196;
export const L1 = 70;
export const L2 = 62;
/* pixel→metre scale: the kit solver works in metres, the stage in px */
const S = 155.56; /* so l1+l2 = 132 px = 0.848 m of reach */
export const WORLD_ARM = { l1: L1 / S, l2: L2 / S };
export const toWorld = (px: number, py: number) => ({ x: (px - BX) / S, y: (BY - py) / S });

/* the target's small triangular circuit, closed at vertex A */
export const CIRCUIT_D = "M 208 118 L 296 180 L 226 210 Z";
export const A = { x: 208, y: 118 };
export const FAR = { x: 296, y: 180 }; /* beyond the reach — the unreachable beat */
export const C = { x: 226, y: 210 };

/* piecewise-linear circuit position with the FAR hold at t 0.30–0.35;
   branch choreography: up out, down back, flipping mid-edge so the
   wrap lands on the pose it started from (L4) */
export function circuitAt(t: number): { px: number; py: number; branch: 1 | -1 } {
  let px: number, py: number, branch: 1 | -1;
  if (t < 0.3) {
    const k = t / 0.3;
    px = A.x + (FAR.x - A.x) * k;
    py = A.y + (FAR.y - A.y) * k;
    branch = -1;
  } else if (t < 0.35) {
    px = FAR.x;
    py = FAR.y;
    branch = -1;
  } else if (t < 0.66) {
    const k = (t - 0.35) / 0.31;
    px = FAR.x + (C.x - FAR.x) * k;
    py = FAR.y + (C.y - FAR.y) * k;
    branch = 1;
  } else {
    const k = (t - 0.66) / 0.34;
    px = C.x + (A.x - C.x) * k;
    py = C.y + (A.y - C.y) * k;
    branch = t < 0.83 ? 1 : -1;
  }
  return { px, py, branch };
}

/* the two EXACT times where the target crosses the reach boundary
   d = l1+l2 (the singularity frames) — the true quadratic root of
   |P0 + k·D|² = R² on each segment (distance is NOT linear in k),
   with their on-circuit points */
const R_PX = L1 + L2;
const segCrossing = (p0: { x: number; y: number }, p1: { x: number; y: number }, t0: number, t1: number): number | null => {
  const dx = p0.x - BX;
  const dy = p0.y - BY;
  const ddx = p1.x - p0.x;
  const ddy = p1.y - p0.y;
  const a = ddx * ddx + ddy * ddy;
  const b = 2 * (dx * ddx + dy * ddy);
  const c = dx * dx + dy * dy - R_PX * R_PX;
  const disc = b * b - 4 * a * c;
  if (disc < 0 || a === 0) return null;
  const sq = Math.sqrt(disc);
  for (const k of [(-b + sq) / (2 * a), (-b - sq) / (2 * a)]) {
    if (k >= 0 && k <= 1) return t0 + (t1 - t0) * k;
  }
  return null; /* no crossing inside this segment */
};
export const T_OUT = segCrossing(A, FAR, 0, 0.3) ?? 0.242; /* A→FAR, ≈ 0.242 */
export const T_BACK = segCrossing(FAR, C, 0.35, 0.66) ?? 0.414; /* FAR→C, ≈ 0.414 */

export const N = 60;
export type Sample = {
  t: number;
  px: number;
  py: number;
  /** shoulder + elbow-relative angles, radians (world) */
  a1: number;
  rel2: number;
  /** the SCREEN rotation degrees actually fed to SMIL (world CW = screen CCW negated) */
  th1s: number;
  th2s: number;
  reachable: boolean;
  reason: "ok" | "outer" | "inner";
  /** base→target distance, metres (q2) */
  d: number;
  /** the inserted exact boundary samples (d = l1+l2, stretched pose) */
  crossing: boolean;
};

/* keyTimes: 61 uniform samples + the 2 exact crossings, deduped on
   the 4-decimal string SMIL will parse (strictly increasing 0→1) */
const TS: number[] = (() => {
  const all = [
    ...Array.from({ length: N + 1 }, (_, i) => i / N),
    T_OUT,
    T_BACK,
  ].sort((a, b) => a - b);
  const out: number[] = [];
  for (const t of all) {
    if (out.length === 0 || t.toFixed(4) !== out[out.length - 1].toFixed(4)) out.push(t);
  }
  return out;
})();

export const SAMPLES: Sample[] = TS.map((t) => {
  const { px, py, branch } = circuitAt(t);
  /* FULL-PRECISION angles (solveIK2Exact) — the SMIL degree strings then
     round at 0.01° (≈ 0.02 px at the tip), inside the Director's 1 mm law;
     the q2-rounded solver would miss by up to ~4 mm */
  const st = solveIK2Exact({ x: 0, y: 0 }, toWorld(px, py), WORLD_ARM);
  const pose = st.reachable
    ? st.solutions.find((s) => s.branch === branch) ?? st.stretched
    : st.stretched;
  const deg = (r: number) => (r * 180) / Math.PI;
  const crossing = t === T_OUT || t === T_BACK;
  return {
    t,
    px,
    py,
    a1: pose.a1,
    rel2: pose.rel2,
    th1s: -deg(pose.a1),
    th2s: -deg(pose.rel2),
    reachable: st.reachable,
    reason: st.reason,
    d: st.d,
    crossing,
  };
});

/* ---------- the SMIL strings — one clock, both consumers ---------- */

const fmt = (arr: string[]): string => arr.join(";");

/* strictly increasing keyTimes spanning [0, 1] */
export const KT = fmt(SAMPLES.map((s) => s.t.toFixed(4)));
/* the arm reads degrees with the elbow relative — negate per the kit's
   screen-space convention (world CCW = screen CW) */
export const TH1 = fmt(SAMPLES.map((s) => s.th1s.toFixed(2)));
export const TH2 = fmt(SAMPLES.map((s) => s.th2s.toFixed(2)));
/* the target's translate pairs — the SAME 61+2 samples, the SAME keyTimes:
   the target and the arm cannot drift apart (Director 00:04 #2) */
export const TPX = fmt(SAMPLES.map((s) => `${s.px.toFixed(2)} ${s.py.toFixed(2)}`));

/* faint reach boundary arc: r = L1+L2 about the base, screen −60°..12° —
   the tail stops at +12° (y ≈ 223) so it can never graze the centred
   captions at y = 250 (Law 2; the Director's safe-area order, 00:04 #4).
   Both crossings (−16°, −4°) stay on the drawn span. */
export const REACH_D = "M 216 81.7 A 132 132 0 0 1 279.12 223.43";

/* ---------- the §5 chip windows ---------- */

/* «تفرد» (singularity): the frames where the arm is fully stretched AND
   the target sits ON the ring — exactly the two boundary crossings.
   ±0.04 of cycle ≈ ±0.96 s, which leaves a ~0.48 s full-contrast
   plateau after Timed's 3 % fades (Director 00:04 #5). */
export const BOUNDARY: Array<[number, number]> = [
  [Math.max(0, T_OUT - 0.04), Math.min(1, T_OUT + 0.04)],
  [Math.max(0, T_BACK - 0.04), Math.min(1, T_BACK + 0.04)],
];
/* «خارج النطاق»: the beyond-reach beat — exit crossing → return crossing
   (≈ 4.9 s; ≥ 2.5 s at full contrast after the 3 % fades, L3). */
export const BEYOND: [number, number] = [T_OUT, T_BACK];
