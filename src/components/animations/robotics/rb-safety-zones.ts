/* ============================================================
   Rb-safety zones — the PURE safety truth (Director's 09:48 law
   spec: "the warning and stop ring radii in metres come from the
   module; when a person enters the warning ring, speed drops;
   when they enter the stop ring, speed is 0").

   ONE walk, ONE law: the person's position is a pure function of
   stepT; their separation from the rover follows; the rover's
   speed is a pure function of that separation. The speed
   thresholds are NOT authored numbers — they EMERGE from the ring
   crossings of the walk geometry (the old inline `t >= 0.45 /
   t >= 0.8` pair crossed the rings at the wrong instants; the
   law test pins the crossings to the geometry instead).

   Pure TS: no React, no framer, no DOM — imported by the guided
   scene, the phone composition and tests/ci/rb-safety.test.mjs.
   ============================================================ */

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ---------- the rings (metres, top-down) ---------- */

export const ARM_WARN_M = 0.9;
export const ARM_STOP_M = 0.5;
export const ROVER_WARN_M = 0.6;
export const ROVER_STOP_M = 0.3;

/* the arm's pedestal centre in the yard (world metres) */
export const ARM_AT_M = { x: 0.55, y: 1.1 };
/* the rover's home pose (world metres, facing west toward the walker) */
export const ROVER_HOME = { x: 2.55, y: 1.1 } as const;

/* ---------- the two-link arm (metres, the D5 links) ---------- */

export const ARM_LINKS = [0.42, 0.34] as const;

/* the old swing choreography, in DEGREES on the kit arm's q — the
   same authored values, interpolated on the step clock (deterministic) */
export const SWING_T = [0, 0.25, 0.5, 0.75, 1];
export const SWING_Q1 = [-30, 26, -26, 30, -30];
export const SWING_Q2 = [16, -18, 16, -14, 16];
export const DECEL_T = [0, 0.14, 0.28, 0.42, 0.55, 0.68, 0.8, 0.9, 1];
export const DECEL_Q1 = [38, -32, 26, -18, 11, -5, 2, 0, 0];
export const DECEL_Q2 = [22, -18, 14, -10, 6, -3, 1, 0, 0];

const q2 = (v: number) => Math.round(v * 100) / 100;

/** linear keyframe interpolation in degrees → rad (the hydration
 *  quantize lives here: every scene and the test read the SAME fn) */
export function interpKeys(times: number[], vals: number[], t: number): number {
  const u = clamp01(t);
  let i = 0;
  while (i < times.length - 2 && u > times[i + 1]) i++;
  const k = (u - times[i]) / (times[i + 1] - times[i] || 1);
  return q2((vals[i] + (vals[i + 1] - vals[i]) * k) * (Math.PI / 180));
}

/* ---------- the person's walk along the rover lane ---------- */

/* the walk runs from the yard's east edge toward the rover and ends
   INSIDE the stop ring (the §5 demo: the person crosses warning,
   then stop); WALK_PACE paces the leg so the stop crossing lands
   mid-step, and the last 20% holds on the stopped rover */
export const WALK_START_X = 3.25;
export const WALK_END_SEP_M = 0.18; /* < ROVER_STOP_M: inside the ring */
export const WALK_PACE = 0.8;

/* the person's x at stepT (metres) — pure */
export function walkX(t: number): number {
  const pathT = clamp01(t) / WALK_PACE > 1 ? 1 : clamp01(t) / WALK_PACE;
  const endX = ROVER_HOME.x + WALK_END_SEP_M;
  return WALK_START_X - pathT * (WALK_START_X - endX);
}

/* the person's separation from the ROVER centre (metres) — the
   quantity the speed law reads. Strictly decreasing over the walk. */
export function separation(t: number): number {
  return walkX(t) - ROVER_HOME.x;
}

/* the ring-crossing times EMERGE from the walk geometry (pace × the
   fraction of the walk at which each ring stands on the lane) */
export const WARN_CROSS_T = WALK_PACE * ((WALK_START_X - ROVER_HOME.x) - ROVER_WARN_M)
  / ((WALK_START_X - ROVER_HOME.x) - WALK_END_SEP_M);
export const STOP_CROSS_T = WALK_PACE * ((WALK_START_X - ROVER_HOME.x) - ROVER_STOP_M)
  / ((WALK_START_X - ROVER_HOME.x) - WALK_END_SEP_M);

/* ---------- the speed law ---------- */

/* the collaborative speed while inside the warning ring (m/s) —
   TS 15066's spirit: slow, not zero, until the stop ring */
export const SLOW_MPS = 0.45;

/** the rover's speed at a given separation (m/s): full outside the
 *  warning ring, SLOW_MPS inside it, 0 at/inside the stop ring */
export function speedAt(sep: number): number {
  if (sep <= ROVER_STOP_M) return 0;
  if (sep <= ROVER_WARN_M) return SLOW_MPS;
  return 1.0;
}

/** the rover's speed at stepT — the ONE fn the scene renders */
export function speedAtT(t: number): number {
  return speedAt(separation(t));
}

/** the safety state word index at stepT: 0 fast, 1 slow, 2 stop —
 *  the scene maps it to its colour + label (no separate truth) */
export function stateIndexAtT(t: number): 0 | 1 | 2 {
  const s = speedAtT(t);
  return s === 0 ? 2 : s < 1 ? 1 : 0;
}
