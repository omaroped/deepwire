"use client";

/* ============================================================
   Py-operators ambient loop (480×270, pure SMIL) — REBUILT to
   the §6 loop standard (D14-py-n).

   L6 rhythm: DUR = 24 s (= PY_LOOP_DUR from @/lib/python/
   iteration, re-exported by operators-clock; stated here,
   inside 20–40), ONE clock — every SMIL element rides the
   same 24 s keyTimes.

   L1 one idea per cycle: ONE operator machine, TWO true
   evaluations. Beginning: two operands roll in on their
   trays (7, then 3). Middle: the operator applies between
   them — the badge lights, the gear turns, the machine takes
   the operands in, and the TRUE result pops out (7 + 3 = 10;
   then 6 * 4 = 24). End: both results rest in their slots,
   the outro clears the stage, and the gear spins its last
   turn home. Cause → effect, computed not decorated.

   L5 truthful motion: the schedule AND the arithmetic come
   from src/lib/python/operators-clock.ts — the same pure
   module the CI law (tests/ci/py-operators-loop.test.mjs)
   asserts against. No ad-hoc times or numbers here; the
   windows ARE the evaluations.

   L4 seamless restart by construction: the results fade by
   21.2 s, the gear turns whole 120° steps and rests at its
   start angle (360 ≡ 0°), and the stage rests empty until
   24 — the last frame EQUALS the first (no jump, no
   crossfade needed).

   L3 captions: the static labels hold full contrast the
   whole cycle; each per-eval equation rides the result
   window (plateau ≥ 5.4 s after the 0.2 s edge fades; floor
   2.5).

   L2 fill: trays (68) → slot 2 outline (456) spans
   388/480 = 80.8 % of the stage.

   FONT LAW (Director 08:42): the 480-wide stage renders 340 px
   inside the 390 phone card (measured), so an authored size u shows
   at 0.7083·u px and the 11 px floor is 16 u — every label below is
   16 u and every container/row is sized honestly around the bbox
   estimator (0.55 u/char latin, 0.52 u/char arabic); the EN cycle
   caption (74 chars) no longer fits one row, so it rides the two
   additive texts keys cycleA/cycleB (the AR truth splits verbatim).

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. content.yaml declares no motionIdeas for py-operators,
   so this loop invents none (no motion-map attributes).
   ============================================================ */

import React from "react";
export { PY_OPERATORS_LOOP_LABELS } from "./py-operators-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { PY_OPERATORS_LOOP_TEXTS, PY_OPERATORS_LOOP_LABELS, PY_OPERATORS_LOOP_TITLES } from "./py-operators-loop-texts";
import {
  BADGE_HOLD_S, FADE_S, GEAR_TURN_DEG, PY_LOOP_DUR, ROLL_IN_S, SLIDE_TAIL_S,
  operatorEvals, operatorsOutroStart, resultsClearAt,
} from "@/lib/python/operators-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* the stage geometry (presentation only — every TIME and VALUE rides the module) */
const GATE = { x: 240, y: 118 }; /* the machine center */
const GEAR = { x: GATE.x - 34, y: GATE.y }; /* the gear spins inside the body */
const TRAY = { seatX: 88, yA: GATE.y - 26, yB: GATE.y + 26, r: 13 };
const ROLL_FROM_X = 28; /* operands enter at the stage's left edge */
const SLIDE_TO_X = 180; /* the machine takes them in just before the gear */
const RES_Y = GATE.y;
/* the result rest slots — one per evaluation. Spaced 98 apart (was
   94) so the two 16 u equations (≈ 88 u each) clear each other by
   ≥ 8 u while both rest on stage 15.4–21.2 s. */
const RES_SLOT_X0 = 330;
const RES_SLOT_DX = 98;
const EQ_Y = 172; /* the equation line under each rest slot */
const CAPTION_Y = 228; /* the static cycle caption — row A */
const CAPTION_Y2 = 254; /* the static cycle caption — row B */
const EVAL_COLORS = [GREEN, VIOLET];
/* the machine body — a rounded bullet: flat mouth left, gate right */
const BODY_D =
  `M ${GATE.x - 96} ${GATE.y - 40} L ${GATE.x - 46} ${GATE.y - 40}` +
  ` Q ${GATE.x + 38} ${GATE.y - 40} ${GATE.x + 38} ${GATE.y}` +
  ` Q ${GATE.x + 38} ${GATE.y + 40} ${GATE.x - 46} ${GATE.y + 40}` +
  ` L ${GATE.x - 96} ${GATE.y + 40} Z`;

/* the result's road from the gate to its rest slot. The first result
   has a clear run; a LATER result must pass the slots already holding
   earlier results, so it dips under them (between the slot row and
   the equation row) instead of sliding across them — a chip riding
   over a resting result stacks two numbers in one spot (10 ✕ 24). */
const RES_FROM_X = GATE.x + 44; /* the result pops out just past the gate */
const UNDER_Y = RES_Y + 28; /* the dip lane: clears the resting digits above and the equations below */
function resultPath(index: number, slotX: number): string {
  if (index === 0) return `M ${RES_FROM_X} ${RES_Y} L ${slotX} ${RES_Y}`;
  const laneFrom = RES_SLOT_X0 - 26; /* the lane spans every earlier slot */
  const laneTo = RES_SLOT_X0 + (index - 1) * RES_SLOT_DX + 26;
  return (
    `M ${RES_FROM_X} ${RES_Y} C ${RES_FROM_X} ${RES_Y + 24} ${RES_FROM_X + 4} ${UNDER_Y} ${laneFrom} ${UNDER_Y}` +
    ` L ${laneTo} ${UNDER_Y}` +
    ` C ${laneTo + 28} ${UNDER_Y} ${slotX - 14} ${UNDER_Y - 6} ${slotX} ${RES_Y}`
  );
}

/** discrete hold: fully visible exactly inside [at, until] (seconds) */
function holdAnim(atS: number, untilS: number, fade: number = FADE_S): { values: string; keyTimes: string } {
  const a = Math.max(0, atS);
  const u = Math.min(DUR, Math.max(a + 2 * fade + 0.04, untilS));
  const kts = sanitizeKeyTimes([
    0,
    a / DUR,
    Math.min(a + fade, u) / DUR,
    Math.max(u - fade, a + fade) / DUR,
    u / DUR,
    1,
  ]);
  const vals = kts.map((t) => (t <= a / DUR || t >= u / DUR ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

export function PyOperatorsLoop({ lang }: AmbientSceneProps) {
  const L = PY_OPERATORS_LOOP_TEXTS[lang ?? "ar"];
  /* the TWO evaluations, from the pure module — the same numbers the CI law checks */
  const evals = operatorEvals();
  const outro = operatorsOutroStart(); /* 20.4 s — the results rest, then the stage clears */
  const clearAt = resultsClearAt(); /* 21.2 s — the stage rests empty until the wrap */

  /* the gear: it turns GEAR_TURN_DEG while EACH evaluation is applied, holds,
     then spins the last turn home during the outro reset — 3 × 120° = 360 ≡ 0. */
  const gkt: number[] = [0];
  const gv: number[] = [0];
  evals.forEach((e, i) => {
    gkt.push(e.applyAt / DUR, e.slideDone / DUR);
    gv.push(GEAR_TURN_DEG * i, GEAR_TURN_DEG * (i + 1));
  });
  gkt.push(outro / DUR, 1);
  gv.push(GEAR_TURN_DEG * evals.length, GEAR_TURN_DEG * (evals.length + 1));
  const GKT = gkt.map((t) => t.toFixed(4)).join(";");
  const GV = gv.join(";");
  const seatFrac = (TRAY.seatX - ROLL_FROM_X) / (SLIDE_TO_X - ROLL_FROM_X);

  return (
    <Amb title={PY_OPERATORS_LOOP_TITLES[lang ?? "ar"]}>
      {/* the empty trays and rest slots — the stage waits (the first frame) */}
      {[TRAY.yA, TRAY.yB].map((y) => (
        <rect
          key={y} x={TRAY.seatX - 20} y={y - 18} width={40} height={36} rx={8}
          fill="none" stroke="var(--hairline)" strokeWidth={1.2} strokeDasharray="4 4"
        />
      ))}
      {evals.map((e) => (
        <rect
          key={`slot${e.index}`} x={RES_SLOT_X0 + e.index * RES_SLOT_DX - 28} y={RES_Y - 18}
          width={56} height={36} rx={9}
          fill="none" stroke="var(--hairline)" strokeWidth={1.2} strokeDasharray="4 4"
        />
      ))}

      {/* the machine body */}
      <path d={BODY_D} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
      {/* the gear — it turns 120° while each operator applies (nested: outer
          translate, inner rotation about the local origin, whole 120° steps) */}
      <g transform={`translate(${GEAR.x} ${GEAR.y})`}>
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line
              key={a}
              x1={Math.cos((a * Math.PI) / 180) * 12}
              y1={Math.sin((a * Math.PI) / 180) * 12}
              x2={Math.cos((a * Math.PI) / 180) * 20}
              y2={Math.sin((a * Math.PI) / 180) * 20}
              stroke="var(--ink-3)"
              strokeWidth={2}
              strokeLinecap="round"
            />
          ))}
          <circle r={11} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <animateTransform
            attributeName="transform" type="rotate" values={GV} keyTimes={GKT}
            dur={`${DUR}s`} repeatCount="indefinite"
          />
        </g>
      </g>
      <ALbl x={GATE.x - 29} y={GATE.y + 80} size={16} fill="var(--ink-2)">
        {L.theMachine}
      </ALbl>

      {evals.map((e, i) => {
        const c = EVAL_COLORS[i % EVAL_COLORS.length];
        const badge = holdAnim(e.applyAt, e.resSeat + BADGE_HOLD_S);
        const aVis = holdAnim(e.aAt, e.slideDone + SLIDE_TAIL_S);
        const bVis = holdAnim(e.bAt, e.slideDone + SLIDE_TAIL_S);
        const resVis = holdAnim(e.resAt, clearAt);
        const slotX = RES_SLOT_X0 + e.index * RES_SLOT_DX;
        /* roll in → seat → hold → the machine takes it → gone (one path, five beats) */
        const rollKt = (atS: number) =>
          [0, atS / DUR, (atS + ROLL_IN_S) / DUR, e.applyAt / DUR, e.slideDone / DUR, 1]
            .map((t) => t.toFixed(4)).join(";");
        const rollKp = [0, 0, seatFrac, seatFrac, 1, 1].join(";");
        return (
          <g key={e.op}>
            {/* the operator badge — lights while THIS operator is applied */}
            <g opacity={0}>
              <animate
                attributeName="opacity" values={badge.values} keyTimes={badge.keyTimes}
                dur={`${DUR}s`} repeatCount="indefinite"
              />
              <rect x={GATE.x - 12} y={GATE.y - 14} width={44} height={28} rx={8} fill={c} />
              <ALbl x={GATE.x + 10} y={GATE.y + 1} size={16} fill="var(--card)" code>
                {e.op}
              </ALbl>
            </g>

            {/* operand A rolls in on its tray, then the machine takes it */}
            <g opacity={0}>
              <animate
                attributeName="opacity" values={aVis.values} keyTimes={aVis.keyTimes}
                dur={`${DUR}s`} repeatCount="indefinite"
              />
              <circle r={TRAY.r} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
              <ALbl x={0} y={1} size={16} fill={CYAN}>
                {e.a}
              </ALbl>
              <animateMotion
                dur={`${DUR}s`}
                repeatCount="indefinite"
                path={`M ${ROLL_FROM_X} ${TRAY.yA} L ${SLIDE_TO_X} ${TRAY.yA}`}
                calcMode="linear"
                keyPoints={rollKp}
                keyTimes={rollKt(e.aAt)}
              />
            </g>

            {/* operand B rolls in staggered, then the machine takes it */}
            <g opacity={0}>
              <animate
                attributeName="opacity" values={bVis.values} keyTimes={bVis.keyTimes}
                dur={`${DUR}s`} repeatCount="indefinite"
              />
              <circle r={TRAY.r} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
              <ALbl x={0} y={1} size={16} fill={CYAN}>
                {e.b}
              </ALbl>
              <animateMotion
                dur={`${DUR}s`}
                repeatCount="indefinite"
                path={`M ${ROLL_FROM_X} ${TRAY.yB} L ${SLIDE_TO_X} ${TRAY.yB}`}
                calcMode="linear"
                keyPoints={rollKp}
                keyTimes={rollKt(e.bAt)}
              />
            </g>

            {/* the TRUE result pops out and rests — its equation line joins it */}
            <g opacity={0}>
              <animate
                attributeName="opacity" values={resVis.values} keyTimes={resVis.keyTimes}
                dur={`${DUR}s`} repeatCount="indefinite"
              />
              <g>
                <rect x={-26} y={-16} width={52} height={32} rx={9} fill="var(--card)" stroke={c} strokeWidth={2} />
                <ALbl x={0} y={1} size={16} fill={c}>
                  {e.result}
                </ALbl>
                <animateMotion
                  dur={`${DUR}s`}
                  repeatCount="indefinite"
                  path={resultPath(e.index, slotX)}
                  calcMode="linear"
                  keyPoints="0;0;1;1"
                  keyTimes={`0;${(e.resAt / DUR).toFixed(4)};${(e.resSeat / DUR).toFixed(4)};1`}
                />
              </g>
              <ALbl x={slotX} y={EQ_Y} size={16} fill={c} code>
                {`${e.a} ${e.op} ${e.b} = ${e.result}`}
              </ALbl>
            </g>
          </g>
        );
      })}

      {/* static labels — full contrast the whole cycle (L3). The
          operand/result headers ride 4 u higher than their 12 u era so
          their 16 u bands keep ≥ 6 u clearance to the trays/slots. */}
      <ALbl x={TRAY.seatX} y={54} size={16} fill="var(--ink-2)">
        {L.operands}
      </ALbl>
      <ALbl x={RES_SLOT_X0 + RES_SLOT_DX} y={80} size={16} fill="var(--ink-2)">
        {L.results}
      </ALbl>
      <ALbl x={240} y={CAPTION_Y} size={16} fill={AMBER}>
        {L.cycleA}
      </ALbl>
      <ALbl x={240} y={CAPTION_Y2} size={16} fill={AMBER}>
        {L.cycleB}
      </ALbl>
    </Amb>
  );
}
