"use client";

/* ============================================================
   Tcp-udp ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): two siblings, one contrast — Phase A
   shows TCP's three-way handshake with causal truth (SYN departs,
   SYN-ACK departs exactly on its arrival, ACK completes), Phase B
   shows UDP streaming fast and free with no handshake and one lost
   datagram. The contrast IS the lesson: connection vs connectionless.
   Every SMIL string and every geometric constant is computed in
   tcp-udp-loop-samples.ts (the accepted D12/D16-nat pattern) — this
   file renders by reference.

   SEAM (L4): both phase windows are Timed (rest at 0 on BOTH cycle
   ends); every UDP pulse is a 0.10-span window strictly inside
   (0,1) — the old 1.05-unit spans crossed the wrap. No
   animateTransform anywhere.

   FILL (L2): the composed scene spans 340 px = 70.8 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 13 u label
   RENDERs ≈ 13 px at 390 — ≥ 12 px (ORDERS 12:05; the handshake
   packets render 17 px, was 5.7 px).

   LANG (Law 1): the title routes through TCP_UDP_LOOP_TEXTS[lang].
   SYN / SYN-ACK / ACK / TCP / UDP stay Latin protocol tokens (R6).
   ============================================================ */

import React from "react";
export { TCP_UDP_LOOP_LABELS } from "./tcp-udp-loop-texts";
import { Amb, ALbl, AChip, Timed, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { TCP_UDP_LOOP_LABELS, TCP_UDP_LOOP_TEXTS } from "./tcp-udp-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  CX, SX, LIFELINE, PHASE_A, PHASE_B, HANDSHAKE,
  UDP_ROWS, udpPulseStart, LOSS_END_X, LOSS_X,
  PULSE_RISE, PULSE_HOLD, PULSE_FALL, PACKET_R,
} from "./tcp-udp-loop-samples";

const ROW_COLOR: Record<string, string> = {
  amber: "var(--net-amber)",
  danger: "var(--danger)",
};
const HANDSHAKE_CHIP: Record<number, { label: string; color: string }> = {
  0: { label: "SYN", color: "var(--net-green)" },
  1: { label: "SYN-ACK", color: "var(--net-cyan)" },
  2: { label: "ACK", color: "var(--net-violet)" },
};

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: one handshake phase plus one stream phase — inside
   the §6 20–40 s rhythm. */
export const DUR = 24;

export function TcpUdpLoop({ lang }: AmbientSceneProps) {
  const L = TCP_UDP_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8.5 px — scale ×1.42 so it RENDERs ≥ 12 px at
     390 (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  return (
    <Amb title={L.t1}>
      {/* lifelines */}
      <line x1={CX} y1={LIFELINE.top} x2={CX} y2={LIFELINE.bottom} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" />
      <line x1={SX} y1={LIFELINE.top} x2={SX} y2={LIFELINE.bottom} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" />
      <ALbl x={CX} y={48} size={fs(13)} fill="var(--ink-2)">
        TCP
      </ALbl>

      {/* ---- Phase A: handshake (0 → 0.5) ---- */}
      <Timed start={PHASE_A.start} end={PHASE_A.end} dur={DUR}>
        {HANDSHAKE.map((leg, i) => (
          <g key={i}>
            <AChip x={(CX + SX) / 2} y={leg.chipY} label={HANDSHAKE_CHIP[i].label} color={HANDSHAKE_CHIP[i].color} fontSize={fs(13)} />
            <PhaseDot path={leg.path} start={leg.start} travel={leg.travel} dur={DUR} color={HANDSHAKE_CHIP[i].color} r={PACKET_R} />
          </g>
        ))}
      </Timed>

      {/* ---- Phase B: UDP stream (0.5 → 1) ---- */}
      <Timed start={PHASE_B.start} end={PHASE_B.end} dur={DUR}>
        <ALbl x={SX} y={48} size={fs(13)} fill="var(--net-amber)">
          UDP
        </ALbl>
        {UDP_ROWS.map((row, i) => {
          /* lawful windowed pulse — strictly inside (0,1) */
          const pulse = pulseAnim(udpPulseStart(i), PULSE_RISE, PULSE_HOLD, PULSE_FALL);
          return (
            <g key={i}>
              <line x1={CX + 10} y1={row.y} x2={row.lost ? LOSS_END_X : SX - 8} y2={row.y - 6} stroke={ROW_COLOR[row.color]} strokeWidth={3} opacity={0.85}>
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
        <ALbl x={LOSS_X} y={158} size={fs(13)} fill="var(--danger)">
          ✗
        </ALbl>
      </Timed>
    </Amb>
  );
}
