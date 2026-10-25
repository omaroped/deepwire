/* ============================================================
   The Python iteration standard (D14-py) — the pure, JSX-free
   clock of every ambient python loop rebuild. The loop shows a
   real iteration (L5): one pass over a list, one element at a
   time, each visit = arrive → read → print, then the pass ends
   and the pointer glides home so the LAST FRAME EQUALS THE
   FIRST (L4 by construction, not by a crossfade).

   The same schedule math is what tests/ci/py-*.test.mjs asserts
   against: stations are contiguous, plateaus clear the L3 floor,
   the outro closes the seam. No stochastic source — same inputs
   → same numbers, everywhere (the seeded truth).
   ============================================================ */

/** L6: the stated period, inside the 20–40 s band */
export const PY_LOOP_DUR = 24;

/** the for-line intro: the pointer sits on element 0 before the pass */
export const INTRO_S = 1.2;

/** one element's visit (arrive + read + print) */
export const STATION_S = 3.72;

/** the pointer's travel between two stations */
export const GLIDE_S = 0.7;

/** the restart glide home (element n-1 → element 0) */
export const OUTRO_GLIDE_S = 3.6;

/** SMIL edge fade: every visibility window fades this much per side */
export const FADE_S = 0.2;

/** L3 floor: a caption/reading must hold FULL contrast this long */
export const PLATEAU_FLOOR_S = 2.5;

export interface Station {
  /** the element's index in the list */
  index: number;
  /** the station opens (the pointer starts gliding here for i > 0) */
  at: number;
  /** the station closes (the next one opens at the same instant) */
  until: number;
  /** the readout shows this element — AFTER arrival (cause → effect) */
  readAt: number;
  /** the print line lands */
  printAt: number;
}

/** the real for..of pass over n elements, as contiguous time windows */
export function iterationStations(n: number): Station[] {
  const out: Station[] = [];
  for (let i = 0; i < n; i++) {
    const at = INTRO_S + i * STATION_S;
    out.push({ index: i, at, until: at + STATION_S, readAt: at + 0.6, printAt: at + 1.2 });
  }
  return out;
}

/** the pass ends here; the pointer glides home to element 0 */
export function outroStart(n: number): number {
  return INTRO_S + n * STATION_S;
}

/** full-contrast seconds of a window with symmetric edge fades (L3) */
export function plateauS(from: number, to: number, fadeS: number = FADE_S): number {
  return to - from - 2 * fadeS;
}

/** seconds → the loop's keyTimes fraction, 4 decimals (SMIL-safe) */
export const frac = (t: number, dur: number = PY_LOOP_DUR): string =>
  (t / dur).toFixed(4);
