/* ============================================================
   The Python operators clock (D14-py-n) — the pure, JSX-free
   schedule + arithmetic of the py-operators ambient loop. The
   loop shows an operator machine running TWO real evaluations
   per 24 s cycle (L5): two operands roll in on their trays,
   the operator applies between them, the machine takes the
   operands in, and the TRUE result (computed here, never
   decorated) pops out and rests in its slot. The outro clears
   the stage so the LAST FRAME EQUALS THE FIRST (L4 by
   construction).

   The same math is what tests/ci/py-operators-loop.test.mjs
   asserts against: the beats are ordered cause → effect, every
   window's plateau clears the L3 floor, the outro closes the
   seam. Shared constants come from iteration.ts — one §6 clock
   for the whole python module. No stochastic source — same
   inputs → same numbers, everywhere (the seeded truth).
   ============================================================ */

import { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS } from "./iteration";

/** L6: the stated period, inside the 20–40 s band (one §6 clock) */
export { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS };

/** the stage rests empty this long at the cycle open (the first frame) */
export const OP_INTRO_S = 1.2;

/** one evaluation: operands roll in → the operator applies → the result rests */
export const EVAL_S = 9.6;

/** operand A starts rolling this long after its evaluation opens */
export const ROLL_GAP_S = 0.4;

/** an operand's tray travel */
export const ROLL_IN_S = 1.2;

/** operand B starts its roll this long after A */
export const STAGGER_S = 0.4;

/** the operator fires this long after BOTH operands have seated */
export const APPLY_AFTER_S = 0.8;

/** the machine takes the operands in across this window */
export const SLIDE_S = 1.2;

/** the operands linger this long after the slide completes, then fade */
export const SLIDE_TAIL_S = 0.1;

/** the result pops this long after the slide completes (cause → effect) */
export const RESULT_AFTER_S = 0.6;

/** the result's travel from the gate mouth to its rest slot */
export const RES_ROLL_S = 1.0;

/** the operator badge stays lit this long after the result settles */
export const BADGE_HOLD_S = 0.6;

/** the outro fades the resting results across this window */
export const OUTRO_CLEAR_S = 0.8;

/** degrees the gear turns while ONE evaluation is applied — 3 turns of
 *  120° tile the cycle (two applies + the outro reset) and 360 ≡ 0 keeps
 *  the seam exact: the gear rests at its start angle at the wrap */
export const GEAR_TURN_DEG = 120;

/** the operators the machine demonstrates (one per evaluation) */
export type Operator = "+" | "*";

/** the REAL arithmetic — the loop renders what this returns, never a literal */
export function applyOperator(op: Operator, a: number, b: number): number {
  return op === "+" ? a + b : a * b;
}

export interface EvalBeat {
  /** the evaluation's index in the cycle */
  index: number;
  /** the operands and the operator (the cause) */
  a: number;
  b: number;
  op: Operator;
  /** applyOperator(op, a, b) — computed, never a hardcoded string */
  result: number;
  /** the evaluation opens (the previous one closes at the same instant) */
  at: number;
  /** the evaluation closes */
  until: number;
  /** operand A starts rolling in */
  aAt: number;
  /** operand B starts rolling in (staggered) */
  bAt: number;
  /** operand A seats on its tray */
  aSeat: number;
  /** operand B seats on its tray */
  bSeat: number;
  /** the operator applies — the badge lights, the gear turns */
  applyAt: number;
  /** the machine has taken both operands in */
  slideDone: number;
  /** the result pops out of the gate (the effect) */
  resAt: number;
  /** the result settles into its rest slot */
  resSeat: number;
}

/** the canon pair list: two clearly separated evaluations, different operators */
const EVAL_PAIRS: ReadonlyArray<{ a: number; b: number; op: Operator }> = [
  { a: 7, b: 3, op: "+" },
  { a: 6, b: 4, op: "*" },
];

/** the real evaluations as contiguous time windows (the loop's ONE schedule) */
export function operatorEvals(): EvalBeat[] {
  return EVAL_PAIRS.map((p, i) => {
    const at = OP_INTRO_S + i * EVAL_S;
    const aAt = at + ROLL_GAP_S;
    const bAt = aAt + STAGGER_S;
    const aSeat = aAt + ROLL_IN_S;
    const bSeat = bAt + ROLL_IN_S;
    const applyAt = bSeat + APPLY_AFTER_S;
    const slideDone = applyAt + SLIDE_S;
    const resAt = slideDone + RESULT_AFTER_S;
    const resSeat = resAt + RES_ROLL_S;
    return {
      index: i,
      a: p.a,
      b: p.b,
      op: p.op,
      result: applyOperator(p.op, p.a, p.b),
      at,
      until: at + EVAL_S,
      aAt,
      bAt,
      aSeat,
      bSeat,
      applyAt,
      slideDone,
      resAt,
      resSeat,
    };
  });
}

/** the evaluations are done: the results rest, then the stage clears */
export function operatorsOutroStart(): number {
  return OP_INTRO_S + EVAL_PAIRS.length * EVAL_S;
}

/** the resting results finish fading here; the stage rests empty until the wrap */
export function resultsClearAt(): number {
  return operatorsOutroStart() + OUTRO_CLEAR_S;
}
