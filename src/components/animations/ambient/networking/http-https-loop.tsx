"use client";

/* ============================================================
   HTTP/HTTPS ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): a plain request dot leaves the
   browser, becomes scrambled INSIDE the TLS tunnel (the byte-block
   glyph), and lands plain at the server; the response returns the
   same way; the padlock glows at the browser while traffic is on
   the wire. Every SMIL string and every geometric constant is
   computed in http-https-loop-samples.ts (the accepted D12/D16-nat
   pattern) — this file renders by reference.

   SEAM (L4): the scrambled blocks ride animateMotion with their
   keyPoints pinned to the ride window AND an opacity window that
   opens/closes with it — they used to sit visible at the tunnel
   ends all cycle and TELEPORT across at the wrap. The padlock is a
   steady Timed glow over the traffic (the old 1.22-span pulse
   crossed the wrap). No animateTransform anywhere.

   FILL (L2): the composed scene spans 376 px = 78.3 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 12 u label
   RENDERs ≈ 12 px at 390 — ≥ 11 px (the nat/D4l law).

   LANG (Law 1): strings route through HTTP_HTTPS_LOOP_TEXTS[lang] —
   the loop showed an AR title and EN endpoint labels in BOTH
   languages. TLS, https:// and :443 stay Latin protocol tokens (R6).
   ============================================================ */

import React from "react";
export { HTTP_HTTPS_LOOP_LABELS } from "./http-https-loop-texts";
import { Amb, ALbl, AChip, PhaseDot, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { HTTP_HTTPS_LOOP_LABELS, HTTP_HTTPS_LOOP_TEXTS } from "./http-https-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  BR, SRV, TUN, BYTE_BLOCKS,
  OUT_IN, OUT_RIDE, OUT_OUT, RET_IN, RET_RIDE, RET_OUT,
  OUT_BLOCK_MOTION, RET_BLOCK_MOTION, OUT_BLOCK_OP, RET_BLOCK_OP,
  LOCK_WINDOW,
} from "./http-https-loop-samples";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: one full encrypted round trip — inside the §6 20–40 s
   rhythm. */
export const DUR = 24;

export function HttpHttpsLoop({ lang }: AmbientSceneProps) {
  const L = HTTP_HTTPS_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8.5 px — scale ×1.42 so it RENDERs ≥ 12 px at
     390 (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  return (
    <Amb title={L.t1}>
      <AChip x={BR.x} y={44} label="https://" color={GREEN} fontSize={fs(12)} />
      <AChip x={SRV.x} y={44} label=":443" color={GREEN} fontSize={fs(12)} />

      {/* endpoints */}
      <circle cx={BR.x} cy={BR.y} r={10} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
      <circle cx={BR.x} cy={BR.y} r={3} fill={CYAN} />
      <ALbl x={BR.x} y={BR.y + 30} size={fs(12)} fill="var(--ink-2)">
        {L.browser}
      </ALbl>
      <circle cx={SRV.x} cy={SRV.y} r={10} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
      <circle cx={SRV.x} cy={SRV.y} r={3} fill={GREEN} />
      <ALbl x={SRV.x} y={SRV.y + 30} size={fs(12)} fill="var(--ink-2)">
        {L.server}
      </ALbl>

      {/* the wire + tunnel */}
      <line x1={BR.x + 12} y1={BR.y} x2={TUN.x1} y2={BR.y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.5} />
      <line x1={TUN.x2} y1={BR.y} x2={SRV.x - 12} y2={BR.y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.5} />
      <rect x={TUN.x1} y={BR.y - 30} width={TUN.x2 - TUN.x1} height={60} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} strokeDasharray="6 5" />
      <ALbl x={(TUN.x1 + TUN.x2) / 2} y={BR.y - 44} size={fs(12)} fill={VIOLET}>
        TLS
      </ALbl>
      {/* scrambled byte blocks inside the tunnel (static texture) */}
      {BYTE_BLOCKS.map(([dx, dy, w], i) => (
        <rect key={i} x={TUN.x1 + dx} y={BR.y + dy} width={w} height={7} rx={2} fill={i % 2 ? VIOLET : "var(--ink-3)"} opacity={0.5} />
      ))}

      {/* outbound: plain → scrambled → plain (causal handovers) */}
      <PhaseDot path={`M ${BR.x + 12} ${BR.y} L ${TUN.x1} ${BR.y}`} start={OUT_IN.start} travel={OUT_IN.travel} dur={DUR} color={CYAN} r={4} />
      <g data-motion-map="payload-out:tunnel-scramble">
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={OUT_BLOCK_MOTION.path} begin="0s" keyPoints={OUT_BLOCK_MOTION.keyPoints} keyTimes={OUT_BLOCK_MOTION.keyTimes} calcMode="linear" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes={`0;${OUT_BLOCK_OP.start};${OUT_BLOCK_OP.end - 0.02};${OUT_BLOCK_OP.end}`} dur={`${DUR}s`} repeatCount="indefinite" />
        <rect x={-16} y={-5} width={9} height={9} rx={2} fill={VIOLET} />
        <rect x={-5} y={-5} width={13} height={9} rx={2} fill="var(--ink-2)" />
        <rect x={9} y={-5} width={7} height={9} rx={2} fill={VIOLET} />
      </g>
      <PhaseDot path={`M ${TUN.x2} ${BR.y} L ${SRV.x - 12} ${BR.y}`} start={OUT_OUT.start} travel={OUT_OUT.travel} dur={DUR} color={CYAN} r={4} />

      {/* return: plain → scrambled → plain */}
      <PhaseDot path={`M ${SRV.x - 12} ${BR.y} L ${TUN.x2} ${BR.y}`} start={RET_IN.start} travel={RET_IN.travel} dur={DUR} color={GREEN} r={4} />
      <g data-motion-map="payload-ret:tunnel-scramble">
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={RET_BLOCK_MOTION.path} begin="0s" keyPoints={RET_BLOCK_MOTION.keyPoints} keyTimes={RET_BLOCK_MOTION.keyTimes} calcMode="linear" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes={`0;${RET_BLOCK_OP.start};${RET_BLOCK_OP.end - 0.02};${RET_BLOCK_OP.end}`} dur={`${DUR}s`} repeatCount="indefinite" />
        <rect x={-15} y={-5} width={12} height={9} rx={2} fill={VIOLET} />
        <rect x={-2} y={-5} width={8} height={9} rx={2} fill="var(--ink-2)" />
        <rect x={7} y={-5} width={15} height={9} rx={2} fill={VIOLET} />
      </g>
      <PhaseDot path={`M ${TUN.x1} ${BR.y} L ${BR.x + 12} ${BR.y}`} start={RET_OUT.start} travel={RET_OUT.travel} dur={DUR} color={GREEN} r={4} />

      {/* the padlock glows steadily while traffic is on the wire */}
      <Timed start={LOCK_WINDOW.start} end={LOCK_WINDOW.end} dur={DUR} motionMap="padlock:lock-window">
        <g>
          <rect x={BR.x - 7} y={200} width={14} height={12} rx={3} fill={GREEN} />
          <path d={`M ${BR.x - 4.5} 200 L ${BR.x - 4.5} 195 a 4.5 4.5 0 0 1 9 0 L ${BR.x + 4.5} 195 L ${BR.x + 4.5} 200`} fill="none" stroke={GREEN} strokeWidth={2.2} />
        </g>
      </Timed>
      <ALbl x={BR.x} y={226} size={fs(12)} fill="var(--ink-2)">
        TLS 1.3
      </ALbl>
    </Amb>
  );
}
