"use client";

/* ============================================================
   Rb-pid ambient loop (480×270, pure SMIL, 12s)
   The converging loop in thirds: APPROACH (the rover drives at
   the flag while the error bracket shrinks), SETTLE (it eases
   onto the target and a ripple confirms arrival), CALM (the
   aura dims to rest and the loop breathes). Phase-locked to the
   12s clock — travel keyTimes land on the 0.12s grid.
   ============================================================ */

import React from "react";
export { RB_PID_LOOP_LABELS } from "./rb-pid-loop-texts";
import { Amb, ALbl, Timed, Ripple } from "../shared";
import { Aura } from "../../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_PID_LOOP_TEXTS, RB_PID_LOOP_LABELS } from "./rb-pid-loop-texts";

const DUR = 12;
const GROUND = 200;
const FLAG_X = 392;
const START_X = 96;

/* rover front-edge x per phase (matches the translate keyframes below) */
const FRONT = [START_X + 26, 326, 386, 386];
const TRAVEL_T = "0;0.06;0.33;0.62;1";
const FRONT_V = `${FRONT[0]};${FRONT[1]};${FRONT[2]};${FRONT[3]}`;

export function RbPidLoop({ lang }: AmbientSceneProps) {
  const L = RB_PID_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title={L.ariaTitle}>
      {/* ground line */}
      <line x1={40} y1={GROUND} x2={440} y2={GROUND} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />

      {/* the flag (the target) */}
      <line x1={FLAG_X} y1={150} x2={FLAG_X} y2={GROUND} stroke="var(--net-green)" strokeWidth={2.2} strokeLinecap="round" />
      <path d={`M ${FLAG_X} 150 L ${FLAG_X + 30} 160 L ${FLAG_X} 170 Z`} fill="var(--net-green)" />
      <ALbl x={426} y={134} size={12} fill="var(--net-green)">
        {L.flagName}
      </ALbl>

      {/* the rover — travels in the first two thirds, then rests */}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values={`${START_X} ${GROUND - 12}; ${START_X} ${GROUND - 12}; 300 ${GROUND - 12}; 372 ${GROUND - 12}; 372 ${GROUND - 12}`}
          keyTimes={TRAVEL_T}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        {/* the aura — full while correcting, calmed in the last third */}
        <g>
          <animate
            attributeName="opacity"
            values="1;1;0.3;0.3;1"
            keyTimes="0;0.6;0.68;0.97;1"
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
          <Aura x={0} y={-8} r={30} color="var(--mod-robotics)" pulse={false} />
        </g>
        <rect x={-22} y={-24} width={44} height={26} rx={7} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
        <circle cx={-11} cy={6} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.3} />
        <circle cx={11} cy={6} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.3} />
        <circle cx={12} cy={-13} r={2.2} fill="var(--net-cyan)" />
      </g>

      {/* the error bracket — its left end rides the rover's nose */}
      <g stroke="var(--danger)" strokeWidth={1.2}>
        <line y1={132} y2={132} x2={FLAG_X - 6}>
          <animate attributeName="x1" values={FRONT_V} keyTimes={TRAVEL_T} dur={`${DUR}s`} repeatCount="indefinite" />
        </line>
        <line y1={127} y2={137}>
          <animate attributeName="x1" values={FRONT_V} keyTimes={TRAVEL_T} dur={`${DUR}s`} repeatCount="indefinite" />
          <animate attributeName="x2" values={FRONT_V} keyTimes={TRAVEL_T} dur={`${DUR}s`} repeatCount="indefinite" />
        </line>
        <line x1={FLAG_X - 6} x2={FLAG_X - 6} y1={127} y2={137} />
      </g>

      {/* arrival ripple at the flag */}
      <Ripple x={FLAG_X} y={GROUND - 4} start={0.62} dur={DUR} color="var(--net-green)" maxR={42} />

      {/* one caption per third, three fixed slots (never two at once) */}
      <Timed start={0.02} end={0.3} dur={DUR}>
        <ALbl x={120} y={240} size={12} fill="var(--net-cyan)">
          {L.capApproach}
        </ALbl>
      </Timed>
      <Timed start={0.36} end={0.62} dur={DUR}>
        <ALbl x={240} y={240} size={12} fill="var(--mod-robotics)">
          {L.capSettle}
        </ALbl>
      </Timed>
      <Timed start={0.66} end={0.98} dur={DUR}>
        <ALbl x={356} y={240} size={12} fill="var(--net-green)">
          {L.capCalm}
        </ALbl>
      </Timed>
    </Amb>
  );
}
