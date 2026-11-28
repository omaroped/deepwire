"use client";

/* ============================================================
   SUBNETTING scene STEP SUBTREES (desktop) — the nat-scene-steps
   pattern. ORDERS 08:33 (Nov 1): e441c0f9 left subnetting-scene.tsx
   at 407 lines against the ≤400 guided-scene budget, so test:ci
   went red at Law 9. This sibling carries StepOne (the one-huge-
   /24 broadcast grid) out of the scene file VERBATIM — the desktop
   scene-overlap gate auto-appends `*-scene-steps.tsx` (its own
   discovery, the nat precedent), so the combined scanned source is
   unchanged and no floor, census or ratchet moves. The cap was
   never raised; no gate was touched.

   One importer: subnetting-scene.tsx.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Device, Lbl, Chip } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { SubnettingLabels } from "./subnetting-labels";

const DANGER = "var(--danger)";

/* ---------- Step 1: one huge network ---------- */

export function StepOne({ labels }: { labels: SubnettingLabels }) {
  const cols = [230, 410, 590, 770];
  const rows = [230, 370];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.oneNetHint}
      </Lbl>

      <rect x={140} y={140} width={680} height={300} rx={18} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} strokeDasharray="8 6" />
      <Lbl x={480} y={166} size={12} fill={DANGER}>
        {labels.broadcastDomain}
      </Lbl>
      <Chip x={758} y={166} label="/24 · 256" color="var(--ink-2)" fontSize={12} h={26} />

      {/* 8 device cards, all lighting together on broadcast */}
      {rows.flatMap((ry, r) =>
        cols.map((cx, c) => (
          <motion.g key={`${r}-${c}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + (r * 4 + c) * 0.06, ...EASE }}>
            <motion.rect
              x={cx - 60}
              y={ry - 30}
              width={120}
              height={60}
              rx={10}
              fill="var(--panel)"
              stroke="var(--ink-3)"
              strokeWidth={1.4}
              animate={{ stroke: DANGER, fill: `color-mix(in srgb, ${DANGER} 10%, var(--panel))` }}
              transition={{ delay: 1.0, duration: 0.4 }}
            />
            <Device x={cx - 26} y={ry} kind={c % 2 ? "pc" : "laptop"} color="var(--ink-2)" scale={0.72} />
            <Lbl x={cx + 30} y={ry} size={11} fill="var(--ink-2)">
              {`.${r * 4 + c + 10}`}
            </Lbl>
          </motion.g>
        ))
      )}

      {/* the broadcast ripple from the center — outer ring 150 -> 120 (the FL18
          net3w label-crossing keys, owner w8b): at r=150 the ring's right arc
          crossed the column-2 device labels' boxes (.12/.16, left edge 611.4 u)
          and its top arc dipped into the EN «one broadcast domain» hint box
          (bbox top 157.1 u); r=120 keeps the corridor <= 601.75 u right and
          <= 181.75 u top — >= 9.6 u / >= 7 u clear, no text moved, no shrink. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.3 }}>
        <circle cx={480} cy={300} r={10} fill={DANGER} opacity={0.9} />
        {[46, 96, 120].map((r) => (
          <motion.circle
            key={r}
            cx={480}
            cy={300}
            r={r}
            fill="none"
            stroke={DANGER}
            strokeWidth={2}
            initial={{ opacity: 0 }}
            /* one-shot entrance pulse → hold at the active opacity (motion law:
               guided scenes must reach quiescence) */
            animate={{ opacity: [0, 0.8, 0.3] }}
            transition={{ duration: 1.6, times: [0, 0.5, 1] }}
          />
        ))}
      </motion.g>

      <Lbl x={480} y={478} size={13} fill={DANGER}>
        {labels.everyoneHears}
      </Lbl>
    </motion.g>
  );
}
