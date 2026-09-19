"use client";

/* ============================================================
   M35 — packets ambient loop (480×270, pure SMIL, 12s)
   The packet convoy: five packets (header cap + payload body,
   one amber payload among cyan) ride a wire through a router
   node. The router sits EXACTLY on the path — placed at the
   cubic Bézier midpoint (0.125·(P0+3P1+3P2+P3), computed, not
   eyeballed) — and pulses once per packet crossing: packet i
   crosses the midpoint at global phase (0.5 + i/5) mod 1, so
   each glow pulse start equals its crossing phase (causal).
   The SEQ strip at the bottom numbers itself in, one by one.
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;
const COUNT = 5;

/* the wire: cubic from (30,150) to (450,140) */
const P0: [number, number] = [30, 150];
const P1: [number, number] = [150, 110];
const P2: [number, number] = [330, 190];
const P3: [number, number] = [450, 140];
const PATH_D = `M ${P0[0]} ${P0[1]} C ${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]} ${P3[0]} ${P3[1]}`;

/* exact cubic midpoint */
const MID: [number, number] = [
  0.125 * (P0[0] + 3 * P1[0] + 3 * P2[0] + P3[0]),
  0.125 * (P0[1] + 3 * P1[1] + 3 * P2[1] + P3[1]),
];

/* packet i (stagger begin = -(i·DUR/COUNT)) crosses midpoint when
   its own travel fraction = 0.5 → global phase (0.5 + i/COUNT) % 1 */
function crossingPhase(i: number): number {
  return (0.5 + i / COUNT) % 1;
}

export function PacketsLoop(_: AmbientSceneProps) {
  return (
    <Amb title="قافلة حزم تعبر موجِّهًا يضيء عند كل عبور">
      <AChip x={72} y={40} label="MTU 1500" color="var(--net-cyan)" fontSize={11.5} />
      <AChip x={392} y={40} label="SEQ" color="var(--net-violet)" fontSize={11.5} />

      {/* the wire */}
      <path d={PATH_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.35} />

      {/* the router — exactly on the path */}
      <circle cx={MID[0]} cy={MID[1]} r={12} fill="var(--card)" stroke="var(--mod-networking)" strokeWidth={2} />
      <circle cx={MID[0]} cy={MID[1]} r={3.6} fill="var(--mod-networking)" />
      {/* causal crossing pulses — one per packet */}
      {Array.from({ length: COUNT }).map((_, i) => {
        const glow = pulseAnim(crossingPhase(i), 0.02, 0.07, 0.9);
        return (
          <circle key={i} cx={MID[0]} cy={MID[1]} r={12} fill="none" stroke="var(--mod-networking)" strokeWidth={2.6}>
            <animate attributeName="opacity" values={glow.values} keyTimes={glow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        );
      })}

      {/* the convoy — header cap + payload body per packet */}
      {Array.from({ length: COUNT }).map((_, i) => {
        const begin = -(i * (DUR / COUNT));
        const capColor = "var(--mod-networking)";
        const bodyColor = i === 2 ? "var(--net-amber)" : "var(--net-cyan)";
        return (
          <g key={i}>
            <g>
              <rect x={-11} y={-9} width={22} height={5} rx={2} fill={capColor} />
              <rect x={-11} y={-3.5} width={22} height={12.5} rx={2.5} fill="var(--card)" stroke={bodyColor} strokeWidth={1.3} />
              <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={PATH_D} begin={`${begin}s`} rotate="auto" />
            </g>
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.06;.92;1" dur={`${DUR}s`} repeatCount="indefinite" begin={`${begin}s`} />
          </g>
        );
      })}

      {/* the SEQ strip — numbers itself in, one per fifth of the cycle */}
      {[1, 2, 3, 4, 5].map((n, i) => (
        <Timed key={n} start={i * 0.2} end={1} dur={DUR}>
          <rect x={128 + i * 52 - 14} y={222} width={28} height={24} rx={6} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.3} />
          <ALbl x={128 + i * 52} y={234} size={12.5} weight={700} fill="var(--net-violet)">
            {`${n}`}
          </ALbl>
        </Timed>
      ))}
    </Amb>
  );
}

export const PACKETS_LOOP_LABELS = {
  ar: "قافلة حزم بعناوين ورؤوس ملونة تعبر موجِّهًا يضيء عند كل عبور، وأرقام الترتيب تكتمل واحدًا بعد الآخر",
  en: "A convoy of headered packets crossing a router that flashes on each pass, while sequence numbers fill in one by one",
};
