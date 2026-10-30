"use client";
/* Py-dicts guided scene — PARTS module (the ≤400-line split, ORDERS 12:07).
   Step 5 (the comprehension cabinet) lives here; the desktop scene file
   imports it. Same truth, same clock, zero copied data — this module
   renders only what step 5 needs, at the desktop 960×540 stage.
   One importer: py-dicts-scene.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Aura } from "../shared";
import { ACC, CYAN, AMBER, VIOLET, Drawer, Fade } from "./py-dicts-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { PyDictsLabels } from "./py-dicts-labels";

/* ---------- Step 5: a cabinet born in one line ---------- */

const COMP_Y = [216, 294, 372];

export function StepComprehension({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>
      <Fade delay={0.25} y={-8}>
        {/* the D15 shared panel — the comprehension row runs */}
        <PyCodePanel x={250} y={154} w={460} active={0} lines={[
          <text key="comp-row" className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>squares</tspan>
            <tspan fill="var(--ink-2)"> = {"{"}</tspan>
            <tspan fill={VIOLET}>n</tspan>
            <tspan fill="var(--ink-2)">: </tspan>
            <tspan fill={CYAN}>n**2</tspan>
            <tspan fill={AMBER}> for </tspan>
            <tspan fill={VIOLET}>n</tspan>
            <tspan fill={AMBER}> in </tspan>
            <tspan fill={CYAN}>(1, 2, 3)</tspan>
            <tspan fill="var(--ink-2)">{"}"}</tspan>
          </text>,
        ]} />
        {/* the code line sweeps its glow as it executes — re-aligned
            to the shared panel's row band (y 158–180) */}
        <motion.rect x={258} y={158} width={110} height={22} rx={8} fill={ACC}
          initial={{ opacity: 0.1, x: 0 }} animate={{ opacity: [0.1, 0.16, 0.1], x: [0, 170, 340] }}
          transition={{ delay: 0.5, duration: 2.0, times: [0, 0.5, 1], ease: "linear" }} />
      </Fade>
      {/* final cabinet Aura (sanctioned pulse) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.6 }}>
        <Aura x={530} y={315} r={160} color={ACC} />
      </motion.g>
      {["1", "2", "3"].map((k, i) => (
        <motion.g key={k} initial={{ opacity: 0, scale: 0.72 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.95 + i * 0.25, ...EASE }} style={{ transformOrigin: `530px ${COMP_Y[i] + 29}px` }}>
          <Drawer x={390} y={COMP_Y[i]} w={280} k={k} v={["1", "4", "9"][i]} platePop={1.2 + i * 0.25} />
        </motion.g>
      ))}
      {/* D15 §8: squares binds once the expression finishes
          (python3: {n: n**2 for n in (1, 2, 3)} → {1: 1, 2: 4, 3: 9}) */}
      <Fade delay={2.3} y={8}>
        <PyVarsTable x={700} y={230} w={220} title={L.varsTitle}
          rows={[{ name: "squares", value: "\u2066{1: 1, 2: 4, 3: 9}\u2069", fresh: true }]} />
      </Fade>
      <Fade delay={2.55} y={8}>
        <Chip x={480} y={470} label={L.comprehension} color={ACC} fontSize={12} h={27} />
      </Fade>
    </motion.g>
  );
}
