"use client";

/* ============================================================
   DR-RADIO-LINK ambient loop (480×270, pure SMIL, 12s)
   The air-ground link: two antennas trading waves — commands
   climb, data descends — while the 2.4/5.8 GHz bands alternate.
   Named elements:
   - GroundMast: the ground antenna radiating upward
   - AirMast: the airborne antenna radiating downward
   - LinkWaves: the arcs traveling both directions
   - BandChips: 2.4 / 5.8 GHz alternating
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrRadioLinkLoopBase({ labels }: { labels: Record<string, string> }) {
  return (
    <Amb title={labels.title}>
      {/* AirMast — on the aircraft, pointing down */}
      <g transform="translate(240 46)">
        <g>
          {/* W3-B: bob 3.4s→3s — tiles the 12s loop (×4); values still open/close at 0 0 */}
          <animateTransform attributeName="transform" type="translate" values="0 0; 0 5; 0 0" keyTimes="0;0.5;1" dur="3s" repeatCount="indefinite" />
          <rect x={-30} y={-14} width={60} height={20} rx={6} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.6} />
          <ALbl x={0} y={-3.5} size={10.5} fill="var(--mod-drones-text)">
            {labels.air}
          </ALbl>
          <line x1={0} y1={6} x2={0} y2={22} stroke="var(--mod-drones)" strokeWidth={2.2} strokeLinecap="round" />
          <circle cy={24} r={3} fill="var(--mod-drones)" />
        </g>
      </g>

      {/* GroundMast — on the field, pointing up */}
      <g transform="translate(240 224)">
        <line x1={0} y1={0} x2={0} y2={-26} stroke="var(--net-violet)" strokeWidth={2.4} strokeLinecap="round" />
        <circle cy={-28} r={3.4} fill="var(--net-violet)" />
        <path d="M -22 8 L 22 8 L 14 0 L -14 0 Z" fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.6} />
        <ALbl x={0} y={18} size={10.5} fill="var(--net-violet)">
          {labels.ground}
        </ALbl>
      </g>

      {/* LinkWaves — arcs traveling in both directions.
          W3-B: the per-arc 1.8/2.2/2.6s blinks never tiled the 12s loop and
          left the 2.2s arc Δ0.6364 open at the wrap — replaced with one
          full-loop windowed pulse per arc (rest 0.2 = base opacity), starts
          spread evenly, anti-phased so down/up trade. */}
      {[0, 1, 2].map((i) => {
        const blink = pulseAnim(0.1 + i * 0.3, 0.04, 0.06, 0.9, 0.2);
        return (
          <path
            key={`down${i}`}
            d={`M ${206 - i * 12} 96 a 20 20 0 0 1 ${-18} 0`}
            fill="none"
            stroke="var(--net-cyan)"
            strokeWidth={1.8}
            opacity={0.2}
            transform={`translate(${18 + i * 6} 0)`}
          >
            <animate attributeName="opacity" values={blink.values} keyTimes={blink.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </path>
        );
      })}
      {[0, 1, 2].map((i) => {
        const blink = pulseAnim(0.25 + i * 0.3, 0.04, 0.06, 0.9, 0.2);
        return (
          <path
            key={`up${i}`}
            d={`M ${206 - i * 12} 176 a 20 20 0 0 0 ${-18} 0`}
            fill="none"
            stroke="var(--net-amber)"
            strokeWidth={1.8}
            opacity={0.2}
            transform={`translate(${18 + i * 6} 0)`}
          >
            <animate attributeName="opacity" values={blink.values} keyTimes={blink.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </path>
        );
      })}

      {/* the payloads riding the link: commands up, data down.
          W3-B: hops 2.6s→2.4s — tile the 12s loop (×5); base cx/cy pinned to
          the first keyframe per the seam law. */}
      <circle r={4} cx={150} cy={176} fill="var(--net-amber)">
        <animate attributeName="cy" values="176;96;176" keyTimes="0;0.5;1" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="cx" values="150;150;150" keyTimes="0;0.5;1" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle r={4} cx={330} cy={96} fill="var(--net-cyan)">
        <animate attributeName="cy" values="96;176;96" keyTimes="0;0.5;1" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="cx" values="330;330;330" keyTimes="0;0.5;1" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <ALbl x={108} y={140} size={10.5} fill="var(--net-amber)">
        {labels.cmd}
      </ALbl>
      <ALbl x={372} y={140} size={10.5} fill="var(--net-cyan)">
        {labels.data}
      </ALbl>

      {/* BandChips — the two bands alternating */}
      <AChip x={124} y={48} label="2.4 GHz" color="var(--net-violet)" fontSize={11} />
      <AChip x={356} y={48} label="5.8 GHz" color="var(--net-amber)" fontSize={11} />
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  air: string;
  ground: string;
  cmd: string;
  data: string;
}

export const DR_RADIO_LINK_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "موجات الراديو تتبادل بين الأرض والطائرة: أوامر تصعد وبيانات تهبط", air: "الطائرة", ground: "محطة الأرض", cmd: "أوامر", data: "بيانات" },
  en: { title: "Radio waves trade between ground and aircraft: commands climb, data descends", air: "aircraft", ground: "ground", cmd: "commands", data: "data" },
};

export function DrRadioLinkLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_RADIO_LINK_LOOP_LABELS.en : DR_RADIO_LINK_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrRadioLinkLoopBase labels={l} />;
}
