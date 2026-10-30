"use client";

/* py-conditions step 5 (the one-line ternary), split out of
   py-conditions-scene.tsx so the scene stays under the 400-line law once
   the D15 code panels and variables tables landed on every step. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Aura, Check } from "../shared";
import type { PyConditionsLabels } from "./py-conditions-labels";
import { Bulb, BulbPulse, MemoryCell, Stamp } from "./py-conditions-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { PY_CONDITIONS_SCENE_X3, PY_CONDITIONS_SCENE_X4, PY_CONDITIONS_SCENE_X5 } from "./py-conditions-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

/* ---------- Step 5: choosing in one line ---------- */

export function StepTernary({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s5Hint}</Lbl>
      <Lbl x={480} y={128} size={12.5} fill={INK2}>{L.ternaryLine}</Lbl>
      {/* the one-line ternary (code row, data-dw-code exemption) */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        {/* the one-line ternary — the D15 shared panel; the row keeps
            its tspans (all-ASCII fragments) at the authored 15 u */}
        {/* D15 §8: the score line first (python3: score = 72 → "ناجح") */}
        <PyCodePanel x={170} y={154} w={620} size={15} active={1} lines={[
          [["score", VIOLET], [" = ", INK2], ["72", AMBER]],
          <text key="ternary-row" className="svg-lbl" fontSize={15} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>label</tspan>
            <tspan fill={INK2}> = </tspan>
            <tspan fill={GREEN}>{PY_CONDITIONS_SCENE_X3}</tspan>
            <tspan fill={AMBER}> if </tspan>
            <tspan fill={CYAN}>score {">="} 60</tspan>
            <tspan fill={AMBER}> else </tspan>
            <tspan fill={DANGER}>{PY_CONDITIONS_SCENE_X4}</tspan>
          </text>,
        ]} />
      </motion.g>
      {/* the lamp feeds the relay */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
        <Bulb x={480} y={248} r={12} />
        <BulbPulse x={480} y={248} color={GREEN} keys={[0, 1, 0.6]} times={[0, 0.45, 1]} delay={0.9} dur={0.9} />
        <line x1={480} y1={260} x2={480} y2={292} stroke={INK3} strokeWidth={1.6} />
        <polygon points="480 288, 464 316, 496 316" fill={ACC} opacity={0.9} />
      </motion.g>
      {/* the flip — the beam tilts and settles on the true side */}
      <motion.g initial={{ rotate: 0 }} animate={{ rotate: [0, -9, 5, -9] }}
        transition={{ delay: 1.5, duration: 1.3, times: [0, 0.4, 0.7, 1], ease: "easeInOut" }}
        style={{ transformOrigin: "480px 318px" }}>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 0.5 }}>
          <Aura x={368} y={318} r={24} color={GREEN} pulse={false} />
        </motion.g>
        <line x1={368} y1={318} x2={592} y2={318} stroke={ACC} strokeWidth={3} strokeLinecap="round" />
        <circle cx={368} cy={318} r={15} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <motion.circle cx={368} cy={318} r={15} fill={GREEN}
          initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 2.0, duration: 0.4 }} />
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.4 }} transition={{ delay: 2.0, duration: 0.4 }}>
          <circle cx={592} cy={318} r={15} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        </motion.g>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
        <Lbl x={368} y={366} size={12} weight={700} fill={GREEN}>{L.trueChip}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.45] }} transition={{ delay: 1.3, duration: 1.2, times: [0, 0.5, 1] }}>
        <Lbl x={592} y={366} size={12} weight={700} fill={DANGER}>{L.falseChip}</Lbl>
      </motion.g>
      {/* the result stamps into the label cell */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <MemoryCell x={700} y={296} w={180} h={84} name="label" />
      </motion.g>
      <Stamp x={790} y={347} delay={2.9}>
        <Lbl x={790} y={347} size={18} weight={800} fill={GREEN}>{PY_CONDITIONS_SCENE_X5.trim()}</Lbl>
      </Stamp>
      <Stamp x={894} y={292} delay={3.15}>
        <Check x={894} y={292} size={16} color={GREEN} />
      </Stamp>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 0.4 }}>
        <PyVarsTable x={60} y={290} w={200} title={L.varsTitle} rows={[
          { name: "score", value: "72" },
          { name: "label", value: `\u2066${PY_CONDITIONS_SCENE_X5.trim()}\u2069`, fresh: true },
        ]} />
      </motion.g>
    </motion.g>
  );
}
