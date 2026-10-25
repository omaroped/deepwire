/* ============================================================
   The Python branch standard (D14-py-e) — the pure, JSX-free
   clock of the py-conditions ambient loop rebuild. The loop
   shows the branch decision as ONE 24 s cycle (L5): a token
   arrives at the fork, the lamp evaluates the condition, and
   the verdict opens exactly one lane — the True body runs
   first, then a second pass shows the False body — then the
   fork clears, the token rides home and re-arms so the LAST
   FRAME EQUALS THE FIRST (L4 by construction, no crossfade).

   The same schedule math is what tests/ci/py-conditions-loop
   .test.mjs asserts against: the beats are contiguous and
   ordered like the real if/else execution, every caption
   plateau clears the L3 floor, and the outro closes before
   the wrap. Shared constants come from iteration.ts — one §6
   clock for the whole python module. No stochastic source —
   same inputs → same numbers, everywhere (the seeded truth).
   ============================================================ */

import { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS } from "./iteration";

/** L6: the stated period, inside the 20–40 s band (one §6 clock) */
export { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS };

/** snap to the 0.05 s grid — derived windows stay free of float dust,
 *  so the CI law's strict equalities hold bit-for-bit */
const snap = (t: number) => Math.round(t * 20) / 20;

/* ---------- the per-beat lengths ---------- */

/** the token's armed ride down the incoming lane */
export const ARRIVE_S = 1.8;

/** the lamp's evaluation: the verdict stands this long */
export const VERDICT_S = 3.4;

/** the verdict display opens this long AFTER the token lands (cause → effect) */
export const VERDICT_AFTER_S = 0.4;

/** the handoff at the fork: the chip fades in while the token fades out */
export const HANDOFF_S = 0.2;

/** the branch chip's ride down its lane */
export const RUN_TRAVEL_S = 1.6;

/** the body's run: the chip holds docked in its block this long */
export const RUN_HOLD_S = 2.8;

/** the inter-pass clear: the fork resets for the second decision */
export const CLEAR_S = 0.8;

/** the token's hidden ride home */
export const HOME_S = 1.6;

/* ---------- the derived pass windows ---------- */

/** one pass = arrive + verdict + (handoff + travel + hold) + clear */
export const PASS_LEN_S = snap(ARRIVE_S + VERDICT_S + HANDOFF_S + RUN_TRAVEL_S + RUN_HOLD_S + CLEAR_S);

/** the False pass opens here (the True pass opens at t = 0) */
export const PASS_2_AT_S = snap(PASS_LEN_S);

/** both passes done — the fork clears for good and the token rides home */
export const RESET_AT_S = snap(2 * PASS_LEN_S);

/** the token is armed again (= the first frame) from here to the wrap */
export const HOME_END_S = snap(RESET_AT_S + HOME_S);

/** the re-armed hold before the wrap */
export const ARMED_S = snap(PY_LOOP_DUR - HOME_END_S);

/* pass 1 (True) */
export const VERDICT_1_AT_S = snap(ARRIVE_S);
export const RUN_1_AT_S = snap(VERDICT_1_AT_S + VERDICT_S);
export const RUN_1_LAND_S = snap(RUN_1_AT_S + HANDOFF_S + RUN_TRAVEL_S);
export const RUN_1_END_S = snap(RUN_1_LAND_S + RUN_HOLD_S);

/* pass 2 (False) */
export const VERDICT_2_AT_S = snap(PASS_2_AT_S + ARRIVE_S);
export const RUN_2_AT_S = snap(VERDICT_2_AT_S + VERDICT_S);
export const RUN_2_LAND_S = snap(RUN_2_AT_S + HANDOFF_S + RUN_TRAVEL_S);
export const RUN_2_END_S = snap(RUN_2_LAND_S + RUN_HOLD_S);

/** the verdict display window (lamp + the value readout), one per pass */
export interface VerdictWindow {
  /** the readout opens, strictly after the token landed (cause → effect) */
  at: number;
  /** the verdict closes — the branch departs at the same instant */
  until: number;
}
export function verdictWindow(pass: 1 | 2): VerdictWindow {
  return pass === 1
    ? { at: snap(VERDICT_1_AT_S + VERDICT_AFTER_S), until: RUN_1_AT_S }
    : { at: snap(VERDICT_2_AT_S + VERDICT_AFTER_S), until: RUN_2_AT_S };
}

/** the branch run window: the chip departs → lands → the body holds */
export interface RunWindow {
  /** the chip fades in at the fork and departs */
  at: number;
  /** the chip docks in its block (the body starts running) */
  land: number;
  /** the body's run ends — the clear beat opens here */
  until: number;
}
export function runWindow(pass: 1 | 2): RunWindow {
  return pass === 1
    ? { at: RUN_1_AT_S, land: RUN_1_LAND_S, until: RUN_1_END_S }
    : { at: RUN_2_AT_S, land: RUN_2_LAND_S, until: RUN_2_END_S };
}

export type BranchName = "arrive" | "verdict" | "run" | "clear" | "home" | "armed";
export interface BranchBeat {
  name: BranchName;
  /** which branch the pass decides: "true" | "false" — or "none" */
  branch: "true" | "false" | "none";
  /** the beat opens */
  at: number;
  /** the beat closes (the next one opens at the same instant) */
  until: number;
}

/** the real if/else cycle as contiguous windows covering [0, DUR]:
    arrive → verdict → run → clear, twice (True first, then False),
    then the token rides home and re-arms for the seamless wrap. */
export function branchBeats(): BranchBeat[] {
  return [
    { name: "arrive", branch: "none", at: 0, until: ARRIVE_S },
    { name: "verdict", branch: "true", at: VERDICT_1_AT_S, until: RUN_1_AT_S },
    { name: "run", branch: "true", at: RUN_1_AT_S, until: RUN_1_END_S },
    { name: "clear", branch: "none", at: RUN_1_END_S, until: PASS_2_AT_S },
    { name: "arrive", branch: "none", at: PASS_2_AT_S, until: VERDICT_2_AT_S },
    { name: "verdict", branch: "false", at: VERDICT_2_AT_S, until: RUN_2_AT_S },
    { name: "run", branch: "false", at: RUN_2_AT_S, until: RUN_2_END_S },
    { name: "clear", branch: "none", at: RUN_2_END_S, until: RESET_AT_S },
    { name: "home", branch: "none", at: RESET_AT_S, until: HOME_END_S },
    { name: "armed", branch: "none", at: HOME_END_S, until: PY_LOOP_DUR },
  ];
}
