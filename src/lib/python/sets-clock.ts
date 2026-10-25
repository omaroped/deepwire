/* ============================================================
   The Python sets dedup clock (D14-py-j) — the pure, JSX-free
   schedule of the py-sets ambient loop. The loop shows ONE real
   dedup pass per cycle (L5): the source list [3, 7, 3, 9] feeds
   s.add() one value at a time — the unique values seat inside
   the pool, the SECOND copy of 3 reaches the gate and is
   REFUSED (the set keeps one copy — the rejection IS the
   lesson), a membership check confirms what is in, and the
   pool empties so the LAST FRAME EQUALS THE FIRST (L4 by
   construction, not by a crossfade).

   Every state the loop draws is derived with the real set
   algorithm — new Set over the source's prefixes (setAfter) —
   never hand-typed: the grown readout, the size that does not
   move while the copy is refused, and the final {3, 7, 9} ARE
   Set(SOURCE) at those prefixes. The same schedule math is
   what tests/ci/py-sets-loop.test.mjs asserts against. No
   stochastic source — same inputs → same numbers, everywhere
   (the seeded truth).

   Shares the loop-standard constants with iteration.ts:
   PY_LOOP_DUR (the ONE 24 s clock), FADE_S, PLATEAU_FLOOR_S
   and plateauS (the L3 reading floor).
   ============================================================ */

import { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS } from "./iteration";

/* ---------- the real data the loop runs on ---------- */

/** the source the loop feeds through s.add(): four values with
    exactly ONE duplicate — the same walk-in order as the step
    scene (3, 7, 3, 9 → the set settles on {3, 7, 9}) */
export const SOURCE: number[] = [3, 7, 3, 9];

/** the real dedup the loop performs: the seats ARE new Set(SOURCE) */
export const UNIQUE: number[] = [...new Set(SOURCE)];

export interface Duplicate {
  /** the value that occurs twice in the source */
  value: number;
  /** the index of its SECOND copy — the add() call that gets refused */
  secondIndex: number;
}

/** locate the real second copy — the add() the set will refuse */
export function duplicateOf(src: number[]): Duplicate {
  const seen = new Set<number>();
  for (let i = 0; i < src.length; i++) {
    if (seen.has(src[i])) return { value: src[i], secondIndex: i };
    seen.add(src[i]);
  }
  throw new Error("the source must carry a duplicate — the rejection IS the lesson");
}

export const DUP: Duplicate = duplicateOf(SOURCE);

/** the REAL set state after the first k add() calls: new Set
    over the source's prefix. setAfter(SOURCE, 3) — one call
    AFTER the refused copy — deep-equals setAfter(SOURCE, 2):
    that equality IS the uniqueness lesson. */
export function setAfter(src: number[], k: number): number[] {
  return [...new Set(src.slice(0, k))];
}

/** the membership check the loop runs: the duplicated value is
    IN the set — exactly once. found is the real `in` answer. */
export function membershipProbe(src: number[]): { value: number; found: boolean } {
  return { value: DUP.value, found: new Set(src).has(DUP.value) };
}

/* ---------- the stated beats (all on the 0.25 s grid) ---------- */

/** the first values arrive and seat inside the pool (the beginning) */
export const ARRIVE_AT = 2.5;
/** the second copy reaches the gate and calls s.add() (the cause) */
export const DUP_AT = 7.0;
/** the gate refuses it: flash + cross + verdict (the effect) */
export const REJECT_AT = 10.0;
/** the refused copy's vignette clears */
export const DUP_UNTIL = 13.0;
/** the last unique value lands — the set is complete */
export const LAST_AT = 14.0;
/** the membership check confirms what is in */
export const CHECK_AT = 16.5;
/** everything fades; the empty pool holds to the wrap (the reset) */
export const OUTRO_AT = 21.0;

/* ---------- the cycle's visibility windows ---------- */

export interface SetWindow {
  /** the state becomes visible */
  at: number;
  /** the state leaves */
  until: number;
}

/** the seated first arrivals — hold to the outro fade */
export const arriveWindow: SetWindow = { at: ARRIVE_AT, until: OUTRO_AT };
/** the grown readout my_set = {3, 7} — UNCHANGED through the whole rejection */
export const grownWindow: SetWindow = { at: ARRIVE_AT, until: LAST_AT };
/** the attempt: the copy at the gate + its s.add() call (the cause) */
export const attemptWindow: SetWindow = { at: DUP_AT, until: REJECT_AT };
/** the refusal: flash + cross + verdict (the effect) */
export const rejectWindow: SetWindow = { at: REJECT_AT, until: DUP_UNTIL };
/** the completed set: the last value lands, the readout grows */
export const completeWindow: SetWindow = { at: LAST_AT, until: OUTRO_AT };
/** the membership check 3 in my_set → True */
export const checkWindow: SetWindow = { at: CHECK_AT, until: OUTRO_AT };

/** every visibility window the loop draws, in draw order — the
    CI law plateau-checks each one against PLATEAU_FLOOR_S */
export function allWindows(): SetWindow[] {
  return [arriveWindow, grownWindow, attemptWindow, rejectWindow, completeWindow, checkWindow];
}

/** L3: the full-contrast seconds a window holds after its edge fades */
export function windowPlateau(w: SetWindow): number {
  return plateauS(w.at, w.until, FADE_S);
}

/** L3: the window clears the reading floor */
export function isReadable(w: SetWindow): boolean {
  return windowPlateau(w) >= PLATEAU_FLOOR_S;
}

/** the honest size narrative across one cycle, as contiguous
    windows tiling [0, 24]: 0 → 2 → 3 → 0. The middle hold is
    setAfter(SOURCE, 2).length — and it does NOT move while the
    copy is refused (the unchanged count IS the lesson). First
    size == last size because the wrap returns to the empty
    pool (L4 by construction). */
export function sizeSequence(): { size: number; window: SetWindow }[] {
  return [
    { size: 0, window: { at: 0, until: ARRIVE_AT } },
    { size: setAfter(SOURCE, 2).length, window: grownWindow },
    { size: setAfter(SOURCE, SOURCE.length).length, window: completeWindow },
    { size: 0, window: { at: OUTRO_AT, until: PY_LOOP_DUR } },
  ];
}

/** the instant every window is closed again — the empty pool
    state holds from here to the wrap, and t = 0 is the same
    empty pool (L4 by construction) */
export function outroClose(): number {
  return OUTRO_AT + FADE_S;
}
