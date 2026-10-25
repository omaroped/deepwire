/* ============================================================
   The Python tuples clock (D14-py-b) — the pure, JSX-free beat
   schedule of the py-tuples ambient loop. The loop shows ONE
   full pack → freeze → unpack cycle (L5): the values sit
   separate, gather single-file into the row, the parentheses
   close around them (the tuple freezes), then the tuple
   unpacks onto its names one station at a time, and the
   unpacked state lets go so the LAST FRAME EQUALS THE FIRST
   (L4 by construction, not by a crossfade).

   It rides the shared iteration standard (src/lib/python/
   iteration.ts): the same 24 s clock, the same edge-fade law,
   the same plateau floor. The same schedule math is what
   tests/ci/py-tuples-loop.test.mjs asserts against. No
   stochastic source — same inputs → same numbers, everywhere
   (the seeded truth).
   ============================================================ */

import { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS, frac } from "./iteration";

/** L6: the stated period — the ONE clock, shared with the family (24 s) */
export const TUPLES_DUR: number = PY_LOOP_DUR;

/* ---------- the five beats of one cycle ---------- */

/** the separate values breathe before the pack (the beginning) */
export const INTRO_S = 2.4;

/** the pack window: the values gather single-file into the row */
export const PACK_S = 3.0;

/** the frozen tuple: parentheses closed, ice glaze, the lock */
export const HOLD_S = 3.6;

/** one unpack station per name (x, then y, then z) */
export const UNPACK_STATION_S = 3.0;

/** the plates empty, one after another — the unpacked state lets go */
export const OUTRO_S = 3.0;

/* ---------- sub-beats ---------- */

/** value i departs this long after value i-1 (a single-file queue) */
export const PACK_STAGGER_S = 0.5;

/** one pack glide, loose origin → cell */
export const PACK_TRAVEL_S = 1.2;

/** the parentheses close this long after the LAST value lands (cause → effect) */
export const PARENS_DELAY_S = 0.4;

/** the hop departs this deep into its station */
export const HOP_DELAY_S = 0.5;

/** one hop, cell → name plate */
export const HOP_TRAVEL_S = 1.0;

/** the first plate clears this deep into the outro */
export const CLEAR_DELAY_S = 0.4;

/** plate i clears this long after plate i-1 */
export const CLEAR_STAGGER_S = 0.5;

/* ---------- beat boundaries (the module IS the schedule) ---------- */

/** the pack opens: the first value departs the loose origin */
export const packAt = (): number => INTRO_S; /* 2.4 */

/** the pack closes: the freeze beat opens */
export const holdAt = (): number => packAt() + PACK_S; /* 5.4 */

/** the unpack opens: the tuple gives up its first value */
export const unpackAt = (): number => holdAt() + HOLD_S; /* 9.0 */

/** the unpack closes: the plates start letting go */
export const outroAt = (n = 3): number => unpackAt() + n * UNPACK_STATION_S; /* 18.0 */

/** the reset rest opens: only the separate values remain (== the t=0 frame) */
export const resetAt = (n = 3): number => outroAt(n) + OUTRO_S; /* 21.0 */

/* ---------- the real pack (L5): one single-file queue over the values ---------- */

export interface PackStep {
  /** the value's index in the tuple */
  index: number;
  /** the value departs the loose origin */
  depart: number;
  /** the value lands in its cell (before the parentheses close) */
  arrive: number;
}

/** the real pack: value i glides loose → cell i, one after another */
export function packSteps(n = 3): PackStep[] {
  const out: PackStep[] = [];
  for (let i = 0; i < n; i++) {
    const depart = packAt() + i * PACK_STAGGER_S;
    out.push({ index: i, depart, arrive: depart + PACK_TRAVEL_S });
  }
  return out;
}

/** the parentheses close after the LAST value lands — packing causes closing */
export function parensCloseAt(n = 3): number {
  const steps = packSteps(n);
  return steps[n - 1].arrive + PARENS_DELAY_S; /* 5.0 */
}

/* ---------- the real unpack (L5): one station per name, in order ---------- */

export interface UnpackStep {
  /** the name's index in the binding */
  index: number;
  /** the station opens (the hop is getting ready) */
  at: number;
  /** the station closes (the next one opens at the same instant) */
  until: number;
  /** the hop departs the cell — after the station opens */
  depart: number;
  /** the value lands on its name plate */
  land: number;
  /** the plate clears in the outro — only after the value landed there */
  clearAt: number;
}

/** the real unpack: one contiguous station per name, hops land inside */
export function unpackStations(n = 3): UnpackStep[] {
  const out: UnpackStep[] = [];
  for (let i = 0; i < n; i++) {
    const at = unpackAt() + i * UNPACK_STATION_S;
    const depart = at + HOP_DELAY_S;
    out.push({
      index: i,
      at,
      until: at + UNPACK_STATION_S,
      depart,
      land: depart + HOP_TRAVEL_S,
      clearAt: outroAt(n) + CLEAR_DELAY_S + i * CLEAR_STAGGER_S,
    });
  }
  return out;
}

/* ---------- visibility windows (the component renders ONLY these) ---------- */

export interface Window {
  /** the window opens (edge fade starts) */
  from: number;
  /** the window closes (edge fade ends) */
  until: number;
}

/** the frozen tuple: closed from the paren snap to the unpack's first hop */
export function frozenWindow(n = 3): Window {
  return { from: parensCloseAt(n), until: unpackAt() }; /* 5.0 → 9.0 */
}

/** the three reading captions — each holds ≥ the L3 floor after its fades */
export function captionWindows(n = 3): { pack: Window; frozen: Window; unpack: Window } {
  return {
    pack: { from: packAt() - FADE_S, until: holdAt() }, /* 2.2 → 5.4, plateau 2.8 */
    frozen: { from: holdAt() - FADE_S, until: unpackAt() + FADE_S }, /* 5.2 → 9.2, plateau 3.6 */
    unpack: { from: unpackAt() - FADE_S, until: outroAt(n) + 2 * FADE_S }, /* 8.8 → 18.4, plateau 9.2 */
  };
}

/* ---------- the shared iteration law helpers, re-exported ---------- */

export { FADE_S, PLATEAU_FLOOR_S, plateauS, frac };
