"use client";

/* ============================================================
   Rb-ros guided scene — the TF step (split from rb-ros-scene.tsx
   before the D13 phone branch: the 400-line budget, ORDERS 08:38
   "split them before adding"). Same tree, same pen: the edges
   draw sequentially with stepT owning the pathLength, each edge
   wearing its transform chip, the tf2 badge + /tf broadcast rate
   on top. One importer: rb-ros-scene.tsx.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip } from "../shared";
import type { RbRosLabels } from "./rb-ros-scene-labels";
import { clamp01 } from "./rb-ros-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-robotics)";

export const TF_NODES = [
  { y: 168, name: "world", color: GREEN },
  { y: 246, name: "base", color: ACC },
  { y: 324, name: "camera", color: CYAN },
  { y: 402, name: "ball", color: AMBER },
];

export function StepTf({ labels: L, stepT }: { labels: RbRosLabels; stepT: number }) {
  const tfChips = [L.tfT1, L.tfT2, L.tfT3];
  const edgeColors = [ACC, CYAN, VIOLET];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* the whole tree speaks tf2 — and /tf broadcasts at 50 Hz */}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0, ...EASE }} style={{ transformOrigin: "420px 129px" }}>
        <Chip x={420} y={129} label="tf2" color={ACC} fontSize={12} h={24} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.4 }}>
        <Chip x={490} y={129} label={L.hzTf} color={GREEN} fontSize={11.5} h={24} />
      </motion.g>

      {/* four frames of one robot, hung on one tree */}
      {TF_NODES.map((n, i) => (
        <motion.g key={n.name} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 + i * 0.25, ...EASE }} style={{ transformOrigin: `420px ${n.y}px` }}>
          <rect x={360} y={n.y - 17} width={120} height={34} rx={17} fill="var(--card)" stroke={n.color} strokeWidth={2} />
          <Lbl x={420} y={n.y + 0.5} size={13.5} weight={600} fill={n.color}>{n.name}</Lbl>
        </motion.g>
      ))}

      {/* edges draw sequentially — stepT owns the pen */}
      {[0, 1, 2].map((k) => {
        const y1 = TF_NODES[k].y + 17;
        const y2 = TF_NODES[k + 1].y - 17;
        const mid = (y1 + y2) / 2;
        return (
          <g key={k}>
            <line x1={420} y1={y1} x2={420} y2={y2} stroke={edgeColors[k]} strokeWidth={2} opacity={0.2} />
            <motion.path d={`M 420 ${y1} L 420 ${y2}`} fill="none" stroke={edgeColors[k]} strokeWidth={2.6}
              strokeLinecap="round" pathLength={clamp01(stepT * 3 - k)} />
            <g opacity={clamp01(stepT * 3 - k - 0.7)}>
              <line x1={426} y1={mid} x2={560} y2={mid} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 4" opacity={0.8} />
              <Chip x={650} y={mid} label={tfChips[k]} color={edgeColors[k]} fontSize={12} h={26} />
            </g>
          </g>
        );
      })}

      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, ...EASE }}>
        <Chip x={480} y={474} label={L.tfSummary} color={ACC} fontSize={13} />
      </motion.g>
    </motion.g>
  );
}
