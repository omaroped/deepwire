"use client";

/* ============================================================
   Ip-address ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): the /24 split of ONE private
   address — the read cursor walks the 32 bits of 192.168.1.10;
   on the way out the NETWORK half (24 bits) lights, on the way
   back the HOST half lights. Same bits, two readings — that IS
   the lesson. Every SMIL string and every geometric constant is
   computed in ip-address-loop-samples.ts (the accepted D12/D16-nat
   pattern) — this file renders by reference.

   Named elements (semantic-motion law):
   - BitRegister: the 32 bits of 192.168.1.10 (four octets)
   - SweepCursor: the read cursor walking the address bits
   - NetworkHalf / HostHalf: the alternating split highlight
   - AddressChip: the address being decomposed

   SEAM (L4): the cursor's x values are palindromic — it rests at
   bit 0 with opacity 1 on BOTH cycle ends; both Timed windows rest
   at opacity 0 across the wrap — first frame == last frame by
   construction. No animateTransform anywhere.

   FILL (L2): the register spans 385 px = 80.2 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 13 u label
   RENDERs ≈ 13 px at 390 — ≥ 11 px (the nat/D4l law).
   ============================================================ */

import React from "react";
export { IP_ADDRESS_LOOP_LABELS } from "./ip-address-loop-texts";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { IP_ADDRESS_LOOP_LABELS } from "./ip-address-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  ADDR, BITS, NET_BITS, BIT_SIZE, BIT_Y,
  NET_WINDOW, HOST_WINDOW, NET_RECT, HOST_RECT,
  NET_LABEL_POS, HOST_LABEL_POS,
  OCTET_LABELS, OCTET_LABEL_POS, CURSOR, xOf,
} from "./ip-address-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: one sweep out over the network half, one sweep back
   over the host half — inside the §6 20–40 s rhythm. */
export const DUR = 24;

export function IpAddressLoop({ lang }: AmbientSceneProps) {
  const L = IP_ADDRESS_LOOP_LABELS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 13 u
     text lands near 9 px — scale ×1.42 so it RENDERs ≥ 12 px at 390
     (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  return (
    <Amb title={L.title}>
      {/* AddressChip — the address being decomposed */}
      <AChip x={240} y={48} label={ADDR} color="var(--mod-networking)" fontSize={fs(15)} />

      {/* NetworkHalf highlight — the cursor's way out (bits 0–23) */}
      <Timed start={NET_WINDOW.start} end={NET_WINDOW.end} dur={DUR}>
        <rect
          x={NET_RECT.x}
          y={NET_RECT.y}
          width={NET_RECT.w}
          height={NET_RECT.h}
          rx={7}
          fill="var(--mod-networking)"
          opacity={0.16}
        />
        <ALbl x={NET_LABEL_POS.x} y={NET_LABEL_POS.y} size={fs(15)} fill="var(--mod-networking-text)">
          {L.network}
        </ALbl>
      </Timed>

      {/* HostHalf highlight — the cursor's way back (bits 24–31) */}
      <Timed start={HOST_WINDOW.start} end={HOST_WINDOW.end} dur={DUR}>
        <rect
          x={HOST_RECT.x}
          y={HOST_RECT.y}
          width={HOST_RECT.w}
          height={HOST_RECT.h}
          rx={7}
          fill="var(--accent)"
          opacity={0.18}
        />
        {/* w7 R10.1 (A11Y lane): accent-as-text fails 4.5:1 on the paper
            stage (2.99:1) — accent-deep is the in-repo fix pattern
            (≈4.8:1 paper / ≈8.9:1 terminal, same terracotta family). */}
        <ALbl x={HOST_LABEL_POS.x} y={HOST_LABEL_POS.y} size={fs(15)} fill="var(--accent-deep)">
          {L.host}
        </ALbl>
      </Timed>

      {/* BitRegister — the 32 bits (the split derives from PREFIX) */}
      {BITS.split("").map((b, i) => {
        const isNet = i < NET_BITS;
        const color = isNet ? "var(--mod-networking)" : "var(--accent)";
        return (
          <rect
            key={i}
            x={xOf(i)}
            y={BIT_Y}
            width={BIT_SIZE}
            height={BIT_SIZE}
            rx={2}
            fill={b === "1" ? color : "var(--card)"}
            stroke={color}
            strokeWidth={0.8}
            opacity={b === "1" ? 0.95 : 0.6}
          />
        );
      })}

      {/* SweepCursor — walks the 32 bits, out and back (palindrome) */}
      <g>
        <rect
          x={CURSOR.x0}
          y={CURSOR.y}
          width={CURSOR.w}
          height={CURSOR.h}
          rx={3}
          fill="none"
          stroke="var(--net-amber)"
          strokeWidth={1.8}
        >
          <animate
            attributeName="x"
            values={CURSOR.xValues}
            keyTimes={CURSOR.xKeyTimes}
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
          <animate attributeName="opacity" values={CURSOR.opValues} keyTimes={CURSOR.opKeyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </rect>
      </g>

      {/* octet group markers */}
      {OCTET_LABEL_POS.map((p, g) => (
        <ALbl key={g} x={p.x} y={p.y} size={fs(13)} fill="var(--ink-2)">
          {OCTET_LABELS[g]}
        </ALbl>
      ))}
    </Amb>
  );
}
