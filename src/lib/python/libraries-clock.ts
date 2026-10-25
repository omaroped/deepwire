/* ============================================================
   The Python libraries clock (D14-py) — the pure, JSX-free
   schedule AND data of the py-libraries ambient loop. One 24 s
   cycle tells ONE reach for a ready-made tool — the concept's
   own running example (pip install requests → import requests):

     need    the program's gap appears and pulses (the "?" in
             r = ?(url)) while the ready chip waits on the cloud;
     import  THE REACH: the chip flies PyPI → pip → the env slot
             and the code names the settled tool the instant it
             ARRIVES (import requests) — never before;
     call    one line reaches for the ready machinery
             (r = requests.get(url)) — you never see the library
             rebuilt, the call goes straight to the tool;
     answer  the ready-made result lands and rests
             (<Response [200]>);
     outro   the chip glides home UNSEEN, every window closes,
             and the quiet frame holds to the wrap — the last
             frame EQUALS the first (L4 by construction).

   The same schedule math is what tests/ci/py-libraries-loop.test.mjs
   asserts against: the beats are contiguous and ordered, every
   readable window clears the L3 floor under the shared Timed
   engine's edge fade, the outro closes the seam. No stochastic
   source — same inputs → same numbers, everywhere (the seeded
   truth). The rhythm is the shared python loop clock: PY_LOOP_DUR,
   PLATEAU_FLOOR_S, plateauS and frac ride ./iteration (the L6
   24 s standard).

   Beat schedule, one 24 s cycle:
     0.0– 0.6  rest    the quiet seam state (empty slot, no chip)
     0.6– 4.8  need    the gap pulses; the chip waits on the cloud
     4.8– 7.2  reach   the chip flies PyPI → pip → the env slot
     7.2–12.0  import  the code names the settled tool (it arrived)
    12.0–16.8  call    one line reaches for the ready machinery
    16.8–21.0  answer  the ready-made result lands and rests
    21.0–23.0  outro   the chip glides home unseen; windows close
    23.0–24.0  rest    the quiet frame holds — the seam is closed

   Two layers of "need" (do not confuse them): the need BEAT is
   the narrative phase [NEED_AT, REACH_AT]; the need MARK (the
   pulsing gap line) stays lit until NEED_UNTIL — 0.8 s past the
   landing, because a need is only satisfied once the tool
   arrives, never before.
   ============================================================ */

import { PY_LOOP_DUR, PLATEAU_FLOOR_S, plateauS, frac } from "./iteration";

/** L6: the stated period — the ONE clock this loop shares with
 *  every §6 python loop (24 s, inside the 20–40 band) */
export const LIB_DUR = PY_LOOP_DUR;

/* ---------- the one reach's real data (the L5 truth) ---------- */

/** the ready-made tool this cycle reaches for — the concept's
 *  own running example: pip install requests → import requests */
export const LIBRARY = "requests";

/** the ready-made answer the tool returns: requests.get yields a
 *  Response whose status says the page was fetched — the value
 *  the loop shows is the TOOL's, never a hand-computed one */
export const RESPONSE_STATUS = 200;

/* ---------- the beats, in seconds on the ONE clock ---------- */

/** need — the program's missing piece appears (the gap line starts
 *  pulsing; the ready chip fades in waiting on the cloud) */
export const NEED_AT = 0.6;

/** import (the reach) — the chip departs the cloud and threads pip */
export const REACH_AT = 4.8;

/** the flight cloud → pip → env slot */
export const FLIGHT_S = 2.4;

/** the chip settles in the env bay — the reach completes */
export const LAND_AT = REACH_AT + FLIGHT_S;

/** import (the naming) — the code names the settled tool; it can
 *  only name what has ARRIVED, so this opens exactly at the landing */
export const IMPORT_AT = LAND_AT;

/** the need mark's window closes just past the landing — the need
 *  is only satisfied once the tool arrives, never before */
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

/* ---------- the windows the component renders ---------- */

export interface Window {
  at: number;
  until: number;
}

/** the need: the gap line stands and pulses in the program */
export function needWindow(): Window {
  return { at: NEED_AT, until: NEED_UNTIL };
}

/** the import line: names the tool from the landing to the outro */
export function importWindow(): Window {
  return { at: IMPORT_AT, until: OUTRO_AT };
}

/** the call: one line reaches for the ready machinery */
export function callWindow(): Window {
  return { at: CALL_AT, until: OUTRO_AT };
}

/** the answer: the ready-made result lands and rests */
export function answerWindow(): Window {
  return { at: ANSWER_AT, until: OUTRO_AT };
}

/** the env bay's seat lights when the chip settles, until the outro */
export function slotWindow(): Window {
  return { at: LAND_AT, until: OUTRO_AT };
}

/** the chip: visible from the need to the outro's edge — the home
 *  glide that follows runs UNSEEN (Timed has fully faded it by
 *  OUTRO_AT, the exact instant the ride turns toward home) */
export function chipWindow(): Window {
  return { at: NEED_AT, until: OUTRO_AT };
}

/** the quiet frame: every window closed, the stage is the t = 0
 *  seam state — it holds to the wrap so the last frame EQUALS
 *  the first (L4 by construction) */
export function restWindow(): Window {
  return { at: OUTRO_END, until: LIB_DUR };
}

/* ---------- the caption windows the loop reads ---------- */

/** caption A rides the need→import half (the problem and the reach) */
export const CAPTION_NEED: Window = { at: NEED_AT, until: CALL_AT - 0.4 };

/** caption B rides the call→answer half (the call and the ready result) */
export const CAPTION_CALL: Window = { at: CALL_AT + 0.2, until: OUTRO_AT };

/* ---------- the need mark's pulse train ---------- */

/**
 * The gap line does not merely appear — it PULSES: n full breaths
 * of period PULSE_S across [NEED_AT, NEED_UNTIL], resting at
 * PULSE_REST and peaking at 1, gated by the component's Timed
 * window. Pure numbers (times in seconds, values unitless); the
 * component maps the times through frac() into SMIL keyTimes.
 */
export function needPulseTrain(): { times: number[]; values: number[] } {
  const n = Math.max(1, Math.floor((NEED_UNTIL - NEED_AT) / PULSE_S));
  const times: number[] = [0, NEED_AT];
  const values: number[] = [PULSE_REST, PULSE_REST];
  for (let k = 0; k < n; k++) {
    times.push(NEED_AT + (k + 0.5) * PULSE_S);
    values.push(1);
    times.push(NEED_AT + (k + 1) * PULSE_S);
    values.push(PULSE_REST);
  }
  times.push(NEED_UNTIL, LIB_DUR);
  values.push(PULSE_REST, PULSE_REST);
  return { times, values };
}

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

/** L3: does this window hold FULL contrast ≥ the floor after the
 *  engine's symmetric edge fades? */
export const plateauOk = (w: Window): boolean =>
  windowPlateauS(w.at, w.until) >= PLATEAU_FLOOR_S;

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
 *  the bay, hold the landing, glide HOME unseen inside the outro,
 *  hold — keyPoint 0 at both cycle ends, so the wrap finds the chip
 *  where the cycle found it (L4 by construction). keyTimes are the
 *  ride's own beats as 4-decimal SMIL fractions via the shared frac(). */
export function chipRide(): { keyPoints: string; keyTimes: string } {
  const kt = [0, REACH_AT, LAND_AT, OUTRO_AT, OUTRO_END, LIB_DUR];
  const kp = [0, 0, 1, 1, 0, 0];
  return { keyPoints: kp.join(";"), keyTimes: kt.map((t) => frac(t, LIB_DUR)).join(";") };
}
