"use client";

/* ============================================================
   Py-functions ambient loop (480×270, pure SMIL) — REBUILT to
   the §6 loop standard (D14-py, task D14-py-a; mid-frame fix
   per Director 08:42).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s clock.

   L1 one idea per cycle: ONE full call of greet(..).
   Beginning: the call is armed — the argument waits at
   the call site (0–3 s). Middle: the argument dives into the
   funnel and the frame opens showing the call DOING things —
   the parameter binds at 4.6 s, the return line runs from
   6.6 s, the return value forms inside the frame at 8.6 s —
   all three coexist through 12.6 s (the module's mid-frame
   intersection). End: return fires the value out of the slot
   (12.6 s), it lands at the call site (13.4 s), holds, fades —
   the argument re-arms and the cycle starts over.

   L5 truthful motion: the schedule is computed by
   src/lib/python/functions-clock.ts — the same pure module the
   CI law (tests/ci/py-functions-loop.test.mjs) asserts against.
   No ad-hoc times in this file; the windows ARE the call.

   L2 fill: the machine spans the stage (128→352), the local
   frame fills it with the three facts of the call, and the
   value's flight sweeps 4→420 px — the subject spans ≈ 87 %
   of the stage width.

   L2 font law: every label renders at 16 u — 11.3 px at the
   390 layout (the stage renders 340 px wide, scale 0.7083).
   Boxes were enlarged to fit the bigger text honestly; no
   label was shrunk.

   L4 seamless restart by construction: at t = 24 the argument
   is back at the call site, the frame is dark, the gear rests
   at its starting angle (whole turns only) — the last frame
   EQUALS the first (no jump, no crossfade needed).

   L3 captions: every windowed caption holds ≥ 2.6 s FULL
   contrast after its 0.2 s edge fades (floor 2.5); the re-arm
   crossfade is 0.4 s, inside the cycle.

   SMIL inventory (source order, preserved):
   AT, A,A,A, AM, A, AM, A,A,A
   = gear spin; frame window (frame box + bind row + exec
   word), body-line row, dot opacity; dot ride home; value-row
   window; ribbon flight; ribbon chip; call word; return word.

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. content.yaml declares no motionIdeas for py-functions,
   so this loop invents none (no motion-map attributes).
   ============================================================ */

import React from "react";
export { PY_FUNCTIONS_LOOP_LABELS } from "./py-functions-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import {
  PY_FUNCTIONS_LOOP_TEXTS,
  PY_FUNCTIONS_LOOP_TITLES,
  PY_FUNCTIONS_LOOP_X1,
  PY_FUNCTIONS_LOOP_X2,
  PY_FUNCTIONS_LOOP_X3,
  PY_FUNCTIONS_LOOP_FN,
  PY_FUNCTIONS_LOOP_BODY,
} from "./py-functions-loop-texts";
import {
  PY_LOOP_DUR, FADE_S,
  CALL_END_S, CALL_WORD_UNTIL_S, DIVE_END_S,
  EXEC_AT_S, RET_AT_S, VALUE_AT_S, EXEC_END_S,
  LAND_S, RESULT_UNTIL_S, RESET_AT_S, HOME_END_S, REARM_S, GEAR_TURNS,
} from "@/lib/python/functions-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-python)";

const M = { x: 240, y: 150 }; /* machine center */
const W = 224;
const H = 132;
const LAND = { x: 64, y: 98 }; /* where the return value touches down */
const FUNNEL_D =
  `M ${M.x - W / 2 - 26} ${M.y - 14} L ${M.x - W / 2} ${M.y - 24}` +
  ` L ${M.x - W / 2} ${M.y + 24} L ${M.x - W / 2 - 26} ${M.y + 14} Z`;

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

export function PyFunctionsLoop({ lang }: AmbientSceneProps) {
  const L = PY_FUNCTIONS_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE call, from the pure module — the same numbers the CI law checks */
  const frameGlow = holdAnim(EXEC_AT_S, EXEC_END_S);
  const retGlow = holdAnim(RET_AT_S, EXEC_END_S);
  const valueGlow = holdAnim(VALUE_AT_S, EXEC_END_S);
  const callWord = holdAnim(FADE_S, CALL_WORD_UNTIL_S);
  const retWord = holdAnim(EXEC_END_S, RESULT_UNTIL_S);

  /* the argument: armed at the call site → consumed in the dive →
     hidden ride home → re-armed (= the first frame again) */
  const dotKts = sanitizeKeyTimes([0, ft(CALL_END_S), ft(DIVE_END_S), ft(HOME_END_S), ft(REARM_S), 1]);
  const dotVals = dotKts.map((t) => (t <= ft(CALL_END_S) || t >= ft(REARM_S) ? 1 : 0));
  const dotMoveKts = sanitizeKeyTimes([0, ft(CALL_END_S), ft(DIVE_END_S), ft(RESET_AT_S), ft(HOME_END_S), 1]);

  /* the result: pops when the body ends, lands at the call site, holds, fades */
  const ribKts = sanitizeKeyTimes([0, ft(EXEC_END_S), ft(EXEC_END_S + FADE_S), ft(RESULT_UNTIL_S), ft(RESET_AT_S), 1]);
  const ribVals = ribKts.map((t) => (t > ft(EXEC_END_S) && t <= ft(RESULT_UNTIL_S) ? 1 : 0));
  const ribMoveKts = sanitizeKeyTimes([0, ft(EXEC_END_S), ft(LAND_S), 1]);

  /* the gear: whole turns across the execution — it rests at 0° again */
  const gearKts = sanitizeKeyTimes([0, ft(EXEC_AT_S), ft(EXEC_END_S), 1]);
  const gearVals = `0;0;${GEAR_TURNS * 360};${GEAR_TURNS * 360}`;

  return (
    <Amb title={PY_FUNCTIONS_LOOP_TITLES[lang ?? "ar"]}>
      {/* the machine */}
      <rect
        x={M.x - W / 2} y={M.y - H / 2} width={W} height={H} rx={16}
        fill="var(--card)" stroke={ACC} strokeWidth={2.2}
      />
      <rect x={M.x - 58} y={M.y - H / 2 - 12} width={116} height={24} rx={8} fill={ACC} />
      <ALbl x={M.x} y={M.y - H / 2} size={16} fill="var(--card)" code>
        {PY_FUNCTIONS_LOOP_FN}
      </ALbl>
      {/* funnel + slot */}
      <path d={FUNNEL_D} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} />
      <rect
        x={M.x + W / 2 - 3} y={M.y - 11} width={10} height={22} rx={3}
        fill="var(--panel)" stroke={ACC} strokeWidth={1.4}
      />

      {/* the gear — the machine's crank, mounted on the funnel mouth;
          it spins across the execution (nested: outer translate, inner
          rotation about the local origin so it never flies off). The
          argument is already inside before it starts turning. */}
      <g transform={`translate(${M.x - W / 2 - 13} ${M.y})`}>
        <g>
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const q = (v: number) => Math.round(v * 100) / 100;
            const ca = Math.cos((a * Math.PI) / 180);
            const sa = Math.sin((a * Math.PI) / 180);
            return (
              <line
                key={a}
                x1={q(ca * 6)}
                y1={q(sa * 6)}
                x2={q(ca * 12)}
                y2={q(sa * 12)}
                stroke={AMBER}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            );
          })}
          <circle r={6} fill="var(--panel)" stroke={AMBER} strokeWidth={1.4} />
          <animateTransform attributeName="transform" type="rotate"
            values={gearVals} keyTimes={gearKts.join(";")}
            dur={`${DUR}s`} repeatCount="indefinite"
          />
        </g>
      </g>

      {/* the local frame — opens when the machine reacts and stays open
          through the body: the binding is its first fact (row 2), the
          frame word rides the same window down at the phase line */}
      <g opacity={0}>
        <animate attributeName="opacity"
          values={frameGlow.values} keyTimes={frameGlow.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <rect x={134} y={96} width={212} height={116} rx={10} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} />
        <ALbl x={240} y={112} size={16} fill="var(--ink-2)">
          {L.frame}
        </ALbl>
        <ALbl x={240} y={136} size={16} fill={VIOLET} code>
          {PY_FUNCTIONS_LOOP_X1}</ALbl>
        {/* the body line executes — the real greet body */}
        <g opacity={0}>
          <animate attributeName="opacity"
            values={retGlow.values} keyTimes={retGlow.keyTimes}
            dur={`${DUR}s`} repeatCount="indefinite"
          />
          <ALbl x={240} y={160} size={16} fill={GREEN} code>
            {PY_FUNCTIONS_LOOP_BODY}</ALbl>
        </g>
        {/* the exec phase word rides the frame window (no own animate) */}
        <ALbl x={240} y={252} size={16} fill={AMBER}>
          {L.execute}
        </ALbl>
      </g>

      {/* the argument waits at the call site, dives in during the call,
          rides home hidden and re-arms for the next cycle */}
      <g>
        <circle r={6} fill={GREEN}>
          <animate attributeName="opacity"
            values={dotVals.join(";")} keyTimes={dotKts.join(";")}
            dur={`${DUR}s`} repeatCount="indefinite"
          />
          <animateMotion dur={`${DUR}s`} repeatCount="indefinite"
            path={`M 60 ${M.y} L ${M.x - W / 2 - 20} ${M.y}`}
            calcMode="linear" keyPoints="0;0;1;1;0;0"
            keyTimes={dotMoveKts.join(";")}
          />
        </circle>
        <ALbl x={60} y={M.y - 22} size={16} fill={GREEN}>
          {PY_FUNCTIONS_LOOP_X2}</ALbl>
      </g>

      {/* the return value forms inside the frame while the body line
          still runs — the third fact of the mid frame (own window) */}
      <g opacity={0}>
        <animate attributeName="opacity"
          values={valueGlow.values} keyTimes={valueGlow.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <ALbl x={240} y={184} size={16} fill={GREEN}>
          {PY_FUNCTIONS_LOOP_X3}</ALbl>
      </g>

      {/* the result ribbon pops out of the slot and lands at the call site */}
      <g>
        <rect x={-60} y={-16} width={120} height={32} rx={10}
          fill="var(--card)" stroke={GREEN} strokeWidth={1.8}
        />
        <ALbl x={0} y={1} size={16} fill={GREEN}>
          {PY_FUNCTIONS_LOOP_X3}</ALbl>
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite"
          path={`M ${M.x + W / 2 + 8} ${M.y} C ${M.x + W / 2 + 8} 42 ${LAND.x} 42 ${LAND.x} ${LAND.y}`}
          calcMode="linear" keyPoints="0;0;1;1" keyTimes={ribMoveKts.join(";")}
        />
        <animate attributeName="opacity"
          values={ribVals.join(";")} keyTimes={ribKts.join(";")}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
      </g>

      {/* phase words */}
      <g opacity={0}>
        <animate attributeName="opacity"
          values={callWord.values} keyTimes={callWord.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <ALbl x={240} y={252} size={16} fill={CYAN}>
          {L.call}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity"
          values={retWord.values} keyTimes={retWord.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <ALbl x={240} y={252} size={16} fill={GREEN}>
          {L.return}
        </ALbl>
      </g>
    </Amb>
  );
}
