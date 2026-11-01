"use client";
/* py-modules DESKTOP scene — PARTS module (the ≤400-line split,
   ORDERS 12:26, the W6-P6.1 barrel pattern). Steps 1–2 — the
   file→module fold and the whole-module import — live here verbatim;
   the scene file imports them back. Same 960×540 truth, same clocks,
   zero copied data. One importer: py-modules-scene.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Aura } from "../shared";
import type { PyModulesLabels } from "./py-modules-labels";
import {
  ACC, CYAN, GREEN, AMBER, VIOLET,
  Fade, Pop, Crate, CrateRow, CodeRow, FileDoc, arrowHead,
} from "./py-modules-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

/* ---------- Step 1: the file becomes a module ---------- */

/* D15 skip: step 1 runs no code — it shows a file being saved as a
   module, so there is no line to highlight and no variable bound yet. */
export function StepFileToModule({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the file — mytools.py */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ delay: 0.75, duration: 1.5, times: [0, 0.12, 0.3, 1] }}>
          <FileDoc x={130} y={180} w={130} h={170} />
        </motion.g>
        <Chip x={195} y={388} label={L.fileChip} color={CYAN} fontSize={12.5} h={27} />
      </motion.g>

      {/* the fold — the file squashes and flies into the crate */}
      <motion.g initial={{ opacity: 0, x: 0, y: 0, scaleX: 1, rotate: 0 }}
        animate={{ opacity: [0, 1, 1, 0], x: [0, 230, 500, 540], y: [0, 12, 4, 0], scaleX: [1, 0.72, 0.32, 0.14], rotate: [0, -7, 5, 0] }}
        transition={{ delay: 0.75, duration: 1.5, times: [0, 0.3, 0.7, 1], ease: "linear" }} style={{ transformOrigin: "195px 265px" }}>
        <FileDoc x={130} y={180} w={130} h={170} />
      </motion.g>

      {/* the import bridge draws itself */}
      <motion.path d="M 300 292 L 566 292" fill="none" stroke={ACC} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.95, duration: 0.6, ease: "linear" }} />
      <Pop x={578} y={292} delay={1.5}>{arrowHead(578, 292, 0, ACC)}</Pop>
      <Fade delay={1.2} y={-6}>
        <Lbl x={433} y={274} size={12.5} weight={700} fill={ACC}>import</Lbl>
      </Fade>

      {/* the module crate stamps in where the file lands */}
      <motion.g initial={{ opacity: 0, scale: 1.18, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 2.0, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "750px 290px" }}>
        <Aura x={750} y={290} r={140} color={ACC} pulse={false} />
        <Crate x={620} y={200} w={260} h={180} label="" />
        {/* the plate relabels: mytools.py → mytools */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0, 0] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.12, 0.52, 0.56, 1] }}>
          <Lbl x={750} y={200.5} size={13} weight={800} fill="var(--card)">mytools.py</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.54, 0.62, 1] }}>
          <Lbl x={750} y={200.5} size={13} weight={800} fill="var(--card)">{L.moduleChip}</Lbl>
        </motion.g>
        {/* export chips stamp on the crate face */}
        {["greet()", "helper()"].map((nm, i) => (
          <motion.g key={nm} initial={{ opacity: 0, scale: 1.5, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 2.55 + i * 0.25, duration: 0.4, ease: CURVE.standard }} style={{ transformOrigin: `750px ${264 + i * 52}px` }}>
            <CrateRow x={645} y={264 + i * 52} w={210} label={nm} color={GREEN} />
          </motion.g>
        ))}
      </motion.g>

      <Pop x={862} y={214} delay={3.35}><Check x={862} y={214} size={17} color={GREEN} /></Pop>
      <Fade delay={3.55}>
        <Lbl x={750} y={412} size={12.5} fill="var(--ink-2)">{L.wholeModule}</Lbl>
      </Fade>

      {/* D15-line: the line that makes the file a module runs here —
          no variable state on this step (the import binds the module
          name only on the NEXT step's import) */}
      <Fade delay={0.5} y={-6}>
        <PyCodePanel x={350} y={430} w={260} lineNumbers={false} active={0} lines={[
          <text key="import-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>import</tspan>
            <tspan fill={CYAN}> mytools</tspan>
          </text>,
        ]} />
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 2: import fetches the whole module ---------- */

export function StepImport({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* the import line */}
      <Fade delay={0.2}>
        {/* the D15 shared panel — the import line runs */}
        <PyCodePanel x={330} y={134} w={300} active={0} size={14} lines={[
          [["import", AMBER], [" math", CYAN]],
        ]} />
        {/* the §8 variables table — the module binding */}
        <PyVarsTable x={660} y={134} w={180} title={L.varsTitle}
          rows={[{ name: "math", value: "module", fresh: true }]} />
      </Fade>

      {/* the namespace shelf draws itself */}
      <motion.path d="M 560 356 L 900 356" fill="none" stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.5, ease: "linear" }} />
      <Fade delay={0.7}>
        <Lbl x={705} y={378} size={12.5} fill="var(--ink-2)">{L.namespaceShelf}</Lbl>
      </Fade>

      {/* the math crate drops onto the shelf + settles */}
      <motion.g initial={{ opacity: 0, y: -150 }} animate={{ opacity: [0, 1, 1, 1], y: [-150, 6, -12, 0] }}
        transition={{ delay: 0.6, duration: 1.15, times: [0, 0.62, 0.8, 1], ease: "linear" }}>
        <Crate x={560} y={206} w={280} h={150} label="math" slot="left" />
      </motion.g>

      {/* the crate's tools pop in */}
      {["pi", "sqrt()", "floor()", "sin()"].map((nm, i) => (
        <Pop key={nm} x={700} y={240 + i * 30} delay={1.8 + i * 0.25}>
          <CrateRow x={590} y={240 + i * 30} w={220} label={nm} color={GREEN} />
        </Pop>
      ))}

      {/* the pull route draws, then the sqrt chip rides it out of the slot */}
      <motion.path d="M 600 281 L 520 281 L 452 318 L 358 318" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5" initial={{ pathLength: 0, opacity: 0.8 }} animate={{ pathLength: 1, opacity: 0.8 }} transition={{ delay: 2.45, duration: 0.45, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 600, y: 281 }} animate={{ opacity: [0, 1, 1, 1], x: [600, 520, 452, 358], y: [281, 281, 318, 318] }}
        transition={{ delay: 2.8, duration: 1.05, times: [0, 0.42, 0.72, 1], ease: "linear" }}>
        <Chip x={0} y={0} label="sqrt" color={GREEN} fontSize={12.5} h={26} lift />
      </motion.g>

      {/* the namespaced call card */}
      <Fade delay={0.45}>
        <rect x={100} y={254} width={290} height={136} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={245} y={282} size={12.5} fill={VIOLET}>{L.namespaced}</Lbl>
        <rect x={336} y={300} width={44} height={36} rx={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="4 4" />
        <CodeRow x={228} y={318} size={13.5} anchor="middle">
          <tspan fill={CYAN}>math</tspan>
          <tspan fill="var(--ink-2)">.</tspan>
          <tspan fill={GREEN}>sqrt(16)</tspan>
        </CodeRow>
        <motion.g initial={{ opacity: 0, scale: 1.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.9, duration: 0.4, ease: CURVE.standard }} style={{ transformOrigin: "245px 360px" }}>
          <Lbl x={245} y={360} size={19} weight={800} fill={GREEN}>→ 4.0</Lbl>
        </motion.g>
        <Pop x={352} y={360} delay={4.1}><Check x={352} y={360} size={16} color={GREEN} /></Pop>
      </Fade>

      <Fade delay={2.5}>
        <Lbl x={475} y={256} size={12.5} fill="var(--ink-2)">{L.pullOut}</Lbl>
      </Fade>
    </motion.g>
  );
}
