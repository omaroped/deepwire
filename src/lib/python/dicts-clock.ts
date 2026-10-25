/* ============================================================
   The Python dict lookup clock (D14-py-c) — the pure, JSX-free
   schedule of the py-dicts ambient loop. The loop shows ONE
   real key lookup per cycle (L5): the dict sits complete, a key
   is asked at the lookup gate, the lookup visits the pairs IN
   ORDER comparing keys — a miss keeps scanning, the first hit
   STOPS the scan (a dict never looks past its match) — and the
   matched pair's value comes back. Then the lookup clears and
   the dict sits complete again, so the LAST FRAME EQUALS THE
   FIRST (L4 by construction, not by a crossfade).

   The same schedule math is what tests/ci/py-dicts-loop.test.mjs
   asserts against, re-derived independently there. The dict
   below is byte-identical to DRAWERS in py-dicts-loop-texts.ts —
   the law test pins them together. Rhythm constants ride the
   shared iteration standard (PY_LOOP_DUR, OUTRO_GLIDE_S, FADE_S,
   PLATEAU_FLOOR_S, plateauS). No stochastic source — same
   inputs → same numbers, everywhere (the seeded truth).

   Beat schedule, one 24 s cycle:
     0.0– 2.0  intro      the dict sits complete (the seam state)
     2.0– 5.8  ask        the asked key stands at the lookup gate
     5.8– 9.8  compare 0  pair 0: miss (الاسم ≠ المدينة)
     9.8–13.8  compare 1  pair 1: hit  (المدينة = المدينة) — stop
    13.8–20.4  answer     the value comes back to the gate
    20.4–24.0  outro      the lookup clears, the dict is complete
   ============================================================ */

import { PY_LOOP_DUR, OUTRO_GLIDE_S, FADE_S, PLATEAU_FLOOR_S, plateauS } from "./iteration";

export interface DictPair {
  k: string; /* the key — what the lookup compares */
  v: string; /* the value — what the match returns (display-ready) */
}

/** the real dict on stage — byte-identical to the texts file's
 *  DRAWERS (same order, same pairs); the CI law test pins them */
export const DICT: DictPair[] = [
  { k: "الاسم", v: '"سارة"' },
  { k: "المدينة", v: '"الرياض"' },
  { k: "العمر", v: "27" },
];

/** the asked key's index — a REAL miss then a REAL hit: the scan
 *  compares pair 0 (الاسم ≠ المدينة), then pair 1 (= the match),
 *  and stops there. One hit, no visits past it (early exit). */
export const ASK_INDEX = 1;

/** the pair the lookup finds — its key was asked, its value comes back */
export const FOUND: DictPair = DICT[ASK_INDEX];

/** L6: the dict sits complete before the ask */
export const INTRO_S = 2;
/** the asked key stands at the lookup gate before the scan */
export const ASK_S = 3.8;
/** one comparison: the scan visits one pair and compares keys */
export const CMP_S = 4;
/** the answer holds — the value readout, the cycle's payoff */
export const ANS_S = 6.6;

export interface Window {
  at: number;
  until: number;
}

export type Verdict = "miss" | "hit";

export interface CompareStep extends Window {
  /** the pair being visited */
  index: number;
  /** the real key comparison's result at this pair */
  verdict: Verdict;
}

/** the real sequential lookup as contiguous visit windows: from
 *  pair 0 to the match, then early exit — no step past the hit. */
export function compareSteps(): CompareStep[] {
  const out: CompareStep[] = [];
  for (let i = 0; i <= ASK_INDEX; i++) {
    const at = INTRO_S + ASK_S + i * CMP_S;
    out.push({ index: i, at, until: at + CMP_S, verdict: i === ASK_INDEX ? "hit" : "miss" });
  }
  return out;
}

/** the question stands from the ask until the hit answers it */
export function askWindow(): Window {
  const steps = compareSteps();
  return { at: INTRO_S, until: steps[steps.length - 1].until };
}

/** the answer: the matched pair's value comes back AFTER the hit */
export function answerWindow(): Window {
  const hit = compareSteps()[ASK_INDEX];
  return { at: hit.until, until: hit.until + ANS_S };
}

/** the outro: the lookup clears and the dict sits complete again —
 *  exactly the shared glide length, closing at the wrap (L4) */
export function outroWindow(): Window {
  return { at: PY_LOOP_DUR - OUTRO_GLIDE_S, until: PY_LOOP_DUR };
}

/** L3: does this window hold FULL contrast ≥ the floor after its
 *  symmetric edge fades? */
export const plateauOk = (w: Window): boolean => plateauS(w.at, w.until, FADE_S) >= PLATEAU_FLOOR_S;
