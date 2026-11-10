"use client";
/* Py-lists guided scene — PARTS module (the ≤400-line split, ORDERS 12:07).
   Step 5 (the comprehension conveyor) lives here; the desktop scene file
   imports it. Same truth, same clock, zero copied data — this module
   renders only what step 5 needs, at the desktop 960×540 stage.
   One importer: py-lists-scene.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip } from "../shared";
import { ACC, CYAN, GREEN, AMBER, VIOLET, Cell, NumDot, Rotor, Pop, Fade } from "./py-lists-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import type { PyListsLabels } from "./py-lists-labels";

/* ---------- Step 5: a list born in one line ---------- */

export function StepComprehension({ labels: L }: { labels: PyListsLabels }) {
  /* the conveyor: 1,2,3 ride into the machine; 1,4,9 pop onto the shelf */
  const SRC = [260, 330, 400];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the code + its sweeping glow — the D15 shared panel; the
          sweep rides the new row band (y 164–188) */}
      <Fade delay={0.2} y={-8}>
        <PyCodePanel x={240} y={160} w={480} active={0} lines={[
          <text key="comp-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>squares</tspan>
            <tspan fill="var(--ink-2)"> = [</tspan>
            <tspan fill={CYAN}>n**2</tspan>
            <tspan fill={AMBER}> for</tspan>
            <tspan fill={VIOLET}> n</tspan>
            <tspan fill={AMBER}> in</tspan>
            <tspan fill={CYAN}> (1, 2, 3)</tspan>
            <tspan fill="var(--ink-2)">]</tspan>
          </text>,
        ]} />
        <motion.rect x={248} y={164} width={120} height={24} rx={8} fill={ACC}
          initial={{ opacity: 0.1, x: 0 }} animate={{ opacity: [0.1, 0.14, 0.1], x: [0, 180, 340] }}
          transition={{ delay: 0.5, duration: 2.2, times: [0, 0.5, 1], ease: "linear" }} />
      </Fade>

      {/* source beads */}
      {SRC.map((sx, i) => (
        <Fade key={i} delay={0.5 + i * 0.2}>
          <NumDot x={sx} y={300} n={i + 1} color={CYAN} />
        </Fade>
      ))}

      {/* the machine + its spinning rotor */}
      <Fade delay={0.9}>
        <rect x={440} y={262} width={120} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <motion.g animate={{ rotate: [0, 360] }} transition={{ delay: 1.2, duration: 2, ease: "linear", repeat: Infinity }}
          style={{ transformOrigin: "500px 284px" }}>
          <Rotor x={500} y={284} spin={0} r={8} />
        </motion.g>
        <Lbl x={500} y={314} size={13} weight={800} fill={ACC}>
          n**2
        </Lbl>
      </Fade>

      {/* the ride-in: each dot travels into the machine mouth */}
      {[0, 1, 2].map((i) => (
        <motion.g key={`ride-${i}`} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [SRC[i], SRC[i] + 60, 436, 470], y: [300, 300, 300, 300] }}
          transition={{ delay: 1.15 + i * 0.5, duration: 0.85, times: [0, 0.15, 0.85, 1], ease: "linear", opacity: { delay: 1.15 + i * 0.5, duration: 0.15 } }}>
          <circle cx={0} cy={0} r={13} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
          <Lbl x={0} y={1} size={13} weight={700} anchor="middle" fill={CYAN}>
            {i + 1}
          </Lbl>
        </motion.g>
      ))}
      {/* machine flash per arrival */}
      {[0, 1, 2].map((i) => (
        <motion.rect key={`flash-${i}`} x={440} y={262} width={120} height={76} rx={12} fill={ACC}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.18, 0] }} transition={{ delay: 1.9 + i * 0.5, duration: 0.5, times: [0, 0.35, 1] }} />
      ))}

      {/* flow arrows + the result shelf */}
      <path d="M 416 300 L 436 300" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 5" opacity={0.6} />
      <path d="M 566 300 L 640 300" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 5" opacity={0.6} />
      {["1", "4", "9"].map((v, i) => (
        <g key={v}>
          <Cell x={646 + i * 70} y={273} w={60} h={54} />
          <Pop x={676 + i * 70} y={300} delay={2.0 + i * 0.5}>
            <Lbl x={676 + i * 70} y={301} size={14} weight={800} fill={GREEN}>
              {v}
            </Lbl>
          </Pop>
        </g>
      ))}

      {/* §8 table (python3: [n**2 for n in (1, 2, 3)] → [1, 4, 9]);
          squares binds once the last square lands on the shelf (3.0 s) */}
      <Fade delay={3.0} y={8}>
        <PyVarsTable x={640} y={376} w={220} size={12.5} titleSize={13} title={L.varsTitle}
          rows={[{ name: "squares", value: "[1, 4, 9]", fresh: true }]} />
      </Fade>

      <Fade delay={0.8}>
        <Chip x={480} y={430} label={L.comprehension} color={ACC} fontSize={11.5} h={27} w={170} />
      </Fade>
      <Lbl x={480} y={474} size={12} fill="var(--ink-2)">
        {L.bornInOneLine}
      </Lbl>
    </motion.g>
  );
}
