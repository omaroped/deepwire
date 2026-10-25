/* ============================================================
   The py-oop method-call clock (D14-py-d) — the pure, JSX-free
   schedule of the ambient py-oop loop. ONE method call on ONE
   object per 24 s cycle (L6): the object exists with its
   attributes (intro), the call r1.speak() is placed and the
   press descends (call), the body runs on the object's own
   data and the object speaks (execute), the method's effect
   stamps into the attribute (apply), and the changed object
   rests before the reset glides home (outro).

   The component renders ONLY from these windows — no ad-hoc
   times in the tsx. The same numbers are what
   tests/ci/py-oop-loop.test.mjs re-derives and pins: the beats
   are contiguous, the attribute change lands strictly after
   the body ran (L5), every readable window clears the L3
   floor, and the reset closes before the wrap so the LAST
   FRAME EQUALS THE FIRST (L4 by construction, like py-loops'
   glide home).

   Shared constants come from iteration.ts (the D14-py python
   standard): one 24 s clock, one edge fade, one plateau floor —
   the whole python loop family ticks the same way. No
   stochastic source — same inputs → same numbers, everywhere.
   ============================================================ */

import { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS } from "./iteration";

/** L6: the ONE clock, inherited from the python loop standard */
export const OOP_DUR = PY_LOOP_DUR;

export interface Beat {
  /** the beat opens */
  at: number;
  /** the beat closes (the next one opens at the same instant) */
  until: number;
}

/* ---------- the five beats of one method call (contiguous) ---------- */

/** the object is born on the belt carrying its attributes, rides, parks */
export const INTRO_BEAT: Beat = { at: 0, until: 6 };
/** r1.speak() is placed, the press descends to land it */
export const CALL_BEAT: Beat = { at: 6, until: 10.5 };
/** the call LANDS: the body runs on the object's own data */
export const EXECUTE_BEAT: Beat = { at: 10.5, until: 15.5 };
/** the method's effect stamps into the object's attribute */
export const APPLY_BEAT: Beat = { at: 15.5, until: 19.5 };
/** the changed object rests, then the cycle resets */
export const OUTRO_BEAT: Beat = { at: 19.5, until: 24 };

export function oopBeats(): { intro: Beat; call: Beat; execute: Beat; apply: Beat; outro: Beat } {
  return { intro: INTRO_BEAT, call: CALL_BEAT, execute: EXECUTE_BEAT, apply: APPLY_BEAT, outro: OUTRO_BEAT };
}

/* ---------- sub-moments (all on the 0.25 s grid) ---------- */

/** the card materializes at the belt start */
export const BIRTH_AT = 0.25;
export const BIRTH_UNTIL = 0.85;
/** the belt carries the object to the press */
export const RIDE_AT = 1;
/** parked well before the call beat opens */
export const RIDE_UNTIL = 5;
/** the call line is PLACED (readable until the reset fade) */
export const CALL_TEXT_AT = 6.25;
export const CALL_TEXT_UNTIL = 22.5;
/** the press starts descending */
export const RAM_DOWN_AT = 9;
/** the ram bottoms: the call LANDS (the execute beat opens here) */
export const CONTACT = EXECUTE_BEAT.at;
/** the press holds while the body runs, releases after it finishes */
export const RAM_HOLD_UNTIL = 14.75;
export const RAM_UP_UNTIL = 15.5;
/** flash + spark + speech ignite at the exact contact moment */
export const FIRE_AT = CONTACT;
/** the body finishes; the fire glow closes */
export const FIRE_UNTIL = 15;
/** battery = 100 strikes out, battery = 90 stamps in — strictly AFTER the body ran */
export const APPLY_AT = 15.75;
export const APPLY_UNTIL = 22.5;
/** the changed object departs (after the change is fully readable) */
export const ROLL_OUT_AT = 22.25;
/** the card has faded out for the reset */
export const CARD_UNTIL = 23.25;
/** the empty belt glides home, invisible, before the wrap */
export const GLIDE_HOME_UNTIL = 23.75;

/* ---------- L3: the readable windows ---------- */

export function oopReadWindows(): { card: Beat; callText: Beat; fire: Beat; apply: Beat } {
  return {
    card: { at: BIRTH_AT, until: CARD_UNTIL },
    callText: { at: CALL_TEXT_AT, until: CALL_TEXT_UNTIL },
    fire: { at: FIRE_AT, until: FIRE_UNTIL },
    apply: { at: APPLY_AT, until: APPLY_UNTIL },
  };
}

/** full-contrast seconds of a readable window (L3) — the shared floor math */
export function oopPlateau(w: Beat): number {
  return plateauS(w.at, w.until, FADE_S);
}

/** the L3 floor, re-exported so the law test pins ONE floor symbol */
export const OOP_PLATEAU_FLOOR_S = PLATEAU_FLOOR_S;

/* ---------- the press timeline (L5: the call lands, holds, releases) ---------- */

const DIP_PX = 34; /* the frame/anvil stroke when the call lands */
const RAM_PX = 10; /* the ram's own stroke on top of the frame's */

/**
 * The frame dips and the ram strokes while the call is landed and
 * the body runs: descend [RAM_DOWN_AT → CONTACT], hold bottom
 * [CONTACT → RAM_HOLD_UNTIL], retract [→ RAM_UP_UNTIL], rest to the
 * wrap. First state == last state (L4 seam by construction).
 */
export function pressTimeline(): { keyTimes: string; frameValues: string; ramValues: string } {
  const fr = (t: number) => Number((t / OOP_DUR).toFixed(5));
  const kts = [0, RAM_DOWN_AT, CONTACT, RAM_HOLD_UNTIL, RAM_UP_UNTIL, OOP_DUR].map(fr);
  const dipped = (t: number) => t > fr(RAM_DOWN_AT) + 1e-9 && t < fr(RAM_UP_UNTIL) - 1e-9;
  const frame = kts.map((t) => (dipped(t) ? `0 ${DIP_PX}` : "0 0"));
  const ram = kts.map((t) => (dipped(t) ? `0 ${RAM_PX}` : "0 0"));
  return { keyTimes: kts.join(";"), frameValues: frame.join(";"), ramValues: ram.join(";") };
}

/* ---------- the object's ride (L4: the path closes on itself) ---------- */

/**
 * keyPoints along the belt path (0 = belt start, reach = under the
 * press, 1 = belt end): hold at the start through birth, ride in,
 * park for the whole story, roll out changed, then glide home
 * INVISIBLE — keyPoints[0] == keyPoints[-1], so the motion seam
 * closes exactly like py-loops' pointer glide home.
 */
export function cardPath(reach: number): { keyPoints: string; keyTimes: string } {
  const kt = [0, RIDE_AT, RIDE_UNTIL, ROLL_OUT_AT, CARD_UNTIL, GLIDE_HOME_UNTIL, OOP_DUR].map(
    (t) => (t / OOP_DUR).toFixed(5),
  );
  const kp = [0, 0, reach, reach, 1, 0, 0].map((v) => v.toFixed(4));
  return { keyPoints: kp.join(";"), keyTimes: kt.join(";") };
}
