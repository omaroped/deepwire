"use client";

/* ============================================================
   Rb-frames DIAGRAM STEPS — file-size ratchet split (W6-P6.1
   barrel pattern): StepTree (the world→base→camera→ball tree)
   and StepEverywhere (the shared-language diagram) moved
   VERBATIM out of rb-frames-scene.tsx (433 L > 400 budget),
   with their TREE_X / TREE_YS / LITF constants. Both are pure
   step diagrams — no morph machinery, no persistent stage.
   One importer: rb-frames-scene.tsx.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { ACC, AMBER, CYAN, VIOLET, MiniTaskGlyph, TreeChain } from "./rb-frames-kit";
import type { RbFramesLabels } from "./rb-frames-scene-labels";

/* ---------- Step 3 (idx 2): the tree answers ----------
   world → base → camera → ball pills; one transform chip per branch;
   a query pulse walks ball→world lighting every hop it crosses. */

const TREE_X = 440;
const TREE_YS = [156, 238, 320, 402];
/* pulse arrival fractions per node (world, base, camera, ball) */
const LITF = [0.91, 0.577, 0.244, 0.02];

export function StepTree({ labels: L }: { labels: RbFramesLabels }) {
  const names = [L.nWorld, L.nBase, L.nCamera, L.nBall];
  const colors = [AMBER, ACC, VIOLET, CYAN];
  const W = 210;
  const H = 44;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      <TreeChain x={TREE_X} ys={TREE_YS} w={W} h={H} names={names} colors={colors} />

      {/* one transform chip rides each branch */}
      {TREE_YS.slice(0, -1).map((y, i) => (
        <motion.g key={names[i]} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1 + i * 0.15, ...EASE }} style={{ transformOrigin: `640px ${(y + TREE_YS[i + 1]) / 2}px` }}>
          <Chip x={640} y={(y + TREE_YS[i + 1]) / 2} label={L.rDotT} color={colors[i + 1]} fontSize={12} h={26} />
        </motion.g>
      ))}

      {/* a query pulse walks ball→world, lighting every hop */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25, duration: 0.4 }}>
        <Lbl x={TREE_X} y={444} size={12.5} fill={CYAN}>{L.query}</Lbl>
      </motion.g>
      <motion.g initial={{ y: 402 }} animate={{ y: [402, 361, 320, 279, 238, 197, 156] }} transition={{ duration: 2.3, delay: 1.5, times: [0, 0.167, 0.333, 0.5, 0.667, 0.833, 1], ease: "linear" }}>
        <motion.circle cx={TREE_X} r={5.5} fill={ACC} className="dw-glow-robotics" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0, 1, 0, 1, 0] }} transition={{ duration: 2.3, delay: 1.5, times: [0, 0.08, 0.333, 0.383, 0.667, 0.717, 1] }} />
      </motion.g>
      {TREE_YS.map((y, i) => (
        <motion.rect key={names[i]} x={TREE_X - W / 2} y={y - H / 2} width={W} height={H} rx={H / 2} fill="none" stroke={colors[i]} strokeWidth={3.5}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 2.3, delay: 1.5, times: [0, Math.max(0.001, LITF[i] - 0.015), LITF[i], 1] }} />
      ))}

      <Lbl x={480} y={496} size={12.5} fill="var(--ink-2)">{L.s2Footer}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 5 (idx 4): everywhere — the shared language ---------- */

export function StepEverywhere({ labels: L }: { labels: RbFramesLabels }) {
  const names = [L.nWorld, L.nBase, L.nCamera, L.nBall];
  const colors = [AMBER, ACC, VIOLET, CYAN];
  const rows = [
    { y: 192, kind: "arm" as const, color: AMBER, name: L.usrArm },
    { y: 290, kind: "rover" as const, color: ACC, name: L.usrRover },
    { y: 388, kind: "eye" as const, color: VIOLET, name: L.usrEye },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* the tree again — now a shared vocabulary */}
      <TreeChain x={250} ys={[168, 240, 312, 384]} w={180} h={40} names={names} colors={colors} size={13.5} />

      {/* every robot broadcasts into tf2 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.5 }}>
        <line x1={344} y1={168} x2={398} y2={168} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="3 5" />
        <Chip x={430} y={168} label="tf2" color={ACC} fontSize={13} h={30} />
      </motion.g>

      {/* questions between frames, everywhere */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <rect x={560} y={140} width={340} height={300} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <line x1={576} y1={243} x2={884} y2={243} stroke="var(--hairline)" strokeWidth={1.2} />
        <line x1={576} y1={337} x2={884} y2={337} stroke="var(--hairline)" strokeWidth={1.2} />
      </motion.g>
      {rows.map((r, i) => (
        <motion.g key={r.kind} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.25, ...EASE }}>
          <MiniTaskGlyph kind={r.kind} x={606} y={r.y} color={r.color} />
          <Lbl x={748} y={r.y + 1} size={12.5} fill="var(--ink)">{r.name}</Lbl>
        </motion.g>
      ))}

      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.5 }}>
        <Chip x={480} y={508} label={L.summary} color={ACC} fontSize={13} h={28} />
      </motion.g>
    </motion.g>
  );
}
