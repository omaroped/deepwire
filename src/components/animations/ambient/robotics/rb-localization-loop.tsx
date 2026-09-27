"use client";

/* ============================================================
   M54 — rb-localization ambient loop (480×270, pure SMIL, 12s)
   The particle breath: the cloud EXPLODES outward (motion model
   scattering), hovers, then CONVERGES onto the true pose (the
   sensing update) — an endless inhale/exhale. The robot sits
   still; only its belief moves. Radii are windowed on exact
   phase quarters via animateTransform scale + opacity.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;
const TX = 240;
const TY = 140;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-robotics)";

/* particle ring positions (quantized deterministic) */
const RING = Array.from({ length: 12 }).map((_, i) => {
  const a = (i / 12) * Math.PI * 2;
  const q = (v: number) => Math.round(v * 100) / 100;
  return { a, r: q(52 + ((i * 37) % 23)), big: i % 4 === 0 };
});

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  truePose: string;
  motionScatters: string;
  sensingConverges: string;
};

export const RB_LOCALIZATION_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    truePose: "الموقع الحقيقي",
    motionScatters: "الحركة تبعثر",
    sensingConverges: "الاستشعار يقرّب",
  },
  en: {
    truePose: "true pose",
    motionScatters: "motion scatters",
    sensingConverges: "sensing converges",
  },
};

export function RbLocalizationLoop({ lang }: AmbientSceneProps) {
  const L = RB_LOCALIZATION_LOOP_TEXTS[lang ?? "ar"];
  /* scatter window: scale up over [0.05, 0.4]; converge: back down [0.5, 0.85] */
  const scatterPulse = pulseAnim(0.05, 0.3, 0.06, 0.95);
  const convergePulse = pulseAnim(0.5, 0.3, 0.06, 0.95);
  return (
    <Amb title="The particle cloud breathing: scattering with motion, converging with every scan">
      {/* ground line */}
      <line x1={40} y1={216} x2={440} y2={216} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />

      {/* the true robot — never moves */}
      <g>
        <rect x={TX - 14} y={TY - 9} width={28} height={18} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <circle cx={TX - 6} cy={TY + 13} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
        <circle cx={TX + 6} cy={TY + 13} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
        <circle cx={TX - 4} cy={TY} r={1.8} fill={CYAN} />
        <circle cx={TX + 4} cy={TY} r={1.8} fill={CYAN} />
      </g>
      <ALbl x={TX} y={TY + 40} size={12} fill="var(--ink-2)">
        {L.truePose}
      </ALbl>

      {/* the breathing cloud — scaled around the robot pivot
          (nested translate so the scale pivots on (TX,TY), not the svg origin) */}
      <g transform={`translate(${TX} ${TY})`}>
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values={`1 1; 1.9 1.9; 1.9 1.9; 0.55 0.55; 0.55 0.55; 1 1`}
            keyTimes="0;0.4;0.5;0.85;0.94;1"
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
          {RING.map((p, i) => (
            <circle
              key={i}
              cx={Math.round(Math.cos(p.a) * p.r * 100) / 100}
              cy={Math.round(Math.sin(p.a) * p.r * 0.72 * 100) / 100}
              r={p.big ? 3.4 : 2.2}
              fill={p.big ? VIOLET : CYAN}
              opacity={0.7}
            />
          ))}
        </g>
      </g>

      {/* the two phase captions — alternating, causal with the cloud */}
      <g opacity={0}>
        <animate attributeName="opacity" values={scatterPulse.values} keyTimes={scatterPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={120} y={252} size={12} fill={GREEN}>
          {L.motionScatters}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={convergePulse.values} keyTimes={convergePulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={360} y={252} size={12} fill={VIOLET}>
          {L.sensingConverges}
        </ALbl>
      </g>

      {/* the scan ring — pulses during the converge window */}
      <circle cx={TX} cy={TY} r={70} fill="none" stroke={GREEN} strokeWidth={1.2} strokeDasharray="2 7" opacity={0}>
        <animate attributeName="opacity" values={convergePulse.values} keyTimes={convergePulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>
    </Amb>
  );
}

export const RB_LOCALIZATION_LOOP_LABELS = {
  ar: "سحابة الجسيمات تتنفس: الحركة تبعثرها ثم المسح يزنها فتتقارب — والروبوت ثابت لا يتحرك",
  en: "The particle cloud breathes: motion scatters it, sensing weighs it back — while the robot itself never moves",
};
