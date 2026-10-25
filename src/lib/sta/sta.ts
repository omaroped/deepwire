/* ============================================================
   RB-STA — the ONE pure see→think→act module (D13, the 09:37
   "the same for see-think-act" order). No React, no prose, no
   palette — bun-test importable and render-safe (every exported
   float passes q2, the hydration law; the one non-q2 constant,
   the tangent epsilon, stays private like the fsm ride
   fractions). The scene, the kit and the ambient loop draw ONLY
   from these exports, so the drawn cycle, the drawn worlds and
   the CI laws cannot disagree (the fsm/slam pattern).

   CYCLE: three phases — see, think, act — closed by the
   feedback edge act → see. The cycle is DATA (phases + edges +
   the step-1 beat clock); every robot in the concept runs it,
   from the diagram's eye→chip→motor triangle to the loop's
   circulating signal dot.

   WORLDS (metres, y-up, R4; angles rad CCW from +x):
   - the confident blind (step 2): a 6.6 × 2.7 m corridor, the
     programmed lane, the 0.5 × 0.35 m box, the drive that ends
     in the stylised slam (front edge 0.45 m short of the box —
     the impact marks carry the hit) and recoils;
   - closing the loop (step 3): a 5.6 × 2.7 m floor where the
     actual path sags by live error × sag and converges onto the
     desired path as the correction lands (err → 0 at t = 1);
   - every robot, one loop (step 5): the trio platform + the
     cobot arm's fit envelope, q and links.
   U+2212 and Arabic-Indic rendering happen at the display
   boundary in the scenes via rb-kit — never here.
   ============================================================ */

import { q2 } from "@/components/animations/robotics/rb-kit/units";

/* ---------- public shapes ---------- */

export type StaPhase = "see" | "think" | "act";

export type StaEdgeId = "s2t" | "t2a" | "a2e";

export interface StaPose { x: number; y: number; th: number }

export type Pt = [number, number];

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ---------- the cycle: phases + edges as data ---------- */

/** the three phases, in run order */
export const PHASES: readonly StaPhase[] = ["see", "think", "act"];

/** the three edges: sense → think, think → act, and the
 *  feedback return act → see that closes the loop */
export const EDGES: ReadonlyArray<{ id: StaEdgeId; from: StaPhase; to: StaPhase }> = [
  { id: "s2t", from: "see", to: "think" },
  { id: "t2a", from: "think", to: "act" },
  { id: "a2e", from: "act", to: "see" },
];

/** the next phase in the cycle — act wraps back to see (the
 *  loop never sleeps: no terminal phase) */
export function nextPhase(p: StaPhase): StaPhase {
  const i = PHASES.indexOf(p);
  return PHASES[(i + 1) % PHASES.length];
}

/* ---------- the cycle's beat clock (step 1 choreography) ----------
   One run of the loop, in seconds on the scene's wall clock: the
   nodes pop in cycle order, each forward arrow draws before its
   rider departs, the command chip lands as the motor spins, and
   the feedback verdict pops exactly when the return arrow
   completes — the cycle closes in time as well as in graph. */

export const BEAT = {
  pops: { see: 0.15, think: 0.3, act: 0.45 },
  s2t: { drawAt: 0.6, drawDur: 0.45, headAt: 1.0 },
  dot: { at: 1.0, dur: 0.85, rideDur: 0.8 },
  think: { at: 1.8, dur: 0.5 },
  t2a: { drawAt: 1.6, drawDur: 0.45, headAt: 2.0 },
  chip: { at: 2.3, dur: 1.0, rideDur: 0.95 },
  spinAt: 3.2,
  a2e: { drawAt: 3.4, drawDur: 0.5, headAt: 3.85 },
  verdictAt: 3.9,
} as const;

/* ---------- bezier arithmetic (pure, deterministic) ---------- */

/** point at u on a cubic bezier */
export function bez(p0: Pt, p1: Pt, p2: Pt, p3: Pt, u: number): Pt {
  const t = clamp01(u);
  const a = (1 - t) * (1 - t) * (1 - t);
  const b = 3 * (1 - t) * (1 - t) * t;
  const c = 3 * (1 - t) * t * t;
  const d = t * t * t;
  return [q2(a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0]), q2(a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1])];
}

/** n-segment polyline sampling of the same curve (mover ride routes) */
export function bezPts(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n: number): Pt[] {
  return Array.from({ length: n + 1 }, (_, k) => bez(p0, p1, p2, p3, k / n));
}

/* ---------- the pure-cycle diagram (960×540 teaching stage) ----------
   The three node anchors + the three cycle arrows as data — the
   exact curves the scene strokes and the riders track. Screen
   furniture of the diagram, owned here so scene and kit cannot
   disagree; the metre worlds live below. */

export const EYE = { x: 480, y: 200 };
export const THINK = { x: 700, y: 380 };
export const ACT = { x: 260, y: 380 };

/** sense → think: the perception arrow + its head + the dot's ride route */
export const S2T = {
  d: `M ${EYE.x + 62} ${EYE.y + 26} C ${THINK.x - 30} ${THINK.y - 130} ${THINK.x - 20} ${THINK.y - 90} ${THINK.x - 4} ${THINK.y - 52}`,
  head: `M ${THINK.x - 44} ${THINK.y - 44} L ${THINK.x - 2} ${THINK.y - 58} L ${THINK.x - 30} ${THINK.y - 14} Z`,
  route: bezPts([EYE.x + 62, EYE.y + 26], [THINK.x - 30, THINK.y - 130], [THINK.x - 20, THINK.y - 90], [THINK.x - 4, THINK.y - 52], 4),
};

/** think → act: the command arrow + its head + the chip's ride route */
export const T2A = {
  d: `M ${THINK.x - 60} ${THINK.y + 16} C ${THINK.x - 180} ${THINK.y + 60} ${ACT.x + 180} ${THINK.y + 60} ${ACT.x + 62} ${ACT.y + 22}`,
  head: `M ${ACT.x + 52} ${ACT.y + 2} L ${ACT.x + 66} ${ACT.y + 40} L ${ACT.x + 24} ${ACT.y + 22} Z`,
  route: bezPts([THINK.x - 60, THINK.y + 16], [THINK.x - 180, THINK.y + 60], [ACT.x + 180, THINK.y + 60], [ACT.x + 62, ACT.y + 22], 3),
};

/** act → see: the feedback return (no rider — the verdict pops instead) */
export const A2E = {
  d: `M ${ACT.x + 4} ${ACT.y - 52} C ${ACT.x - 20} ${ACT.y - 130} ${EYE.x - 140} ${EYE.y - 60} ${EYE.x - 58} ${EYE.y - 22}`,
  head: `M ${EYE.x - 66} ${EYE.y - 16} L ${EYE.x - 26} ${EYE.y - 30} L ${EYE.x - 44} ${EYE.y + 6} Z`,
};

/* ---------- the ambient loop's ring (480×270 stage) ----------
   The same cycle as a signal-dot triangle: see (top) → think
   (right) → act (left) → see. The dot paces the perimeter
   uniformly (SMIL animateMotion), so each node's arrival time is
   its perimeter fraction; the exported ARRIVAL values are those
   fractions at q2 (the exact ratios stay private — the hydration
   law covers exported floats only). */

export const LOOP_NODES: Record<StaPhase, { x: number; y: number }> = {
  see: { x: 240, y: 76 },
  think: { x: 372, y: 196 },
  act: { x: 108, y: 196 },
};

/** the closed ring path: see → think → act → see */
export const LOOP_RING_D = `M ${LOOP_NODES.see.x} ${LOOP_NODES.see.y} L ${LOOP_NODES.think.x} ${LOOP_NODES.think.y} L ${LOOP_NODES.act.x} ${LOOP_NODES.act.y} Z`;

const RING_PTS: ReadonlyArray<{ x: number; y: number }> = [
  LOOP_NODES.see, LOOP_NODES.think, LOOP_NODES.act, LOOP_NODES.see,
];
const RING_LEN = [0, 1, 2].map((i) => Math.hypot(RING_PTS[i + 1].x - RING_PTS[i].x, RING_PTS[i + 1].y - RING_PTS[i].y));
const RING_PERIM = RING_LEN[0] + RING_LEN[1] + RING_LEN[2];

/** arrival fraction of the dot at each node (q2 of the exact
 *  perimeter fraction — see is the seam at 0) */
export const ARRIVAL: Record<StaPhase, number> = {
  see: 0,
  think: q2(RING_LEN[0] / RING_PERIM),
  act: q2((RING_LEN[0] + RING_LEN[1]) / RING_PERIM),
};

/** the signal dot's position at cycle progress u ∈ [0, 1] —
 *  distance-uniform along the ring, q2-safe, deterministic.
 *  Seam: loopRingAt(0) ≡ loopRingAt(1) ≡ the see node. */
export function loopRingAt(u: number): { x: number; y: number } {
  const d = clamp01(u) * RING_PERIM;
  let i = 0;
  let before = 0;
  while (i < RING_LEN.length - 1 && d >= before + RING_LEN[i]) { before += RING_LEN[i]; i++; }
  const f = clamp01((d - before) / RING_LEN[i]);
  const a = RING_PTS[i];
  const b = RING_PTS[i + 1];
  return { x: q2(a.x + f * (b.x - a.x)), y: q2(a.y + f * (b.y - a.y)) };
}

/** the rotor lap: tiles the loop's 9 s DUR in exactly 4 laps
 *  (360°/rev closes at the wrap — the act node spins forever) */
export const ROTOR_LAP_S = 2.25;

/* ---------- the metre worlds (y-up metres, R4) ---------- */

/** the rb-kit MobileRobotGlyph chassis, 0.40 × 0.30 m */
export const CHASSIS_LEN = 0.4;
export const CHASSIS_WID = 0.3;
export const HALF_LEN = 0.2;
export const HALF_W = 0.15;

/* --- step 2: the confident blind — corridor, lane, box, drive --- */

export const CORRIDOR = { w: 6.6, h: 2.7 };
export const CORRIDOR_BOUNDS = { minX: 0, minY: 0, maxX: CORRIDOR.w, maxY: CORRIDOR.h };

/** the lane the blind repeat drives (y = DRIVE_Y), + the label anchor */
export const DRIVE_Y = 0.5;
export const LANE = { x0: 0.55, x1: 6.15, lbl: { x: 1.85, y: 0.72 } } as const;

/** the box on the lane */
export const OBSTACLE = { x0: 3.7, x1: 4.2, y0: 0.4, y1: 0.75 } as const;

/** the drive: chassis-centre x at start / at impact, the recoil —
 *  and the metre waypoints the keyframes replay */
export const DRIVE = { from: 2.25, hit: 3.05, recoil: 0.07 } as const;
export const BLIND_X: readonly number[] = [DRIVE.from, DRIVE.hit, q2(DRIVE.hit - DRIVE.recoil), DRIVE.hit];

/** the glyph pose the screen keyframes replay the drive through */
export const BLIND_POSE: StaPose = { x: DRIVE.hit, y: DRIVE_Y, th: 0 };

/** the drawn slam gap: front edge (centre + half length) short of
 *  the box face — the impact marks carry the hit inside it */
export const SLAM_GAP = q2(OBSTACLE.x0 - (DRIVE.hit + HALF_LEN));

/** the drive keyframe times (fractions of the step) */
export const BLIND_TIMES: readonly number[] = [0, 0.72, 0.86, 1];

/** blind pose at drive progress u ∈ [0,1] — the metre replay of the
 *  drawn keyframes: east to the hit over [0, 0.72], the recoil back
 *  over [0.72, 0.86], recover to the hit over [0.86, 1]. The
 *  confident blind never steers (th ≡ 0) and never passes the box.
 *  Deterministic, q2-safe. */
export function blindPose(u: number): StaPose {
  const t = clamp01(u);
  const [t0, t1, t2, t3] = BLIND_TIMES;
  const i = t <= t1 ? 0 : t <= t2 ? 1 : 2;
  const [a, b] = [t0, t1, t2, t3].slice(i, i + 2);
  const f = clamp01((t - a) / (b - a));
  return { x: q2(BLIND_X[i] + f * (BLIND_X[i + 1] - BLIND_X[i])), y: DRIVE_Y, th: 0 };
}

/** the impact furniture in metres: the stroke fan between the
 *  front edge and the box face, the collision cross, its label y */
export const IMPACT = {
  n: 3,
  mid: { x: 3.57, y: 0.51 },
  cross: { x: 3.95, y: 1.0 },
  crossLblY: 1.31,
  aX: 3.52, aY: 0.66,
  bX: 3.62, bY: 0.6,
  step: 0.14,
} as const;

/* --- step 3: closing the loop — converge floor --- */

export const CONVERGE = { w: 5.6, h: 2.7 };
export const CONVERGE_MARGIN = 0.2;
export const CONVERGE_BOUNDS = {
  minX: -CONVERGE_MARGIN,
  minY: -CONVERGE_MARGIN,
  maxX: q2(CONVERGE.w + CONVERGE_MARGIN),
  maxY: q2(CONVERGE.h + CONVERGE_MARGIN),
} as const;

/** the desired path in metres + the error sag (the old 26 px inset
 *  reads as 0.29 m at this scale) */
export const CONVERGE_PATH = {
  from: [0.4, 0.5] as Pt,
  c1: [1.6, 1.05] as Pt,
  c2: [3.1, 1.5] as Pt,
  to: [5.1, 1.9] as Pt,
  sag: 0.29,
} as const;

/** the sag shape: the actual path's controls pull by inset × these
 *  (the same 1.4/2.6 · 0.8/1.8 shape the scene always drew) */
export const SAG_SHAPE = { c1x: 1.4, c1y: 2.6, c2x: 0.8, c2y: 1.8 } as const;

/** the error decay: err(t) = max(0, 1 − t · RATE) — the correction
 *  lands before the step ends (err → 0 at t = 1) */
export const ERR_RATE = 1.15;
export const ERR_DANGER = 0.4;

/** tangent epsilon for the ride heading — 0.02 spans the q2
 *  centimetre grid, so the finite-difference tangent is steady
 *  instead of flickering between grid quanta (private: not q2) */
const TANGENT_EPS = 0.02;

/** the path label anchors in metres */
export const CONVERGE_LBL = {
  desired: { x: 4.3, y: 2.2 },
  actual: { x: 0.75, y: 0.15 },
} as const;

/** the live error at step progress t ∈ [0,1] — q2-safe */
export function convergeErr(t: number): number {
  return q2(Math.max(0, 1 - clamp01(t) * ERR_RATE));
}

/** the actual path's sagged controls at live error err — at
 *  err = 0 they ARE the desired path's controls (the loop closed) */
export function convergeControls(err: number): { c1: Pt; c2: Pt } {
  const inset = Math.max(0, err) * CONVERGE_PATH.sag;
  return {
    c1: [q2(CONVERGE_PATH.c1[0] - inset * SAG_SHAPE.c1x), q2(CONVERGE_PATH.c1[1] - inset * SAG_SHAPE.c1y)],
    c2: [q2(CONVERGE_PATH.c2[0] - inset * SAG_SHAPE.c2x), q2(CONVERGE_PATH.c2[1] - inset * SAG_SHAPE.c2y)],
  };
}

/** the rover's pose on its own converging path at step progress
 *  t ∈ [0,1] — metre position on the sagged curve, heading from
 *  its tangent. Deterministic, q2-safe. */
export function convergePose(t: number): { pose: StaPose; err: number } {
  const tt = clamp01(t);
  const err = convergeErr(tt);
  const { c1, c2 } = convergeControls(err);
  const [x, y] = bez(CONVERGE_PATH.from, c1, c2, CONVERGE_PATH.to, tt);
  const [xa, ya] = bez(CONVERGE_PATH.from, c1, c2, CONVERGE_PATH.to, Math.max(0, tt - TANGENT_EPS));
  const [xb, yb] = bez(CONVERGE_PATH.from, c1, c2, CONVERGE_PATH.to, Math.min(1, tt + TANGENT_EPS));
  return { pose: { x, y, th: q2(Math.atan2(yb - ya, xb - xa)) }, err };
}

/* --- step 5: every robot, one loop — trio platform + cobot arm --- */

export const TRIO_BOUNDS = { minX: 0, minY: 0, maxX: 5.2, maxY: 2.76 } as const;

/** the two mobile bodies: the vacuum in its home role, the rover
 *  2.6 m east — one platform scale, footprints never overlap */
export const TRIO_POSES = {
  vacuum: { x: 0.1, y: 0.92, th: 0 },
  rover: { x: 2.7, y: 0.92, th: 0 },
} as const;

/** the cobot is the rb-kit arm: its 0.95 m fit envelope (links
   [0.5, 0.4] reach 0.9 m), joint angles within the kit's
   floor-mount q1 limit [0, π] */
export const ARM_ENVELOPE = { minX: -0.25, minY: -0.1, maxX: 0.7, maxY: 0.85 } as const;
export const ARM_Q: readonly number[] = [0.9, 0.7];
export const ARM_LINKS: readonly number[] = [0.5, 0.4];

/* --- step 4: the loop's clock — the Hz ladder --- */

/** one row per loop: the chip text and the tick-band density the
 *  scene sweeps in — denser clocks sweep more ticks */
export const CLOCK_ROWS: ReadonlyArray<{ hz: string; ticks: number }> = [
  { hz: "5 Hz", ticks: 10 },
  { hz: "50 Hz", ticks: 26 },
  { hz: "8 kHz", ticks: 64 },
];
