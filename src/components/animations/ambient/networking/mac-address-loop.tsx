"use client";

/* ============================================================
   Mac-address ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): a MAC address's structure — the six
   hex pairs of 3C:5A:B4:9F:1E:02 stamp in one by one (staggered
   Timed windows), the register reads back with one pulse, then the
   OUI / serial split reveals: divider + maker half / card half
   brackets glow. The stamping IS the lesson: 48 bits arrive as six
   readable pairs, and the halves tell two stories.

   Every SMIL string and every geometric constant is computed in
   mac-address-loop-samples.ts (the accepted D12/D16-nat pattern) —
   this file renders by reference and keeps the semantic naming:
   the pairs stamp, the split reveals, the pulse reads back.

   SEAM (L4): every window rests at opacity 0 on BOTH cycle ends
   (the register empties across the wrap — a stamping cycle starts
   from an empty register); the two chips and the full-address
   token are STATIC. No animateTransform anywhere: opacity on
   static geometry only.

   FILL (L2): the register spans 398 px = 82.9 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 12 u label
   RENDERs ≈ 12 px at 390 — ≥ 11 px (the nat/D4l law).

   LANG (Law 1): every string routes through MAC_ADDRESS_LOOP_TEXTS
   [lang] — the loop used to render the Arabic truth in BOTH
   languages (the ip-address bug class).
   ============================================================ */

import React from "react";
export { MAC_ADDRESS_LOOP_LABELS } from "./mac-address-loop-texts";
import { Amb, ALbl, AChip, Timed, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { MAC_ADDRESS_LOOP_LABELS, MAC_ADDRESS_LOOP_TEXTS } from "./mac-address-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  PAIRS, ADDR, OUI_PAIRS, BOX_W, BOX_H, BOX_Y,
  DIV_X, STAMPS, SPLIT_WINDOW,
  MAKER_BRACKET, CARD_BRACKET,
  PULSE_START, PULSE_RISE, PULSE_HOLD, PULSE_FALL, PULSE_RECT,
  ADDR_LABEL_POS,
} from "./mac-address-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: six stamps, one read-back pulse, one split reveal —
   inside the §6 20–40 s rhythm. */
export const DUR = 24;

export function MacAddressLoop({ lang }: AmbientSceneProps) {
  const L = MAC_ADDRESS_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8.5 px — scale ×1.42 so it RENDERs ≥ 12 px at
     390 (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  return (
    <Amb title={L.t1}>
      <AChip x={120} y={44} label={L.chipBits} color="var(--net-amber)" fontSize={fs(12)} />
      <AChip x={356} y={44} label={L.chipOui} color="var(--net-green)" fontSize={fs(12)} />

      {/* the six pairs stamping in sequence — colons stamp with
          their pair, so the address reads like it is being typed */}
      {STAMPS.map((s) => {
        const p = PAIRS[s.k];
        const color = s.isOui ? "var(--net-green)" : "var(--net-violet)";
        return (
          <g key={p}>
            <Timed start={s.start} end={s.end} dur={DUR}>
              <rect x={s.x} y={BOX_Y} width={BOX_W} height={BOX_H} rx={8} fill="var(--card)" stroke={color} strokeWidth={1.6} />
              <ALbl x={s.x + BOX_W / 2} y={BOX_Y + BOX_H / 2} size={fs(16)} weight={700} fill={color}>
                {p}
              </ALbl>
              {s.k < PAIRS.length - 1 ? (
                <ALbl x={s.x + BOX_W + 5} y={BOX_Y + BOX_H / 2} size={fs(13)} fill="var(--ink-2)">:</ALbl>
              ) : null}
            </Timed>
          </g>
        );
      })}

      {/* the split — reveals after the read-back pulse */}
      <Timed start={SPLIT_WINDOW.start} end={SPLIT_WINDOW.end} dur={DUR}>
        {/* divider */}
        <line x1={DIV_X} y1={88} x2={DIV_X} y2={156} stroke="var(--danger)" strokeWidth={2} strokeDasharray="5 5" />
        {/* maker bracket */}
        <path d={MAKER_BRACKET.path} fill="none" stroke="var(--net-green)" strokeWidth={1.8} />
        <ALbl x={MAKER_BRACKET.labelX} y={MAKER_BRACKET.labelY} size={fs(12)} fill="var(--net-green)">
          {L.x2}</ALbl>
        {/* card bracket */}
        <path d={CARD_BRACKET.path} fill="none" stroke="var(--net-violet)" strokeWidth={1.8} />
        <ALbl x={CARD_BRACKET.labelX} y={CARD_BRACKET.labelY} size={fs(12)} fill="var(--net-violet)">
          {L.x3}</ALbl>
      </Timed>

      {/* subtle full-address pulse right after the last stamp */}
      {(() => {
        const pulse = pulseAnim(PULSE_START, PULSE_RISE, PULSE_HOLD, PULSE_FALL);
        return (
          <rect
            x={PULSE_RECT.x}
            y={PULSE_RECT.y}
            width={PULSE_RECT.w}
            height={PULSE_RECT.h}
            rx={12}
            fill="none"
            stroke="var(--net-amber)"
            strokeWidth={1.6}
          >
            <animate attributeName="opacity" values={pulse.values} keyTimes={pulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </rect>
        );
      })()}

      <ALbl x={ADDR_LABEL_POS.x} y={ADDR_LABEL_POS.y} size={fs(12)} fill="var(--ink-2)">
        {ADDR}
      </ALbl>
    </Amb>
  );
}
