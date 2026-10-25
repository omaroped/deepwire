/* ============================================================
   The Python exceptions standard (D14-py-f2) — the pure, JSX-free
   clock of the py-exceptions ambient loop rebuild. The loop shows
   ONE real try → raise → except pass per cycle (L5): the try
   block executes, the raise fires AT the risky statement (the
   visible interruption), control JUMPS to the except net in one
   flight (the traceback is skipped — the jump IS the lesson),
   the handler runs and hands back a graceful value, finally
   stands, and the stage resets so the LAST FRAME EQUALS THE
   FIRST (L4 by construction, not by a crossfade).

   The same schedule math is what tests/ci/py-exceptions-loop.test.mjs
   asserts against: the beats are contiguous, the handler starts
   strictly after the raise, nothing of the try lives between the
   raise and the reset (the statements after the raise never run),
   plateaus clear the L3 floor, the outro closes the seam. No
   stochastic source — same inputs → same numbers, everywhere
   (the seeded truth).
   ============================================================ */

import { PY_LOOP_DUR } from "./iteration";

/** ONE source of shared clock constants for every importer */
export { FADE_S, PLATEAU_FLOOR_S, PY_LOOP_DUR, frac, plateauS } from "./iteration";

/** the try block is already executing at the cycle's first frame */
export const TRY_AT = 0;

/** the interruption: raise fires AT the risky statement */
export const RAISE_AT = 7;

/** the jump ends: the exception lands in the except net */
export const NET_AT = 10.25;

/** the handler is done; the graceful value rolls out and finally stands */
export const RESULT_AT = 14;

/** the graceful end closes; the stage turns back toward the first frame */
export const OUTRO_AT = 18.75;

/** the first-frame state is restored — the seam closes here */
export const RESTORE_AT = 21;

/** the invisible glide back to the raise point (ball and value) */
export const RETURN_S = 0.5;

/** the recovered value's roll from the net to its safe slot */
export const ROLL_S = 1.5;

/** the net's catch dip — pre-tension, peak, recover around the landing */
export const DIP_AT = NET_AT - 0.25;
export const DIP_PEAK = NET_AT + 0.25;
export const DIP_UNTIL = NET_AT + 1;

export interface Beat {
  /** the control-flow step the beat stands for */
  id: "try" | "raise" | "handler" | "result" | "reset";
  /** the beat opens */
  at: number;
  /** the beat closes (the next one opens at the same instant) */
  until: number;
}

/** the real try → raise → except pass as contiguous time windows.
    The raise beat IS the jump: it closes exactly when the handler
    opens, so no beat — and no statement — can run between them. */
export function exceptionBeats(): Beat[] {
  return [
    { id: "try", at: TRY_AT, until: RAISE_AT },
    { id: "raise", at: RAISE_AT, until: NET_AT },
    { id: "handler", at: NET_AT, until: RESULT_AT },
    { id: "result", at: RESULT_AT, until: OUTRO_AT },
    { id: "reset", at: OUTRO_AT, until: PY_LOOP_DUR },
  ];
}

export interface Segment {
  /** the segment opens */
  at: number;
  /** the segment closes */
  until: number;
}

/** the try-live state: live from frame 0 until the raise — the next
    statement dies WITH the block (it never runs) — and restored only
    at the reset, so the last frame equals the first. */
export function tryLiveSegments(): [Segment, Segment] {
  return [
    { at: TRY_AT, until: RAISE_AT },
    { at: RESTORE_AT, until: PY_LOOP_DUR },
  ];
}
