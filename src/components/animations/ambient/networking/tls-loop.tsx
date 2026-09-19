"use client";

/* ============================================================
   M44 — TLS ambient loop (480×270, pure SMIL, 12s)
   The 1-RTT handshake cycle with strict causality:
     ClientHello    0.02–0.12  client → server (cyan)
     ServerHello+   0.12–0.24  server → client (green)  [on CH arrival]
     Finished       0.24–0.34  client → server (violet) [on SH arrival]
     padlock pulse  0.36
     encrypted app data crosses both ways 0.42–0.9
     (block glyphs riding the wire via windowed animateMotion)
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

const CL = 70;
const SV = 410;

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";

export function TlsLoop(_: AmbientSceneProps) {
  const lock = pulseAnim(0.36, 0.02, 0.12, 0.95);
  return (
    <Amb title="مصافحة TLS 1.3 بجولة واحدة ثم بيانات مشفرة تعبر الطريق">
      <AChip x={CL} y={44} label="client" color={CYAN} fontSize={10.5} />
      <AChip x={SV} y={44} label="server" color={GREEN} fontSize={10.5} />

      {/* lifelines */}
      <line x1={CL} y1={64} x2={CL} y2={230} stroke="var(--ink-3)" strokeWidth={1.1} strokeDasharray="3 5" opacity={0.6} />
      <line x1={SV} y1={64} x2={SV} y2={230} stroke="var(--ink-3)" strokeWidth={1.1} strokeDasharray="3 5" opacity={0.6} />

      {/* handshake lanes with faint rails */}
      {[
        { y: 110, from: CL, to: SV, color: CYAN },
        { y: 150, from: SV, to: CL, color: GREEN },
        { y: 190, from: CL, to: SV, color: VIOLET },
      ].map((l) => (
        <line key={l.y} x1={Math.min(l.from, l.to)} y1={l.y} x2={Math.max(l.from, l.to)} y2={l.y} stroke={l.color} strokeWidth={1} opacity={0.2} />
      ))}

      {/* CH → SH+cert (departs on CH arrival) → Finished (departs on SH arrival) */}
      <PhaseDot path={`M ${CL} 110 L ${SV} 110`} start={0.02} travel={0.1} dur={DUR} color={CYAN} r={4.4} />
      <PhaseDot path={`M ${SV} 150 L ${CL} 150`} start={0.12} travel={0.12} dur={DUR} color={GREEN} r={4.4} />
      <PhaseDot path={`M ${CL} 190 L ${SV} 190`} start={0.24} travel={0.1} dur={DUR} color={VIOLET} r={4.4} />

      {/* message labels */}
      <ALbl x={240} y={96} size={10.5} fill={CYAN}>
        ClientHello
      </ALbl>
      <ALbl x={240} y={136} size={10.5} fill={GREEN}>
        ServerHello + Certificate
      </ALbl>
      <ALbl x={240} y={176} size={10.5} fill={VIOLET}>
        Finished
      </ALbl>

      {/* the padlock appears after the handshake */}
      <g>
        <rect x={230} y={214} width={12} height={10} rx={2.5} fill={GREEN} />
        <path d="M 232 214 L 232 210 a 4 4 0 0 1 8 0 L 240 210 L 240 214" fill="none" stroke={GREEN} strokeWidth={2} />
        <animate attributeName="opacity" values={lock.values} keyTimes={lock.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </g>
      <ALbl x={266} y={220} size={10.5} fill={GREEN}>
        1-RTT
      </ALbl>

      {/* encrypted application data crossing both ways */}
      <g>
        <rect x={-14} y={-4} width={8} height={8} rx={2} fill={VIOLET} />
        <rect x={-4} y={-4} width={12} height={8} rx={2} fill="var(--ink-2)" />
        <rect x={10} y={-4} width={6} height={8} rx={2} fill={VIOLET} />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${CL + 14} 228 L ${SV - 14} 228`} begin="0s" keyPoints="0;0;1;1" keyTimes="0;0.42;0.66;1" calcMode="linear" />
      </g>
      <g>
        <rect x={-12} y={-4} width={10} height={8} rx={2} fill={VIOLET} />
        <rect x={0} y={-4} width={7} height={8} rx={2} fill="var(--ink-2)" />
        <rect x={9} y={-4} width={13} height={8} rx={2} fill={VIOLET} />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${SV - 14} 228 L ${CL + 14} 228`} begin="0s" keyPoints="1;1;0;0" keyTimes="0;0.42;0.66;1" calcMode="linear" />
      </g>
    </Amb>
  );
}

export const TLS_LOOP_LABELS = {
  ar: "مصافحة TLS 1.3: ClientHello ثم ServerHello والشهادة ثم Finished — وبعدها البيانات المشفرة تعبر في الاتجاهين",
  en: "The TLS 1.3 handshake: ClientHello, ServerHello with certificate, Finished — then encrypted data crosses both ways",
};
