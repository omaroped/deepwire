"use client";

/* ============================================================
   Dns ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): a DNS lookup — the query packet
   climbs root → TLD → authoritative, the answer chip appears at
   the top, and the green answer dot returns to the resolver.
   Every SMIL string and every geometric constant is computed in
   dns-loop-samples.ts (the accepted D12/D16-nat pattern) — this
   file renders by reference.

   CAUSAL CHAIN: the query ends (0.55) before the chip opens (0.58);
   the chip opens before the answer leaves (0.62). All windows rest
   at 0 on BOTH cycle ends — no wrap-clamped anything. No
   animateTransform anywhere.

   FILL (L2): the ladder spans 282 px = 58.8 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 13 u label
   RENDERs ≈ 13 px at 390 — ≥ 11 px (the nat/D4l law).

   LANG (Law 1): strings route through DNS_LOOP_TEXTS[lang] (the
   loop rendered the Arabic truth in BOTH languages). ".com" and
   the answer IP stay Latin code tokens (R6).
   ============================================================ */

import React from "react";
export { DNS_LOOP_LABELS } from "./dns-loop-texts";
import { Amb, ALbl, Wire2, PhaseDot, Timed, AChip } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { DNS_LOOP_LABELS, DNS_LOOP_TEXTS } from "./dns-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  ANSWER_IP, TLD_TOKEN, X_ROOT, X_TLD, X_AUTH, Y_TOP, Y_BOT,
  UP_PATH, ANSWER_PATH, CHIP_POINTER,
  QUERY_START, QUERY_TRAVEL, CHIP_WINDOW, ANSWER_START, ANSWER_TRAVEL,
} from "./dns-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: one full lookup with its answer — inside the §6
   20–40 s rhythm. */
export const DUR = 24;

export function DnsLoop({ lang }: AmbientSceneProps) {
  const L = DNS_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 13 u
     text lands near 9 px — scale ×1.42 so it RENDERs ≥ 12 px at 390
     (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  return (
    <Amb title={L.t1}>
      {/* ladder rails */}
      <Wire2 d={`M ${X_ROOT} ${Y_BOT} L ${X_ROOT} ${Y_TOP}`} color="var(--net-amber)" dur={DUR} width={1.4} />
      <Wire2 d={`M ${X_TLD} ${Y_BOT} L ${X_TLD} ${Y_TOP}`} color="var(--net-violet)" dur={DUR} width={1.4} />
      <Wire2 d={`M ${X_AUTH} ${Y_BOT} L ${X_AUTH} ${Y_TOP}`} color="var(--net-green)" dur={DUR} width={1.4} />
      {/* server labels */}
      <ALbl x={X_ROOT} y={Y_BOT + 24} size={fs(13)} fill="var(--net-amber)">
        {L.root}
      </ALbl>
      <ALbl x={X_TLD} y={Y_BOT + 24} size={fs(13)} fill="var(--net-violet)">
        {TLD_TOKEN}
      </ALbl>
      <ALbl x={X_AUTH} y={Y_BOT + 24} size={fs(13)} fill="var(--net-green)">
        {L.auth}
      </ALbl>
      {/* server nodes */}
      <circle cx={X_ROOT} cy={Y_TOP} r={5} fill="var(--net-amber)" />
      <circle cx={X_TLD} cy={Y_TOP} r={5} fill="var(--net-violet)" />
      <circle cx={X_AUTH} cy={Y_TOP} r={5} fill="var(--net-green)" />
      <circle cx={X_ROOT} cy={Y_BOT} r={4} fill="var(--net-amber)" opacity={0.7} />
      <circle cx={X_TLD} cy={Y_BOT} r={4} fill="var(--net-violet)" opacity={0.7} />
      <circle cx={X_AUTH} cy={Y_BOT} r={4} fill="var(--net-green)" opacity={0.7} />

      {/* the query packet climbing root → TLD → auth */}
      <PhaseDot path={UP_PATH} start={QUERY_START} travel={QUERY_TRAVEL} dur={DUR} color="var(--net-cyan)" r={4.5} />

      {/* the answer chip appearing when the packet reaches the top */}
      <Timed start={CHIP_WINDOW.start} end={CHIP_WINDOW.end} dur={DUR}>
        <AChip x={X_TLD} y={40} label={ANSWER_IP} color="var(--net-green)" fontSize={fs(14)} />
        <line x1={CHIP_POINTER.x1} y1={CHIP_POINTER.y1} x2={CHIP_POINTER.x2} y2={CHIP_POINTER.y2} stroke="var(--net-green)" strokeWidth={1.2} strokeDasharray="3 4" />
      </Timed>

      {/* the answer dot returning in one quick phase */}
      <PhaseDot
        path={ANSWER_PATH}
        start={ANSWER_START}
        travel={ANSWER_TRAVEL}
        dur={DUR}
        color="var(--net-green)"
        r={4.5}
      />
    </Amb>
  );
}
