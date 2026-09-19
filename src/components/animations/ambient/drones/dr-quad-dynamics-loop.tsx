"use client";

/* ============================================================
   DR-QUAD-DYNAMICS ambient loop (480×270, pure SMIL, 12s)
   Named elements (semantic-motion law):
   - QuadAirframe: the top-down quad drifting on a gentle path
   - CounterRotors: four rotors — adjacent counter, diagonal match
   - ThrottleArcs: the four breathing throttle rings
   - AltChip: the altitude readout of the hovering aircraft
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrQuadDynamicsLoopBase({ labels }: { labels: Record<string, string> }) {
  const arm = 54;
  const rotors: Array<[number, number, number]> = [
    [-arm, -arm, -1],
    [arm, -arm, 1],
    [arm, arm, -1],
    [-arm, arm, 1],
  ];
  return (
    <Amb title={labels.title}>
      {/* AltChip — the hover readout */}
      <AChip x={240} y={36} label="ALT 120 m" color="var(--mod-drones)" fontSize={13} />

      {/* QuadAirframe — drifting on a closed path */}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0 0; 14 -8; 22 4; 8 12; -8 8; -14 -6; 0 0"
          keyTimes="0;0.18;0.36;0.54;0.72;0.9;1"
          calcMode="spline"
          keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <g transform="translate(240 130)">
          {/* arms */}
          {rotors.map(([x, y], i) => (
            <line key={`arm-${i}`} x1={0} y1={0} x2={x} y2={y} stroke="var(--mod-drones)" strokeWidth={4.5} strokeLinecap="round" opacity={0.5} />
          ))}
          {/* body */}
          <rect x={-12} y={-12} width={24} height={24} rx={6} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.8} />
          <circle cx={0} cy={0} r={3.5} fill="var(--mod-drones)" />
          {/* nose */}
          <path d="M 0 -20 l 5 7 h -10 Z" fill="var(--mod-drones)" opacity={0.85} />
          {/* ThrottleArcs + CounterRotors */}
          {rotors.map(([x, y, dir], i) => (
            <g key={`r-${i}`} transform={`translate(${x} ${y})`}>
              <circle r={24} fill="none" stroke="var(--mod-drones)" strokeWidth={2.4} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 24 * 0.62} ${2 * Math.PI * 24}`} transform={`rotate(-90)`} opacity={0.9}>
                <animate attributeName="opacity" values="0.5;0.95;0.5" dur="3s" repeatCount="indefinite" />
                <animate attributeName="stroke-dasharray" values={`${2 * Math.PI * 24 * 0.55} ${2 * Math.PI * 24};${2 * Math.PI * 24 * 0.7} ${2 * Math.PI * 24};${2 * Math.PI * 24 * 0.55} ${2 * Math.PI * 24}`} dur="3s" repeatCount="indefinite" />
              </circle>
              <circle r={17} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.1} opacity={0.9} />
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values={`0;${dir * 360}`}
                  keyTimes="0;1"
                  dur={`${2 + i * 0.35}s`}
                  repeatCount="indefinite"
                />
                <line x1={-13} y1={0} x2={13} y2={0} stroke="var(--mod-drones)" strokeWidth={1.8} strokeLinecap="round" opacity={0.85} />
                <line x1={0} y1={-13} x2={0} y2={13} stroke="var(--mod-drones)" strokeWidth={1.8} strokeLinecap="round" opacity={0.5} />
              </g>
            </g>
          ))}
        </g>
      </g>

      {/* direction glyphs pulse in counter-phase halves */}
      <Timed start={0} end={0.5} dur={DUR}>
        <ALbl x={96} y={236} size={13} fill="var(--net-amber)">
          CW / CCW
        </ALbl>
      </Timed>
      <Timed start={0.5} end={1} dur={DUR}>
        <ALbl x={330} y={236} size={13} fill="var(--net-amber)">
          M1·M3 — M2·M4
        </ALbl>
      </Timed>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
}

export const DR_QUAD_DYNAMICS_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "كوادكوبتر يحوم والمراوح تتعاكس" },
  en: { title: "A hovering quad with counter-rotating rotors" },
};

export function DrQuadDynamicsLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_QUAD_DYNAMICS_LOOP_LABELS.en : DR_QUAD_DYNAMICS_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrQuadDynamicsLoopBase labels={l} />;
}
