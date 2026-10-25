/* ============================================================
   Actuator signals — the REAL mappings, pure TypeScript (§5, D11).
   PWM duty → DC motor speed · servo pulse width → angle ·
   stepper pulses → discrete angle. Every waveform is a pure
   function of time (no randomness, no clock reads) so the scene,
   the loop and the CI laws replay identical traces. Metres,
   radians and seconds at the boundaries; degrees and microseconds
   appear only as DISPLAY conversions done here, once, with the
   formula documented next to each.
   ============================================================ */

import { q2 } from "../localization/particle-filter"; /* the shared quantizer */

/* ---------- 1 · PWM — the DC motor's language ---------- */

/** the PWM frame: 2 ms period (a common 500 Hz hobby/PWM carrier) */
export const PWM_PERIOD_MS = 2;

/** duty d ∈ [0,1] → is the output HIGH at time t (ms)? — the square wave */
export function pwmHigh(duty: number, tMs: number): boolean {
  const phase = ((tMs % PWM_PERIOD_MS) + PWM_PERIOD_MS) % PWM_PERIOD_MS;
  return phase < duty * PWM_PERIOD_MS;
}

/** The DC motor's average voltage — and with it the steady-state
 *  speed — is proportional to the duty. ω(duty) = duty · ω_MAX
 *  (linear first-order DC motor model at steady state; the ramp
 *  transients are below the scene's resolution and are not faked). */
export const OMEGA_MAX = 12; /* rad/s at the wheel — the scene's documented top speed */
export function dutyToOmega(duty: number): number {
  const d = Math.max(0, Math.min(1, duty));
  return q2(d * OMEGA_MAX);
}

/** wheel angle after t seconds at a constant duty (closed form) */
export function wheelAngle(duty: number, tS: number): number {
  return q2(dutyToOmega(duty) * tS);
}

/** Measured duty cycle of the wave over one frame (the scope's own
 *  honest readout — the CI law checks this against `duty`). */
export function measuredDuty(duty: number, samples = 200): number {
  let high = 0;
  for (let i = 0; i < samples; i++) {
    if (pwmHigh(duty, (i / samples) * PWM_PERIOD_MS)) high++;
  }
  return high / samples;
}

/* ---------- 2 · SERVO — pulse width is the command ---------- */

export const SERVO_MIN_US = 500;
export const SERVO_MAX_US = 2500;
export const SERVO_FRAME_MS = 20; /* the 50 Hz control frame */

/** pulse width (µs) → shaft angle (degrees, 0..180). Linear map:
 *  500 µs → 0°, 1500 µs → 90°, 2500 µs → 180°. */
export function pulseToAngleDeg(us: number): number {
  const w = Math.max(SERVO_MIN_US, Math.min(SERVO_MAX_US, us));
  return q2(((w - SERVO_MIN_US) / (SERVO_MAX_US - SERVO_MIN_US)) * 180);
}

/** the servo's control waveform: HIGH for `us` inside each 20 ms frame */
export function servoHigh(us: number, tMs: number): boolean {
  const phase = ((tMs % SERVO_FRAME_MS) + SERVO_FRAME_MS) % SERVO_FRAME_MS;
  return phase < us / 1000;
}

/* ---------- 3 · STEPPER — counted steps ---------- */

/** one full step = 1.8° (a 200-step-per-revolution hybrid stepper) */
export const STEP_DEG = 1.8;

/** n pulses → shaft angle in degrees (sign = direction) */
export function stepsToAngleDeg(pulses: number): number {
  return q2(pulses * STEP_DEG);
}

/** the step pulse train: narrow pulses (0.5 ms wide) at `intervalMs` */
export function stepperHigh(pulseIndex: number, intervalMs: number, tMs: number): boolean {
  const phase = ((tMs % intervalMs) + intervalMs) % intervalMs;
  return phase < 0.5;
}

/** how many pulses have fired by time t (ms) at a fixed interval —
 *  the honest counter behind the discrete position */
export function pulsesAt(intervalMs: number, tMs: number): number {
  return Math.floor(((tMs % (intervalMs * 1000)) + 0) / intervalMs);
}

/* ---------- 4 · scope sampling (deterministic traces) ---------- */

/** n uniform samples of a binary waveform over [0, t1] ms, q2'd —
 *  the scope trace data. Same inputs → same array, everywhere. */
export function scopeSamples(
  high: (tMs: number) => boolean,
  t1Ms: number,
  n = 240
): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    out.push(high((i / (n - 1)) * t1Ms) ? 1 : 0);
  }
  return out;
}
