"use client";

/* ============================================================
   M41 — tcp-udp ambient loop (480×270, pure SMIL, 12s)
   Phase A (0–0.5): the TCP three-way handshake with causal
   truth — SYN departs, SYN-ACK departs exactly on arrival,
   ACK completes, then data flows.
   Phase B (0.5–1): UDP datagrams stream fast and free.
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;
const CX = 130;
const SX = 350;

const SYN_PATH = `M ${CX} 200 L ${SX} 150`;
const SYNACK_PATH = `M ${SX} 150 L ${CX} 120`;
const ACK_PATH = `M ${CX} 120 L ${SX} 90`;

export function TcpUdpLoop(_: AmbientSceneProps) {
  return (
    <Amb title="مصافحة TCP تتناوب مع تدفق UDP">
      {/* lifelines */}
      <line x1={CX} y1={60} x2={CX} y2={240} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" />
      <line x1={SX} y1={60} x2={SX} y2={240} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" />
      <ALbl x={CX} y={48} size={13} fill="var(--ink-2)">
        TCP
      </ALbl>

      {/* ---- Phase A: handshake (0 → 0.5) ---- */}
      <Timed start={0} end={0.5} dur={DUR}>
        <AChip x={(CX + SX) / 2} y={186} label="SYN" color="var(--net-green)" fontSize={13} />
        <PhaseDot path={SYN_PATH} start={0.02} travel={0.12} dur={DUR} color="var(--net-green)" r={4} />
        {/* SYN-ACK departs exactly when SYN arrives (start = 0.14) */}
        <AChip x={(CX + SX) / 2} y={138} label="SYN-ACK" color="var(--net-cyan)" fontSize={13} />
        <PhaseDot path={SYNACK_PATH} start={0.14} travel={0.12} dur={DUR} color="var(--net-cyan)" r={4} />
        {/* ACK departs exactly when SYN-ACK arrives */}
        <AChip x={(CX + SX) / 2} y={100} label="ACK" color="var(--net-violet)" fontSize={13} />
        <PhaseDot path={ACK_PATH} start={0.26} travel={0.12} dur={DUR} color="var(--net-violet)" r={4} />
      </Timed>

      {/* ---- Phase B: UDP stream (0.5 → 1) ---- */}
      <Timed start={0.5} end={1} dur={DUR}>
        <ALbl x={SX} y={48} size={13} fill="var(--net-amber)">
          UDP
        </ALbl>
        {[
          { y: 210, c: "var(--net-amber)" },
          { y: 190, c: "var(--net-amber)" },
          { y: 170, c: "var(--danger)" },
          { y: 150, c: "var(--net-amber)" },
          { y: 130, c: "var(--net-amber)" },
        ].map((row, i) => {
          /* M15: lawful windowed pulse — keyTimes span [0,1], first 0, last 1 */
          const pulse = pulseAnim(0.52 + i * 0.06, 0.06, 0.14, 0.85);
          return (
            <g key={i}>
              <line x1={CX + 10} y1={row.y} x2={row.c === "var(--danger)" ? 250 : SX - 8} y2={row.y - 6} stroke={row.c} strokeWidth={1.8} opacity={0.85}>
                <animate
                  attributeName="opacity"
                  values={pulse.values}
                  keyTimes={pulse.keyTimes}
                  dur={`${DUR}s`}
                  repeatCount="indefinite"
                />
              </line>
            </g>
          );
        })}
        {/* lost datagram marker */}
        <ALbl x={288} y={158} size={12} fill="var(--danger)">
          ✗
        </ALbl>
      </Timed>
    </Amb>
  );
}

export const TCP_UDP_LOOP_LABELS = {
  ar: "المصافحة الثلاثية SYN و SYN-ACK و ACK ثم تيار حزم UDP السريع",
  en: "The SYN, SYN-ACK, ACK handshake alternating with a fast UDP stream",
};
