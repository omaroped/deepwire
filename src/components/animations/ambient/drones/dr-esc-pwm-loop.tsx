"use client";

/* ============================================================
   DR-ESC-PWM ambient loop (480×270, pure SMIL, 12s)
   Named elements (semantic-motion law):
   - PulseTrace: the PWM square wave with a breathing duty
   - SpinRotor: the motor whose spin follows the same rhythm
   - EscChip: the controller mediating between them
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

/* square-wave path with a given duty — pure geometry */
function wave(x: number, y: number, w: number, h: number, cycles: number, duty: number): string {
  const period = w / cycles;
  const dHigh = period * duty;
  let d = `M ${x} ${y}`;
  for (let i = 0; i < cycles; i++) {
    const px = x + i * period;
    d += ` L ${px} ${y} L ${px} ${y - h} L ${px + dHigh} ${y - h} L ${px + dHigh} ${y}`;
  }
  d += ` L ${x + w} ${y}`;
  return d;
}

function DrEscPwmLoopBase({ labels }: { labels: Record<string, string> }) {
  return (
    <Amb title={labels.title}>
      {/* EscChip — the mediator */}
      <AChip x={240} y={36} label="ESC → PWM" color="var(--net-amber)" fontSize={13} />

      {/* PulseTrace — duty breathes between 25% and 75% */}
      <g>
        <path d={wave(80, 200, 320, 54, 5, 0.25)} fill="none" stroke="var(--net-amber)" strokeWidth={2} opacity={0.9}>
          <animate attributeName="d" values={`${wave(80, 200, 320, 54, 5, 0.25)};${wave(80, 200, 320, 54, 5, 0.75)};${wave(80, 200, 320, 54, 5, 0.25)}`} dur={`${DUR}s`} repeatCount="indefinite" />
        </path>
        <line x1={72} y1={200} x2={408} y2={200} stroke="var(--ink-3)" strokeWidth={1} opacity={0.6} />
      </g>

      {/* SpinRotor — spins up and down with the same rhythm */}
      <g transform="translate(240 108)">
        <circle r={30} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.6} />
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0;1440;2880;4320;5760;7200;8640" keyTimes="0;0.2;0.4;0.5;0.6;0.8;1" dur={`${DUR}s`} repeatCount="indefinite" />
          <line x1={-22} y1={0} x2={22} y2={0} stroke="var(--mod-drones)" strokeWidth={2.4} strokeLinecap="round" opacity={0.85} />
          <line x1={0} y1={-22} x2={0} y2={22} stroke="var(--mod-drones)" strokeWidth={2.4} strokeLinecap="round" opacity={0.5} />
        </g>
        <circle r={5} fill="var(--mod-drones)" />
      </g>

      {/* duty readouts alternate with the phase */}
      <Timed start={0} end={0.5} dur={DUR}>
        <ALbl x={96} y={240} size={13} fill="var(--net-amber)">
          DUTY 25%
        </ALbl>
      </Timed>
      <Timed start={0.5} end={1} dur={DUR}>
        <ALbl x={330} y={240} size={13} fill="var(--net-amber)">
          DUTY 75%
        </ALbl>
      </Timed>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
}

export const DR_ESC_PWM_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "نبضة PWM يتمدد عرضها فيدور المحرك أسرع" },
  en: { title: "A PWM pulse widening as the motor spins faster" },
};

export function DrEscPwmLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_ESC_PWM_LOOP_LABELS.en : DR_ESC_PWM_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrEscPwmLoopBase labels={l} />;
}
