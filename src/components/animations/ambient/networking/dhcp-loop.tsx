"use client";

/* ============================================================
   M37 — DHCP ambient loop (480×270, pure SMIL, 12s)
   The DORA cycle with strict causal chaining: each message
   departs exactly when the previous arrives.
     D 0.02–0.14  client → server (broadcast, violet)
     O 0.14–0.26  server → client (green)   [departs on D arrival]
     R 0.26–0.38  client → server (cyan)    [departs on O arrival]
     A 0.38–0.50  server → client (amber)   [departs on R arrival]
   Then the lease bar fills 0.54–0.92 and the official stamp
   pulses at 0.5. Cycle restarts — a new guest asks again.
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

const CLIENT = 70;
const SERVER = 410;

const MSGS = [
  { name: "D", y: 110, from: CLIENT, to: SERVER, start: 0.02, travel: 0.12, color: "var(--net-violet)" },
  { name: "O", y: 145, from: SERVER, to: CLIENT, start: 0.14, travel: 0.12, color: "var(--net-green)" },
  { name: "R", y: 180, from: CLIENT, to: SERVER, start: 0.26, travel: 0.12, color: "var(--net-cyan)" },
  { name: "A", y: 215, from: SERVER, to: CLIENT, start: 0.38, travel: 0.12, color: "var(--net-amber)" },
] as const;

export function DhcpLoop(_: AmbientSceneProps) {
  const stamp = pulseAnim(0.5, 0.03, 0.1, 0.9);
  return (
    <Amb title="دورة DORA: اكتشاف فعرض فطلب فإقرار، ثم يمتلئ شريط الإيجار">
      <AChip x={CLIENT} y={44} label="CLIENT" color="var(--net-violet)" fontSize={10.5} />
      <AChip x={SERVER} y={44} label="DHCP" color="var(--net-green)" fontSize={10.5} />

      {/* lifelines */}
      <line x1={CLIENT} y1={64} x2={CLIENT} y2={232} stroke="var(--ink-3)" strokeWidth={1.1} strokeDasharray="3 5" opacity={0.6} />
      <line x1={SERVER} y1={64} x2={SERVER} y2={232} stroke="var(--ink-3)" strokeWidth={1.1} strokeDasharray="3 5" opacity={0.6} />

      {/* the four messages — each departs exactly on the previous arrival */}
      {MSGS.map((m) => {
        const path = `M ${m.from} ${m.y} L ${m.to} ${m.y}`;
        return (
          <g key={m.name}>
            <line x1={Math.min(m.from, m.to)} y1={m.y} x2={Math.max(m.from, m.to)} y2={m.y} stroke={m.color} strokeWidth={1} opacity={0.22} />
            <PhaseDot path={path} start={m.start} travel={m.travel} dur={DUR} color={m.color} r={4.2} />
            <ALbl x={(m.from + m.to) / 2} y={m.y - 12} size={10.5} fill={m.color}>
              {m.name}
            </ALbl>
          </g>
        );
      })}

      {/* the lease bar fills after the ACK — Step 8: width now
          resets INSIDE an opacity window (fade in after cycle
          start, fade out before restart) so the 200→0 width
          reset never flashes at the seam */}
      <rect x={140} y={246} width={200} height={12} rx={6} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={0.8} />
      <rect x={140} y={246} width={200} height={12} rx={6} fill="var(--net-green)">
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.03;0.93;1" dur={`${DUR}s`} repeatCount="indefinite" />
        <animate attributeName="width" values="0;0;200;200" keyTimes="0;0.54;0.92;1" dur={`${DUR}s`} repeatCount="indefinite" />
      </rect>
      <ALbl x={360} y={252} size={10.5} fill="var(--ink-2)">
        24h
      </ALbl>

      {/* the official stamp pulses right after the ACK lands */}
      <circle cx={CLIENT} cy={232} r={7} fill="none" stroke="var(--net-amber)" strokeWidth={2}>
        <animate attributeName="opacity" values={stamp.values} keyTimes={stamp.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>
    </Amb>
  );
}

export const DHCP_LOOP_LABELS = {
  ar: "دورة DORA كاملة: رسائل D و O و R و A تتسلسل سببيًا بين العميل والخادم ثم يمتلئ شريط الإيجار",
  en: "A full DORA cycle: D, O, R and A chain causally between client and server, then the lease bar fills",
};
