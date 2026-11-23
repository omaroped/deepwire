/* ============================================================
   Ip-address scene — Step 5 sandbox (split from
   ip-address-scene.tsx, W6-P6.1 file-size ratchet).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import type { SceneLabels } from "./ip-address-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

export const octetStr = (o: number[]) => o.join(".");

/* ---------- Step 5: interactive sandbox ---------- */

export function StepTry({
  labels,
  bits,
  octets,
  networkOctets,
  onToggle,
}: {
  labels: SceneLabels;
  bits: boolean[];
  octets: number[];
  networkOctets: number[];
  onToggle: (i: number) => void;
}) {
  const size = 17;
  const gap = 4;
  const groupGap = 18;
  const total = 32 * size + 28 * gap + 3 * groupGap;
  const startX = (960 - total) / 2;
  const bitY = 190;

  const xOf = (i: number) => {
    const g = Math.floor(i / 8);
    const k = i % 8;
    return startX + g * (8 * size + 7 * gap + groupGap) + k * (size + gap);
  };

  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {bits.map((b, i) => {
        const isNet = i < 24;
        const color = isNet ? "var(--mod-networking)" : "var(--accent)";
        return (
          <motion.rect
            key={i}
            x={xOf(i)}
            y={bitY}
            width={size}
            height={size}
            rx={4}
            fill={b ? color : "var(--card)"}
            stroke={color}
            strokeWidth={1.4}
            initial={{ opacity: 0 }}
            animate={{ opacity: b ? 0.92 : 0.7 }}
            transition={{ duration: 0.2 }}
            /* w7 (A11Y lane, FINISH-LINE §7): the bit cell is a real toggle —
               keyboard users get the marks.tsx BitCell pattern (role + tabIndex
               + Enter/Space + name + pressed state), not just cursor:pointer. */
            role="button"
            tabIndex={0}
            aria-label={`bit ${i + 1} ${b ? "on" : "off"}`}
            aria-pressed={b}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onToggle(i);
              }
            }}
            style={{ cursor: "pointer" }}
            onClick={() => onToggle(i)}
          />
        );
      })}
      {[0, 1, 2, 3].map((g) => (
        <Lbl key={g} x={xOf(g * 8) + (8 * size + 7 * gap) / 2} y={bitY + 38} size={14} fill="var(--ink-2)">
          {String(octets[g])}
        </Lbl>
      ))}
      <Lbl x={xOf(0) + (xOf(23) + size - xOf(0)) / 2} y={bitY - 22} size={14} fill="var(--mod-networking-text)">
        {labels.networkPortion}
      </Lbl>
      <Lbl x={(xOf(24) + xOf(31) + size) / 2} y={bitY - 22} size={14} fill="var(--accent-deep)">
        {labels.hostPortion}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={180} y={300} width={280} height={92} rx={12} fill="var(--card)" stroke="var(--mod-networking)" strokeWidth={1.5} />
        <Lbl x={320} y={330} size={13} fill="var(--ink-2)">
          {labels.deviceAddress}
        </Lbl>
        <text
          x={320}
          y={366}
          className="svg-lbl"
          fontSize={20}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="var(--mod-networking-text)"
        >
          {octetStr(octets)}
        </text>

        <rect x={500} y={300} width={280} height={92} rx={12} fill="var(--card)" stroke="var(--accent)" strokeWidth={1.5} />
        <Lbl x={640} y={330} size={13} fill="var(--ink-2)">
          {labels.networkAddress}
        </Lbl>
        <text
          x={640}
          y={366}
          className="svg-lbl"
          fontSize={20}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="var(--accent-deep)"
        >
          {octetStr(networkOctets)}
        </text>
      </motion.g>

      <Lbl x={480} y={442} size={15} fill="var(--ink-2)">
        {labels.tryHint}
      </Lbl>
    </motion.g>
  );
}
