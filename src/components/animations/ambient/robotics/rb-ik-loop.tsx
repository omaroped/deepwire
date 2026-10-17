"use client";

/* ============================================================
   Rb-ik ambient loop (480×270, pure SMIL, 12s)
   The chase: a target dot roams a small closed triangular
   circuit (animateMotion on a closed path that starts/ends at
   vertex A, holding 0.30–0.35 at the far vertex). The 2-link
   arm tracks it with two nested rotate chains whose angle
   values were precomputed by exact 2-link IK at every keyTime
   (L1=70, L2=62, reach=132): elbow-up out, snapped straight at
   the reach boundary (the unreachable beat), elbow-down on the
   return, flipping back to up mid-edge so the 12s wrap lands
   on the pose it started from. Shared dur, begin at 0.
   ============================================================ */

import React from "react";
export { RB_IK_LOOP_LABELS } from "./rb-ik-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_IK_LOOP_TEXTS } from "./rb-ik-loop-texts";

const DUR = 12;
const BX = 150;
const BY = 196;
const L1 = 70;
const L2 = 62;
const REACH = L1 + L2; // 132 — the reach boundary
const ACC = "var(--mod-robotics)";
const AMBER = "var(--net-amber)";

/* the target's small triangular circuit, closed at vertex A */
const CIRCUIT_D = "M 208 118 L 296 180 L 226 210 Z";

/* arm joint angles per keyTime — exact 2-link IK of the target's
   position at the same keyTimes; list starts and ends on the
   elbow-up pose at A, so the wrap is seamless (engine rule 5) */
const AKT = "0;0.15;0.24;0.27;0.3;0.35;0.5;0.66;0.82;0.97;1";
const TH1 = "-96;-56.5;-17.5;-9.2;-6.3;-6.3;31.1;64.7;-82.4;-96;-96";
const TH2 = "85.3;63.5;10;0;0;0;-63.8;-108.6;111.4;85.3;85.3";

/* target keyframes: A → far vertex (hold = unreachable beat) → C → A */
const TKT = "0;0.3;0.35;0.66;0.97;1";
const TKP = "0;0.388;0.388;0.662;1;1";

/* faint reach boundary arc: r=132 about the base, -60°..25° */
const REACH_D = "M 216 81.7 A 132 132 0 0 1 269.6 251.8";

export function RbIkLoop({ lang }: AmbientSceneProps) {
  const L = RB_IK_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title={L.ariaTitle}>
      {/* the circuit guide + its three waypoints */}
      <path d={CIRCUIT_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.35} />
      <circle cx={208} cy={118} r={2.2} fill="var(--ink-3)" opacity={0.6} />
      <circle cx={296} cy={180} r={2.2} fill="var(--ink-3)" opacity={0.6} />
      <circle cx={226} cy={210} r={2.2} fill="var(--ink-3)" opacity={0.6} />
      {/* the reach boundary — the target slips past it at the far edge */}
      <path d={REACH_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="4 6" opacity={0.55} />

      {/* the 2-link arm — nested rotate, shared dur, begin 0 */}
      <g transform={`translate(${BX} ${BY})`}>
        <rect x={-18} y={-2} width={36} height={13} rx={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <g>
          <animateTransform attributeName="transform" type="rotate" values={TH1} keyTimes={AKT} dur={`${DUR}s`} repeatCount="indefinite" />
          <line x1={0} y1={0} x2={L1} y2={0} stroke={ACC} strokeWidth={7} strokeLinecap="round" />
          <circle cx={0} cy={0} r={5.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <g transform={`translate(${L1} 0)`}>
            <animateTransform attributeName="transform" type="rotate" values={TH2} keyTimes={AKT} dur={`${DUR}s`} repeatCount="indefinite" />
            <line x1={0} y1={0} x2={L2} y2={0} stroke={ACC} strokeWidth={6.5} strokeLinecap="round" />
            <circle cx={0} cy={0} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
            <path d="M 62 0 L 69 -5 M 62 0 L 69 5" fill="none" stroke="var(--ink-2)" strokeWidth={2.2} strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* the roaming target — closed path, starts/ends at A */}
      <g>
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={CIRCUIT_D} keyPoints={TKP} keyTimes={TKT} calcMode="linear" />
        <circle r={8} fill="none" stroke={AMBER} strokeWidth={1.4} opacity={0.8} />
        <circle r={3.8} fill={AMBER} />
      </g>

      {/* the unreachable beat: no solution out there */}
      <Timed start={0.27} end={0.37} dur={DUR}>
        <g stroke="var(--danger)" strokeWidth={1.8} strokeLinecap="round">
          <line x1={291} y1={175} x2={301} y2={185} />
          <line x1={301} y1={175} x2={291} y2={185} />
        </g>
      </Timed>

      {/* one caption at a time, three fixed slots */}
      <Timed start={0.02} end={0.22} dur={DUR}>
        <ALbl x={120} y={250} size={12} fill={AMBER}>
          {L.capChase}
        </ALbl>
      </Timed>
      <Timed start={0.26} end={0.4} dur={DUR}>
        <ALbl x={330} y={250} size={12} fill="var(--danger)">
          {L.capEdge}
        </ALbl>
      </Timed>
      <Timed start={0.6} end={0.86} dur={DUR}>
        <ALbl x={330} y={250} size={12} fill="var(--net-violet)">
          {L.capFlip}
        </ALbl>
      </Timed>
    </Amb>
  );
}
