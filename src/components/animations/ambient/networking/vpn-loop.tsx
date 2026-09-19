"use client";

/* ============================================================
   M75 — VPN ambient loop (480×270, pure SMIL, 12s)
   The wrapping conveyor: a plain dot leaves the laptop, gets
   WRAPPED at the tunnel entrance (the wrapped glyph — outer
   header + inner packet — rides the tunnel), is unwrapped at
   the company gateway, and the inner dot continues to the
   server. The reply mirrors the whole journey. The snoop eye
   below the tunnel pulses at every crossing — and sees only
   the wrapped glyph (causal: eye pulse starts when the wrapped
   glyph enters its line of sight).
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

const LT = { x: 56, y: 130 };
const GW = { x: 420, y: 130 };
const TUN = { x1: 150, x2: 330 };

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

export function VpnLoop(_: AmbientSceneProps) {
  /* the snoop pulses while the wrapped glyph is inside the tunnel (0.12–0.34) */
  const snoop = pulseAnim(0.12, 0.02, 0.2, 0.8);
  return (
    <Amb title="حزمة تُغلَّف عند مدخل النفق وتعبر مبهمة ثم تُفتح عند بوابة الشركة">
      <AChip x={LT.x} y={44} label="café" color={CYAN} fontSize={10} />
      <AChip x={GW.x} y={44} label="company" color={GREEN} fontSize={10} />

      {/* endpoints */}
      <circle cx={LT.x} cy={LT.y} r={9} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
      <circle cx={LT.x} cy={LT.y} r={2.8} fill={CYAN} />
      <circle cx={GW.x} cy={GW.y} r={9} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
      <circle cx={GW.x} cy={GW.y} r={2.8} fill={GREEN} />

      {/* plain wires + the tunnel */}
      <line x1={LT.x + 12} y1={LT.y} x2={TUN.x1} y2={LT.y} stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.45} />
      <line x1={TUN.x2} y1={LT.y} x2={GW.x - 12} y2={LT.y} stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.45} />
      <rect x={TUN.x1} y={LT.y - 26} width={TUN.x2 - TUN.x1} height={52} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} strokeDasharray="6 5" />
      <ALbl x={(TUN.x1 + TUN.x2) / 2} y={LT.y - 40} size={10.5} fill={VIOLET}>
        VPN
      </ALbl>
      {/* tunnel stripes */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={TUN.x1 + 12 + i * 29} y={LT.y - 16} width={17} height={32} rx={4} fill={VIOLET} opacity={0.22} />
      ))}

      {/* outbound: plain → wrapped through the tunnel → plain to the gateway */}
      <PhaseDot path={`M ${LT.x + 12} ${LT.y} L ${TUN.x1} ${LT.y}`} start={0.04} travel={0.08} dur={DUR} color={CYAN} r={4} />
      <g>
        <rect x={-26} y={-12} width={52} height={24} rx={5} fill="var(--card)" stroke={VIOLET} strokeWidth={1.6} />
        <rect x={-26} y={-12} width={52} height={7} rx={3} fill={VIOLET} opacity={0.85} />
        <rect x={-14} y={0} width={28} height={9} rx={2} fill="var(--panel)" stroke={CYAN} strokeWidth={1} />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${TUN.x1} ${LT.y} L ${TUN.x2} ${LT.y}`} begin="0s" keyPoints="0;0;1;1" keyTimes="0;0.12;0.34;1" calcMode="linear" />
      </g>
      <PhaseDot path={`M ${TUN.x2} ${LT.y} L ${GW.x - 12} ${LT.y}`} start={0.34} travel={0.08} dur={DUR} color={CYAN} r={4} />

      {/* the snoop eye below the tunnel — pulses while wrapped traffic crosses */}
      <g>
        <path d={`M ${230 - 16} 216 a 16 10 0 1 0 32 0 a 16 10 0 1 0 -32 0`} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <circle cx={238} cy={216} r={6} fill="var(--panel)" stroke={DANGER} strokeWidth={1.4} />
        <circle cx={238} cy={216} r={2.4} fill={DANGER} />
        <animate attributeName="opacity" values={snoop.values} keyTimes={snoop.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </g>
      <ALbl x={296} y={216} size={10} fill="var(--ink-2)">
        ????
      </ALbl>

      {/* the reply mirrors the journey (wrapped in the tunnel) */}
      <PhaseDot path={`M ${GW.x - 12} ${LT.y} L ${TUN.x2} ${LT.y}`} start={0.54} travel={0.08} dur={DUR} color={GREEN} r={4} />
      <g>
        <rect x={-24} y={-11} width={48} height={22} rx={5} fill="var(--card)" stroke={VIOLET} strokeWidth={1.6} />
        <rect x={-24} y={-11} width={48} height={6} rx={3} fill={VIOLET} opacity={0.85} />
        <rect x={-13} y={0} width={26} height={8} rx={2} fill="var(--panel)" stroke={GREEN} strokeWidth={1} />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${TUN.x2} ${LT.y} L ${TUN.x1} ${LT.y}`} begin="0s" keyPoints="1;1;0;0" keyTimes="0;0.64;0.84;1" calcMode="linear" />
      </g>
      <PhaseDot path={`M ${TUN.x1} ${LT.y} L ${LT.x + 12} ${LT.y}`} start={0.84} travel={0.08} dur={DUR} color={GREEN} r={4} />
    </Amb>
  );
}

export const VPN_LOOP_LABELS = {
  ar: "الحزمة تُغلَّف عند مدخل نفق VPN وتعبر مبهمة ثم تُفتح عند البوابة، والرد يعود بالطريقة نفسها",
  en: "The packet wraps at the tunnel entrance, crosses scrambled, unwraps at the gateway — and the reply mirrors it",
};
