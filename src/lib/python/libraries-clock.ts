/* ============================================================
   The Python libraries clock (D14-py-m) — the pure, JSX-free
   beat windows of the py-libraries ambient loop. One 24 s cycle
   tells ONE reach for a ready-made tool:

     need    the program's gap appears and pulses (the "?" mark)
             while the ready chip waits on the PyPI cloud;
     import  the chip flies PyPI → pip → the env slot and the
             code names the settled tool (the first gap closes);
     call    one line reaches for the ready machinery;
     answer  the ready-made result lands and rests;
     outro   the chip glides home unseen and every dynamic
             window closes — the last frame EQUALS the first.

   The same schedule math is what tests/ci/py-libraries-loop.test.mjs
   asserts against: the beats are contiguous and ordered, every
   readable window clears the L3 floor, the outro closes the seam.
   No stochastic source — same inputs → same numbers, everywhere
   (the seeded truth). The rhythm is the shared python loop clock:
   PY_LOOP_DUR from ./iteration (the L6 24 s standard).
   ============================================================ */

import { PY_LOOP_DUR, plateauS, frac } from "./iteration";

/** L6: the stated period — the ONE clock this loop shares with
 *  every §6 python loop (24 s, inside the 20–40 band) */
export const LIB_DUR = PY_LOOP_DUR;

/* ---------- the six beats, in seconds on the ONE clock ---------- */

/** need — the program's missing piece appears (the "?" mark starts
 *  pulsing; the ready chip fades in on the cloud) */
export const NEED_AT = 0.6;

/** import (the reach) — the chip departs the cloud and threads pip */
export const REACH_AT = 4.8;

/** the flight cloud → pip → env slot */
export const FLIGHT_S = 2.4;

/** the chip settles on the shelf slot — the reach completes */
export const LAND_AT = REACH_AT + FLIGHT_S;

/** import (the naming) — the code names the settled tool; it can only
 *  name what has ARRIVED, so this opens exactly at the landing */
export const IMPORT_AT = LAND_AT;

/** the need mark's window closes just past the landing — the need is
 *  only satisfied once the tool arrives, never before */
export const NEED_UNTIL = LAND_AT + 0.8;

/** one pulse breath lasts this long */
export const PULSE_S = 1.3;

/** the pulse's rest opacity — never below the 70 % read floor (L3) */
export const PULSE_REST = 0.75;

/** call — the program calls the tool */
export const CALL_AT = 12;

/** answer — the ready-made result lands and rests */
export const ANSWER_AT = 16.8;

/** outro — the chip glides home unseen, the stage exhales */
export const OUTRO_AT = 21;

/** the unseen glide home lasts this long */
export const OUTRO_GLIDE_S = 2;

/** every dynamic window closes here; the quiet frame holds to 24 and
 *  the wrap finds exactly the t = 0 stage (L4 by construction) */
export const OUTRO_END = OUTRO_AT + OUTRO_GLIDE_S;

/* ---------- the caption windows the loop reads ---------- */

/** caption A rides the need→import half (the problem and the reach) */
export const CAPTION_NEED: readonly [number, number] = [NEED_AT, CALL_AT - 0.4];

/** caption B rides the call→answer half (the call and the ready result) */
export const CAPTION_CALL: readonly [number, number] = [CALL_AT + 0.2, OUTRO_AT];

/* ---------- the shared engine's edge fade, in seconds ---------- */

/** Timed (ambient/shared.tsx) fades 3 % of the cycle per edge — at a
 *  24 s clock that is 0.72 s per side. This mirrors that constant; it
 *  is the ONE number that must follow the engine if it ever changes. */
export const TIMED_FADE_S = 0.03 * LIB_DUR;

/** full-contrast seconds of a Timed visibility window (L3) — the
 *  shared plateauS() with the engine's own fade */
export function windowPlateauS(from: number, to: number): number {
  return plateauS(from, to, TIMED_FADE_S);
}

/* ---------- the beats as data (the L5 truth the test walks) ---------- */

export type LibraryBeat = {
  id: "need" | "import" | "call" | "answer" | "outro";
  at: number;
  until: number;
};

/** the ONE reach, as contiguous windows — each closes when the next
 *  opens, and the whole chain fits inside LIB_DUR with room to rest */
export function librariesBeats(): LibraryBeat[] {
  return [
    { id: "need", at: NEED_AT, until: REACH_AT },
    { id: "import", at: REACH_AT, until: CALL_AT },
    { id: "call", at: CALL_AT, until: ANSWER_AT },
    { id: "answer", at: ANSWER_AT, until: OUTRO_AT },
    { id: "outro", at: OUTRO_AT, until: OUTRO_END },
  ];
}

/* ---------- the chip's ride (the flight the component mounts) ---------- */

/** the chip's keyPoints across the ONE cycle: hold the cloud, fly to
 *  the slot, hold the landing, glide HOME unseen inside the outro,
 *  hold — keyPoint 0 at both cycle ends, so the wrap finds the chip
 *  where the cycle found it (L4 by construction). keyTimes are the
 *  ride's own beats as 4-decimal SMIL fractions via the shared frac(). */
export function chipRide(): { keyPoints: string; keyTimes: string } {
  const kt = [0, REACH_AT, LAND_AT, OUTRO_AT, OUTRO_END, LIB_DUR];
  const kp = [0, 0, 1, 1, 0, 0];
  return { keyPoints: kp.join(";"), keyTimes: kt.map((t) => frac(t, LIB_DUR)).join(";") };
}
