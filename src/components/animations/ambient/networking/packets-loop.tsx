"use client";

/* ============================================================
   Packets ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): a packet convoy — five packets, a
   header cap over a payload body, one amber payload among cyan —
   rides ONE wire through ONE router. The router sits EXACTLY on the
   path (the computed cubic midpoint) and pulses once per crossing;
   the SEQ strip stamps number i+1 at the exact phase packet i
   ENTERS the wire (cause → effect: the strip counts the packets in).
   Every SMIL string and every geometric constant is computed in
   packets-loop-samples.ts (the accepted D12/D16-nat pattern) — this
   file renders by reference.

   SEAM (L4): the convoy is CONTINUOUS across the wrap — packet i's
   wire fraction (t/24 + i/5) mod 1 and its opacity window match at
   t=0 and t=1 by construction; the router pulses live STRICTLY
   inside (0,1) — the largest start 0.9 + a 0.10 window closes at
   1.0 with opacity 0 on both ends (the old 0.9-unit fall crossed
   the wrap and jumped at the seam); the SEQ strip rests empty on
   both ends. No animateTransform anywhere: motion rides
   animateMotion on bare child <g> elements.

   FILL (L2): the wire spans 420 px = 87.5 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 12 u label
   RENDERs ≈ 12 px at 390 — ≥ 11 px (the nat/D4l law).

   LANG (Law 1): the title routes through PACKETS_LOOP_TEXTS[lang].
   The chips stay Latin code tokens (MTU 1500, SEQ — R6).
   ============================================================ */

import React from "react";
export { PACKETS_LOOP_LABELS } from "./packets-loop-texts";
import { Amb, ALbl, AChip, Timed, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { PACKETS_LOOP_LABELS, PACKETS_LOOP_TEXTS } from "./packets-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  COUNT, AMBER_INDEX, PATH_D, MID,
  crossingPhase, beginS, PACKET_OP,
  PULSE_RISE, PULSE_HOLD, PULSE_FALL,
  SEQ_Y, SEQ_BOX_W, SEQ_BOX_H, seqX, SEQ_STARTS,
} from "./packets-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: one full convoy pass with five crossings and five
   SEQ stamps — inside the §6 20–40 s rhythm. */
export const DUR = 24;

export function PacketsLoop({ lang }: AmbientSceneProps) {
  const L = PACKETS_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8.5 px — scale ×1.42 so it RENDERs ≥ 12 px at
     390 (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  return (
    <Amb title={L.t1}>
      <AChip x={72} y={40} label="MTU 1500" color="var(--net-cyan)" fontSize={fs(12)} />
      <AChip x={392} y={40} label="SEQ" color="var(--net-violet)" fontSize={fs(12)} />

      {/* the wire */}
      <path d={PATH_D} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.35} />

      {/* the router — exactly on the path */}
      <circle cx={MID[0]} cy={MID[1]} r={12} fill="var(--card)" stroke="var(--mod-networking)" strokeWidth={2} />
      <circle cx={MID[0]} cy={MID[1]} r={3.6} fill="var(--mod-networking)" />
      {/* causal crossing pulses — one per packet, every window
          STRICTLY inside (0,1): seam-safe (L4) */}
      {Array.from({ length: COUNT }).map((_, i) => {
        const glow = pulseAnim(crossingPhase(i), PULSE_RISE, PULSE_HOLD, PULSE_FALL);
        return (
          <circle key={i} cx={MID[0]} cy={MID[1]} r={12} fill="none" stroke="var(--mod-networking)" strokeWidth={2.6}>
            <animate attributeName="opacity" values={glow.values} keyTimes={glow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        );
      })}

      {/* the convoy — header cap + payload body per packet */}
      {Array.from({ length: COUNT }).map((_, i) => {
        const capColor = "var(--mod-networking)";
        const bodyColor = i === AMBER_INDEX ? "var(--net-amber)" : "var(--net-cyan)";
        return (
          <g key={i}>
            <g>
              <rect x={-11} y={-9} width={22} height={5} rx={2} fill={capColor} />
              <rect x={-11} y={-3.5} width={22} height={12.5} rx={2.5} fill="var(--card)" stroke={bodyColor} strokeWidth={1.3} />
              <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={PATH_D} begin={`${beginS(i)}s`} rotate="auto" />
            </g>
            <animate attributeName="opacity" values={PACKET_OP.values} keyTimes={PACKET_OP.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" begin={`${beginS(i)}s`} />
          </g>
        );
      })}

      {/* the SEQ strip — number i+1 stamps when packet i ENTERS the
          wire (i/5), holds, and the register fades across the wrap */}
      {SEQ_STARTS.map((start, i) => (
        <Timed key={i} start={start} end={1} dur={DUR}>
          <rect x={seqX(i) - 14} y={SEQ_Y} width={SEQ_BOX_W} height={SEQ_BOX_H} rx={6} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.3} />
          <ALbl x={seqX(i)} y={SEQ_Y + SEQ_BOX_H / 2} size={fs(13)} weight={700} fill="var(--net-violet)">
            {`${i + 1}`}
          </ALbl>
        </Timed>
      ))}
    </Amb>
  );
}
