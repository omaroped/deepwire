/* ============================================================
   The Python type-identification clock (D14-py-k) — the pure,
   JSX-free schedule of the py-types ambient loop. The loop shows
   ONE idea per beat (L5): a REAL literal glides onto the
   inspection bench, settles, and type() reads the type OFF THE
   VALUE — the announcement is the value's own truth, never the
   name's. Two beats per cycle, two DIFFERENT types, then the
   bench clears and the LAST FRAME EQUALS THE FIRST (L4 by
   construction, not by a crossfade).

   The type names are not hand-labeled: typeOfLiteral is the
   reading rule Python's own lexer applies to a literal — quoted
   text is str, True/False is bool, a decimal point or exponent
   is float, bare digits are int — and every specimen's type is
   DERIVED by it. The same schedule math is what
   tests/ci/py-types-loop.test.mjs asserts against, re-derived
   independently there. Rhythm constants ride the shared
   iteration standard (PY_LOOP_DUR, OUTRO_GLIDE_S, FADE_S,
   PLATEAU_FLOOR_S, plateauS). No stochastic source — same
   inputs → same numbers, everywhere (the seeded truth).

   Beat schedule, one 24 s cycle:
     0.0– 2.0  intro    the bench sits ready, the name x holds nothing
     2.0–11.2  beat A   17 glides in (2.0–4.0), settles (0.8 s), then
                        type(x) reads int off it (4.8–11.2)
    11.2–20.4  beat B   the quoted greeting glides in (11.2–13.2),
                        settles (0.8 s), then type(x) reads str
                        (14.0–20.4)
    20.4–24.0  outro    the bench clears back to the ready state —
                        the cycle closes where it began (L4)
   ============================================================ */

import { PY_LOOP_DUR, OUTRO_GLIDE_S, FADE_S, PLATEAU_FLOOR_S, plateauS } from "./iteration";

export type PyTypeName = "int" | "float" | "str" | "bool";

export interface Specimen {
  /** the literal exactly as Python prints it */
  v: string;
  /** its REAL type — derived by typeOfLiteral, never hand-labeled */
  t: PyTypeName;
}

/**
 * The REAL literal-reading rule: type() never guesses, it reads the
 * syntax off the value. Quoted text is str, True/False is bool, a
 * decimal point or exponent is float, bare digits are int — the four
 * scalar families on this stage, in Python's own precedence order.
 */
export function typeOfLiteral(v: string): PyTypeName {
  const s = v.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) return "str";
  if (s === "True" || s === "False") return "bool";
  if (s.includes(".") || s.includes("e") || s.includes("E")) return "float";
  return "int";
}

/** the value zoo on stage — every type is DERIVED from its literal */
export const SPECIMENS: Specimen[] = [
  { v: "17", t: typeOfLiteral("17") },
  { v: '"مرحبا"', t: typeOfLiteral('"مرحبا"') },
  { v: "0.5", t: typeOfLiteral("0.5") },
  { v: "True", t: typeOfLiteral("True") },
];

/** beat A opens the cycle on the first specimen */
export const BEAT_A = 0;

/** beat B: the first specimen whose type DIFFERS from beat A's —
 *  the second turn must teach a new answer, not repeat one */
export const BEAT_B = SPECIMENS.findIndex((s) => s.t !== SPECIMENS[BEAT_A].t);

/** L6: the bench sits ready before the first value enters */
export const INTRO_S = 2;
/** one inspection beat: glide in, settle, the type is announced */
export const BEAT_S = 9.2;
/** the value's glide from the queue onto the bench */
export const TRAVEL_S = 2;
/** the value settles alone before type() probes it */
export const PROBE_S = 0.8;

export interface Window {
  at: number;
  until: number;
}

export interface Beat extends Window {
  /** the specimen on the bench this beat */
  index: number;
  /** the glide completes — the value is ON the bench */
  arriveEnd: number;
  /** type() reads the type off the value — strictly after arrival */
  announceAt: number;
}

/** the two inspection turns as contiguous windows: A then B, a
 *  different type each turn, ending exactly at the outro */
export function beats(): Beat[] {
  return [BEAT_A, BEAT_B].map((index, k) => {
    const at = INTRO_S + k * BEAT_S;
    const arriveEnd = at + TRAVEL_S;
    return { index, at, until: at + BEAT_S, arriveEnd, announceAt: arriveEnd + PROBE_S };
  });
}

/** the announcement: from type()'s reading until the beat hands off */
export function announceWindow(b: Beat): Window {
  return { at: b.announceAt, until: b.until };
}

/** the outro: the bench clears back to the ready state — exactly
 *  the shared glide length, closing at the wrap (L4) */
export function outroWindow(): Window {
  return { at: PY_LOOP_DUR - OUTRO_GLIDE_S, until: PY_LOOP_DUR };
}

/** the bench lamps' ambient sweep: lamp i dips inside its own window
 *  of the full cycle — fractions of the period (pulseAnim inputs),
 *  so the sweep tiles DUR whatever DUR is; decorative, seam-safe by
 *  construction (every dip returns to its rest level) */
export function lampDip(i: number): { start: number; rise: number; fall: number; peak: number; rest: number } {
  return { start: 0.06 + i * 0.088, rise: 0.05, fall: 0.07, peak: 0.15, rest: 0.4 };
}

/** L3: does this window hold FULL contrast ≥ the floor after its
 *  symmetric edge fades? */
export const plateauOk = (w: Window): boolean => plateauS(w.at, w.until, FADE_S) >= PLATEAU_FLOOR_S;
