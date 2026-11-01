"use client";

/* ============================================================
   Rb-see-think-act ambient loop (480×270, pure SMIL, 9s)
   The perpetual cycle: a signal dot circulates the
   eye → chip → motor triangle forever. Each node glows exactly
   when the dot arrives (pulse phases = the MODULE's ring arrival
   fractions), the motor's rotor spins while its node is lit,
   and the feedback edge returns the dot to the eye.
   D13: the ring nodes, the closed ring path, the arrival
   fractions and the rotor lap come from src/lib/sta/sta.ts —
   the drawn cycle and the laws cannot disagree. DUR 9 is
   pre-D13 legacy and stays; the rotor rides the ONE DUR clock
   at the module's lap speed — DUR/ROTOR_LAP_S = 4 integer laps
   per period (360°/rev closes at the wrap, same 2.25 s beat).
   P1 (16:16Z, ORDERS 15:55 "fixes after the table"): the loop's
   labels rendered 8.5 px at 390 (12 u on the measured 0.708
   shell scale — 480 u → 340 px). Every ALbl is now 18 u =
   12.7 px rendered; the see label rides 6 u higher so its bbox
   stays clear of the glow ring's r-24 beat, the think/act
   labels clear their bodies by ≥ 5 u, and the caption row
   (239..261) stays disjoint from the label row (bottom 237).
   ============================================================ */

import React from "react";
export { RB_SEE_THINK_ACT_LOOP_LABELS } from "./rb-see-think-act-loop-texts";
import { Amb, ALbl, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_SEE_THINK_ACT_LOOP_TEXTS, RB_SEE_THINK_ACT_LOOP_LABELS } from "./rb-see-think-act-loop-texts";
import { ARRIVAL, LOOP_NODES, LOOP_RING_D, ROTOR_LAP_S } from "@/lib/sta/sta";

const DUR = 9;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-robotics)";

/* triangle nodes (the MODULE's cycle ring): see (top) →
   think (right) → act (left) → see — the same path the dot travels */
const EYE = LOOP_NODES.see;
const CHIP = LOOP_NODES.think;
const MOTOR = LOOP_NODES.act;
const RING = LOOP_RING_D;

export function RbSeeThinkActLoop({ lang }: AmbientSceneProps) {
  const L = RB_SEE_THINK_ACT_LOOP_TEXTS[lang ?? "ar"];
  /* node glow windows: the MODULE's arrival fractions ± small dwell */
  const eyeGlow = pulseAnim(ARRIVAL.see, 0.01, 0.1, 1);
  const chipGlow = pulseAnim(ARRIVAL.think - 0.03, 0.01, 0.1, 1);
  const motorGlow = pulseAnim(ARRIVAL.act - 0.03, 0.01, 0.1, 1);
  /* the motor rotor spins only while its node is active */
  return (
    <Amb title="The see-think-act cycle spinning forever: eye to chip to motor and back">
      {/* the triangle edges */}
      <path d={RING} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="4 6" opacity={0.5} />

      {/* the eye node */}
      <g>
        <circle cx={EYE.x} cy={EYE.y} r={17} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        <path d={`M ${EYE.x - 9} ${EYE.y} a 9 6 0 1 0 18 0 a 9 6 0 1 0 -18 0`} fill="none" stroke={CYAN} strokeWidth={1.4} />
        <circle cx={EYE.x} cy={EYE.y} r={3} fill={CYAN} />
        <circle cx={EYE.x} cy={EYE.y} r={17} fill="none" stroke={CYAN} strokeWidth={1.4} opacity={0}>
          <animate attributeName="opacity" values={eyeGlow.values} keyTimes={eyeGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          <animate attributeName="r" values="17;17;24;17;17" keyTimes={eyeGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
        <ALbl x={EYE.x} y={EYE.y - 34} size={18} fill={CYAN}>
          {L.see}
        </ALbl>
      </g>

      {/* the chip node */}
      <g>
        <rect x={CHIP.x - 17} y={CHIP.y - 14} width={34} height={28} rx={6} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
        <g stroke={VIOLET} strokeWidth={1.2}>
          <line x1={CHIP.x - 9} y1={CHIP.y - 6} x2={CHIP.x + 9} y2={CHIP.y - 6} />
          <line x1={CHIP.x - 9} y1={CHIP.y} x2={CHIP.x + 9} y2={CHIP.y} />
          <line x1={CHIP.x - 9} y1={CHIP.y + 6} x2={CHIP.x + 3} y2={CHIP.y + 6} />
        </g>
        <rect x={CHIP.x - 17} y={CHIP.y - 14} width={34} height={28} rx={6} fill="none" stroke={VIOLET} strokeWidth={1.4} opacity={0}>
          <animate attributeName="opacity" values={chipGlow.values} keyTimes={chipGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </rect>
        <ALbl x={CHIP.x} y={CHIP.y + 32} size={18} fill={VIOLET}>
          {L.think}
        </ALbl>
      </g>

      {/* the motor node + rotor (a motor spins whenever powered — continuous) */}
      <g>
        <circle cx={MOTOR.x} cy={MOTOR.y} r={16} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <g>
          {[0, 90, 180, 270].map((a) => (
            <line
              key={a}
              x1={MOTOR.x + Math.cos((a * Math.PI) / 180) * 4}
              y1={MOTOR.y + Math.sin((a * Math.PI) / 180) * 4}
              x2={MOTOR.x + Math.cos((a * Math.PI) / 180) * 10}
              y2={MOTOR.y + Math.sin((a * Math.PI) / 180) * 10}
              stroke={ACC}
              strokeWidth={2.4}
              strokeLinecap="round"
              transform={`rotate(${a} ${MOTOR.x} ${MOTOR.y})`}
            />
          ))}
          {/* the MODULE's rotor lap tiles DUR exactly: the spin rides the ONE
              DUR clock at ROTOR_LAP_S pace — DUR/ROTOR_LAP_S = 4 integer laps
              per period (1440° % 360° = 0 closes at the wrap, same speed) */}
          <animateTransform attributeName="transform" type="rotate" from={`0 ${MOTOR.x} ${MOTOR.y}`} to={`${(DUR / ROTOR_LAP_S) * 360} ${MOTOR.x} ${MOTOR.y}`} dur={`${DUR}s`} repeatCount="indefinite" />
        </g>
        <circle cx={MOTOR.x} cy={MOTOR.y} r={16} fill="none" stroke={ACC} strokeWidth={1.4} opacity={0}>
          <animate attributeName="opacity" values={motorGlow.values} keyTimes={motorGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
        <ALbl x={MOTOR.x} y={MOTOR.y + 32} size={18} fill={ACC}>
          {L.act}
        </ALbl>
      </g>

      {/* the signal dot circulating the MODULE's ring */}
      <circle cx={0} cy={0} r={4.5} fill={GREEN}>
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={RING} calcMode="linear" />
      </circle>

      <ALbl x={240} y={252} size={18} fill="var(--ink-2)">
        {L.theLoopNever}
      </ALbl>
    </Amb>
  );
}
