"use client";

/* ============================================================
   M33 — ports ambient loop (480×270, pure SMIL, 12s)
   The port wall: four well-known doors (443/53/80/22) on a
   device wall. Packets depart the network node one at a time;
   each door flashes EXACTLY when its packet arrives (causal
   timing: glow pulse start = dot arrival phase).
   SMIL laws: windowed keyTimes span [0,1]; every transition
   carries its own repeat; fades ≈ 3% of cycle; explicit index.
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim } from "../shared";
import { Lbl } from "../../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

/* door geometry — explicit per index (no char math) */
const DOORS = [
  { port: "443", svc: "HTTPS", cy: 82, color: "var(--net-violet)", start: 0.03 },
  { port: "53", svc: "DNS", cy: 128, color: "var(--net-cyan)", start: 0.28 },
  { port: "80", svc: "HTTP", cy: 174, color: "var(--net-green)", start: 0.53 },
  { port: "22", svc: "SSH", cy: 220, color: "var(--net-amber)", start: 0.78 },
] as const;

const TRAVEL = 0.09;

export function PortsLoop(_: AmbientSceneProps) {
  return (
    <Amb title="حزم تصل إلى أبواب المنافذ فيضيء الباب المطابق">
      {/* the 16-bit range */}
      <AChip x={88} y={40} label="0–65535" color="var(--ink-3)" fontSize={11.5} />

      {/* the network origin */}
      <circle cx={58} cy={150} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <circle cx={58} cy={150} r={2.6} fill="var(--ink-2)" />
      <ALbl x={58} y={186} size={11} fill="var(--ink-2)">
        NET
      </ALbl>

      {/* the wall */}
      <rect x={330} y={52} width={132} height={200} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
      <ALbl x={396} y={34} size={11.5} fill="var(--ink-2)" weight={600}>
        PORTS
      </ALbl>

      {DOORS.map((d) => {
        const arrival = d.start + TRAVEL;
        /* glow begins exactly at packet arrival */
        const glow = pulseAnim(arrival, 0.02, 0.12, 0.85);
        const path = `M 70 150 C 170 ${d.cy < 150 ? d.cy - 18 : d.cy + 18} 250 ${d.cy < 150 ? d.cy - 6 : d.cy + 6} 336 ${d.cy}`;
        return (
          <g key={d.port}>
            {/* faint rail */}
            <path d={path} fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.22} />
            {/* the door */}
            <rect x={341} y={d.cy - 17} width={110} height={34} rx={6} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.2} />
            {/* Q3.8 — raw <text> → Lbl primitive (rich tspan children
                preserved verbatim; Lbl derives direction from string
                children and adds isolate only when Arabic is present) */}
            <Lbl x={396} y={d.cy} size={12} baseline="middle">
              <tspan fill={d.color} fontWeight={700}>
                {d.port}
              </tspan>
              <tspan fill="var(--ink-2)" fontSize={10.5}>
                {` ${d.svc}`}
              </tspan>
            </Lbl>
            {/* arrival flash — causal */}
            <rect x={341} y={d.cy - 17} width={110} height={34} rx={6} fill="none" stroke={d.color} strokeWidth={2.4}>
              <animate attributeName="opacity" values={glow.values} keyTimes={glow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            {/* the packet */}
            <PhaseDot path={path} start={d.start} travel={TRAVEL} dur={DUR} color={d.color} r={4} />
          </g>
        );
      })}
    </Amb>
  );
}

export const PORTS_LOOP_LABELS = {
  ar: "حزم تخرج من الشبكة وتصل إلى باب المنفذ المطابق فيضيء لحظة وصولها",
  en: "Packets leave the network and reach their matching port door, which flashes on arrival",
};
