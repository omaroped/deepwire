"use client";

/* ============================================================
   DHCP ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): the DORA cycle with strict causal
   chaining — each message departs exactly when the previous one
   arrives (Discover, Offer, Request, Acknowledge, their REAL
   directions), then the lease bar fills and the official stamp
   pulses at the ACK's arrival. Cycle restarts — a new guest asks
   again. Every SMIL string and every geometric constant is computed
   in dhcp-loop-samples.ts (the accepted D12/D16-nat pattern) — this
   file renders by reference.

   SEAM (L4): every PhaseDot rides the kit's own window law; the
   stamp is a 0.10-span pulse strictly inside (0,1) — the old
   1.03-unit span crossed the wrap and jumped at the seam; the lease
   bar's opacity rests at 0 on BOTH cycle ends, so its width reset
   (200→0) is never visible. No animateTransform anywhere.

   FILL (L2): the conversation spans 340 px = 70.8 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 12 u label
   RENDERs ≈ 12 px at 390 — ≥ 11 px (the nat/D4l law).

   LANG (Law 1): strings route through DHCP_LOOP_TEXTS[lang] — the
   loop rendered an Arabic title and English chips in BOTH languages.
   "DHCP" and the DORA letters stay Latin protocol tokens (R6).
   ============================================================ */

import React from "react";
export { DHCP_LOOP_LABELS } from "./dhcp-loop-texts";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { DHCP_LOOP_LABELS, DHCP_LOOP_TEXTS } from "./dhcp-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  CLIENT_X, SERVER_X, MSGS, arrivalOf,
  LEASE_BAR, LEASE_OP, LEASE_WIDTH, LEASE_LABEL_POS,
  STAMP_AT, PULSE_RISE, PULSE_HOLD, PULSE_FALL, STAMP_POS,
} from "./dhcp-loop-samples";

const MSG_COLOR: Record<string, string> = {
  violet: "var(--net-violet)",
  green: "var(--net-green)",
  cyan: "var(--net-cyan)",
  amber: "var(--net-amber)",
};

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: one causal DORA chain plus the lease fill — inside
   the §6 20–40 s rhythm. */
export const DUR = 24;

export function DhcpLoop({ lang }: AmbientSceneProps) {
  const L = DHCP_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8.5 px — scale ×1.42 so it RENDERs ≥ 12 px at
     390 (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);
  const stamp = pulseAnim(STAMP_AT, PULSE_RISE, PULSE_HOLD, PULSE_FALL);

  return (
    <Amb title={L.t1}>
      <AChip x={CLIENT_X} y={44} label={L.client} color="var(--net-violet)" fontSize={fs(12)} />
      <AChip x={SERVER_X} y={44} label={L.server} color="var(--net-green)" fontSize={fs(12)} />

      {/* lifelines */}
      <line x1={CLIENT_X} y1={64} x2={CLIENT_X} y2={232} stroke="var(--ink-3)" strokeWidth={1.1} strokeDasharray="3 5" opacity={0.6} />
      <line x1={SERVER_X} y1={64} x2={SERVER_X} y2={232} stroke="var(--ink-3)" strokeWidth={1.1} strokeDasharray="3 5" opacity={0.6} />

      {/* the four messages — each departs exactly on the previous arrival */}
      {MSGS.map((m) => {
        const path = `M ${m.from} ${m.y} L ${m.to} ${m.y}`;
        return (
          <g key={m.name}>
            <line x1={Math.min(m.from, m.to)} y1={m.y} x2={Math.max(m.from, m.to)} y2={m.y} stroke={MSG_COLOR[m.color]} strokeWidth={1} opacity={0.22} />
            <PhaseDot path={path} start={m.start} travel={m.travel} dur={DUR} color={MSG_COLOR[m.color]} r={4.2} />
            <ALbl x={(m.from + m.to) / 2} y={m.y - 12} size={fs(12)} fill={MSG_COLOR[m.color]}>
              {m.name}
            </ALbl>
          </g>
        );
      })}

      {/* the lease bar fills after the ACK — width resets INSIDE an
          opacity window so the 200→0 reset never flashes at the seam */}
      <rect x={LEASE_BAR.x} y={LEASE_BAR.y} width={LEASE_BAR.w} height={LEASE_BAR.h} rx={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={0.8} />
      <rect x={LEASE_BAR.x} y={LEASE_BAR.y} width={LEASE_BAR.w} height={LEASE_BAR.h} rx={6} fill="var(--net-green)">
        <animate attributeName="opacity" values={LEASE_OP.values} keyTimes={LEASE_OP.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <animate attributeName="width" values={LEASE_WIDTH.values} keyTimes={LEASE_WIDTH.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </rect>
      <ALbl x={LEASE_LABEL_POS.x} y={LEASE_LABEL_POS.y} size={fs(12)} fill="var(--ink-2)">
        {L.lease}
      </ALbl>

      {/* the official stamp pulses right after the ACK lands — causal,
          seam-safe */}
      <circle cx={STAMP_POS.x} cy={STAMP_POS.y} r={STAMP_POS.r} fill="none" stroke="var(--net-amber)" strokeWidth={2}>
        <animate attributeName="opacity" values={stamp.values} keyTimes={stamp.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>
    </Amb>
  );
}
