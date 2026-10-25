/* ============================================================
   Rb-pid PLANT — the closed-loop simulation truth (D12 §5
   rb-pid rebuild + R4). PURE module: zero React, zero DOM, zero
   randomness — the CI laws assert here (the rb-kinematics-poses
   pattern: importable from Node, deterministic on every engine).

   THE PLANT (documented canonical form, SI units) — a 1 kg cart
   on a spring with viscous friction, driven by a motor force u:

       y'' = (u − c·y' − k·(y − y0)) / m

       m = 1.0 kg · c = 0.8 N·s/m · k = 1.0 N/m · y0 = 0 m

   Open loop: ωn = √(k/m) = 1 rad/s, ζ = c/(2√(km)) = 0.4.
   The controller drives y to the setpoint r = 1 m. With P only
   the spring wins at y = Kp·r/(Kp + k) = 2/3 m — the visible
   steady-state error of the classic first case.

   THE CONTROLLER (parallel PID, derivative on the error):
       e = r − y ·  P = Kp·e ·  I = Ki·∫e dt ·  D = Kd·de/dt
       u = P + I + D           (no saturation — documented)
   D is 0 on the first tick (no previous error → no kick).

   THE CLOCK: fixed DT = 0.05 s, T_END = 20 s → NSTEPS = 400
   integration steps, 401 samples per run. Integration: semi-
   implicit (symplectic) Euler — v first, then y with the NEW v
   — stable at this dt for every authored case. No noise: the
   lesson needs none (a mulberry32-seeded hook would live here
   if it ever did). No Math.random anywhere.

   THE HYDRATION LAW: the integrator's internal state stays
   full-precision IEEE doubles — only + − × ÷ touch it, which is
   bit-identical on Node and browser alike; every number that
   LEAVES this module (t, y, e, p, i, d, u, metrics, gains)
   passes through q2, so the scene and CI read exact 2-decimal
   values. (Quantizing the RUNNING state instead would comb the
   D term: backward differences on a 0.01 grid at dt = 0.05.)
   ============================================================ */

import { q2 } from "./rb-kit/units";

/* ---------- the documented plant + clock ---------- */

export const PLANT = { m: 1.0, c: 0.8, k: 1.0, y0: 0 } as const;
export const DT = 0.05; /* s — the fixed tick */
export const T_END = 20; /* s — the run horizon (every classic case is
fully settled inside it: P stalls early, PI's ring dies by ~15 s) */
export const NSTEPS = Math.round(T_END / DT); /* 400 integration steps */
export const SETPOINT = 1.0; /* m — the flag the loop chases */
export const SETTLE_BAND = 0.02; /* ±2 % of setpoint, around the final value */

/* ---------- state + the two half-steps ---------- */

export interface PlantState { y: number; v: number }
export interface Gains { kp: number; ki: number; kd: number }
export interface PidState { i: number; ePrev: number; hasPrev: boolean }
export interface PidOut { u: number; p: number; i: number; d: number; e: number; next: PidState }

export const PID_STATE0: PidState = { i: 0, ePrev: 0, hasPrev: false };

/** one controller tick — `pose` is the plant output the sensor
 *  reports (y). Returns the THREE contributions SEPARATELY (the
 *  plot needs them stacked) + the merged command + the next
 *  controller state. Pure: nothing mutates. */
export function pidStep(pose: number, setpoint: number, g: Gains, st: PidState, dt: number): PidOut {
  const e = setpoint - pose;
  const p = g.kp * e;
  const iAcc = st.i + e * dt; /* forward-Euler integral */
  const i = g.ki * iAcc;
  const d = st.hasPrev ? g.kd * ((e - st.ePrev) / dt) : 0;
  const u = p + i + d;
  return { u, p, i, d, e, next: { i: iAcc, ePrev: e, hasPrev: true } };
}

/** one plant tick — semi-implicit Euler: v first, y with the NEW v */
export function plantStep(s: PlantState, u: number, dt: number): PlantState {
  const a = (u - PLANT.c * s.v - PLANT.k * (s.y - PLANT.y0)) / PLANT.m;
  const v = s.v + dt * a;
  return { y: s.y + dt * v, v };
}

/* ---------- the full run ---------- */

export interface RunSeries {
  t: number[]; y: number[]; e: number[]; p: number[]; i: number[]; d: number[]; u: number[];
}

/** runCase(gains, setpoint, T) — the full closed-loop time series.
 *  Sample n sits at t = n·DT (n = 0..T/DT): e/p/i/d/u are the
 *  controller's own numbers AT that instant, y the plant output. */
export function runCase(g: Gains, setpoint = SETPOINT, T = T_END): RunSeries {
  const steps = Math.max(1, Math.round(T / DT));
  const plant: PlantState = { y: PLANT.y0, v: 0 };
  let st = PID_STATE0;
  const t: number[] = []; const y: number[] = []; const e: number[] = [];
  const p: number[] = []; const i: number[] = []; const d: number[] = []; const u: number[] = [];
  for (let n = 0; n <= steps; n++) {
    const out = pidStep(plant.y, setpoint, g, st, DT);
    t.push(q2(n * DT));
    y.push(q2(plant.y));
    e.push(q2(out.e));
    p.push(q2(out.p));
    i.push(q2(out.i));
    d.push(q2(out.d));
    u.push(q2(out.u));
    const nxt = plantStep(plant, out.u, DT);
    plant.y = nxt.y;
    plant.v = nxt.v;
    st = out.next;
  }
  return { t, y, e, p, i, d, u };
}

/* ---------- the metrics CI pins its laws on ---------- */

export interface RunMetrics {
  yFinal: number; /* m — where the run parked */
  peak: number; /* m — the highest point it reached */
  overshootPct: number; /* % of setpoint above it */
  ess: number; /* m — |r − yFinal|, the steady-state error */
  essPct: number; /* % of setpoint */
  settleT: number; /* s — after this |y − yFinal| ≤ SETTLE_BAND·r forever */
}

export function metricsOf(run: RunSeries): RunMetrics {
  const n = run.y.length;
  const yFinal = run.y[n - 1];
  let peak = -Infinity;
  let lastBad = -1;
  for (let k = 0; k < n; k++) {
    if (run.y[k] > peak) peak = run.y[k];
    if (Math.abs(run.y[k] - yFinal) > SETTLE_BAND * SETPOINT) lastBad = k;
  }
  const ess = Math.abs(SETPOINT - yFinal);
  return {
    yFinal: q2(yFinal),
    peak: q2(peak),
    overshootPct: q2(Math.max(0, ((peak - SETPOINT) / SETPOINT) * 100)),
    ess: q2(ess),
    essPct: q2((ess / SETPOINT) * 100),
    settleT: q2(lastBad < 0 ? 0 : run.t[Math.min(n - 1, lastBad + 1)]),
  };
}

/* ---------- the three classic cases (authored gain sets) ---------- */

/** P only — the spring wins at 2/3 r: a visible steady-state error
 *  (the run RINGS around 2/3 on the way — closed-loop ζ′ ≈ 0.23 —
 *  but never reaches the flag) */
export const CASE_P: Gains = { kp: 2, ki: 0, kd: 0 };
/** P + I — the offset dies, but the wound-up integral overshoots
 *  (measured on this plant: peak 1.24 m = 24 % over the flag, the
 *  ring dies by ≈ 15.3 s) */
export const CASE_PI: Gains = { kp: 2, ki: 0.8, kd: 0 };
/** full PID — D brakes the swing; the run settles on the flag in
 *  ≈ half of PI's settling time (7.3 s vs 15.25 s, no overshoot) */
export const CASE_PID: Gains = { kp: 2, ki: 0.8, kd: 1.5 };

export const RUN_P: RunSeries = runCase(CASE_P);
export const RUN_PI: RunSeries = runCase(CASE_PI);
export const RUN_PID: RunSeries = runCase(CASE_PID);

export const METRICS = {
  p: metricsOf(RUN_P),
  pi: metricsOf(RUN_PI),
  pid: metricsOf(RUN_PID),
} as const;

/* ---------- the step-4 clocks: gain story + trace reveal ---------- */

/** slider scale — knob x = value / GAIN_MAX (one honest scale per gain) */
export const GAIN_MAX: Record<keyof Gains, number> = { kp: 4, ki: 4, kd: 4 };

/** the race's three phases: when each run starts drawing, over what
 *  span of stepT (the scene's reveal clocks come from HERE) */
export const REVEAL = [
  { at: 0, span: 0.3 },
  { at: 0.35, span: 0.3 },
  { at: 0.7, span: 0.28 },
] as const;

export const revealAt = (phase: number, stepT: number): number => {
  const r = REVEAL[phase] ?? REVEAL[0];
  return clamp01((clamp01(stepT) - r.at) / r.span);
};

const GAIN_WINDOW = 0.35; /* phase width in stepT (matches REVEAL.at×2 = 0.7) */
const SLIDE_FRAC = 0.6; /* the new knob slides over the first 60 %, then holds */

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));
const smooth01 = (t: number): number => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
const mixGain = (a: number, b: number, k: number): number => q2(a + (b - a) * k);

/** the learner sliders' authored story — a pure function of stepT:
 *  phase 1 shows P alone; phase 2 slides Ki up (P → PI); phase 3
 *  slides Kd up (PI → PID). gainsAt(0) === CASE_P, gainsAt(1) ===
 *  CASE_PID, knobs monotone inside each window. */
export function gainsAt(stepT: number): Gains {
  const t = clamp01(stepT);
  if (t < GAIN_WINDOW) return { ...CASE_P };
  if (t < 2 * GAIN_WINDOW) {
    const k = smooth01((t - GAIN_WINDOW) / GAIN_WINDOW / SLIDE_FRAC);
    return { kp: CASE_PI.kp, ki: mixGain(CASE_P.ki, CASE_PI.ki, k), kd: 0 };
  }
  const k = smooth01((t - 2 * GAIN_WINDOW) / (1 - 2 * GAIN_WINDOW) / SLIDE_FRAC);
  return { kp: CASE_PID.kp, ki: CASE_PI.ki, kd: mixGain(CASE_PI.kd, CASE_PID.kd, k) };
}

/** the live sample at a stepT tick — index into every RunSeries array */
export const tickIndex = (stepT: number): number => Math.round(clamp01(stepT) * NSTEPS);
