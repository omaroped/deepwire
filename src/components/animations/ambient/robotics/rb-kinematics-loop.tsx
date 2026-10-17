"use client";

/* ============================================================
   Rb-kinematics ambient loop (480×270, pure SMIL, 12s)
   The forward-kinematics chain: three nested rotate transforms
   (shared 12s dur, begin at document time 0, angle values lists
   that start and end on their first value — engine rule 5) sway
   the arm while its tip rides the precomputed workspace ring.
   The ring is a dotted arc at the rest-pose tip radius
   |44 + 36∠-40° + 29∠15°| = 100.8 about the base; a windowed
   highlight arc glows beneath the tip through the sweep window.
   "DOF 3" holds steady — the whole lesson in one chip.
   ============================================================ */

import React from "react";
export { RB_KINEMATICS_LOOP_LABELS } from "./rb-kinematics-loop-texts";
import { Amb, ALbl, AChip, Timed, GlowNode } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_KINEMATICS_LOOP_TEXTS } from "./rb-kinematics-loop-texts";

const DUR = 12;
const BX = 170;
const BY = 186;
const ACC = "var(--mod-robotics)";

/* joint angles per keyTime — every list starts and ends on its
   first value so the 12s wrap is seamless (engine rule 5).
   θ2 and θ3 breathe in mirror so θ2+θ3 stays 15° (±1.8px tip
   wobble, hidden under the 4px tip glow). */
const KT = "0;0.14;0.3;0.58;0.72;0.94;1";
const J1 = "-80;-45;-45;-115;-115;-80;-80"; // shoulder sweep
const J2 = "-40;-34;-34;-46;-46;-40;-40"; // elbow breath
const J3 = "55;49;49;61;61;55;55"; // wrist flex
const SWAY = ".37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1;.37 0 .63 1";

/* dotted workspace arc: r=100.8 about the base, 150° over the top */
const RING_D = "M 72.6 159.9 A 100.8 100.8 0 0 1 267.4 159.9";

export function RbKinematicsLoop({ lang }: AmbientSceneProps) {
  const L = RB_KINEMATICS_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title={L.ariaTitle}>
      {/* the precomputed workspace ring — dotted arc over the top */}
      <path d={RING_D} fill="none" stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" strokeDasharray="0.1 7" opacity={0.75} />
      {/* the windowed highlight arc — glows under the tip while it sweeps */}
      <Timed start={0.04} end={0.96} dur={DUR}>
        <path d={RING_D} fill="none" stroke={ACC} strokeWidth={7} strokeLinecap="round" opacity={0.16} />
        <path d={RING_D} fill="none" stroke={ACC} strokeWidth={2.8} strokeLinecap="round" />
      </Timed>

      {/* the 3-joint FK chain — nested rotate, shared dur, begin 0 */}
      <g transform={`translate(${BX} ${BY})`}>
        {/* base plate */}
        <rect x={-18} y={-2} width={36} height={13} rx={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <g>
          <animateTransform attributeName="transform" type="rotate" values={J1} keyTimes={KT} calcMode="spline" keySplines={SWAY} dur={`${DUR}s`} repeatCount="indefinite" />
          <line x1={0} y1={0} x2={44} y2={0} stroke={ACC} strokeWidth={7} strokeLinecap="round" />
          <circle cx={0} cy={0} r={5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <circle cx={44} cy={0} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <g transform="translate(44 0)">
            <animateTransform attributeName="transform" type="rotate" values={J2} keyTimes={KT} calcMode="spline" keySplines={SWAY} dur={`${DUR}s`} repeatCount="indefinite" />
            <line x1={0} y1={0} x2={36} y2={0} stroke={ACC} strokeWidth={6.5} strokeLinecap="round" />
            <circle cx={36} cy={0} r={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
            <g transform="translate(36 0)">
              <animateTransform attributeName="transform" type="rotate" values={J3} keyTimes={KT} calcMode="spline" keySplines={SWAY} dur={`${DUR}s`} repeatCount="indefinite" />
              <line x1={0} y1={0} x2={24} y2={0} stroke={ACC} strokeWidth={5.5} strokeLinecap="round" />
              {/* gripper prongs + the glowing tip on the ring */}
              <path d="M 24 0 L 30 -5 M 24 0 L 30 5" fill="none" stroke="var(--ink-2)" strokeWidth={2.2} strokeLinecap="round" />
              <GlowNode x={29} y={0} r={4} color="var(--net-cyan)" dur={6} />
            </g>
          </g>
        </g>
      </g>

      {/* steady counters — three joints, three degrees, Latin terms */}
      <AChip x={400} y={48} label="DOF 3" color={ACC} />
      <ALbl x={170} y={70} size={12} fill="var(--ink-2)">
        {L.ringName}
      </ALbl>

      {/* one caption per third, three fixed slots (never two at once) */}
      <Timed start={0.02} end={0.3} dur={DUR}>
        <ALbl x={120} y={246} size={12} fill="var(--net-cyan)">
          {L.capFk}
        </ALbl>
      </Timed>
      <Timed start={0.36} end={0.62} dur={DUR}>
        <ALbl x={240} y={246} size={12} fill={ACC}>
          {L.capTrace}
        </ALbl>
      </Timed>
      <Timed start={0.68} end={0.96} dur={DUR}>
        <ALbl x={360} y={246} size={12} fill="var(--net-green)">
          {L.capDof}
        </ALbl>
      </Timed>
    </Amb>
  );
}
