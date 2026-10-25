/* ============================================================
   The Python import clock (D14-py-i) — the pure, JSX-free
   schedule of the py-modules ambient loop. The loop shows ONE
   real import→call→result cycle (L5): the program writes its
   import statement, the named tools cross the gate into the
   program's namespace one by one, the program then writes ONE
   call — math.sqrt(16) — the namespace lookup runs (the name
   is found where import put it), and the returned value lands
   in the program panel. The result rests, the cycle fades, and
   the stage rests again so the LAST FRAME EQUALS THE FIRST
   (L4 by construction, not by a crossfade).

   The same schedule math is what tests/ci/py-modules-loop
   .test.mjs asserts against, re-derived independently there.
   Rhythm constants ride the shared iteration standard
   (PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS). No
   stochastic source — same inputs → same numbers, everywhere
   (the seeded truth).

   Beat schedule, one 24 s cycle:
     0.0– 1.2  rest    the stage waits (the seam state)
     1.2– 6.2  import  the statement stamps; three names cross
     6.2– 9.4  call    the program writes math.sqrt(16) (8.0)
     9.4–13.2  run     the namespace lookup — sqrt runs
    13.2–19.0  result  4.0 lands at the run's last instant
    19.0–19.4  outro   every dynamic layer fades together
    19.4–24.0  reset   the resting stage == the first frame
   ============================================================ */

import { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS } from "./iteration";

/** L6: the stated period, inside the 20–40 s band (one §6 clock) */
export { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS };

/** snap to the 0.05 s grid — derived windows stay free of float dust,
 *  so the CI law's strict equalities hold bit-for-bit */
const snap = (t: number) => Math.round(t * 20) / 20;

/** the import statement stamps the program panel (the cycle's cause) */
export const IMPORT_AT_S = 1.2;
/** the first name departs the crate, right after the statement lands */
export const FLY_AT_S = snap(IMPORT_AT_S + 0.2);
/** the stagger between two departures (names cross one by one) */
export const STAGGER_S = 0.9;
/** one crossing: crate → gate → shelf, long enough to read the chip */
export const FLY_TRAVEL_S = 3;
/** the import beat closes when the LAST name lands on the shelf */
export const IMPORT_END_S = snap(FLY_AT_S + 2 * STAGGER_S + FLY_TRAVEL_S);
/** the program writes its call — only after the names it needs arrived */
export const CALL_AT_S = 8;
/** the namespace lookup opens: the name is read where import put it */
export const RUN_AT_S = 9.4;
/** the run ends and the returned value lands at the same instant */
export const RESULT_AT_S = 13.2;
/** the outro: every dynamic layer fades together */
export const OUTRO_AT_S = 19;
/** the fade is complete; the stage rests — equal to the first frame */
export const RESET_AT_S = snap(OUTRO_AT_S + 2 * FADE_S);

export interface Window {
  at: number;
  until: number;
}

/** one name's crossing: the chip leaves the crate and lands on the shelf */
export interface Flight extends Window {
  /** the tool's index in the module (0..n-1) */
  index: number;
  /** the chip departs the crate */
  flyAt: number;
  /** the chip touches the shelf (the name takes over from here) */
  landAt: number;
}

/** the real staggered crossings, in module order: name i departs after
 *  name i-1 — import brings the names one by one, never all at once */
export function flights(n: number): Flight[] {
  const out: Flight[] = [];
  for (let i = 0; i < n; i++) {
    const flyAt = snap(FLY_AT_S + i * STAGGER_S);
    const landAt = snap(flyAt + FLY_TRAVEL_S);
    out.push({ index: i, flyAt, landAt, at: flyAt, until: landAt });
  }
  return out;
}

/** the landed names: each appears exactly when its chip lands and
 *  holds on the shelf until the outro (the namespace keeps names) */
export function nameWindows(n: number): Window[] {
  return flights(n).map((f) => ({ at: f.landAt, until: OUTRO_AT_S }));
}

/** the four panel windows, in real execution order: the statement,
 *  the call line, the lookup glow, the returned value */
export interface StageWindow extends Window {
  id: "import-line" | "call-line" | "run-glow" | "result";
}

export function stageWindows(): StageWindow[] {
  return [
    { id: "import-line", at: IMPORT_AT_S, until: OUTRO_AT_S },
    { id: "call-line", at: CALL_AT_S, until: OUTRO_AT_S },
    { id: "run-glow", at: RUN_AT_S, until: RESULT_AT_S },
    { id: "result", at: RESULT_AT_S, until: OUTRO_AT_S },
  ];
}

export type BeatName = "rest" | "import" | "call" | "run" | "result" | "outro" | "reset";

export interface Beat {
  name: BeatName;
  /** the beat opens */
  at: number;
  /** the beat closes (the next one opens at the same instant) */
  until: number;
}

/** the real import→call→result sequence as contiguous windows covering [0, DUR] */
export function moduleBeats(): Beat[] {
  return [
    { name: "rest", at: 0, until: IMPORT_AT_S }, /* the seam state */
    { name: "import", at: IMPORT_AT_S, until: IMPORT_END_S }, /* the names cross */
    { name: "call", at: IMPORT_END_S, until: RUN_AT_S }, /* the line is written at 8.0 */
    { name: "run", at: RUN_AT_S, until: RESULT_AT_S }, /* the lookup runs */
    { name: "result", at: RESULT_AT_S, until: OUTRO_AT_S }, /* 4.0 rests */
    { name: "outro", at: OUTRO_AT_S, until: RESET_AT_S }, /* the cycle fades */
    { name: "reset", at: RESET_AT_S, until: PY_LOOP_DUR }, /* == the first frame */
  ];
}

/** L3: does this window hold FULL contrast ≥ the floor after its
 *  symmetric edge fades? */
export const plateauOk = (w: Window): boolean => plateauS(w.at, w.until, FADE_S) >= PLATEAU_FLOOR_S;
