"use client";

/* ============================================================
   DR-BUILD-TO-FLY ambient loop (480×270, pure SMIL, 12s)
   The capstone loop: the architecture pulses in build order —
   power, propulsion, control, comms — and when the cycle
   completes, the rotors spin. Named elements:
   - SystemStack: the four system blocks lighting in sequence
   - AirframeGlyph: the quad that comes alive at the end
   - LinkWaves: the radio arcs breathing between air and ground
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrBuildToFlyLoopBase({ labels }: { labels: Record<string, string> }) {
  /* SystemStack — four blocks, each lit for a quarter of the cycle */
  const blocks: Array<{ x: number; name: string }> = [
    { x: 88, name: labels.power },
    { x: 200, name: labels.prop },
    { x: 312, name: labels.control },
    { x: 424, name: labels.comms },
  ];
  return (
    <Amb title={labels.title}>
      {/* connecting spine */}
      <line x1={60} y1={128} x2={452} y2={128} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.6} />

      {blocks.map((b, i) => {
        const t0 = Math.max(0.012, i * 0.24);
        const t1 = Math.min(0.98, t0 + 0.14);
        const t2 = Math.min(1, t1 + 0.1);
        return (
          <g key={b.name}>
            <rect x={b.x - 44} y={106} width={88} height={44} rx={10} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.6} />
            <rect x={b.x - 44} y={106} width={88} height={44} rx={10} fill="var(--mod-drones)">
              <animate attributeName="opacity" values={`0;0;0.4;0;0`} keyTimes={`0;${t0};${t1};${t2};1`} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            <ALbl x={b.x} y={129} size={12} fill="var(--mod-drones-text)">
              {b.name}
            </ALbl>
            <ALbl x={b.x} y={170} size={11} fill="var(--ink-3)">
              {i + 1}
            </ALbl>
          </g>
        );
      })}

      {/* LinkWaves — the radio arcs breathing.
          S294 period truth: 3s and 4s both tile the 12s loop (4 and 3 laps,
          and 3:4 re-syncs exactly at the seam). S295 seam law: the base
          opacity attribute equals each pulse's rest value (first==last),
          so the element's static state matches its animated rest. */}
      <path d="M 200 216 a 26 26 0 0 1 48 0" fill="none" stroke="var(--net-cyan)" strokeWidth={1.6} opacity={0.15}>
        <animate attributeName="opacity" values="0.15;0.85;0.15" dur="3s" repeatCount="indefinite" />
      </path>
      <path d="M 232 216 a 26 26 0 0 1 48 0" fill="none" stroke="var(--net-cyan)" strokeWidth={1.6} opacity={0.1}>
        <animate attributeName="opacity" values="0.1;0.5;0.1" dur="4s" repeatCount="indefinite" />
      </path>

      {/* AirframeGlyph — alive in the last quarter: rotors spin */}
      <g transform="translate(240 216)">
        {[-1, 1].map((sx) =>
          [-1, 1].map((sy) => (
            <line key={`${sx}${sy}`} x1={0} y1={0} x2={sx * 14} y2={sy * 14} stroke="var(--mod-drones)" strokeWidth={2.4} strokeLinecap="round" opacity={0.6} />
          ))
        )}
        <rect x={-7} y={-7} width={14} height={14} rx={4} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.4} />
        {[-1, 1].map((sx) =>
          [-1, 1].map((sy) => (
            <g key={`r${sx}${sy}`} transform={`translate(${sx * 14} ${sy * 14})`}>
              <circle r={11} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.1} opacity={0.95} />
              <g>
                {/* S294: 1.5s tiles the 12s loop (8 laps); 0;360 is seam-safe
                    (360° ≡ 0°) so the spin stays continuous across the reset */}
                <animateTransform attributeName="transform" type="rotate" values={`0;${sx * sy * 360}`} keyTimes="0;1" dur="1.5s" repeatCount="indefinite" />
                <line x1={-8} y1={0} x2={8} y2={0} stroke="var(--mod-drones)" strokeWidth={1.6} strokeLinecap="round" opacity={0.85} />
              </g>
            </g>
          ))
        )}
      </g>

      {/* takeoff chip lights in the final quarter */}
      <Timed start={0.78} end={1} dur={DUR}>
        <AChip x={240} y={52} label={labels.ready} color="var(--net-green)" fontSize={12} />
      </Timed>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  power: string;
  prop: string;
  control: string;
  comms: string;
  ready: string;
}

export const DR_BUILD_TO_FLY_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "الأنظمة تُبنى واحدًا واحدًا ثم تدور المراوح", power: "الطاقة", prop: "الدفع", control: "التحكم", comms: "الاتصال", ready: "جاهزة للإقلاع" },
  en: { title: "Systems light up one by one, then the rotors spin", power: "Power", prop: "Prop", control: "Control", comms: "Comms", ready: "Ready for takeoff" },
};

export function DrBuildToFlyLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_BUILD_TO_FLY_LOOP_LABELS.en : DR_BUILD_TO_FLY_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrBuildToFlyLoopBase labels={l} />;
}
