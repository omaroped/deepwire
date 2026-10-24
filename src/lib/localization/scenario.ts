/* ============================================================
   rb-localization scenario — THE one shared run (D6).
   Room · landmarks · true path · noise · seeds · precomputed
   states. The guided scene (rb-localization-scene), the loop
   samples generator (scripts/d6-loop-samples.mjs) and the CI
   laws (tests/ci/rb-localization-filter.test.mjs) ALL read this
   one module — L5 truth: the animation runs the real algorithm.

   World frame: metres, y-up, math convention (R4). Screen
   conversion happens only at the display boundary (rb-kit
   units fitView). Everything here is a pure function of the
   seed — SSR and the browser agree, frame for frame.
   ============================================================ */

import {
  mulberry32,
  gaussian,
  initParticles,
  motionUpdate,
  senseWeights,
  resample,
  roughen,
  weightedEstimate,
  countWithinRadius,
  radiusAround,
  q2,
  type Particle,
  type Landmark,
  type MotionNoise,
  type Estimate,
} from "./particle-filter";

/** the filter's honest error: |weighted estimate − truth|, metres */
function estError(particles: Particle[], truth: { x: number; y: number }): number {
  const e = weightedEstimate(particles);
  return q2(Math.hypot(e.x - truth.x, e.y - truth.y));
}

/* ---------- the room (8 × 6 m) ---------- */

export const ROOM = { w: 8, h: 6 };
export interface WallSeg { a: { x: number; y: number }; b: { x: number; y: number } }

/** Clockwise (y-up) so the kit's Room hatches land OUTSIDE. */
export const WALLS: WallSeg[] = [
  { a: { x: 0, y: 0 }, b: { x: ROOM.w, y: 0 } },
  { a: { x: ROOM.w, y: 0 }, b: { x: ROOM.w, y: ROOM.h } },
  { a: { x: ROOM.w, y: ROOM.h }, b: { x: 0, y: ROOM.h } },
  { a: { x: 0, y: ROOM.h }, b: { x: 0, y: 0 } },
];

/** Free space = ≥ MARGIN from every wall (the robot's footprint). */
export const MARGIN = 0.45;
/** sampling bounds for the uniform cloud (the room itself) */
export const ROOM_BOUNDS = { minX: 0, minY: 0, maxX: ROOM.w, maxY: ROOM.h };
export function isFree(x: number, y: number): boolean {
  return x > MARGIN && x < ROOM.w - MARGIN && y > MARGIN && y < ROOM.h - MARGIN;
}

/* ---------- landmarks: 4 numbered beacons near the corners ---------- */

export const LANDMARKS: Landmark[] = [
  { id: 1, x: 0.55, y: 0.55 },
  { id: 2, x: 7.45, y: 0.55 },
  { id: 3, x: 7.45, y: 5.45 },
  { id: 4, x: 0.55, y: 5.45 },
];

/* ---------- sensors and motion noise ---------- */

export const N_PARTICLES = 200;
export const SEED = 0xd606;
/** landmark-range measurement noise (the lidar/landmark sensor) */
export const SIGMA_MEAS = 0.06;
/** per-leg process noise (wheels slip, gears mesh) */
export const NOISE: MotionNoise = { sigF: 0.08, sigT: 0.2 };
/** the sense likelihood σ — how sharply a range measurement votes */
export const SIGMA_SENSE = 0.25;
/** roughening after every resample (particle starvation cure) */
export const ROUGH_XY = 0.08;
export const ROUGH_TH = 0.12;

/* ---------- poses along the story ---------- */

export const START = { x: 1.35, y: 1.35, th: 0.62 };
/** the guided scene's "move" leg (step 2): one smooth arc leg */
export const MOVE_LEG = { fwd: 1.8, dth: 0.26 };

export function poseAfter(x: number, y: number, th: number, fwd: number, dth: number) {
  const thMid = th + dth / 2;
  return { x: q2(x + Math.cos(thMid) * fwd), y: q2(y + Math.sin(thMid) * fwd), th: q2(th + dth) };
}

/** Measured landmark ranges from a pose (seeded sensor noise). */
export function measureRanges(
  pose: { x: number; y: number },
  seed: number
): number[] {
  const rng = mulberry32(seed);
  const g = gaussian(rng);
  return LANDMARKS.map((lm) => q2(Math.max(0.05, Math.hypot(pose.x - lm.x, pose.y - lm.y) + g() * SIGMA_MEAS)));
}

/* ---------- the guided-scene run (steps 1–4 states) ---------- */

export interface GuidedRun {
  /** step 1 — the uniform cloud (200 heading ticks) */
  uniform: Particle[];
  /** true pose before the move (step 1–2) */
  truth0: { x: number; y: number; th: number };
  /** true pose after the move (steps 2–4) */
  truth1: { x: number; y: number; th: number };
  /** step 2 — the cloud after the move (spread) */
  moved: Particle[];
  /** step 3 — the cloud after sensing (weighted: size/opacity read w) */
  sensed: Particle[];
  /** the measured ranges behind step 3's rays, landmark order */
  ranges: number[];
  /** step 4 — the cloud after resampling (converged) */
  resampled: Particle[];
  /** weighted estimate after resampling (step 4 chip + ellipse) */
  est: Estimate;
  /** the filter's error at each state (m): |estimate − truth| —
   *  uniform/moved ≈ room-wide, sensed plunges, resampled holds */
  errors: { uniform: number; moved: number; sensed: number; resampled: number };
  /** particles within 10 cm of the estimate after resampling */
  within10: number;
  /** the radius around the estimate holding 60 % of the cloud (m) —
   *  the honest "most now within …" chip number */
  r60: number;
}

let guidedMemo: GuidedRun | null = null;

export function buildGuidedRun(): GuidedRun {
  if (guidedMemo) return guidedMemo;
  const rng = mulberry32(SEED);
  const g = gaussian(rng);

  const uniform = initParticles(N_PARTICLES, ROOM_BOUNDS, isFree, rng);
  const truth0 = START;
  const truth1 = poseAfter(truth0.x, truth0.y, truth0.th, MOVE_LEG.fwd, MOVE_LEG.dth);

  /* MOVE — every particle applies the same leg + noise */
  const moved = motionUpdate(uniform, MOVE_LEG, NOISE, rng, g);

  /* SENSE — the true robot measures; the cloud is weighed */
  const ranges = measureRanges(truth1, SEED ^ 0x5eed);
  const sensed = senseWeights(moved.map((p) => ({ ...p })), LANDMARKS, ranges, SIGMA_SENSE);

  /* RESAMPLE — heavy copied, light dropped, then roughened */
  const resampled = roughen(resample(sensed, rng), rng, g);
  const est = weightedEstimate(resampled);

  guidedMemo = {
    uniform,
    truth0,
    truth1,
    moved,
    sensed,
    ranges,
    resampled,
    est,
    errors: {
      uniform: estError(uniform, truth1),
      moved: estError(moved, truth1),
      sensed: estError(sensed, truth1),
      resampled: estError(resampled, truth1),
    },
    within10: countWithinRadius(resampled, 0.1),
    r60: radiusAround(resampled, 0.6),
  };
  return guidedMemo;
}

/* ---------- the repeat run (step 5: 3 more cycles) ---------- */

export interface Cycle {
  /** cloud before the cycle (converged or re-spread) */
  before: Particle[];
  /** cloud after the move */
  moved: Particle[];
  /** cloud after sensing (weighted) */
  sensed: Particle[];
  /** cloud after resampling */
  after: Particle[];
  truth: { x: number; y: number; th: number };
  est: Estimate;
  /** 1σ spread before the move vs after the resample (m) —
   *  the ellipse's saw-tooth: motion inflates, sensing deflates */
  spreadBefore: number;
  spreadAfter: number;
  /** filter error before → after (m) — the mini-plot's drop */
  errBefore: number;
  errAfter: number;
  within10: number;
  /** radius holding 60 % of the cloud after the resample (m) */
  r60: number;
  leg: { fwd: number; dth: number };
}

export interface RepeatRun {
  /** the four cycles of step 5 */
  cycles: Cycle[];
  /** the error plot series: uniform → moved → first fix, then
   *  one point per repeat cycle (the plunge, then the glide) */
  fullErrSeries: number[];
  /** the error plot series of the repeat cycles alone */
  errSeries: number[];
  /** 1σ ellipse radius per series point (m) */
  spreadSeries: number[];
}

let repeatMemo: RepeatRun | null = null;

export function buildRepeatRun(): RepeatRun {
  if (repeatMemo) return repeatMemo;
  const guided = buildGuidedRun();
  const rng = mulberry32(SEED ^ 0xc7c1);
  const g = gaussian(rng);

  const legs = [
    { fwd: 0.9, dth: 0.5 },
    { fwd: 0.95, dth: -0.85 },
    { fwd: 0.95, dth: -0.9 },
    { fwd: 0.9, dth: -0.5 },
  ];

  let truth = guided.truth1;
  let cloud: Particle[] = guided.resampled.map((p) => ({ ...p }));
  const cycles: Cycle[] = [];
  const errSeries: number[] = [estError(guided.resampled, guided.truth1)];
  const spreadSeries: number[] = [q2(Math.sqrt(guided.est.sxx + guided.est.syy))];

  for (const leg of legs) {
    const before = cloud.map((p) => ({ ...p }));
    truth = poseAfter(truth.x, truth.y, truth.th, leg.fwd, leg.dth);
    const moved = motionUpdate(before, leg, NOISE, rng, g);
    const ranges = measureRanges(truth, (SEED ^ 0x5eed) + cycles.length + 1);
    const sensed = senseWeights(moved.map((p) => ({ ...p })), LANDMARKS, ranges, SIGMA_SENSE);
    const after = roughen(resample(sensed, rng), rng, g);
    const est = weightedEstimate(after);
    errSeries.push(estError(after, truth));
    spreadSeries.push(q2(Math.sqrt(est.sxx + est.syy)));
    cycles.push({
      before,
      moved,
      sensed,
      after,
      truth,
      est,
      spreadBefore: q2(Math.sqrt(weightedEstimate(moved).sxx + weightedEstimate(moved).syy)),
      spreadAfter: q2(Math.sqrt(est.sxx + est.syy)),
      errBefore: errSeries[errSeries.length - 2],
      errAfter: errSeries[errSeries.length - 1],
      within10: countWithinRadius(after, 0.1),
      r60: radiusAround(after, 0.6),
      leg,
    });
    cloud = after;
  }

  repeatMemo = {
    cycles,
    fullErrSeries: [guided.errors.uniform, guided.errors.moved, ...errSeries],
    errSeries,
    spreadSeries,
  };
  return repeatMemo;
}

/* ---------- the loop run (4 cycles, kidnap on the 4th) ----------
   Cycle 4 opens with the KIDNAP: the true robot teleports back to
   LOOP_START (the loop's first-frame pose) and the cloud re-spreads
   uniformly — so the loop's last frame (converged at LOOP_START)
   equals its first frame (L4), and the kidnap lands INSIDE the
   cycle (§5). The teleport is masked by a 400 ms crossfade (L4). */

/** where the loop begins and where the kidnap lands (L4 seam):
 *  the guided run's first fix — the loop's first frame pose. */
export function loopStart() {
  return buildGuidedRun().truth1;
}

export interface LoopCycle {
  before: Particle[];
  moved: Particle[];
  sensed: Particle[];
  after: Particle[];
  truth: { x: number; y: number; th: number };
  kidnapped: boolean;
}

export interface LoopRun {
  cycles: LoopCycle[];
  /** first frame cloud (== the state the wrap lands on) */
  first: Particle[];
}

let loopMemo: LoopRun | null = null;

export function buildLoopRun(): LoopRun {
  if (loopMemo) return loopMemo;
  const guided = buildGuidedRun();
  const rng = mulberry32(SEED ^ 1000);
  const g = gaussian(rng);

  const legs = [
    { fwd: 1.1, dth: 0.5 },
    { fwd: 0.95, dth: -0.62 },
    { fwd: 1.0, dth: 0.38 },
  ];

  let truth = guided.truth1;
  let cloud: Particle[] = guided.resampled.map((p) => ({ ...p }));
  const first = cloud.map((p) => ({ ...p }));
  const cycles: LoopCycle[] = [];

  for (let k = 0; k < 3; k++) {
    const before = cloud.map((p) => ({ ...p }));
    truth = poseAfter(truth.x, truth.y, truth.th, legs[k].fwd, legs[k].dth);
    const moved = motionUpdate(before, legs[k], NOISE, rng, g);
    const ranges = measureRanges(truth, (SEED ^ 0x5eed) + 100 + k);
    const sensed = senseWeights(moved.map((p) => ({ ...p })), LANDMARKS, ranges, SIGMA_SENSE);
    const after = roughen(resample(sensed, rng), rng, g);
    cycles.push({ before, moved, sensed, after, truth, kidnapped: false });
    cloud = after;
  }

  /* cycle 4 — KIDNAP: teleport back to the loop's first pose, cloud re-spreads */
  const kidnapped = true;
  truth = loopStart();
  const before = initParticles(N_PARTICLES, ROOM_BOUNDS, isFree, rng);
  const moved = motionUpdate(before, legs[0], NOISE, rng, g);
  const ranges = measureRanges(truth, (SEED ^ 0x5eed) + 200);
  const sensed = senseWeights(moved.map((p) => ({ ...p })), LANDMARKS, ranges, SIGMA_SENSE);
  const after = roughen(resample(sensed, rng), rng, g);
  cycles.push({ before, moved, sensed, after, truth, kidnapped });
  loopMemo = { cycles, first };
  return loopMemo;
}
