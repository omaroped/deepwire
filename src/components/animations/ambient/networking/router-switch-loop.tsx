"use client";

/* ============================================================
   M40 — Router vs Switch ambient loop (480×270, pure SMIL, 12s)
   Two phases, causally timed:
   Phase A (0–0.5): UNICAST — a frame dot rides device2 →
   switch → device3; only device3's ring pulses at arrival.
   Phase B (0.5–1): BROADCAST — a dot reaches the switch, then
   THREE dots fan out to every device in the SAME window while
   a fourth dot toward the router DIES at the fence (a cross
   pulse — broadcast never crosses).
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim, Timed } from "../shared";
import { Device } from "../../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

const SW = { x: 150, y: 140 };
const DEVS = [
  { x: 56, y: 66 },
  { x: 56, y: 140 },
  { x: 56, y: 214 },
];
const ROUTER = { x: 330, y: 140 };
const FENCE_X = 258;

const CYAN = "var(--net-cyan)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";

export function RouterSwitchLoop(_: AmbientSceneProps) {
  /* unicast arrival at device3: departs switch 0.2, arrives 0.34 */
  const uniGlow = pulseAnim(0.34, 0.02, 0.09, 0.85);
  /* broadcast fan: dots depart switch 0.62, arrive 0.76 */
  const bcGlow = pulseAnim(0.76, 0.02, 0.1, 0.8);
  const fencePulse = pulseAnim(0.7, 0.02, 0.08, 0.9);
  return (
    <Amb title="إطار موجَّه يضيء جهازًا واحدًا، ثم بثّ يغرق الجميع ويتوقف عند سياج الموجِّه">
      {/* wires: devices ↔ switch */}
      {DEVS.map((d, i) => (
        <line key={i} x1={d.x + 16} y1={d.y} x2={SW.x - 26} y2={SW.y - 14 + i * 14} stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.45} />
      ))}
      {/* switch → router */}
      <line x1={SW.x + 26} y1={SW.y} x2={ROUTER.x - 32} y2={ROUTER.y} stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.45} />

      {/* nodes */}
      {DEVS.map((d, i) => (
        <g key={`n-${i}`}>
          <circle cx={d.x} cy={d.y} r={9} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
          <circle cx={d.x} cy={d.y} r={2.6} fill="var(--ink-2)" />
        </g>
      ))}
      <Device x={SW.x} y={SW.y} kind="switch" color="var(--mod-networking)" scale={1.05} />
      <Device x={ROUTER.x} y={ROUTER.y} kind="router" color={AMBER} scale={1.05} />
      <Device x={444} y={140} kind="cloud" color="var(--ink-2)" scale={0.85} />
      <line x1={ROUTER.x + 32} y1={ROUTER.y} x2={416} y2={140} stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.45} />

      {/* the fence */}
      <line x1={FENCE_X} y1={66} x2={FENCE_X} y2={214} stroke={AMBER} strokeWidth={1.8} strokeDasharray="6 5" opacity={0.85} />
      <ALbl x={FENCE_X} y={44} size={12} fill={AMBER}>
        L3
      </ALbl>

      {/* ---- Phase A: unicast ---- */}
      <Timed start={0} end={0.48} dur={DUR}>
        <AChip x={196} y={44} label="L2 · MAC" color={CYAN} fontSize={12} />
      </Timed>
      <PhaseDot path={`M ${DEVS[1].x + 10} ${DEVS[1].y} L ${SW.x - 28} ${SW.y}`} start={0.06} travel={0.14} dur={DUR} color={CYAN} r={4} />
      <PhaseDot path={`M ${SW.x + 28} ${SW.y} L ${DEVS[2].x + 12} ${DEVS[2].y}`} start={0.2} travel={0.14} dur={DUR} color={CYAN} r={4} />
      <circle cx={DEVS[2].x} cy={DEVS[2].y} r={15} fill="none" stroke={CYAN} strokeWidth={2}>
        <animate attributeName="opacity" values={uniGlow.values} keyTimes={uniGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>

      {/* ---- Phase B: broadcast ---- */}
      <Timed start={0.5} end={1} dur={DUR}>
        <AChip x={196} y={44} label="BROADCAST" color={DANGER} fontSize={12} />
      </Timed>
      <PhaseDot path={`M ${DEVS[0].x + 10} ${DEVS[0].y} L ${SW.x - 28} ${SW.y - 14}`} start={0.54} travel={0.08} dur={DUR} color={DANGER} r={4} />
      {/* the fan: three dots depart together at 0.62 */}
      {DEVS.map((d, i) => (
        <PhaseDot
          key={`fan-${i}`}
          path={`M ${SW.x - 28} ${SW.y - 14 + i * 14} L ${d.x + 12} ${d.y}`}
          start={0.62}
          travel={0.14}
          dur={DUR}
          color={DANGER}
          r={3.6}
        />
      ))}
      {DEVS.map((d, i) => (
        <circle key={`g-${i}`} cx={d.x} cy={d.y} r={15} fill="none" stroke={DANGER} strokeWidth={2}>
          <animate attributeName="opacity" values={bcGlow.values} keyTimes={bcGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* the fourth dot dies at the fence */}
      <PhaseDot path={`M ${SW.x + 28} ${SW.y} L ${FENCE_X - 8} ${SW.y}`} start={0.62} travel={0.1} dur={DUR} color={DANGER} r={3.6} />
      <g>
        <line x1={FENCE_X - 4} y1={SW.y - 8} x2={FENCE_X + 4} y2={SW.y + 8} stroke={DANGER} strokeWidth={2.4} strokeLinecap="round">
          <animate attributeName="opacity" values={fencePulse.values} keyTimes={fencePulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </line>
        <line x1={FENCE_X + 4} y1={SW.y - 8} x2={FENCE_X - 4} y2={SW.y + 8} stroke={DANGER} strokeWidth={2.4} strokeLinecap="round">
          <animate attributeName="opacity" values={fencePulse.values} keyTimes={fencePulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </line>
      </g>
    </Amb>
  );
}

export const ROUTER_SWITCH_LOOP_LABELS = {
  ar: "إطار موجَّه يضيء منفذًا واحدًا، ثم رسالة بث تغرق كل المنافذ وترتد عند سياج الموجِّه",
  en: "A unicast frame lights one port; then a broadcast floods every port and dies at the router's fence",
};
