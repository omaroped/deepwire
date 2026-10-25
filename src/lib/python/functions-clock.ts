/* ============================================================
   The Python call standard (D14-py-a) — the pure, JSX-free
   clock of the py-functions ambient loop rebuild. The loop
   shows ONE real function call per cycle (L5): the argument
   waits at the call site, dives into the machine, the body
   executes step by step (the parameter binds, then the return
   line runs, then the value forms), return fires the value
   out of the slot, the value lands at the call site — then
   the cycle resets so the LAST FRAME EQUALS THE FIRST (L4 by
   construction).

   Mid-frame law (Director 08:42): the mid beat must show the
   call DOING something — the parameter bound (the frame opens
   at EXEC_AT_S), the body line running (RET_AT_S) and the
   return value forming (VALUE_AT_S) all coexist visibly: the
   three windows intersect over [VALUE_AT_S, EXEC_END_S], a
   ≥ 1 s span inside the mid window (≈ 6–13 s). The order is
   still the real call order: bind strictly before the body
   line, the body line strictly before the value pops.

   The same schedule math is what tests/ci/py-functions-loop
   .test.mjs asserts against: the beats are contiguous, ordered
   like the real call sequence, every caption plateau clears
   the L3 floor, and the outro closes before the wrap. Shared
   constants come from iteration.ts — one §6 clock for the
   whole python module. No stochastic source — same inputs →
   same numbers, everywhere (the seeded truth).
   ============================================================ */

import { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS } from "./iteration";

/** L6: the stated period, inside the 20–40 s band (one §6 clock) */
export { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS };

/** snap to the 0.05 s grid — derived windows stay free of float dust,
 *  so the CI law's strict equalities hold bit-for-bit */
const snap = (t: number) => Math.round(t * 20) / 20;

/** the armed call: the argument waits at the call site until here */
export const CALL_END_S = 3;

/** the argument's dive into the funnel */
export const DIVE_S = 1.2;
export const DIVE_END_S = snap(CALL_END_S + DIVE_S);

/** the machine reacts AFTER the argument lands (cause → effect) */
export const REACT_S = 0.4;
export const EXEC_AT_S = snap(DIVE_END_S + REACT_S);

/** the return line appears — the body runs (the real greet body);
 *  pulled early off the old 8.6 so the mid frame carries the work */
export const RET_AT_S = 6.6;

/** the return expression's value forms (inside the frame) while the
 *  body line still shows — the third fact of the mid frame */
export const VALUE_AT_S = 8.6;

/** the body ends; return fires the value out of the slot */
export const EXEC_END_S = 12.6;

/** the value's flight from the slot to the call site */
export const POP_TRAVEL_S = 0.8;
export const LAND_S = snap(EXEC_END_S + POP_TRAVEL_S);

/** the result holds at the call site, then the cycle fades out */
export const RESULT_UNTIL_S = 19.4;
export const RESET_AT_S = snap(RESULT_UNTIL_S + 2 * FADE_S);

/** the argument's (hidden) ride home, then the 0.4 s re-arm */
export const HOME_END_S = snap(RESET_AT_S + DIVE_S);
export const REARM_S = snap(HOME_END_S + 2 * FADE_S);

/** the call word outlives the dive start a hair (L3 floor) */
export const CALL_WORD_UNTIL_S = snap(CALL_END_S + FADE_S);

/** the gear turns whole revolutions only — it rests at its start angle */
export const GEAR_TURNS = 3;

export interface CallBeat {
  name:
    | "call"
    | "dive"
    | "bind"
    | "return-line"
    | "pop"
    | "hold"
    | "fade"
    | "reset"
    | "armed";
  /** the beat opens */
  at: number;
  /** the beat closes (the next one opens at the same instant) */
  until: number;
}

/** the real call sequence as contiguous windows covering [0, DUR] */
export function callBeats(): CallBeat[] {
  return [
    { name: "call", at: 0, until: CALL_END_S }, /* the armed call */
    { name: "dive", at: CALL_END_S, until: DIVE_END_S }, /* the argument dives */
    { name: "bind", at: DIVE_END_S, until: RET_AT_S }, /* the parameter binds (frame opens EXEC_AT) */
    { name: "return-line", at: RET_AT_S, until: EXEC_END_S }, /* the body's return runs, the value forms at VALUE_AT */
    { name: "pop", at: EXEC_END_S, until: LAND_S }, /* the value exits the slot */
    { name: "hold", at: LAND_S, until: RESULT_UNTIL_S }, /* the value sits at the call site */
    { name: "fade", at: RESULT_UNTIL_S, until: RESET_AT_S }, /* the cycle fades */
    { name: "reset", at: RESET_AT_S, until: REARM_S }, /* the argument rides home + re-arms */
    { name: "armed", at: REARM_S, until: PY_LOOP_DUR }, /* == the first frame */
  ];
}
