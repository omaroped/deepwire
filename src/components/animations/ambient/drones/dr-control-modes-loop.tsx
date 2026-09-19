"use client";

/* ============================================================
   DR-CONTROL-MODES ambient loop (480×270, pure SMIL, 12s)
   SourceCycle — three command sources take turns commanding
   one aircraft, a third of the cycle each: the RC sticks, the
   ground station, the code board. While a source is lit, its
   arrow reaches the quad and the rotors pulse in its color.
   Named elements:
   - SourceRow: RC / GCS / CODE chips lighting in thirds
   - CommandArrows: each arrow appears only in its third
   - CycleQuad: the aircraft, rotors always spinning, halo
     pulsing with whichever source holds the command
   ============================================================ */

import React from "react";
import { Amb, ALbl, Timed, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrControlModesLoopBase({ labels }: { labels: Record<string, string> }) {
  const sources = [
    { name: "RC", x: 90, y: 85, color: "var(--net-amber)", arrow: "M 122 92 L 210 148" },
    { name: "GCS", x: 240, y: 50, color: "var(--net-cyan)", arrow: "M 240 64 L 240 128" },
    { name: "CODE", x: 390, y: 85, color: "var(--net-violet)", arrow: "M 358 92 L 270 148" },
  ];
  const arm = 34;
  const rotors: Array<[number, number, number]> = [
    [240 - arm, 175 - arm, -1],
    [240 + arm, 175 - arm, 1],
    [240 + arm, 175 + arm, -1],
    [240 - arm, 175 + arm, 1],
  ];
  return (
    <Amb title={labels.title}>
      {/* SourceRow — each source lights for its third */}
      {sources.map((s, i) => {
        const pulse = pulseAnim(i / 3, 0.02, 0.27, 0.55, 0.1);
        return (
          <g key={s.name}>
            <rect x={s.x - 32} y={s.y - 12} width={64} height={24} rx={12} fill={s.color}>
              <animate attributeName="opacity" values={pulse.values} keyTimes={pulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            <rect x={s.x - 32} y={s.y - 12} width={64} height={24} rx={12} fill="var(--card)" stroke={s.color} strokeWidth={1.4} />
            <ALbl x={s.x} y={s.y} size={12} fill={s.color}>
              {s.name}
            </ALbl>
          </g>
        );
      })}

      {/* CommandArrows — visible only inside their thirds */}
      {sources.map((s, i) => (
        <Timed key={`a-${s.name}`} start={i / 3 + 0.02} end={(i + 1) / 3} dur={DUR}>
          <path d={s.arrow} fill="none" stroke={s.color} strokeWidth={2} strokeLinecap="round" />
          <circle r={3} fill={s.color}>
            <animateMotion dur={`${DUR / 3}s`} repeatCount="indefinite" path={s.arrow} />
          </circle>
        </Timed>
      ))}

      {/* CycleQuad — rotors always spin; the halo follows the active source */}
      <g>
        {rotors.map(([x, y], i) => (
          <line key={`arm-${i}`} x1={240} y1={175} x2={x} y2={y} stroke="var(--mod-drones)" strokeWidth={2.6} strokeLinecap="round" opacity={0.5} />
        ))}
        <rect x={228} y={163} width={24} height={24} rx={6} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.6} />
        <path d="M 240 152 l 5 7 h -10 Z" fill="var(--mod-drones)" opacity={0.85} />
        {rotors.map(([x, y, dir], i) => (
          <g key={`r-${i}`} transform={`translate(${x} ${y})`}>
            <circle r={11} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.1} />
            <g>
              <animateTransform attributeName="transform" type="rotate" values={`0;${dir * 360}`} keyTimes="0;1" dur={`${1.2 + i * 0.2}s`} repeatCount="indefinite" />
              <line x1={-8} y1={0} x2={8} y2={0} stroke="var(--mod-drones)" strokeWidth={1.8} strokeLinecap="round" opacity={0.85} />
              <line x1={0} y1={-8} x2={0} y2={8} stroke="var(--mod-drones)" strokeWidth={1.8} strokeLinecap="round" opacity={0.5} />
            </g>
          </g>
        ))}
      </g>
      {sources.map((s, i) => {
        const pulse = pulseAnim(i / 3, 0.02, 0.27, 0.5, 0);
        return (
          <circle key={`h-${s.name}`} cx={240} cy={175} r={46} fill="none" stroke={s.color} strokeWidth={2}>
            <animate attributeName="opacity" values={pulse.values} keyTimes={pulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        );
      })}
    </Amb>
  );
}

interface LoopLabels {
  title: string;
}

export const DR_CONTROL_MODES_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "ثلاثة مصادر أوامر تتعاقب على الطائرة نفسها: الريموت والمحطة وكرت الأكواد" },
  en: { title: "Three command sources take turns over one aircraft: remote, station, and code board" },
};

export function DrControlModesLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_CONTROL_MODES_LOOP_LABELS.en : DR_CONTROL_MODES_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrControlModesLoopBase labels={l} />;
}
