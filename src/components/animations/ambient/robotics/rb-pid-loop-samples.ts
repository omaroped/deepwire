/* ============================================================
   Rb-pid loop samples — the ONE clock (the accepted D5 pattern:
   rb-frames-loop-samples / rb-kinematics-loop-samples). PURE
   module — no React, bun-test importable: every SMIL string the
   loop renders is computed here from the plant's OWN closed-loop
   run (src/components/animations/robotics/rb-pid-plant.ts — L5:
   the loop and the guided scene share ONE math), through ONE
   fixed view. A CI test can re-derive every drawn number from
   these exports.

   THE PLANT (documented canonical form — ONE source, the plant
   module, re-exported): a 1 kg cart on a spring with viscous
   friction, y'' = (u − c·y' − k·(y − y0))/m with m = 1.0 kg,
   c = 0.8 N·s/m, k = 1.0 N/m, y0 = 0. Controller: parallel PID,
   derivative on the error, no saturation, D = 0 on the first
   tick. Integration: semi-implicit (symplectic) Euler — v first,
   then y with the NEW v — at DT = 0.05 s for T_END = 20 s →
   NSTEPS = 400 integration steps, 401 samples per run. Gains:
   CASE_PID (kp = 2, ki = 0.8, kd = 1.5) — the full PID case,
   which settles ON the flag (yFinal = 1.00 m, no overshoot,
   settleT ≈ 7.3 s). The loop reads runCase(CASE_PID) AT IMPORT,
   so a gain edit in the plant module flows into every drawn
   string with no drift (ONE math, zero copied constants).

   THE 24 s CYCLE — ONE full settle on ONE clock (24 s = the ONE
   dur; gate-period LCM = 24; the §6 20–40 s rhythm):

     t 0.000–0.060   SETTLED HOLD — the cart parked on the flag
                     (the run's tail state = the seam state)
     t 0.060–0.0608  THE STEP — the experiment resets: the cart
                     is PLACED at y = 0 (the plant's initial
                     condition; a teleport, not motion — the
                     wheel's phase reference resets with it) and
                     the error is born at full size
     t 0.0608–0.8941 THE RUN — the plant's own 20 s settle at
                     1:1 pace (cycle(t_sim) = 0.0608 + t_sim/24):
                     the cart drives y(t), the error trace draws
                     under the rail time-exactly (clip reveal on
                     the same clock), the P/I/D band curves draw
                     with it, and each band LIGHTS during its
                     dominance window
     t 0.8941–1.000  CALM — settled hold; the record un-draws
                     (0.90–0.94) and the cycle breathes

   SEAM LAW (first frame == last frame — L4): the drawn window is
   CIRCULAR over the settled series — both cycle ends are the
   SAME settled state (cart at the flag, e = 0.00), so the wrap
   is invisible by construction. Every values string satisfies
   values[0] == values[last] on its own merits (POS ends where it
   starts; the clip width rests at 0 on both ends; every Timed
   window rests at 0). The wheel roll uses the scan-smil escape A
   (rotational periodicity): WHEEL_R is DERIVED from the travel so
   the cart rolls exactly REVS = 9 whole wheel revolutions per
   cycle — 3240.00° ≡ 0 (mod 360). WHEEL_R is deliberately NOT
   q2'd: a 2-dec radius would break the whole-revolution closure
   (it is a geometry constant, never a displayed number).

   screen mapping (the rb-frames law, 1-D along the track):
     screen_x = BX + y·PX_PER_M   (y in metres — the plant's y)
     screen_y = BY (the rail; the plant's y is along-track)

   FILL LAW: the plant's travel spans SETPOINT·PX_PER_M = 340 px
   = 70.8 % of the 480 px stage; the drawn rail spans 400 px =
   83.3 % (both ≥ 55 %).

   q2 LAW: every number that LEAVES this module for display
   (metres, px, norms) passes through q2, coordinates quantize
   like every poses module; strings are built from the quantized
   values at 2 decimals. No Math.random anywhere.
   ============================================================ */

import { q2 } from "../../robotics/rb-kit/units";
import {
  CASE_PID,
  DT,
  NSTEPS,
  PLANT,
  RUN_PID,
  SETPOINT,
  T_END,
  runCase,
} from "../../robotics/rb-pid-plant";

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside rb-pid-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the plant run + its documented clock/gains (ONE math) ---- */
export const RUN = RUN_PID; /* the full-PID closed-loop series */
export const GAINS = CASE_PID; /* kp 2 · ki 0.8 · kd 1.5 */
export { DT, NSTEPS, T_END, SETPOINT, PLANT, runCase }; /* documented form */

/* ---- stage geometry: the track axis + px-per-metre ----
   screen_x = BX + y·PX_PER_M: y = 0 m parks the cart's centre at
   BX = 52; y = 1 m (the setpoint) parks it at 392 — under the
   flag. BY is the rail's screen y. The rail itself spans
   TRACK_X0..TRACK_X1 = 40..440 (the chart lanes share this axis:
   20 px per second of sim time, time-exact with the reveal). */
export const STAGE_W = 480;
export const STAGE_H = 270;
export const BX = 52;
export const BY = 150;
export const PX_PER_M = 340;
export const TRACK_X0 = 40;
export const TRACK_X1 = 440;
export const TRACK_W = TRACK_X1 - TRACK_X0; /* 400 */
export const PX_PER_SEC = TRACK_W / T_END; /* 20 px per sim second */
export const SETPOINT_PX = q2(BX + SETPOINT * PX_PER_M); /* 392 */

/* the fill law's numbers (≥ 55 % of the stage width) */
export const TRAVEL_SPAN_PX = q2(SETPOINT * PX_PER_M); /* 340 = 70.8 % */
export const SCENE_SPAN_PX = TRACK_W; /* 400 = 83.3 % */

/* ---- the cycle's four phases (fractions of DUR) ---- */
export const HOLD_PRE = 0.06; /* settled hold before the step */
export const SNAP_AT = 0.0608; /* the cart is placed at y = 0 */
export const RUN_END_AT = +(SNAP_AT + T_END / DUR).toFixed(6); /* 0.894133 */
export const UNDRAW_START = 0.9;
export const UNDRAW_END = 0.94;

/* ---- the clock's keyTimes — the circular window ----
   [0, hold, snap(sim 0), 24 sim stops 1:1, end hold] — 28 stops
   (≥ 13), first == last VALUE per array (the seam state). */
export const SIM_STOPS: number[] = [
  0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10,
  11, 12, 14, 16, 18, 20,
];
const t4 = (t: number): number => +(t.toFixed(4));
const RAW_KT: number[] = [
  0,
  HOLD_PRE,
  SNAP_AT,
  ...SIM_STOPS.map((ts) => SNAP_AT + ts / DUR),
  1,
];
export const KT_LIST: number[] = RAW_KT.map(t4);
export const N = KT_LIST.length; /* 28 */
export const KT = KT_LIST.map((t) => t.toFixed(4)).join(";");

/* sample index of a sim time into the plant's 0.05 s grid */
const idx = (ts: number): number => Math.round(ts / DT);

/* ---- the cart's y window (metres, q2) + the screen mapping ---- */
const Y_WINDOW: number[] = [
  RUN.y[idx(T_END)], /* t 0: settled on the flag */
  RUN.y[idx(T_END)], /* hold */
  RUN.y[0], /* the step: placed at y = 0 */
  ...SIM_STOPS.map((ts) => RUN.y[idx(ts)]),
  RUN.y[idx(T_END)], /* end hold: settled again */
];
export const Y_M: number[] = Y_WINDOW.map((y) => q2(y));

/* the cart group's translate y: the wheels (r = WHEEL_R) rest ON
   the rail, so the group rides at BY − WHEEL_R */
export const WHEEL_R = (SETPOINT * PX_PER_M) / (2 * Math.PI * 9); /* ≈ 6.0126 px —
   NOT q2: the 9-revolution roll closure needs the exact radius */
export const CART_TY = q2(BY - WHEEL_R); /* 143.99 */

/* screen x per stop, q2 — first == last == SETPOINT_PX (the seam) */
export const Y_PX: number[] = Y_M.map((y) => q2(BX + y * PX_PER_M));

/* ---- the SMIL strings — one clock, every consumer ----
   POS: "x y" translate pairs; first == last (settled on the flag).
   WHEEL_SPIN: the rolled angle in degrees, UNWRAPPED, cumulative
   from the reset (the snap is a placement, not motion — the roll
   counts from y = 0): forward roll = clockwise = positive. The
   net travel y = 0 → 1 m rolls exactly 9 · 360° = 3240.00°
   (escape A: ≡ 0 mod 360, the rb-frames +full-turn law). */
export const POS = Y_PX.map((x) => `${x.toFixed(2)} ${CART_TY.toFixed(2)}`).join(";");
export const SNAP_INDEX = 2; /* KT_LIST index of the step (the y = 0 stop) */
export const WHEEL_SPIN: string = (() => {
  const K = 180 / (Math.PI * WHEEL_R); /* degrees per px of roll */
  const out: number[] = [0];
  for (let i = 1; i < N; i++) {
    /* the snap is a PLACEMENT, not motion: the wheel's phase
       reference resets with the experiment (no roll across it) */
    const dx = i === SNAP_INDEX ? 0 : Y_PX[i] - Y_PX[i - 1];
    out.push(out[i - 1] + dx * K);
  }
  return out.map((v) => v.toFixed(2)).join(";");
})();

/* ---- the error trace — e(t) drawn under the rail ----
   sampled every 0.25 s of sim time (81 stops) along the SAME
   time axis as the reveal (x = TRACK_X0 + t_sim·PX_PER_SEC);
   signed e, downward = positive error (cart short of the flag),
   upward = overshoot. E_PX: px per unit error. */
export const E_PX = 16;
export const TRACE_MID = 172;
export const T_AXIS_STOPS: number[] = Array.from({ length: 81 }, (_, k) => k * 0.25);
export const E_PTS: Array<{ x: number; y: number }> = T_AXIS_STOPS.map((ts) => ({
  x: q2(TRACK_X0 + ts * PX_PER_SEC),
  y: q2(TRACE_MID + RUN.e[idx(ts)] * E_PX),
}));
export const E_PATH = E_PTS.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");

/* ---- the P/I/D sparkline bands ----
   three 12 px rows under the trace lane; each term's own series
   along the same time axis, normalised by its window max (the
   drawn extremes — CI recomputes from RUN.p/i/d) to ±BAND_AMP px
   around the row's zero line. */
export const BAND_ROWS = [
  { id: "p", mid: 202 },
  { id: "i", mid: 217 },
  { id: "d", mid: 232 },
] as const;
export const BAND_H = 12;
export const BAND_AMP = 5;
const termAt = (id: "p" | "i" | "d", ts: number): number =>
  id === "p" ? RUN.p[idx(ts)] : id === "i" ? RUN.i[idx(ts)] : RUN.d[idx(ts)];
/* the drawn extremes, guarded against a degenerate all-zero term
   (a gain edit could zero one of them — never divide by 0) */
const safeNorm = (v: number): number => (v > 0 ? v : 1);
export const BAND_NORM: Record<"p" | "i" | "d", number> = {
  p: q2(safeNorm(Math.max(...T_AXIS_STOPS.map((ts) => Math.abs(termAt("p", ts)))))),
  i: q2(safeNorm(Math.max(...T_AXIS_STOPS.map((ts) => Math.abs(termAt("i", ts)))))),
  d: q2(safeNorm(Math.max(...T_AXIS_STOPS.map((ts) => Math.abs(termAt("d", ts)))))),
};
export const BAND_PATHS: Record<"p" | "i" | "d", string> = {
  p: BAND_PATH("p"),
  i: BAND_PATH("i"),
  d: BAND_PATH("d"),
};
function BAND_PATH(id: "p" | "i" | "d"): string {
  const mid = BAND_ROWS.find((r) => r.id === id)!.mid;
  return T_AXIS_STOPS.map((ts, k) => {
    const y = q2(mid - (termAt(id, ts) / BAND_NORM[id]) * BAND_AMP);
    return `${k === 0 ? "M" : "L"} ${q2(TRACK_X0 + ts * PX_PER_SEC).toFixed(2)} ${y.toFixed(2)}`;
  }).join(" ");
}

/* ---- the record reveal — ONE clip rect, time-exact ----
   the record (error trace + band curves) draws left→right at
   20 px per sim second, exactly synced with the clock (the clip
   edge IS the time cursor), holds through the calm, and un-draws
   before the wrap — values rest at 0 on BOTH ends (the seam). */
export const REVEAL_VALUES = [0, 0, TRACK_W, TRACK_W, 0, 0].join(";");
export const REVEAL_KEYTIMES = [
  0,
  SNAP_AT,
  RUN_END_AT,
  UNDRAW_START,
  UNDRAW_END,
  1,
]
  .map((t) => t.toFixed(4))
  .join(";");

/* ---- caption windows — one per beat, the single centred lane;
   each holds ≥ 2.5 s at full contrast after Timed's 3 % fades
   (spans 4.3 / 4.3 / 5.2 s), none overlaps, the last ends 0.69
   so the calm wraps with no caption (the L4 caption seam) ---- */
export const CAPS: Array<[number, number]> = [
  [0.066, 0.245], /* the step: the error is born and the cart surges */
  [0.27, 0.45], /* the smooth, swing-free arrival */
  [0.475, 0.69], /* the integral's slow kill of the last error */
];

/* ---- the bands' dominance windows (lit as they act) ----
   measured off the run: P answers the step at once (e is maximal,
   p = 2.00 at t = 0), D brakes the surge (its negative spike dies
   by ≈ t = 3 s), I winds up through the creep and finishes the
   kill (i → 1.00 by ≈ t = 15 s). Each window tiles inside the run
   and rests at 0 on both cycle ends (Timed's own seam). */
export const LIT: Record<"p" | "i" | "d", [number, number]> = {
  p: [0.062, 0.235],
  d: [0.07, 0.205],
  i: [0.24, 0.69],
};

/* ---- static stage anchors (px, derived — never hand-placed) ---- */
export const FLAG_PX = { x: SETPOINT_PX, y: BY }; /* the setpoint on the rail */
export const START_PX = { x: BX, y: BY }; /* y = 0 — where the step places the cart */
