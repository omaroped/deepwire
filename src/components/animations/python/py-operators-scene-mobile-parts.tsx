"use client";

/* ============================================================
   Py-operators MOBILE parts (W6-P6.1 barrel) — the D15 §8 \`asg\`
   token builder + the s5 compact redraw (precedence, 390x230: the
   two running lines, the a/b box, the two evaluation trees side by
   side split by a hairline divider — the old 184 u tree cards
   retire into the divider, the tree truth unchanged; the MCard's
   «precedence» / «parentheses win» retire disclosed, the hint
   carries «parentheses settle it» verbatim on stage).
   One importer: py-operators-scene-mobile.tsx.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura } from "../shared";
import { Stamp } from "./py-operators-kit";
import { PyCodePanel, type PyCodeTok } from "./py-code-panel";
import type { PyOperatorsLabels } from "./py-operators-labels";
import { Hint, VarsBox } from "./py-operators-scene-mobile-steps";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const CYAN = "var(--net-cyan)";
const ACC = "var(--mod-python)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

/* D15 §8: one code line per statement — name VIOLET, operator
   AMBER, literal CYAN (the desktop scene's own helper). */
export const asg = (name: string, ...rest: Array<[string, "op" | "lit" | "var"]>): PyCodeTok[] => [
  [name, VIOLET],
  [" = ", INK2],
  ...rest.map(([t, k]): PyCodeTok => [t, k === "op" ? AMBER : k === "var" ? VIOLET : CYAN]),
];

type PTNode = { x: number; y: number; label: string; color: string; at: number };

/* one evaluation tree (no card: the divider at x 195 splits the two):
   nodes as h20 chips, edges drawn parent-bottom -> child-top, the
   binding name over its result chip at the right of the half */
function PT({ nodes, edges, name, result, bubble }: {
  nodes: PTNode[]; edges: Array<[number, number, number]>; name: { x: number; label: string };
  result: { label: string; color: string; at: number };
  bubble?: { x: number; y: number; rx: number; ry: number; at: number };
}) {
  return (
    <g>
      {edges.map(([p, c, at], i) => (
        <motion.path key={`e${i}`} d={`M ${nodes[p].x} ${nodes[p].y + 9} L ${nodes[c].x} ${nodes[c].y - 9}`} fill="none" stroke={INK3} strokeWidth={1.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: at, duration: 0.35, ease: "linear" }} />
      ))}
      {bubble ? (
        <motion.ellipse cx={bubble.x} cy={bubble.y} rx={bubble.rx} ry={bubble.ry} fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 5" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.9 }} transition={{ delay: bubble.at, duration: 0.5, ease: "linear" }} />
      ) : null}
      {nodes.map((n) => (
        <Stamp key={`${n.label}-${n.x}`} at={n.at} ox={n.x} oy={n.y} from={0.6}><Chip x={n.x} y={n.y} label={n.label} color={n.color} fontSize={16} h={18} w={24} /></Stamp>
      ))}
      <g data-dw-code="true">
        <Lbl x={name.x} y={134} size={16} weight={700} fill={VIOLET}>{name.label}</Lbl>
        <Stamp at={result.at} ox={name.x} oy={158}>
          <Aura x={name.x} y={158} r={16} color={result.color} pulse={false} />
          <Chip x={name.x} y={158} label={result.label} color={result.color} fontSize={16} h={22} w={40} glow />
        </Stamp>
      </g>
    </g>
  );
}

/* a = 2 + 3 * 4: + at the root, * binds first underneath */
const TREE_L = {
  nodes: [
    { x: 72, y: 134, label: "+", color: VIOLET, at: 0.3 }, { x: 42, y: 154, label: "2", color: CYAN, at: 0.65 },
    { x: 102, y: 154, label: "*", color: AMBER, at: 0.85 }, { x: 84, y: 174, label: "3", color: CYAN, at: 1.2 },
    { x: 120, y: 174, label: "4", color: CYAN, at: 1.35 },
  ] as PTNode[],
  edges: [[0, 1, 0.45], [0, 2, 0.65], [2, 3, 1.0], [2, 4, 1.15]] as Array<[number, number, number]>,
  name: { x: 162, label: "a" },
  result: { label: "14", color: GREEN, at: 2.15 },
};
/* b = (2 + 3) * 4: the parentheses lift + under the * root */
const TREE_R = {
  nodes: [
    { x: 270, y: 134, label: "*", color: VIOLET, at: 1.3 }, { x: 240, y: 154, label: "+", color: AMBER, at: 1.65 },
    { x: 300, y: 154, label: "4", color: CYAN, at: 1.85 }, { x: 222, y: 174, label: "2", color: CYAN, at: 2.2 },
    { x: 258, y: 174, label: "3", color: CYAN, at: 2.35 },
  ] as PTNode[],
  edges: [[0, 1, 1.45], [0, 2, 1.65], [1, 3, 2.0], [1, 4, 2.15]] as Array<[number, number, number]>,
  name: { x: 346, label: "b" },
  result: { label: "20", color: GREEN, at: 3.25 },
  bubble: { x: 240, y: 166, rx: 38, ry: 18, at: 2.45 },
};

/* ---------- s5 (390x230): precedence, the two evaluation trees ---------- */

export function PyOperatorsParensFit({ labels: L }: { labels: PyOperatorsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-03 · OPERATORS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s5Hint} />
        {/* D15-line: the two running lines (bar on b) */}
        <PyCodePanel x={16} y={52} w={218} lineNumbers={false} size={16} active={1}
          lines={[asg("a", ["2", "lit"], [" + ", "op"], ["3", "lit"], [" * ", "op"], ["4", "lit"]), asg("b", ["(2", "lit"], [" + ", "op"], ["3)", "lit"], [" * ", "op"], ["4", "lit"])]} />
        <VarsBox x={246} y={54} w={128} title={L.varsTitle}
          rows={[{ name: "a", value: "14" }, { name: "b", value: "20", fresh: true }]} />
        <line x1={195} y1={124} x2={195} y2={182} stroke="var(--hairline)" strokeWidth={1.4} />
        <PT {...TREE_L} />
        <PT {...TREE_R} />
      </motion.g>
    </Scene>
  );
}
