"use client";

/* ============================================================
   Py-conditions ambient loop (480x270, pure SMIL) — REBUILT to
   the §6 loop standard (D14-py, task D14-py-e).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s clock.

   L1 one idea per cycle: TWO branch decisions, clearly
   separated. Beginning: the token rides in and parks at the
   fork; the lamp evaluates the condition (score = 95 readout,
   2.2–5.2 s) and the green verdict opens the TRUE lane.
   Middle: the True body runs — its value chip rides the TRUE
   lane and docks in its block (5.2–9.8 s), the printed line
   made visible. A second pass repeats the decision with
   score = 42 (12.8–15.8 s): the red verdict opens the FALSE
   lane and the else body docks (15.8–20.4 s). End: the fork
   clears, the token rides home hidden and re-arms — the
   decision point resets for the next cycle.

   L5 truthful motion: the schedule is computed by
   src/lib/python/conditions-clock.ts — the same pure module
   the CI law (tests/ci/py-conditions-loop.test.mjs) asserts
   against. No ad-hoc times in this file; the windows ARE the
   branch decision.

   L4 seamless restart by construction: at t = 24 the token is
   back at the lane start, armed, and every windowed element is
   dark — the last frame EQUALS the first (no jump, no
   crossfade needed).

   L3 captions: each verdict readout holds 2.6 s FULL contrast
   after its 0.2 s edge fades (floor 2.5); each docked value
   chip holds 4.4 s; the bottom captions are static (always
   full contrast).

   L2 fill: the two blocks span 42–438 px = 82.5 % of the stage.

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. content.yaml declares no motionIdeas for
   py-conditions, so this loop invents none (no motion-map
   attributes). All labels render from the texts file.
   ============================================================ */

import React from "react";
export { PY_CONDITIONS_LOOP_LABELS } from "./py-conditions-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import { Code } from "../../scene-text";
import type { AmbientSceneProps } from "../../registry";
import {
  PY_CONDITIONS_LOOP_TEXTS,
  PY_CONDITIONS_LOOP_TITLES,
  PY_CONDITIONS_LOOP_IF,
  PY_CONDITIONS_LOOP_COND,
  PY_CONDITIONS_LOOP_SCORE_1,
  PY_CONDITIONS_LOOP_SCORE_2,
  PY_CONDITIONS_LOOP_BODY_T,
  PY_CONDITIONS_LOOP_BODY_F,
  PY_CONDITIONS_LOOP_OUT_T,
  PY_CONDITIONS_LOOP_OUT_F,
} from "./py-conditions-loop-texts";
import {
  PY_LOOP_DUR, FADE_S, HANDOFF_S, CLEAR_S,
  ARRIVE_S, PASS_2_AT_S, RESET_AT_S, HOME_END_S, VERDICT_2_AT_S,
  verdictWindow, runWindow,
} from "@/lib/python/conditions-clock";
import type { RunWindow } from "@/lib/python/conditions-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* the diamond center */
const CX = 240;
const CY = 132;
const TRUE_LANE = `M ${CX} ${CY} C 228 164 142 202 100 237`;
const FALSE_LANE = `M ${CX} ${CY} C 252 164 338 202 380 237`;
const IN_LANE = `M 60 ${CY} L ${CX - 34} ${CY}`;

/** seconds → the loop's keyTimes fraction */
const ft = (t: number) => t / DUR;

/** discrete hold: fully visible exactly inside [at, until] (seconds) */
function holdAnim(atS: number, untilS: number, fade: number = FADE_S): { values: string; keyTimes: string } {
  const a = Math.max(0, atS);
  const u = Math.min(DUR, Math.max(a + 2 * fade + 0.04, untilS));
  const kts = sanitizeKeyTimes([
    0,
    ft(a),
    ft(Math.min(a + fade, u)),
    ft(Math.max(u - fade, a + fade)),
    ft(u),
    1,
  ]);
  const vals = kts.map((t) => (t <= ft(a) || t >= ft(u) ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

/** the branch chip's ride: parked at the fork → docks in its block → hidden
    ride home before the clear beat closes (first keyPoint == last) */
function chipMove(r: RunWindow): { keyPoints: string; keyTimes: string } {
  const kts = sanitizeKeyTimes([
    0, ft(r.at), ft(r.at + HANDOFF_S), ft(r.land), ft(r.until), ft(r.until + CLEAR_S), 1,
  ]);
  const kps = [0, 0, 0, 1, 1, 0, 0];
  return { keyPoints: kps.join(";"), keyTimes: kts.map((t) => t.toFixed(4)).join(";") };
}

export function PyConditionsLoop({ lang }: AmbientSceneProps) {
  const L = PY_CONDITIONS_LOOP_TEXTS[lang ?? "ar"];
  /* the TWO decisions, from the pure module — the numbers the CI law checks */
  const v1 = verdictWindow(1);
  const v2 = verdictWindow(2);
  const r1 = runWindow(1);
  const r2 = runWindow(2);

  const lampTrue = holdAnim(v1.at, v1.until);
  const lampFalse = holdAnim(v2.at, v2.until);
  const readTrue = holdAnim(v1.at, v1.until);
  const readFalse = holdAnim(v2.at, v2.until);
  const chipTrue = holdAnim(r1.at, r1.until + HANDOFF_S);
  const chipFalse = holdAnim(r2.at, r2.until + HANDOFF_S);
  const chipTrueMove = chipMove(r1);
  const chipFalseMove = chipMove(r2);

  /* the ONE token: armed at the lane start → rides in → parks for the
     verdict → fades at the handoff → hidden ride home → re-armed
     (= the first frame again). Visible windows wrap the seam. */
  const inVisKts = sanitizeKeyTimes([
    0,
    ft(r1.at), ft(r1.at + HANDOFF_S),
    ft(PASS_2_AT_S - HANDOFF_S - FADE_S), ft(PASS_2_AT_S),
    ft(r2.at), ft(r2.at + HANDOFF_S),
    ft(HOME_END_S), ft(HOME_END_S + FADE_S),
    1,
  ]);
  const inVisVals = inVisKts.map((t) => {
    const s = t * DUR;
    return s <= r1.at + 1e-9 ||
      (s >= PASS_2_AT_S - 1e-9 && s <= r2.at + 1e-9) ||
      s >= HOME_END_S + FADE_S - 1e-9
      ? 1
      : 0;
  });
  const inMoveKts = sanitizeKeyTimes([
    0,
    ft(ARRIVE_S), ft(r1.at),
    ft(PASS_2_AT_S - HANDOFF_S - FADE_S), ft(PASS_2_AT_S), ft(VERDICT_2_AT_S),
    ft(r2.at), ft(RESET_AT_S), ft(HOME_END_S),
    1,
  ]);
  const inMoveKps = [0, 1, 1, 0, 0, 1, 1, 1, 0, 0];

  return (
    <Amb title={PY_CONDITIONS_LOOP_TITLES[lang ?? "ar"]}>
      {/* incoming lane */}
      <line x1={60} y1={CY} x2={CX - 34} y2={CY} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
      <ALbl x={62} y={CY - 14} size={12} fill="var(--ink-2)">
        {L.token}
      </ALbl>

      {/* the condition hangs over the fork */}
      <Code x={CX} y={62} text={PY_CONDITIONS_LOOP_COND} align="center" fill={CYAN} />

      {/* the diamond */}
      <path
        d={`M ${CX} ${CY - 30} L ${CX + 40} ${CY} L ${CX} ${CY + 30} L ${CX - 40} ${CY} Z`}
        fill="var(--card)" stroke={AMBER} strokeWidth={2}
      />
      {/* Q3.8 — a standalone code keyword is ALWAYS ltr + isolated + mono */}
      <Code x={CX} y={CY + 1} text={PY_CONDITIONS_LOOP_IF} align="center" fill={AMBER} />

      {/* the lamp — the verdict: green (pass 1) then red (pass 2) */}
      <circle cx={CX} cy={CY - 44} r={7} fill={GREEN} opacity={0.15} />
      <circle cx={CX} cy={CY - 44} r={7} fill={GREEN} opacity={0}>
        <animate attributeName="opacity" values={lampTrue.values} keyTimes={lampTrue.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
      </circle>
      <circle cx={CX} cy={CY - 44} r={7} fill={DANGER} opacity={0}>
        <animate attributeName="opacity" values={lampFalse.values} keyTimes={lampFalse.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
      </circle>
      <circle cx={CX} cy={CY - 44} r={7} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.5} />
      <line x1={CX} y1={CY - 37} x2={CX} y2={CY - 30} stroke="var(--ink-3)" strokeWidth={1.2} />

      {/* the two lanes */}
      <path d={TRUE_LANE} fill="none" stroke={GREEN} strokeWidth={1.4} strokeDasharray="4 5" opacity={0.55} />
      <path d={FALSE_LANE} fill="none" stroke={DANGER} strokeWidth={1.4} strokeDasharray="4 5" opacity={0.55} />

      {/* the blocks — the bodies with their printed lines (static furniture) */}
      <rect
        x={42} y={210} width={116} height={38} rx={8}
        fill="var(--card)" stroke={GREEN} strokeWidth={1.4} strokeDasharray="5 4"
      />
      <Code x={100} y={221} text={PY_CONDITIONS_LOOP_BODY_T} align="center" fill={GREEN} />
      <ALbl x={100} y={262} size={12} fill={GREEN}>
        {L.trueBlock}
      </ALbl>
      <rect
        x={322} y={210} width={116} height={38} rx={8}
        fill="var(--card)" stroke={DANGER} strokeWidth={1.4} strokeDasharray="5 4"
      />
      <Code x={380} y={221} text={PY_CONDITIONS_LOOP_BODY_F} align="center" fill={DANGER} />
      <ALbl x={380} y={262} size={12} fill={DANGER}>
        {L.falseBlock}
      </ALbl>

      {/* the ONE token: armed ride in, park for the verdict, hidden ride
          home between passes, re-armed before the wrap */}
      <circle r={5} fill={VIOLET}>
        <animate attributeName="opacity" values={inVisVals.join(";")} keyTimes={inVisKts.join(";")}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <animateMotion
          dur={`${DUR}s`}
          repeatCount="indefinite"
          path={IN_LANE}
          calcMode="linear"
          keyPoints={inMoveKps.join(";")}
          keyTimes={inMoveKts.map((t) => t.toFixed(4)).join(";")}
        />
      </circle>

      {/* the True body's value chip: rides the TRUE lane and docks (the
          branch runs — the verdict's visible effect) */}
      <g opacity={0}>
        <rect x={-36} y={-10} width={72} height={20} rx={7} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
        <Code x={0} y={1} text={PY_CONDITIONS_LOOP_OUT_T} align="center" fill={GREEN} />
        <animate attributeName="opacity" values={chipTrue.values} keyTimes={chipTrue.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <animateMotion
          dur={`${DUR}s`}
          repeatCount="indefinite"
          path={TRUE_LANE}
          calcMode="linear"
          keyPoints={chipTrueMove.keyPoints}
          keyTimes={chipTrueMove.keyTimes}
        />
      </g>
      {/* the False body's value chip: the second pass, mirrored */}
      <g opacity={0}>
        <rect x={-36} y={-10} width={72} height={20} rx={7} fill="var(--card)" stroke={DANGER} strokeWidth={1.6} />
        <Code x={0} y={1} text={PY_CONDITIONS_LOOP_OUT_F} align="center" fill={DANGER} />
        <animate attributeName="opacity" values={chipFalse.values} keyTimes={chipFalse.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <animateMotion
          dur={`${DUR}s`}
          repeatCount="indefinite"
          path={FALSE_LANE}
          calcMode="linear"
          keyPoints={chipFalseMove.keyPoints}
          keyTimes={chipFalseMove.keyTimes}
        />
      </g>

      {/* the verdict readouts — the value under test, shown while the lamp
          evaluates (the cause, before the lane opens) */}
      <g opacity={0}>
        <animate attributeName="opacity" values={readTrue.values} keyTimes={readTrue.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <Code x={400} y={70} text={PY_CONDITIONS_LOOP_SCORE_1} align="center" fill={CYAN} />
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={readFalse.values} keyTimes={readFalse.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <Code x={400} y={70} text={PY_CONDITIONS_LOOP_SCORE_2} align="center" fill={CYAN} />
      </g>

      {/* static bottom caption */}
      <ALbl x={240} y={262} size={12} fill={AMBER}>
        {L.bottom}
      </ALbl>
    </Amb>
  );
}
