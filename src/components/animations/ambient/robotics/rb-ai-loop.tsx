"use client";

/* ============================================================
   Rb-ai ambient loop (480×270, pure SMIL, 24 s)
   A running timeline in quarters, every beat locked to the
   24 s clock (each quarter = 0.25 of the cycle):
   1. SCRIPTED (0–0.25) — a 2-link production arm repeats its
      written pick-place: shoulder/elbow rotate on explicit
      values while the payload rides the lift arc.
   2. RL (0.26–0.50) — inside the sim card two attempts die at
      amber crosses, then one glowing policy path collects the
      reward cookies to the target node.
   3. SIM2REAL (0.51–0.75) — the skill dot flies the dashed arc
      from the randomized sim grid onto the real floor robot.
   4. VLA (0.76–1.0) — image dot, language chip and motion dot
      converge into one glowing model node.
   Beneath it all a thin progress line fills 0→1 across the
   whole cycle (its reset hides inside the end-of-cycle fade).
   ============================================================ */

import React from "react";
export { RB_AI_LOOP_LABELS } from "./rb-ai-loop-texts";
import { Amb, ALbl, AChip, Timed, PhaseDot, Ripple } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_AI_LOOP_TEXTS, RB_AI_LOOP_LABELS } from "./rb-ai-loop-texts";
import { MobileRobotSide, fitView, makeView } from "../../robotics/rb-kit";

const DUR = 24; /* L6 period: 24 s (was 12 s; every beat is a fraction of DUR) */

/* four pulses per period (one per 3 s) — the two glow nodes' exact old
   rhythm (a GlowNode dur={3} would be a second clock), restated as
   keyTimes fractions of DUR; pulse seams are value-continuous. */
const PULSE_KT = "0;.125;.25;.375;.5;.625;.75;.875;1";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const AMBER = "var(--net-amber)";

/* progress rail (the running timeline) */
const RAIL_Y = 254;
const RAIL_X0 = 44;
const RAIL_X1 = 436;

/* Q1 scripted arm: FK chain — shoulder (110,189) → elbow (110,159) */
const ARM_T = "0;0.02;0.07;0.13;0.19;0.25;1";
const SH_V =
  "-75 110 189; -75 110 189; -40 110 189; 40 110 189; 75 110 189; 75 110 189; -75 110 189";
const EL_V =
  "30 110 159; 30 110 159; 10 110 159; -10 110 159; -30 110 159; -30 110 159; 30 110 159";
const BOX_RIDE = "M 64 158 Q 110 112 156 158";

/* Q2 RL: failed attempts + the winning policy path */
const FAIL1 = "M 222 180 Q 240 130 262 128";
const FAIL2 = "M 222 180 Q 268 168 288 150";
const POLICY = "M 222 180 Q 258 96 292 112";

/* Q3 sim2real: dashed transfer arc from sim card to the real robot */
const TRANSFER = "M 216 128 Q 264 72 310 168";

/* Q4 VLA: three streams converge on the model node at (392,152) */
const IMG_IN = "M 308 100 Q 352 116 386 146";
const LANG_IN = "M 358 192 Q 376 176 387 162";
const MOTION_IN = "M 428 96 Q 424 126 398 146";

/* D13: the Q3 metal robot is the rb-kit side-view robot now, drawn in
   real metres through ONE fitView-derived view (world: ground y 0, the
   0.4 m deck 0..0.4, mast to 0.29). Scale + in-box origin come from
   fitView; the ground line lands on the retired floor y 192 — the
   band pattern: the world's place on the stage is composition. */
const ROBOT_BOX = { x: 292, y: 168, w: 48, h: 26 };
const ROBOT_FIT = fitView({ minX: -0.12, minY: 0, maxX: 0.52, maxY: 0.3 }, ROBOT_BOX.w, ROBOT_BOX.h, 0);
const ROBOT_VIEW = makeView({ x: ROBOT_BOX.x + ROBOT_FIT.origin.x, y: 192 }, ROBOT_FIT.pxPerM);

export function RbAiLoop({ lang }: AmbientSceneProps) {
  const L = RB_AI_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title={L.ariaTitle}>
      {/* ---------- the running progress line (fills 0→1 per cycle) ---------- */}
      <line x1={RAIL_X0} y1={RAIL_Y} x2={RAIL_X1} y2={RAIL_Y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.4} />
      {[142, 240, 338].map((tx) => (
        <line key={tx} x1={tx} y1={RAIL_Y - 3} x2={tx} y2={RAIL_Y + 3} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.6} />
      ))}
      <Timed start={0} end={0.97} dur={DUR}>
        <line x1={RAIL_X0} y1={RAIL_Y} x2={RAIL_X0} y2={RAIL_Y} stroke={ACC} strokeWidth={2.5} strokeLinecap="round" opacity={0.9}>
          <animate attributeName="x2" values="44;436;436;44" keyTimes="0;0.94;0.98;1" dur={`${DUR}s`} repeatCount="indefinite" />
        </line>
      </Timed>

      {/* ---------- Q1 · SCRIPTED: pick-place on written rotate values ---------- */}
      <Timed start={0.01} end={0.25} dur={DUR}>
        <g>
          <line x1={48} y1={196} x2={180} y2={196} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
          {/* the two written stations */}
          <rect x={58} y={164} width={12} height={32} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
          <rect x={150} y={164} width={12} height={32} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
          <rect x={59} y={152} width={10} height={12} fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.6} />
          <rect x={151} y={152} width={10} height={12} fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.6} />
          <path d={BOX_RIDE} fill="none" stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="3 5" opacity={0.3} />
          {/* the arm: base plate static, two nested rotate joints */}
          <rect x={94} y={189} width={32} height={7} rx={3} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.3} />
          <g>
            <animateTransform attributeName="transform" type="rotate" values={SH_V} keyTimes={ARM_T} dur={`${DUR}s`} repeatCount="indefinite" />
            <line x1={110} y1={189} x2={110} y2={159} stroke={ACC} strokeWidth={5} strokeLinecap="round" />
            <circle cx={110} cy={189} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
            <g>
              <animateTransform attributeName="transform" type="rotate" values={EL_V} keyTimes={ARM_T} dur={`${DUR}s`} repeatCount="indefinite" />
              <line x1={110} y1={159} x2={110} y2={135} stroke={CYAN} strokeWidth={4} strokeLinecap="round" />
              <path d="M 104 133 L 104 125 L 108 122 M 116 133 L 116 125 L 112 122" fill="none" stroke={ACC} strokeWidth={1.8} strokeLinecap="round" />
              <circle cx={110} cy={159} r={3.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.3} />
            </g>
          </g>
        </g>
      </Timed>
      {/* the payload rides the lift-carry arc */}
      <PhaseDot path={BOX_RIDE} start={0.05} travel={0.15} dur={DUR} color={CYAN} r={4} trail={true} />

      {/* ---------- Q2 · RL: failed ghosts, then one glowing policy ---------- */}
      <Timed start={0.26} end={0.5} dur={DUR}>
        <g>
          <rect x={200} y={92} width={112} height={116} rx={8} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
          <ALbl x={232} y={104} size={12} fill={GREEN}>
            {"RL"}
          </ALbl>
          <path d={FAIL1} fill="none" stroke={AMBER} strokeWidth={1.4} strokeDasharray="3 4" opacity={0.45} />
          <path d={FAIL2} fill="none" stroke={AMBER} strokeWidth={1.4} strokeDasharray="3 4" opacity={0.45} />
          <path d="M 259 125 L 265 131 M 265 125 L 259 131" stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M 285 147 L 291 153 M 291 147 L 285 153" stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" />
          <path d={POLICY} fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 4" opacity={0.4} />
          <circle cx={222} cy={180} r={3.5} fill={ACC} />
          {/* reward cookies along the winning path */}
          <circle cx={243} cy={139} r={2.2} fill={GREEN} opacity={0.75} />
          <circle cx={261} cy={118} r={2.2} fill={GREEN} opacity={0.75} />
          <circle cx={278} cy={110} r={2.2} fill={GREEN} opacity={0.75} />
          <g>
            <circle data-motion-map="policy-core:policy-glow" cx={292} cy={112} r={3.5} fill={GREEN}>
              <animate attributeName="r" values="3.5;5.075;3.5;5.075;3.5;5.075;3.5;5.075;3.5" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;.45;1;.45;1;.45;1;.45;1" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
            <circle data-motion-map="policy-halo:policy-glow" cx={292} cy={112} r={8.4} fill="none" stroke={GREEN} strokeWidth={1} opacity={0.25}>
              <animate attributeName="r" values="7;11.2;7;11.2;7;11.2;7;11.2;7" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values=".35;0;.35;0;.35;0;.35;0;.35" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
          </g>
        </g>
      </Timed>
      {/* two failed tries, then the glowing one */}
      <PhaseDot path={FAIL1} start={0.28} travel={0.05} dur={DUR} color={AMBER} r={3} trail={false} />
      <PhaseDot path={FAIL2} start={0.33} travel={0.05} dur={DUR} color={AMBER} r={3} trail={false} />
      <PhaseDot path={POLICY} start={0.38} travel={0.07} dur={DUR} color={GREEN} r={4} trail={true} />

      {/* ---------- Q3 · SIM2REAL: the skill flies sim grid → real floor ---------- */}
      <Timed start={0.51} end={0.75} dur={DUR}>
        <g>
          {/* sim card + domain-randomization texture chips */}
          <rect x={128} y={104} width={88} height={76} rx={8} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
          <line x1={157} y1={112} x2={157} y2={172} stroke="var(--ink-3)" strokeWidth={1} opacity={0.35} />
          <line x1={186} y1={112} x2={186} y2={172} stroke="var(--ink-3)" strokeWidth={1} opacity={0.35} />
          <line x1={136} y1={130} x2={208} y2={130} stroke="var(--ink-3)" strokeWidth={1} opacity={0.35} />
          <line x1={136} y1={148} x2={208} y2={148} stroke="var(--ink-3)" strokeWidth={1} opacity={0.35} />
          <rect x={144} y={116} width={10} height={8} rx={2} fill={AMBER} opacity={0.5} />
          <rect x={166} y={146} width={10} height={8} rx={2} fill={VIOLET} opacity={0.5} />
          <rect x={184} y={120} width={10} height={8} rx={2} fill={CYAN} opacity={0.5} />
          {/* real floor + the metal robot (rb-kit MobileRobotSide, metre view) */}
          <line x1={272} y1={192} x2={368} y2={192} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
          <MobileRobotSide view={ROBOT_VIEW} />
          {/* the dashed transfer arc */}
          <path d={TRANSFER} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 5" opacity={0.6} />
        </g>
      </Timed>
      <PhaseDot path={TRANSFER} start={0.54} travel={0.13} dur={DUR} color={GREEN} r={4.5} trail={true} />
      <Ripple x={310} y={168} start={0.66} dur={DUR} color={GREEN} maxR={26} />

      {/* ---------- Q4 · VLA: image + language + motion merge into one node ---------- */}
      <Timed start={0.76} end={0.99} dur={DUR}>
        <g>
          {/* camera image glyph */}
          <rect x={288} y={92} width={20} height={15} rx={2} fill="var(--card)" stroke={CYAN} strokeWidth={1.4} />
          <circle cx={298} cy={99.5} r={2.5} fill={CYAN} />
          {/* motion-out speed ticks */}
          <path d="M 424 88 L 430 94 M 430 82 L 436 88 M 436 76 L 442 82" stroke={ACC} strokeWidth={1.8} strokeLinecap="round" opacity={0.7} />
          {/* faint converge guides */}
          <path d={IMG_IN} fill="none" stroke={CYAN} strokeWidth={1} strokeDasharray="2 4" opacity={0.35} />
          <path d={LANG_IN} fill="none" stroke={VIOLET} strokeWidth={1} strokeDasharray="2 4" opacity={0.35} />
          <path d={MOTION_IN} fill="none" stroke={ACC} strokeWidth={1} strokeDasharray="2 4" opacity={0.35} />
          <g>
            <circle data-motion-map="vla-core:vla-beat" cx={392} cy={152} r={5} fill={VIOLET}>
              <animate attributeName="r" values="5;7.25;5;7.25;5;7.25;5;7.25;5" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;.45;1;.45;1;.45;1;.45;1" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
            <circle data-motion-map="vla-halo:vla-beat" cx={392} cy={152} r={12} fill="none" stroke={VIOLET} strokeWidth={1} opacity={0.25}>
              <animate attributeName="r" values="10;16;10;16;10;16;10;16;10" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values=".35;0;.35;0;.35;0;.35;0;.35" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
          </g>
          <ALbl x={392} y={126} size={12} fill={VIOLET}>
            {"VLA"}
          </ALbl>
          {/* the human-language command */}
          <AChip x={300} y={202} label={L.command} color={VIOLET} fontSize={12} />
        </g>
      </Timed>
      <PhaseDot path={IMG_IN} start={0.78} travel={0.09} dur={DUR} color={CYAN} r={3.5} trail={false} />
      <PhaseDot path={LANG_IN} start={0.8} travel={0.09} dur={DUR} color={VIOLET} r={3.5} trail={false} />
      <PhaseDot path={MOTION_IN} start={0.82} travel={0.08} dur={DUR} color={ACC} r={3.5} trail={false} />
      <Ripple x={392} y={152} start={0.9} dur={DUR} color={VIOLET} maxR={30} />

      {/* ---------- one caption slot, four quarter phases ---------- */}
      <Timed start={0.02} end={0.24} dur={DUR}>
        <ALbl x={240} y={236} size={12} fill={CYAN}>
          {L.capScripted}
        </ALbl>
      </Timed>
      <Timed start={0.27} end={0.49} dur={DUR}>
        <ALbl x={240} y={236} size={12} fill={GREEN}>
          {L.capRL}
        </ALbl>
      </Timed>
      <Timed start={0.52} end={0.74} dur={DUR}>
        <ALbl x={240} y={236} size={12} fill={AMBER}>
          {L.capTransfer}
        </ALbl>
      </Timed>
      <Timed start={0.77} end={0.97} dur={DUR}>
        <ALbl x={240} y={236} size={12} fill={VIOLET}>
          {L.capVLA}
        </ALbl>
      </Timed>
    </Amb>
  );
}
