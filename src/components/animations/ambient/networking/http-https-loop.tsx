"use client";

/* ============================================================
   M43 — HTTP/HTTPS ambient loop (480×270, pure SMIL, 12s)
   The sealed envelope: a plain request dot leaves the browser,
   becomes scrambled INSIDE the TLS tunnel (a three-block byte
   glyph rides the middle segment), and lands plain at the
   server. The response returns the same way. Padlock pulses
   at the browser whenever traffic is on the wire.
   Causal windows: in 0.04–0.16 / scrambled 0.16–0.34 / arrive
   0.34–0.42 · return 0.54–0.66 / 0.66–0.84 / 0.84–0.92.
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

const BR = { x: 62, y: 135 };
const SRV = { x: 418, y: 135 };
const TUN = { x1: 170, x2: 310 };

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";

export function HttpHttpsLoop(_: AmbientSceneProps) {
  const lockPulse = pulseAnim(0.16, 0.02, 0.3, 0.9);
  return (
    <Amb title="الطلب يسافر مبهمًا داخل نفق TLS والقفل يضيء في شريط المتصفح">
      <AChip x={BR.x} y={44} label="https://" color={GREEN} fontSize={10.5} />
      <AChip x={SRV.x} y={44} label=":443" color={GREEN} fontSize={10.5} />

      {/* endpoints */}
      <circle cx={BR.x} cy={BR.y} r={10} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
      <circle cx={BR.x} cy={BR.y} r={3} fill={CYAN} />
      <ALbl x={BR.x} y={BR.y + 30} size={10.5} fill="var(--ink-2)">
        browser
      </ALbl>
      <circle cx={SRV.x} cy={SRV.y} r={10} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
      <circle cx={SRV.x} cy={SRV.y} r={3} fill={GREEN} />
      <ALbl x={SRV.x} y={SRV.y + 30} size={10.5} fill="var(--ink-2)">
        server
      </ALbl>

      {/* the wire + tunnel */}
      <line x1={BR.x + 12} y1={BR.y} x2={TUN.x1} y2={BR.y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.5} />
      <line x1={TUN.x2} y1={BR.y} x2={SRV.x - 12} y2={BR.y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.5} />
      <rect x={TUN.x1} y={BR.y - 30} width={TUN.x2 - TUN.x1} height={60} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} strokeDasharray="6 5" />
      <ALbl x={(TUN.x1 + TUN.x2) / 2} y={BR.y - 44} size={10.5} fill={VIOLET}>
        TLS
      </ALbl>
      {/* scrambled byte blocks inside the tunnel (static texture) */}
      {[
        [TUN.x1 + 16, BR.y - 12, 14], [TUN.x1 + 34, BR.y - 12, 9], [TUN.x1 + 47, BR.y - 12, 18],
        [TUN.x1 + 14, BR.y + 4, 11], [TUN.x1 + 29, BR.y + 4, 22], [TUN.x1 + 55, BR.y + 4, 13],
        [TUN.x1 + 20, BR.y + 20, 16], [TUN.x1 + 40, BR.y + 20, 8],
      ].map(([x, y, w], i) => (
        <rect key={i} x={x} y={y} width={w} height={7} rx={2} fill={i % 2 ? VIOLET : "var(--ink-3)"} opacity={0.5} />
      ))}

      {/* outbound: plain → scrambled → plain */}
      <PhaseDot path={`M ${BR.x + 12} ${BR.y} L ${TUN.x1} ${BR.y}`} start={0.04} travel={0.12} dur={DUR} color={CYAN} r={4} />
      <g>
        <rect x={-16} y={-5} width={9} height={9} rx={2} fill={VIOLET} />
        <rect x={-5} y={-5} width={13} height={9} rx={2} fill="var(--ink-2)" />
        <rect x={9} y={-5} width={7} height={9} rx={2} fill={VIOLET} />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${TUN.x1} ${BR.y} L ${TUN.x2} ${BR.y}`} begin="0s" keyPoints="0;0;1;1" keyTimes="0;0.16;0.34;1" calcMode="linear" />
      </g>
      <PhaseDot path={`M ${TUN.x2} ${BR.y} L ${SRV.x - 12} ${BR.y}`} start={0.34} travel={0.08} dur={DUR} color={CYAN} r={4} />

      {/* return: plain → scrambled → plain */}
      <PhaseDot path={`M ${SRV.x - 12} ${BR.y} L ${TUN.x2} ${BR.y}`} start={0.54} travel={0.12} dur={DUR} color={GREEN} r={4} />
      <g>
        <rect x={-15} y={-5} width={12} height={9} rx={2} fill={VIOLET} />
        <rect x={-2} y={-5} width={8} height={9} rx={2} fill="var(--ink-2)" />
        <rect x={7} y={-5} width={15} height={9} rx={2} fill={VIOLET} />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${TUN.x2} ${BR.y} L ${TUN.x1} ${BR.y}`} begin="0s" keyPoints="1;1;0;0" keyTimes="0;0.66;0.84;1" calcMode="linear" />
      </g>
      <PhaseDot path={`M ${TUN.x1} ${BR.y} L ${BR.x + 12} ${BR.y}`} start={0.84} travel={0.08} dur={DUR} color={GREEN} r={4} />

      {/* the padlock pulses while traffic flows */}
      <g>
        <rect x={BR.x - 7} y={200} width={14} height={12} rx={3} fill={GREEN} />
        <path d={`M ${BR.x - 4.5} 200 L ${BR.x - 4.5} 195 a 4.5 4.5 0 0 1 9 0 L ${BR.x + 4.5} 195 L ${BR.x + 4.5} 200`} fill="none" stroke={GREEN} strokeWidth={2.2} />
        <animate attributeName="opacity" values={lockPulse.values} keyTimes={lockPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </g>
      <ALbl x={BR.x} y={226} size={10} fill="var(--ink-2)">
        TLS 1.3
      </ALbl>
    </Amb>
  );
}

export const HTTP_HTTPS_LOOP_LABELS = {
  ar: "طلب HTTPS يسافر بايتات مبهمة داخل نفق TLS ذهابًا وإيابًا والقفل يضيء",
  en: "An HTTPS request travels as scrambled bytes through the TLS tunnel both ways while the padlock glows",
};
