"use client";

/* ============================================================
   M47 — rb-laws ambient loop (480×270, pure SMIL, 10s)
   Speedy's eternal orbit: the robot glyph rides a dashed orbit
   around the hatched selenium danger zone. Two opposing force
   arrows pulse in causal alternation — Law 2 (green, pulling
   inward) during the first half of the cycle, Law 3 (red,
   pushing outward) during the second half — while the radius
   never changes. That is the loophole, forever.
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 10;
const CX = 240;
const CY = 150;
const ORBIT_R = 76;
const DANGER_R = 30;

const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  law2Law: string;
  law2: string;
  law3: string;
  equilibriumOrbit: string;
};

export const RB_LAWS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    law2Law: "القانونان 2 و 3",
    law2: "القانون 2",
    law3: "القانون 3",
    equilibriumOrbit: "مدار التوازن",
  },
  en: {
    law2Law: "Law 2 · Law 3",
    law2: "Law 2",
    law3: "Law 3",
    equilibriumOrbit: "equilibrium orbit",
  },
};

export function RbLawsLoop({ lang }: AmbientSceneProps) {
  const L = RB_LAWS_LOOP_TEXTS[lang ?? "ar"];
  /* causal alternation: Law 2 window first, then Law 3 */
  const pull = pulseAnim(0.06, 0.04, 0.3, 0.95);
  const push = pulseAnim(0.56, 0.04, 0.3, 0.95);
  return (
    <Amb title="Speedy orbiting the danger zone forever — two laws in equilibrium">
      <AChip x={74} y={36} label={L.law2Law} color={AMBER} fontSize={12} />

      {/* the orbit path */}
      <circle cx={CX} cy={CY} r={ORBIT_R} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 7" opacity={0.65} />

      {/* the danger zone — hatched */}
      <circle cx={CX} cy={CY} r={DANGER_R} fill={DANGER} opacity={0.08} />
      <circle cx={CX} cy={CY} r={DANGER_R} fill="none" stroke={DANGER} strokeWidth={1.4} strokeDasharray="5 4" />
      {[0, 1, 2, 3].map((k) => {
        const a = (k * Math.PI) / 2 + Math.PI / 4;
        return (
          <line
            key={k}
            x1={CX + Math.cos(a) * (DANGER_R - 7)}
            y1={CY + Math.sin(a) * (DANGER_R - 7)}
            x2={CX + Math.cos(a) * DANGER_R}
            y2={CY + Math.sin(a) * DANGER_R}
            stroke={DANGER}
            strokeWidth={1.2}
            opacity={0.6}
          />
        );
      })}
      {/* selenium crystal */}
      <path d={`M ${CX} ${CY - 9} L ${CX + 7} ${CY} L ${CX} ${CY + 9} L ${CX - 7} ${CY} Z`} fill="var(--card)" stroke={AMBER} strokeWidth={1.4} />
      <ALbl x={CX} y={CY + 46} size={12} fill="var(--ink-2)">
        Se
      </ALbl>

      {/* Law 2 arrow — pointing inward (pulses first) */}
      <g stroke={GREEN} strokeWidth={1.8}>
        <animate attributeName="opacity" values={pull.values} keyTimes={pull.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <line x1={CX + ORBIT_R + 6} y1={CY - 44} x2={CX + ORBIT_R - 44} y2={CY - 12} />
        <path d={`M ${CX + ORBIT_R - 52} ${CY - 8} L ${CX + ORBIT_R - 42} ${CY - 20} L ${CX + ORBIT_R - 38} ${CY - 4} Z`} fill={GREEN} stroke="none" />
      </g>
      <ALbl x={CX + ORBIT_R + 26} y={CY - 58} size={12} fill={GREEN}>
        {L.law2}
      </ALbl>

      {/* Law 3 arrow — pointing outward (pulses second) */}
      <g stroke={DANGER} strokeWidth={1.8}>
        <animate attributeName="opacity" values={push.values} keyTimes={push.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <line x1={CX - ORBIT_R - 6} y1={CY + 44} x2={CX - ORBIT_R - 44} y2={CY + 62} />
        <path d={`M ${CX - ORBIT_R - 52} ${CY + 66} L ${CX - ORBIT_R - 40} ${CY + 58} L ${CX - ORBIT_R - 42} ${CY + 74} Z`} fill={DANGER} stroke="none" />
      </g>
      <ALbl x={CX - ORBIT_R - 30} y={CY + 84} size={12} fill={DANGER}>
        {L.law3}
      </ALbl>

      {/* Speedy riding the orbit — pure SMIL rotation */}
      <g>
        <animateTransform attributeName="transform" type="rotate" from={`0 ${CX} ${CY}`} to={`360 ${CX} ${CY}`} dur={`${DUR}s`} repeatCount="indefinite" />
        <g transform={`translate(${CX + ORBIT_R} ${CY})`}>
          <rect x={-8} y={-10} width={16} height={13} rx={4} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.6} />
          <circle cx={-3} cy={-4} r={1.6} fill="var(--net-cyan)" />
          <circle cx={3} cy={-4} r={1.6} fill="var(--net-cyan)" />
          <line x1={0} y1={-10} x2={0} y2={-15} stroke="var(--mod-robotics)" strokeWidth={1.4} />
          <circle cx={0} cy={-16.5} r={1.6} fill="var(--net-cyan)" />
        </g>
      </g>

      <ALbl x={CX} y={236} size={12} fill="var(--ink-2)">
        {L.equilibriumOrbit}
      </ALbl>
    </Amb>
  );
}

export const RB_LAWS_LOOP_LABELS = {
  ar: "«سبيدي» يدور بلا نهاية حول منطقة الخطر: القانون الثاني يجذبه والثالث يصده، فتوازن القوتان على نصف قطر ثابت",
  en: "Speedy circles the danger zone forever: Law 2 pulls in, Law 3 pushes out — two forces balanced at a fixed radius",
};
