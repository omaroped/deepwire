/* ============================================================
   Py-types scene — Step 5 dynamic typing (split from
   py-types-scene.tsx, W6-P6.1 file-size ratchet).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check } from "../shared";
import type { PyTypesLabels } from "./py-types-labels";
import { PY_TYPES_SCENE_X4, PY_TYPES_SCENE_T5 } from "./py-types-scene-texts";
import { TypedValue, BadgePill } from "./py-types-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";

/* ---------- Step 5: dynamic typing — the name never moves ---------- */

export function StepDynamic({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* the code line */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        {/* the D15 shared panel — the rebinding line runs; the Arabic
            string rides the row as on dev (scene text, not a loop site) */}
        <PyCodePanel x={250} y={146} w={460} active={0} size={16} lines={[
          <text key="dyn-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>x</tspan>
            <tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={CYAN}>5</tspan>
            <tspan fill="var(--ink-2)"> … </tspan>
            <tspan fill={VIOLET}>x</tspan>
            <tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={GREEN}>{PY_TYPES_SCENE_X4}</tspan>
          </text>,
        ]} />
        {/* the §8 variables table — the name kept its tag, the object changed */}
        <PyVarsTable x={730} y={136} w={170} title={L.varsTitle} rows={[
          { name: "x", value: `\u2066${PY_TYPES_SCENE_X4}\u2069`, fresh: true },
        ]} />
      </motion.g>

      {/* the name tag x — FIXED, never moves */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <Lbl x={480} y={204} size={12.5} fill={VIOLET}>{L.nameFlips}</Lbl>
        <rect x={430} y={218} width={100} height={34} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} />
        <Lbl x={480} y={235} size={15} weight={700} anchor="middle" fill={VIOLET}>x</Lbl>
        <line x1={480} y1={252} x2={480} y2={302} stroke={VIOLET} strokeWidth={1.6} />
      </motion.g>

      {/* the old int value: attached at rest, then exits left */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 0, -40] }} transition={{ duration: 2.4, delay: 0.35, times: [0, 0.15, 0.4, 0.7], ease: "easeIn" }}>
        <TypedValue x={480} y={330} value="5" color={CYAN} w={110} />
      </motion.g>

      {/* the new str value enters from the right; its badge stamps on */}
      <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.05, ...EASE }}>
        <TypedValue x={480} y={330} value={PY_TYPES_SCENE_T5} color={GREEN} w={150} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.6, duration: 0.32, ...EASE }} style={{ transformOrigin: "547px 306px" }}>
        <BadgePill x={547} y={306} label="str" color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.1, duration: 0.25, ...EASE }} style={{ transformOrigin: "480px 386px" }}>
        <Check x={480} y={386} size={20} color={GREEN} />
      </motion.g>

      <motion.g data-motion-map="rule-chip:type-follows-value" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.35, ...EASE }}>
        <Chip x={480} y={442} label={L.typeFollowsValue} color={ACC} fontSize={12} h={27} />
      </motion.g>
      <Lbl x={480} y={490} size={12.5} fill="var(--ink-2)">{L.dynamicChip}</Lbl>
    </motion.g>
  );
}
