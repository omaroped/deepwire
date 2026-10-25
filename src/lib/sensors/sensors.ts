/* ============================================================
   RB-SENSORS — the ONE pure sensor-suite math module (D10,
   Director §5). No React, no prose — bun-test importable and
   render-safe (every trig/derived float passes q2, the
   hydration law). The scenes, the loop samples and the CI laws
   draw ONLY from these exports, so the drawn numbers and the
   tests cannot disagree (L5/R4).

   WORLD: a sensor bay — a closed box (0,0)→(2.6,1.2) m with the
   WALL segment at x = 2.00 m spanning the full height (a sliver
   bay beyond it keeps every stray ray enclosed). The rover
   drives the lane y = 0.60 from START (0.40, 0.60) toward the
   wall at the constant wheel speed V = 0.30 m/s and STOPS at
   x = 1.60 m — a TRUE wall gap of 0.40 m (T_STOP = 4 s).

   TIME CONVENTION (pinned by tests/ci/rb-sensors.test.mjs):
   every time argument is SECONDS of the drive. poseAlong holds
   the stop pose for t ≥ T_STOP.

   IMU WANDER: the gyro reads θ(t) = AMP·sin(2π·t/T_STOP) with
   AMP = 8° (0.1396 rad). The drawn path integrates the heading
   (a real differential drive cannot translate while yawing):
   the lane bulges into a gentle S and returns — y(T_STOP) = 0
   (one full sine over the drive) and θ(T_STOP) = 0, so the stop
   pose sits exactly at (1.60, 0.60) facing +x and the lidar ray
   measures the TRUE 0.40 m gap. The x-progress is normalised so
   x(T_STOP) = 1.60 exactly (the wheels' path length s = V·t is
   what the encoder reports — the two disagree by the cosine of
   the wander, which is the honest lesson of step 2).

   SENSORS:
   - lidar: 17-ray fan is the GLYPH's business; lidarAt returns
     the FIRST hit of the heading ray through the kit's real
     rayHits (range 2.2 m) — metres.
   - ultrasonic: 5 rays across a 20° cone, the MIN hit distance
     (the coarse echo), range 0.60 m — metres or null (no echo).
   - camera: the 60° FOV wedge test for the LANDMARK at
     (1.85, 0.95) — true when the bearing sits inside ±30°.
   - encoders: 12 ticks per revolution on a 0.06 m-radius wheel;
     ticks(t) = ⌊V·t/(2πr)·12⌉, s(t) = V·t (path length).

   NOISE: the SAME wall gap measured 20× — Box–Muller on a
   mulberry32 PRNG (NOISE_SEED), σ = 0.006 m around the true
   gap; deterministic, so the scatter plot and the CI bounds are
   reproducible.
   ============================================================ */

import { q2, type WorldPt } from "@/components/animations/robotics/rb-kit/units";
import { rayHits, type Segment } from "@/components/animations/robotics/rb-kit/geometry";

/* ---------- public shapes ---------- */

export interface SensorPose { x: number; y: number; th: number }

/* ---------- the corridor (true geometry, y-up metres) ---------- */

export const WALL_X = 2.0;
export const BAY_W = 2.6;
export const BAY_H = 1.2;

/** closed box + the sensor wall at x = 2.0 (clockwise outer so the
 *  kit's hatches land outside; the wall's hatch faces the bay) */
export const CORRIDOR: readonly Segment[] = [
  { a: { x: 0, y: 0 }, b: { x: BAY_W, y: 0 } },
  { a: { x: BAY_W, y: 0 }, b: { x: BAY_W, y: BAY_H } },
  { a: { x: BAY_W, y: BAY_H }, b: { x: 0, y: BAY_H } },
  { a: { x: 0, y: BAY_H }, b: { x: 0, y: 0 } },
  { a: { x: WALL_X, y: 0 }, b: { x: WALL_X, y: BAY_H } },
];

export const START: SensorPose = { x: 0.4, y: 0.6, th: 0 };

/* ---------- the drive (seconds; holds the stop) ---------- */

export const V = 0.3; /* m/s, the wheels' constant speed */
export const STOP_GAP = 0.4; /* m, the true wall gap at the hold */
export const DRIVE_LEN = q2(WALL_X - STOP_GAP - START.x); /* 1.20 m */
export const T_STOP = q2(DRIVE_LEN / V); /* 4 s */

const AMP = (8 * Math.PI) / 180; /* rad — the gyro's wander amplitude */

/** the gyro's heading (rad, CCW) at drive time t (s) */
export function imuAt(t: number): number {
  const u = Math.min(Math.max(t, 0), T_STOP);
  return q2(AMP * Math.sin((2 * Math.PI * u) / T_STOP));
}

/* the drive integrates the heading; x is normalised so the rover
   ends at exactly x = START.x + DRIVE_LEN (precomputed cumulative
   table, 400 steps — deterministic, q2 at the boundary only) */
const STEPS = 400;
const DT = T_STOP / STEPS;
const X_NORM = (() => {
  let acc = 0;
  for (let i = 0; i < STEPS; i++) {
    const t0 = i * DT;
    const th = imuAt(t0 + DT / 2);
    acc += V * Math.cos(th) * DT;
  }
  return DRIVE_LEN / acc;
})();

const XS: number[] = [START.x];
const YS: number[] = [START.y];
(() => {
  let x = START.x;
  let y = START.y;
  for (let i = 0; i < STEPS; i++) {
    const t0 = i * DT;
    const th = imuAt(t0 + DT / 2);
    x += X_NORM * V * Math.cos(th) * DT;
    y += V * Math.sin(th) * DT;
    XS.push(q2(x));
    YS.push(q2(y));
  }
})();

/** the driven pose at drive time t (s): the S-curve path with the
 *  wander folded in; holds the stop pose for t ≥ T_STOP */
export function poseAlong(t: number): SensorPose {
  const u = Math.min(Math.max(t, 0), T_STOP);
  const f = (u / T_STOP) * STEPS;
  const i = Math.min(STEPS - 1, Math.floor(f));
  const k = f - i;
  return {
    x: q2(XS[i] + (XS[i + 1] - XS[i]) * k),
    y: q2(YS[i] + (YS[i + 1] - YS[i]) * k),
    th: imuAt(u),
  };
}

/* ---------- encoders (proprioceptive) ---------- */

export const WHEEL_R = 0.06; /* m */
export const TICKS = 12; /* ticks per revolution */
export const OMEGA = q2(V / WHEEL_R); /* 5.0 rad/s */

const TICK_PER_M = TICKS / (2 * Math.PI * WHEEL_R);

/** encoder readout at drive time t (s): revolutions completed,
 *  ticks counted (floor of the exact arithmetic — the CI law),
 *  path length s = V·t (what the wheels report) */
export function encoderAt(t: number): { revs: number; ticks: number; s: number } {
  const u = Math.min(Math.max(t, 0), T_STOP);
  const ticks = Math.floor(u * V * TICK_PER_M + 1e-9);
  return { revs: Math.floor(u * OMEGA / (2 * Math.PI) + 1e-9), ticks, s: q2(u * V) };
}

/* ---------- the exteroceptive three ---------- */

export const LIDAR_RANGE = 2.2; /* m */
export const ULTRA_RANGE = 0.6; /* m — the coarse echo's cap */
export const ULTRA_FOV_DEG = 20; /* the cone's full angle */
export const CAM_FOV_DEG = 60; /* the wedge's full angle */
export const LANDMARK: WorldPt = { x: 1.85, y: 0.95 };

/** lidar: the heading ray's first hit through the kit's real
 *  ray–segment intersection (L5) — metres, or null beyond range */
export function lidarAt(pose: SensorPose): number | null {
  const h = rayHits({ x: pose.x, y: pose.y }, pose.th, CORRIDOR);
  if (!h || h.t > LIDAR_RANGE) return null;
  return q2(h.t);
}

function coneRay(pose: SensorPose, halfIdx: number, halves: number): number | null {
  const half = ((ULTRA_FOV_DEG / 2) * Math.PI) / 180;
  const a = pose.th - half + (2 * half * halfIdx) / (halves - 1);
  const h = rayHits({ x: pose.x, y: pose.y }, a, CORRIDOR);
  if (!h || h.t > ULTRA_RANGE) return null;
  return h.t;
}

/** ultrasonic: the MIN of 5 rays across the 20° cone (the coarse
 *  echo) — metres, or null when no echo returns within range */
export function ultraAt(pose: SensorPose): number | null {
  let best: number | null = null;
  for (let i = 0; i < 5; i++) {
    const d = coneRay(pose, i, 5);
    if (d !== null && (best === null || d < best)) best = d;
  }
  return best === null ? null : q2(best);
}

/** camera: is the LANDMARK inside the 60° FOV wedge? */
export function camSees(pose: SensorPose): boolean {
  const dx = LANDMARK.x - pose.x;
  const dy = LANDMARK.y - pose.y;
  const bearing = Math.atan2(dy, dx);
  const half = ((CAM_FOV_DEG / 2) * Math.PI) / 180;
  let d = bearing - pose.th;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return Math.abs(d) <= half;
}

/* ---------- the noise (the same gap, measured 20×) ---------- */

export const NOISE_SEED = 20261025;
const SIGMA = 0.006; /* m — a real lidar's single-shot σ (private: the q2
  export law walks only exports, and a σ in metres cannot carry 2 decimals) */

/* mulberry32 — small, fast, deterministic (w1's localization uses
   the same family; the seed is a constant of the lesson) */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** the TRUE wall gap the noise scatters around (the stop pose is
 *  the module's own — the scene never hand-types 0.40) */
export const TRUE_GAP = q2(WALL_X - poseAlong(T_STOP).x);

/** n lidar readings of the SAME gap (deterministic; Box–Muller
 *  pairs on mulberry32, σ = NOISE_SIGMA) */
export function noiseSamples(n = 20): number[] {
  const rng = mulberry32(NOISE_SEED);
  const out: number[] = [];
  for (let i = 0; i < n; i += 2) {
    const u1 = Math.max(rng(), 1e-12);
    const u2 = rng();
    const r = Math.sqrt(-2 * Math.log(u1));
    const z0 = r * Math.cos(2 * Math.PI * u2);
    const z1 = r * Math.sin(2 * Math.PI * u2);
    out.push(TRUE_GAP + SIGMA * z0);
    if (out.length < n) out.push(TRUE_GAP + SIGMA * z1);
  }
  return out.slice(0, n).map((v) => q2(v));
}

/** mean and (population) standard deviation of the samples — exact
 *  arithmetic on the already-q2 sample values (the CI law compares
 *  this to the hand-computed stats at 1e-9, so no extra rounding) */
export function noiseStats(xs: readonly number[]): { mean: number; std: number } {
  const n = xs.length || 1;
  const mean = xs.reduce((a, b) => a + b, 0) / n;
  const varr = xs.reduce((a, b) => a + (b - mean) * (b - mean), 0) / n;
  return { mean, std: Math.sqrt(varr) };
}
