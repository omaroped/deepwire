/* ============================================================
   The Python variables clock (D14-py) — the pure, JSX-free
   schedule AND data of the py-variables ambient loop. One 24 s
   cycle tells ONE box's value lifecycle — the concept's own
   running example (x = 5, then x = 7, then y = x):

     create  the assignment x = 5 executes: the box x solidifies
             and the value 5 settles inside it;
     read    the program USES the box: the readout x → 5 shows
             what a read of x yields;
     rebind  the assignment x = 7 executes: the OLD value 5
             leaves the box visibly (it drifts out and fades —
             the box NEVER holds two values), and only after it
             is fully gone does the 7 settle in;
     bindY   y = x: the value 7 rides along the binding arrow
             from box x into the new box y — y binds to the
             SAME value, exactly what the registry desc says;
     outro   every window closes and the quiet frame holds to
             the wrap — the last frame EQUALS the first
             (L4 by construction).

   The same schedule math is what tests/ci/py-variables-loop.test.mjs
   asserts against: the beats are contiguous and ordered, the swap
   is DISCRETE (the old value is fully gone before the new one
   appears), every readable window clears the L3 floor under the
   shared Timed engine's edge fade. No stochastic source — same
   inputs → same numbers, everywhere. The rhythm is the shared
   python loop clock: PY_LOOP_DUR, PLATEAU_FLOOR_S, plateauS and
   frac ride ./iteration (the L6 24 s standard).

   Beat schedule, one 24 s cycle:
     0.0– 0.6  rest    the quiet seam state (both boxes dashed)
     0.6– 6.0  create  x = 5: box x solidifies, 5 settles
     6.0–10.2  read    the readout x → 5 (the box is used)
    10.2–14.4  rebind  x = 7: the 5 drifts out (gone by 11.9),
                       then the 7 settles; the statement leads
                       the effect it causes
    14.4–19.2  bindY   y = x: the 7 rides the arrow into box y
    19.2–20.4  outro   every window closes; the stage exhales
    20.4–24.0  rest    the quiet frame holds — the seam is closed
   ============================================================ */

import { PY_LOOP_DUR, PLATEAU_FLOOR_S, plateauS, frac } from "./iteration";

/** L6: the stated period — the ONE clock this loop shares with
 *  every §6 python loop (24 s, inside the 20–40 band) */
export const VAR_DUR = PY_LOOP_DUR;

/* ---------- the lifecycle's real data (the L5 truth) ---------- */

/** the box names — Latin code tokens, language-neutral */
export const X_NAME = "x";
export const Y_NAME = "y";

/** the first value assigned to x */
export const X_FIRST = 5;

/** the value x is REASSIGNED to — and the value y binds to */
export const X_SECOND = 7;

/* ---------- the beats, in seconds on the ONE clock ---------- */

/** create — the assignment x = 5 executes; box x solidifies */
export const CREATE_AT = 0.6;

/** read — the program uses the box (the readout shows x → 5) */
export const READ_AT = 6;

/** rebind — the assignment x = 7 executes; the old value departs */
export const REBIND_AT = 10.2;

/** the old value's exit: it drifts out and fades for this long */
export const DRIFT_S = 1.7;

/** the instant the old value is FULLY gone — the new one may only
 *  appear here (the swap is discrete: never two values in a box).
 *  2-decimal snap: the schedule lives on the hundredths grid. */
export const DRIFT_END = Math.round((REBIND_AT + DRIFT_S) * 100) / 100;

/** the new value settles in box x — never before the old is gone */
export const SECOND_AT = DRIFT_END;

/** bindY — y = x executes; the value rides the arrow into box y */
export const BINDY_AT = 14.4;

/** the ride box x → box y lasts this long (short enough that box y's
 *  own 7 clears the L3 floor from its appearance to the outro) */
export const COPY_RIDE_S = 0.6;

/** the copy lands in box y; box y's own 7 appears exactly here.
 *  2-decimal snap like every other derived beat. */
export const COPY_LAND = Math.round((BINDY_AT + COPY_RIDE_S) * 100) / 100;

/** outro — every dynamic window closes here */
export const OUTRO_AT = 19.2;

/** the outro fade completes here; the quiet frame holds to 24 and
 *  the wrap finds exactly the t = 0 stage (L4 by construction) */
export const OUTRO_END = 20.4;

/* ---------- the windows the component renders ---------- */

export interface Window {
  at: number;
  until: number;
}

/** box x solidifies at create and stands until the outro */
export function solidXWindow(): Window {
  return { at: CREATE_AT, until: OUTRO_AT };
}

/** the first value's SEATED span: it sits in box x from create until
 *  the rebind executes. ONE element is the 5 for its whole life (the
 *  seated value and the drifting old value are the same pixels — no
 *  second copy, no crossfade): driftFadeTrain() rises at this
 *  window's start and driftRide() parks at the seat until its end. */
export function firstWindow(): Window {
  return { at: CREATE_AT, until: REBIND_AT };
}

/** the readout: a read of x yields 5 — while 5 is what x holds */
export function readWindow(): Window {
  return { at: READ_AT, until: REBIND_AT };
}

/** the rebind statement x = 7: the CAUSE, shown from the instant it
 *  executes — the drift is its effect */
export function rebindStmtWindow(): Window {
  return { at: REBIND_AT, until: BINDY_AT };
}

/** the new value sits in box x from its arrival to the outro */
export function secondWindow(): Window {
  return { at: SECOND_AT, until: OUTRO_AT };
}

/** the binding group: the arrow, the y = x label, box y solidifying
 *  and its name — the whole y = x event */
export function bindyWindow(): Window {
  return { at: BINDY_AT, until: OUTRO_AT };
}

/** box y's own 7: appears exactly when the copy lands (the ride's
 *  crossfade hands the pixel over — never two 7s in box y) */
export function valueYWindow(): Window {
  return { at: COPY_LAND, until: OUTRO_AT };
}

/** the drifting old value: a transient mover — the seated 5 itself
 *  leaves its seat at the rebind, glides out and fades. NOT an L3 reading window: its honesty is pinned by the
 *  discrete-swap laws (fully gone before the 7) and the ride laws. */
export function driftWindow(): Window {
  return { at: REBIND_AT, until: DRIFT_END };
}

/** the copying value: a transient mover riding the arrow; it hands
 *  its pixel to box y's own 7 at COPY_LAND */
export function copyWindow(): Window {
  return { at: BINDY_AT, until: COPY_LAND + 0.6 };
}

/** the quiet frame: every window closed, the stage is the t = 0
 *  seam state — it holds to the wrap so the last frame EQUALS
 *  the first (L4 by construction) */
export function restWindow(): Window {
  return { at: OUTRO_END, until: VAR_DUR };
}

/* ---------- the statement row (the swapped current statement) ---------- */

/** the statement row shows the program's CURRENT statement, swapped
 *  per beat — one row, three windows, never co-running:
 *    x = 5  from create until the rebind executes;
 *    x = 7  from the rebind until y = x executes;
 *    y = x  from bindY until the outro. */
export function stmt5Window(): Window {
  return { at: CREATE_AT, until: REBIND_AT };
}
export function stmt7Window(): Window {
  return { at: REBIND_AT, until: BINDY_AT };
}
export function stmtYWindow(): Window {
  return { at: BINDY_AT, until: OUTRO_AT };
}

/* ---------- the first value's fade train (seat + drift, ONE element) ---------- */

/**
 * The 5 is ONE element for its whole life: it IS the seated value
 * from create to the rebind, and the same pixels then drift out —
 * the box never shows two 5s (the old design stacked a separate
 * seated 5 under a drifting copy crossfading on the same spot, a
 * doubled "5" the audit flagged at 9.5–10 s). The train rises with
 * firstWindow() exactly like a Timed window would (0 at create,
 * full TIMED_FADE_S later — identical to the seated 5 it replaces),
 * holds full contrast across the seat AND the glide, then fades to
 * 0 before the new value appears. Pure numbers; the component maps
 * the times through frac() into SMIL keyTimes.
 */
export function driftFadeTrain(): { times: number[]; values: number[] } {
  const seat = firstWindow();
  const riseEnd = seat.at + TIMED_FADE_S;
  const fadeStart = DRIFT_END - 0.7;
  const times = [0, seat.at, riseEnd, fadeStart, DRIFT_END, VAR_DUR];
  const values = [0, 0, 1, 1, 0, 0];
  return { times, values };
}

/** the drift's ride: park on the box-value seat (the element IS the
 *  seated 5) until the rebind, glide
 *  out through DRIFT_END, hold gone — keyPoint 0 at the wrap */
export function driftRide(): { keyPoints: string; keyTimes: string } {
  const kt = [0, REBIND_AT, DRIFT_END, VAR_DUR];
  const kp = [0, 0, 1, 1];
  return { keyPoints: kp.join(";"), keyTimes: kt.map((t) => frac(t, VAR_DUR)).join(";") };
}

/** the copy's ride: hold box x's value seat until y = x, glide along
 *  the arrow to box y's value seat by COPY_LAND, hold there — the
 *  wrap finds it unseen (its window closed long before) */
export function copyRide(): { keyPoints: string; keyTimes: string } {
  const kt = [0, BINDY_AT, COPY_LAND, VAR_DUR];
  const kp = [0, 0, 1, 1];
  return { keyPoints: kp.join(";"), keyTimes: kt.map((t) => frac(t, VAR_DUR)).join(";") };
}

/* ---------- the shared engine's edge fade, in seconds ---------- */

/** Timed (ambient/shared.tsx) fades 3 % of the cycle per edge — at a
 *  24 s clock that is 0.72 s per side. This mirrors that constant; it
 *  is the ONE number that must follow the engine if it ever changes. */
export const TIMED_FADE_S = 0.03 * VAR_DUR;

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

export type VariableBeat = {
  id: "create" | "read" | "rebind" | "bindy" | "outro";
  at: number;
  until: number;
};

/** ONE value lifecycle, as contiguous windows — each closes when the
 *  next opens, and the whole chain fits inside VAR_DUR with rest */
export function variablesBeats(): VariableBeat[] {
  return [
    { id: "create", at: CREATE_AT, until: READ_AT },
    { id: "read", at: READ_AT, until: REBIND_AT },
    { id: "rebind", at: REBIND_AT, until: BINDY_AT },
    { id: "bindy", at: BINDY_AT, until: OUTRO_AT },
    { id: "outro", at: OUTRO_AT, until: OUTRO_END },
  ];
}
