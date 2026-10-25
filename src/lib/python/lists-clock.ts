/* ============================================================
   The Python lists mutation clock (D14-py-h) — the pure, JSX-free
   schedule of the py-lists ambient loop. The loop shows ONE
   in-place mutation round-trip per cycle (L5): the list rests at
   its initial length with indexed slots, the append announces and
   a cell lands at the list's real length, the grown list rests,
   the pop announces and the last cell lifts off, and the list
   rests at its initial length again — so the LAST FRAME EQUALS
   THE FIRST (L4 by construction, not by a crossfade).

   The same schedule math is what tests/ci/py-lists-loop.test.mjs
   asserts against: the two mutations are ordered and honest
   (append before pop, each effect strictly after its cause, the
   pop takes the real last index), the len readout is the real
   n → n+1 → n, every visibility window clears the L3 plateau
   floor, and the reset state holds the wrap. No stochastic
   source — same inputs → same numbers, everywhere (the seeded
   truth).

   Shares the loop-standard constants with iteration.ts:
   PY_LOOP_DUR (the ONE 24 s clock). FADE_S, PLATEAU_FLOOR_S and
   plateauS stay there and are consumed by the law test.
   ============================================================ */

import { PY_LOOP_DUR } from "./iteration";

/** one visible state's window, in seconds */
export interface ListWindow {
  /** the state/element becomes visible */
  at: number;
  /** the state/element leaves */
  until: number;
}

export type ListOp = "append" | "pop";

/* ---------- the stated beats (all on the 0.25 s grid) ---------- */

/** the append arrow + chip appear above the end slot (the cause) */
export const APPEND_CAUSE_S = 2.5;
/** the new cell lands at index = the list's real length (the effect) */
export const APPEND_LAND_S = 4.5;
/** the append arrow leaves; the grown list rests alone */
export const APPEND_LEAVE_S = 6.5;
/** the pop arrow + chip appear above the last slot (the cause) */
export const POP_CAUSE_S = 11.0;
/** the last cell lifts off index len − 1 (the effect) */
export const POP_LIFT_S = 15.0;
/** the pop arrow leaves; the initial state rests to the wrap */
export const POP_LEAVE_S = 16.5;

export interface ListMutation {
  /** which operation this beat runs */
  op: ListOp;
  /** the slot the operation acts on — the real index math */
  index: number;
  /** len before the op */
  lenBefore: number;
  /** len after the op */
  lenAfter: number;
  /** the arrow + chip appear (the cause) */
  causeAt: number;
  /** the list's new state becomes visible (the effect) */
  effectAt: number;
  /** the arrow + chip leave */
  opUntil: number;
}

/**
 * The real in-place mutation round-trip over a base list of
 * `baseLen` cells: append lands a cell at index = the list's
 * current length (n → n+1); pop takes the real last index,
 * (n+1) − 1 = n (n+1 → n). Returned as a fixed tuple so callers
 * can destructure both beats without indexing guards.
 */
export function listsMutations(baseLen: number): [ListMutation, ListMutation] {
  return [
    {
      op: "append",
      index: baseLen,
      lenBefore: baseLen,
      lenAfter: baseLen + 1,
      causeAt: APPEND_CAUSE_S,
      effectAt: APPEND_LAND_S,
      opUntil: APPEND_LEAVE_S,
    },
    {
      op: "pop",
      index: baseLen, /* the last slot after the append: (baseLen + 1) − 1 */
      lenBefore: baseLen + 1,
      lenAfter: baseLen,
      causeAt: POP_CAUSE_S,
      effectAt: POP_LIFT_S,
      opUntil: POP_LEAVE_S,
    },
  ];
}

/** the appended cell's slot: a new cell lands at the list's
    current length — the index math the loop draws under the cell */
export function newCellIndex(baseLen: number): number {
  return baseLen;
}

/* ---------- the cycle's visibility windows ---------- */

/** the list's initial state: indexed cells, len = baseLen */
export const restIntroWindow: ListWindow = { at: 0, until: APPEND_LAND_S };
/** the append arrow + chip (the cause, before the landing) */
export const appendOpWindow: ListWindow = { at: APPEND_CAUSE_S, until: APPEND_LEAVE_S };
/** the grown list: the landed cell, the stretched rail, len = baseLen + 1 */
export const grownWindow: ListWindow = { at: APPEND_LAND_S, until: POP_LIFT_S };
/** the pop arrow + chip (the cause, before the lift-off) */
export const popOpWindow: ListWindow = { at: POP_CAUSE_S, until: POP_LEAVE_S };
/** the reset state: back to the initial cells, holding to the wrap (L4) */
export const restOutroWindow: ListWindow = { at: POP_LIFT_S, until: PY_LOOP_DUR };

/** every visibility window the loop draws, in draw order — the
    CI law plateau-checks each one against PLATEAU_FLOOR_S */
export function allWindows(): ListWindow[] {
  return [restIntroWindow, appendOpWindow, grownWindow, popOpWindow, restOutroWindow];
}

/** the len readout's honest sequence across one cycle:
    baseLen → baseLen + 1 → baseLen — first == last, because the
    wrap returns to the start state (L4 by construction). The
    windows tile the cycle with no gap: [0, land], [land, lift],
    [lift, DUR]. */
export function lenSequence(
  baseLen: number,
): { len: number; window: ListWindow }[] {
  return [
    { len: baseLen, window: restIntroWindow },
    { len: baseLen + 1, window: grownWindow },
    { len: baseLen, window: restOutroWindow },
  ];
}
