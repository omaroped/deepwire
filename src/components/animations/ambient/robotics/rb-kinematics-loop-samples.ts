/* ============================================================
   Rb-kinematics loop samples — the ONE clock (the accepted D4
   pattern: rb-ik-loop-samples). Pure module (no React, bun-test
   importable): the 24 s cycle's 13 keyTimes, every joint angle,
   the KIT's real fk(q, LINKS_M) poses mapped to stage px, and
   the SMIL value strings the loop component renders — so a CI
   test and the strip script can recompute the exact drawn
   geometry (L5: the truth is asserted from these exports, not
   claimed in a comment).

   The §5 beat plan (ONE JOINT AT A TIME — the Director's fix
   for "all three joints move at once and nothing reads"):
     beat 1  t 0.0000–0.3333  q1 sweeps 15°→165°→15°
     beat 2  t 0.3333–0.6667  q2 sweeps  0°→ 95°→ 0°
     beat 3  t 0.6667–1.0000  q3 sweeps  0°→ 75°→ 0°
   Each beat: hold 0.04 · ease-in-out sweep-out 0.20 · ease-in-out
   return 0.07 · hold. Every value list starts and ends on its
   first value, so the wrap is seamless (L4). q1 stays inside
   [0, π] (floor mount); all angles are RELATIVE, CCW, y-up —
   the kit's convention (fk.ts).

   SMIL strings are SCREEN-space: the stage is y-down, so a
   world-CCW angle renders as rotate(−q) — the same negation
   rb-ik-loop-samples uses.
   ============================================================ */

import { fk } from "../../robotics/rb-kit/fk";

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside rb-kinematics-loop.tsx (the manifest generator greps the
   tsx; the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- stage geometry: base position + px-per-metre (y-down px) ----
   205 px/m: the arm's cycle bbox fills ≈ 61 % of the 480×270 stage
   (the §5 fill law ≥ 55 %); the ring spans 406 of 480 px and its
   top clears the stage top by 25 px — every element re-checked
   inside the frame (ring name top-left, DOF chip top-right, both
   OUTSIDE the ring's radius). */
export const BX = 240;
export const BY = 228;
export const PX_PER_M = 205;

/* the guided scene's links (metres) — every pose below IS
   fk(q, LINKS_M) at this scale; nothing is hand-placed */
export const LINKS_M = [0.42, 0.34, 0.23] as const;
/* link lengths on stage (px): 86.1 / 69.7 / 47.15 */
export const L_PX: number[] = LINKS_M.map((l) => l * PX_PER_M);
/* the true outer reach Σlinks (px) — the dotted workspace ring */
export const REACH_PX = L_PX.reduce((a, b) => a + b, 0); /* 202.95 */

/* ---- beat schedule (cycle fractions; 8 s per beat) ----
   per beat: hold 0.04 · sweep-out to +0.20 · return by +0.07 ·
   hold; the boundaries sit exactly on the thirds (0.3333/0.6667
   at SMIL's 4-decimal keyTimes) */
export const KT_LIST: number[] = [
  0, 0.04, 0.24, 0.31, 0.3333, 0.3733, 0.5733, 0.6433, 0.6667, 0.7067, 0.9067,
  0.9767, 1,
];
export const N = KT_LIST.length; /* 13 */
export const KT = KT_LIST.map((t) => t.toFixed(4)).join(";");
/* the three Timed highlight windows, aligned to the beats */
export const BEATS: Array<[number, number]> = [
  [0, 0.3333],
  [0.3333, 0.6667],
  [0.6667, 1],
];
/* caption windows — one per beat, the single centred lane; each is
   ≥ 2.5 s at full contrast after Timed's 3 % fades (L3) */
export const CAPS: Array<[number, number]> = [
  [0.02, 0.31],
  [0.36, 0.65],
  [0.69, 0.98],
];

/* ---- joint angles, DEGREES (world, relative, CCW, y-up) ----
   index-aligned with KT_LIST; first entry == last entry (L4) */
export const Q1_DEG = [15, 15, 165, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15];
export const Q2_DEG = [0, 0, 0, 0, 0, 0, 95, 0, 0, 0, 0, 0, 0];
export const Q3_DEG = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 75, 0, 0];
export const Q1_REST = 15;
export const Q1_PEAK = 165; /* ≤ 180 = π: the Q1_LIMIT floor-mount law */
export const Q2_PEAK = 95;
export const Q3_PEAK = 75;

const rad = (d: number) => (d * Math.PI) / 180;
const f2 = (n: number) => n.toFixed(2);

/* ---- the SMIL strings — one clock, every consumer ---- */

/* rotate values, screen degrees: world CCW (y-up) renders as −q in
   the y-down stage (the kit's screen convention, as in rb-ik) */
export const J1 = Q1_DEG.map((d) => f2(-d)).join(";");
export const J2 = Q2_DEG.map((d) => f2(-d)).join(";");
export const J3 = Q3_DEG.map((d) => f2(-d)).join(";");

/* upright badges: badge i nests under the rotations of joints
   1..i−1, so its counter-rotate is the negated INHERITED screen
   angle — R(−q1)·R(+q1) = I keeps the label level while the
   pivot it labels swings (same keyTimes, same keySplines) */
export const B2C = Q1_DEG.map((d) => f2(d)).join(";");
export const B3C = Q1_DEG.map((d, i) => f2(d + Q2_DEG[i])).join(";");

/* ---- the growing angle arcs at the joints (§5 "its arc growing")
   Each arc is drawn in the PREVIOUS link's frame from local 0 to
   the joint's peak angle; an animated stroke-dash reveals exactly
   r·|q_i(t)| user-space px of it — spline-synced to the rotate
   (same keyTimes/keySplines, dash affine in q per segment), so the
   visible arc IS the current angle, never a decoration. Gap = the
   full arc length, so "dash gap" never wraps. */
export const ARC_R = [20, 17, 14];
const jointArcD = (r: number, peakDeg: number): string => {
  const ex = r * Math.cos(rad(peakDeg));
  const ey = -r * Math.sin(rad(peakDeg));
  return `M ${f2(r)} 0 A ${f2(r)} ${f2(r)} 0 0 0 ${f2(ex)} ${f2(ey)}`;
};
export const ARC1_D = jointArcD(ARC_R[0], Q1_PEAK);
export const ARC2_D = jointArcD(ARC_R[1], Q2_PEAK);
export const ARC3_D = jointArcD(ARC_R[2], Q3_PEAK);

const arcDash = (qs: number[], r: number, peakDeg: number): string => {
  const len = f2(r * rad(peakDeg));
  return qs.map((d) => `${f2(r * rad(Math.abs(d)))} ${len}`).join(";");
};
export const DASH1 = arcDash(Q1_DEG, ARC_R[0], Q1_PEAK);
export const DASH2 = arcDash(Q2_DEG, ARC_R[1], Q2_PEAK);
export const DASH3 = arcDash(Q3_DEG, ARC_R[2], Q3_PEAK);

/* ---- the tip's rails: where the tip rides while ONLY joint i
   moves — each beat's cause→effect made visible (the tip arcs
   about THAT joint's pivot). All three start at the rest tip ON
   the reach ring. Sweeps are world-CCW (a1 > a0) = CCW on the
   y-down stage = SVG sweep flag 0. */
const ptAt = (c: { x: number; y: number }, r: number, deg: number) => ({
  x: c.x + r * Math.cos(rad(deg)),
  y: c.y - r * Math.sin(rad(deg)),
});
const railD = (
  c: { x: number; y: number },
  r: number,
  a0: number,
  a1: number,
): string => {
  const p0 = ptAt(c, r, a0);
  const p1 = ptAt(c, r, a1);
  return `M ${f2(p0.x)} ${f2(p0.y)} A ${f2(r)} ${f2(r)} 0 0 0 ${f2(p1.x)} ${f2(p1.y)}`;
};
const BASE = { x: BX, y: BY };
/* the rest pose fk([15°, 0, 0], LINKS_M) — the frozen pivots that
   beats 2/3 swing about, computed, never hand-placed */
const toPx = (p: { x: number; y: number }) => ({
  x: BX + p.x * PX_PER_M,
  y: BY - p.y * PX_PER_M,
});
const REST = fk([rad(Q1_REST), 0, 0], LINKS_M);
export const ELBOW_REST = toPx(REST.joints[1]);
export const WRIST_REST = toPx(REST.joints[2]);

/* the dotted workspace ring at the TRUE outer reach Σlinks about
   the base: left endpoint → over the top → right endpoint = the
   upper semicircle (SVG sweep 1, as in the accepted loops) */
export const RING_D = `M ${f2(BX - REACH_PX)} ${BY} A ${f2(REACH_PX)} ${f2(REACH_PX)} 0 0 1 ${f2(BX + REACH_PX)} ${BY}`;

export const RAIL1_D = railD(BASE, REACH_PX, Q1_REST, Q1_PEAK);
export const RAIL2_D = railD(
  ELBOW_REST,
  (LINKS_M[1] + LINKS_M[2]) * PX_PER_M,
  Q1_REST,
  Q1_REST + Q2_PEAK,
);
export const RAIL3_D = railD(
  WRIST_REST,
  LINKS_M[2] * PX_PER_M,
  Q1_REST,
  Q1_REST + Q3_PEAK,
);

/* the beat-coloured trail: a dash on the rail that equals the tip's
   covered arc r·(q−rest) at every instant (spline-synced like the
   joint arcs) — its leading edge IS the tip; dash 0 outside the
   beat, so nothing parks between beats */
const trailDash = (
  qs: number[],
  r: number,
  restDeg: number,
  peakDeg: number,
): string => {
  const len = f2(r * rad(peakDeg - restDeg));
  return qs
    .map((d) => `${f2(r * rad(Math.max(0, d - restDeg)))} ${len}`)
    .join(";");
};
export const TRAIL1 = trailDash(Q1_DEG, REACH_PX, Q1_REST, Q1_PEAK);
export const TRAIL2 = trailDash(
  Q2_DEG,
  (LINKS_M[1] + LINKS_M[2]) * PX_PER_M,
  0,
  Q2_PEAK,
);
export const TRAIL3 = trailDash(Q3_DEG, LINKS_M[2] * PX_PER_M, 0, Q3_PEAK);

/* ---- per-keyTime state for the CI test and the strip script ----
   The law a test asserts (the rb-ik two-tier structure):
   1. DRAWN TRUTH: an INDEPENDENT exact-trig screen chain over the
      J1/J2/J3 strings (what the browser interpolates: rotate −q1
      about the base, then −q2/−q3 about the child-g pivots) lands
      on tipPx within the KIT's documented q2 hydration floor —
      fk q2-rounds every joint point (≤ 0.005 m per axis), which is
      ≤ 1.45 px at 205 px/m — and equals the exact fk of the keyed
      angles to trig identity (the strings carry 0.01° ≈ 0.03 px);
   2. RE-DERIVATION: fk(sample.q, LINKS_M) mapped through
      PX_PER_M/BX/BY reproduces jointsPx — the drawn tip equals
      fk(q(t), links), nothing decorative. The beat trails are
      affine in q and spline-synced to the rotates, so their
      leading edge tracks the tip inside the same q2 floor. */
export type Sample = {
  t: number;
  beat: 1 | 2 | 3;
  /** relative joint angles, rad (kit: CCW, y-up) */
  q: [number, number, number];
  /** absolute link directions, rad */
  abs: [number, number, number];
  /** base → elbow → wrist → tip on stage (px, y-down), q2-rounded */
  jointsPx: Array<{ x: number; y: number }>;
  /** the drawn TCP = fk(q, LINKS_M).joints[3] through PX_PER_M/base */
  tipPx: { x: number; y: number };
};

const beatAt = (t: number): 1 | 2 | 3 => (t <= 0.3333 ? 1 : t <= 0.6667 ? 2 : 3);

export const SAMPLES: Sample[] = KT_LIST.map((t, i) => {
  const q: [number, number, number] = [
    rad(Q1_DEG[i]),
    rad(Q2_DEG[i]),
    rad(Q3_DEG[i]),
  ];
  const sol = fk(q, LINKS_M);
  const jointsPx = sol.joints.map((p) => {
    const s = toPx(p);
    return { x: +s.x.toFixed(2), y: +s.y.toFixed(2) };
  });
  return {
    t,
    beat: beatAt(t),
    q: [+q[0].toFixed(6), +q[1].toFixed(6), +q[2].toFixed(6)],
    abs: sol.abs.map((a) => +a.toFixed(6)) as [number, number, number],
    jointsPx,
    tipPx: jointsPx[3],
  };
});
