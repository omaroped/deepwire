"use client";

/* ============================================================
   M31.3 — ip-address ambient loop (480×270, pure SMIL, 12s)
   Named elements (semantic-motion law):
   - BitRegister: the 32 bits of 192.168.1.10 (four octets)
   - SweepCursor: the read cursor walking the address bits
   - NetworkHalf / HostHalf: the alternating split highlight
   - AddressChip: the address being decomposed
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const BITS = "11000000101010000000000100001010"; // 192.168.1.10
const DUR = 12;

function IpAddressLoopBase({ labels }: { labels: Record<string, string> }) {
  const size = 9;
  const gap = 2.5;
  const groupGap = 9;
  const total = 32 * size + 28 * gap + 3 * groupGap;
  const startX = (480 - total) / 2;
  const bitY = 150;

  const xOf = (i: number) => {
    const g = Math.floor(i / 8);
    const k = i % 8;
    return startX + g * (8 * size + 7 * gap + groupGap) + k * (size + gap);
  };

  return (
    <Amb title={labels.title}>
      {/* AddressChip — the address being decomposed */}
      <AChip x={240} y={48} label="192.168.1.10" color="var(--mod-networking)" fontSize={15} />

      {/* NetworkHalf highlight — first half of the cycle */}
      <Timed start={0} end={0.5} dur={DUR}>
        <rect
          x={startX - 5}
          y={bitY - 12}
          width={xOf(23) + size - startX + 10}
          height={size + 24}
          rx={7}
          fill="var(--mod-networking)"
          opacity={0.16}
        />
        <ALbl x={startX + (xOf(23) + size - startX) / 2} y={bitY + 34} size={15} fill="var(--mod-networking-text)">
          {labels.network}
        </ALbl>
      </Timed>

      {/* HostHalf highlight — second half of the cycle */}
      <Timed start={0.5} end={1} dur={DUR}>
        <rect
          x={xOf(24) - 5}
          y={bitY - 12}
          width={xOf(31) + size - xOf(24) + 10}
          height={size + 24}
          rx={7}
          fill="var(--accent)"
          opacity={0.18}
        />
        <ALbl x={(xOf(24) + xOf(31) + size) / 2} y={bitY + 34} size={15} fill="var(--accent)">
          {labels.host}
        </ALbl>
      </Timed>

      {/* BitRegister — the 32 bits */}
      {BITS.split("").map((b, i) => {
        const isNet = i < 24;
        const color = isNet ? "var(--mod-networking)" : "var(--accent)";
        return (
          <rect
            key={i}
            x={xOf(i)}
            y={bitY}
            width={size}
            height={size}
            rx={2}
            fill={b === "1" ? color : "var(--card)"}
            stroke={color}
            strokeWidth={0.8}
            opacity={b === "1" ? 0.95 : 0.6}
          />
        );
      })}

      {/* SweepCursor — walks the 32 bits across the full cycle */}
      <g>
        <rect
          x={xOf(0) - 2}
          y={bitY - 7}
          width={size + 4}
          height={size + 14}
          rx={3}
          fill="none"
          stroke="var(--net-amber)"
          strokeWidth={1.8}
        >
          <animate
            attributeName="x"
            values={`${xOf(0) - 2};${xOf(31) - 2};${xOf(31) - 2};${xOf(0) - 2};${xOf(0) - 2}`}
            keyTimes="0;0.46;0.5;0.96;1"
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
          <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.46;0.48;0.98;1" dur={`${DUR}s`} repeatCount="indefinite" />
        </rect>
      </g>

      {/* octet group markers */}
      {[0, 1, 2, 3].map((g) => (
        <ALbl key={g} x={xOf(g * 8) + (8 * size + 7 * gap) / 2} y={bitY - 20} size={13} fill="var(--ink-2)">
          {["192", "168", "1", "10"][g]}
        </ALbl>
      ))}
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  network: string;
  host: string;
}

export const IP_ADDRESS_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "مسح بتات عنوان 192.168.1.10", network: "جزء الشبكة", host: "جزء المضيف" },
  en: { title: "Sweeping the bits of 192.168.1.10", network: "Network", host: "Host" },
};

export function IpAddressLoop({ labels }: AmbientSceneProps) {
  const l = (labels ?? IP_ADDRESS_LOOP_LABELS.ar) as Record<string, string>;
  return <IpAddressLoopBase labels={l} />;
}
