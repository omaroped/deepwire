"use client";

/* ============================================================
   TLS ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): the real TLS 1.3 1-RTT handshake in
   three messages chained strictly causally — ClientHello,
   ServerHello + Certificate, Finished — then the padlock appears
   and encrypted application data crosses both ways. Every SMIL
   string and every geometric constant is computed in
   tls-loop-samples.ts (the accepted D12/D16-nat pattern) — this
   file renders by reference.

   SEAM (L4): the data blocks ride animateMotion with keyPoints
   pinned to their ride window AND an opacity window that opens and
   closes with it (they used to teleport across the wrap); the
   padlock is a steady window resting at 0 on both ends (the old
   1.09-span pulse crossed the wrap). No animateTransform anywhere.

   FILL (L2): the conversation spans 340 px = 70.8 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 12 u label
   RENDERs ≈ 12 px at 390 — ≥ 11 px (the nat/D4l law).

   LANG (Law 1): strings route through TLS_LOOP_TEXTS[lang]. The
   handshake message names and 1-RTT stay Latin protocol tokens (R6).
   ============================================================ */

import React from "react";
export { TLS_LOOP_LABELS } from "./tls-loop-texts";
import { Amb, ALbl, AChip, PhaseDot, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { TLS_LOOP_LABELS, TLS_LOOP_TEXTS } from "./tls-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  CL, SV, LANES, LOCK_WINDOW, LOCK_POS, LOCK_LABEL_POS, LOCK_LABEL,
  DATA_OP, OUT_BLOCK_MOTION, RET_BLOCK_MOTION,
} from "./tls-loop-samples";

const LANE_COLOR: Record<string, string> = {
  cyan: "var(--net-cyan)",
  green: "var(--net-green)",
  violet: "var(--net-violet)",
};

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: one 1-RTT handshake plus the sealed channel — inside
   the §6 20–40 s rhythm. */
export const DUR = 24;

export function TlsLoop({ lang }: AmbientSceneProps) {
  const L = TLS_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8.5 px — scale ×1.42 so it RENDERs ≥ 12 px at
     390 (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  return (
    <Amb title={L.t1}>
      <AChip x={CL} y={44} label={L.client} color="var(--net-cyan)" fontSize={fs(12)} />
      <AChip x={SV} y={44} label={L.server} color="var(--net-green)" fontSize={fs(12)} />

      {/* lifelines */}
      <line x1={CL} y1={64} x2={CL} y2={230} stroke="var(--ink-3)" strokeWidth={1.1} strokeDasharray="3 5" opacity={0.6} />
      <line x1={SV} y1={64} x2={SV} y2={230} stroke="var(--ink-3)" strokeWidth={1.1} strokeDasharray="3 5" opacity={0.6} />

      {/* handshake lanes with faint rails + causal messages */}
      {LANES.map((l) => (
        <g key={l.name}>
          <line x1={Math.min(l.from, l.to)} y1={l.y} x2={Math.max(l.from, l.to)} y2={l.y} stroke={LANE_COLOR[l.color]} strokeWidth={1} opacity={0.2} />
          <PhaseDot path={`M ${l.from} ${l.y} L ${l.to} ${l.y}`} start={l.start} travel={l.travel} dur={DUR} color={LANE_COLOR[l.color]} r={4.4} />
          <ALbl x={240} y={l.y - 14} size={fs(12)} fill={LANE_COLOR[l.color]}>
            {l.name}
          </ALbl>
        </g>
      ))}

      {/* the padlock appears after the handshake — steady, seam-safe */}
      <Timed start={LOCK_WINDOW.start} end={LOCK_WINDOW.end} dur={DUR} motionMap="padlock:lock-settles">
        <g>
          <rect x={LOCK_POS.x} y={LOCK_POS.y} width={LOCK_POS.w} height={LOCK_POS.h} rx={2.5} fill="var(--net-green)" />
          <path d={`M ${LOCK_POS.x + 2} ${LOCK_POS.y} L ${LOCK_POS.x + 2} ${LOCK_POS.y - 4} a 4 4 0 0 1 8 0 L ${LOCK_POS.x + 10} ${LOCK_POS.y - 4} L ${LOCK_POS.x + 10} ${LOCK_POS.y}`} fill="none" stroke="var(--net-green)" strokeWidth={2} />
        </g>
      </Timed>
      <ALbl x={LOCK_LABEL_POS.x} y={LOCK_LABEL_POS.y} size={fs(12)} fill="var(--net-green)">
        {LOCK_LABEL}
      </ALbl>

      {/* encrypted application data crossing BOTH ways — the blocks
          are visible only inside their ride (the L4 fix) */}
      <g data-motion-map="data-out:cipher-transit">
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={OUT_BLOCK_MOTION.path} begin="0s" keyPoints={OUT_BLOCK_MOTION.keyPoints} keyTimes={OUT_BLOCK_MOTION.keyTimes} calcMode="linear" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes={`0;${DATA_OP.start};${DATA_OP.end - 0.02};${DATA_OP.end}`} dur={`${DUR}s`} repeatCount="indefinite" />
        <rect x={-14} y={-4} width={8} height={8} rx={2} fill="var(--net-violet)" />
        <rect x={-4} y={-4} width={12} height={8} rx={2} fill="var(--ink-2)" />
        <rect x={10} y={-4} width={6} height={8} rx={2} fill="var(--net-violet)" />
      </g>
      <g data-motion-map="data-ret:cipher-transit">
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={RET_BLOCK_MOTION.path} begin="0s" keyPoints={RET_BLOCK_MOTION.keyPoints} keyTimes={RET_BLOCK_MOTION.keyTimes} calcMode="linear" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes={`0;${DATA_OP.start};${DATA_OP.end - 0.02};${DATA_OP.end}`} dur={`${DUR}s`} repeatCount="indefinite" />
        <rect x={-12} y={-4} width={10} height={8} rx={2} fill="var(--net-violet)" />
        <rect x={0} y={-4} width={7} height={8} rx={2} fill="var(--ink-2)" />
        <rect x={9} y={-4} width={13} height={8} rx={2} fill="var(--net-violet)" />
      </g>
    </Amb>
  );
}
