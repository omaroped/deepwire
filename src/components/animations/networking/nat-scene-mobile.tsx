"use client";

/* ============================================================
   NAT scene — MOBILE composition (D16 Wave 3, ORDERS 08:48).
   Below 640 px the 960×540 stage scaled the table to ~4-5 px —
   unreadable (the Director's Law 2 reject). This page is authored
   AT the phone width (viewBox 390×680, rendered ≈ 358 px):
   the top band stacks LAN → router → ISP (the packet's vertical
   lane, the token flipping priv→pub EXACTLY at the gateway box
   centre), and the translation table — the lesson's subject —
   is its own FULL-WIDTH card below. Nothing authored under
   12 u (12 × 358/390 = 11.02 px ≥ 11 px, the group-F font law);
   the table rows/heads read at 13 u (≈ 11.9 px).

   Same ONE-source discipline as the desktop lanes: every box,
   lane and row rect comes from nat-table.ts's M_* constants —
   the scene consumes them, the CI law recomputes them. Zero
   hand-typed addresses: every token is rowFor()/headerLines()
   output. ONE importer: nat-scene.tsx (useNarrowViewport(640),
   the SSR-safe D4l pattern).

   File-size ratchet: the five step panels live in
   nat-scene-mobile-steps.tsx (imported back through the barrel
   re-export below); THIS module keeps the phone furniture
   (Hint / NoteLines / MPanel / the persistent MStack).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Device, Lbl, Wire } from "../shared";
import { SCENE_EASE as EASE } from "../motion";
import type { NatLabels } from "./nat-labels";
import {
  M_GATE, M_GATE_BOX, M_HOUSE, M_ISP, M_ISP_LBL_Y, M_LAN_XS, M_LAN_Y,
  M_CLOUD_TOP,
} from "./nat-table";
import { ACC, CYAN, FLOW_COLORS, GREEN, VIOLET } from "./nat-scene-steps";

/* ---------- shared phone furniture ---------- */

/* greedy wrap at 38 chars after the authored separators — every line
   at the 14.5 u floor stays ≤ 38 × 0.52 × 14.5 ≈ 287 px (AR) and the
   measured EN lines ≤ 274 px ≤ the card's 310 px inner width (the
   group-F heading law; M_CARD_INNER in nat-table). 38 is the largest
   limit whose WORST measured EN line still fits (lim 41 → 312 px). */
export const mWrapLines = (s: string): string[] => {
  if (s.length <= 38) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 38 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

/* the hint lane above the band (≤ 2 lines, y 54..78) */
export function MHint({ text }: { text: string }) {
  const lines = mWrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [54, 76] : [62];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={14.5} fill="var(--ink-2)">{ln}</Lbl>
      ))}
    </>
  );
}

/* a centred note inside the card: ≤ 2 wrapped lines from y down */
export function MNoteLines({ text, y, size = 14.5, color = "var(--ink-2)" }: {
  text: string; y: number; size?: number; color?: string;
}) {
  const lines = mWrapLines(text).slice(0, 2);
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={y + i * 21} size={size} fill={color}>{ln}</Lbl>
      ))}
    </>
  );
}

/* the full-width card below the band (y 446..636 — the table's home) */
export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* ---------- the persistent stacked stage: LAN → router → ISP ----------
   The house with the three real devices on one row, the vertical
   trunk down through the gateway box to the ISP cloud. The packet
   lane is the vertical centre line: a packet crosses the machine
   and its token flips priv→pub exactly at the box centre (the
   M_PACKET_Y law). Steps 0-4 all render it; the step panels add
   the chips/packets/bounce overlays. */

export function MStack({ labels: L }: { labels: NatLabels }) {
  return (
    <g>
      {/* the house — one compact outline around the device row */}
      <rect x={M_HOUSE.x} y={M_HOUSE.y} width={M_HOUSE.w} height={M_HOUSE.h} rx={10}
        fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
      <Lbl x={M_HOUSE.x + 12} y={M_HOUSE.y + 18} size={14.5} weight={700} anchor="start" fill="var(--ink-2)">
        {L.home}
      </Lbl>

      {/* the three real devices, one row — names inside the house */}
      {M_LAN_XS.map((x, i) => (
        <Device key={i} x={x} y={M_LAN_Y} kind={i === 0 ? "laptop" : i === 1 ? "phone" : "pc"}
          label={L[i === 0 ? "laptop" : i === 1 ? "phone" : "console"]}
          color={[CYAN, GREEN, VIOLET][i]} scale={0.92} />
      ))}

      {/* the vertical trunk: house → gateway → ISP (the ONE wire out) */}
      <Wire d={`M ${M_GATE.x} ${M_HOUSE.y + M_HOUSE.h} L ${M_GATE.x} ${M_GATE_BOX.y}`} color="var(--ink-3)" width={2} />
      <Wire d={`M ${M_GATE.x} ${M_GATE_BOX.y + M_GATE_BOX.h} L ${M_GATE.x} ${M_CLOUD_TOP}`} color="var(--ink-3)" width={2} flow flowSpeed={4} glowClass="dw-glow-networking" />

      {/* the gateway machine + the ISP cloud (label beside the wire) */}
      <rect x={M_GATE_BOX.x} y={M_GATE_BOX.y} width={M_GATE_BOX.w} height={M_GATE_BOX.h} rx={12}
        fill="var(--accent-tint)" stroke={ACC} strokeWidth={2} />
      <Device x={M_GATE.x} y={M_GATE.y} kind="router" color={ACC} scale={1.15} />
      <Device x={M_ISP.x} y={M_ISP.y} kind="cloud" color="var(--ink-2)" scale={1.1} />
      <Lbl x={M_ISP.x} y={M_ISP_LBL_Y} size={14.5} weight={700} fill="var(--ink-2)">{L.isp}</Lbl>
    </g>
  );
}

export {
  MStepOne, MStepInside, MStepTranslate, MStepReturn, MStepWalls,
} from "./nat-scene-mobile-steps";
