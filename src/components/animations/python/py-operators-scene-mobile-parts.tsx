"use client";

/* ============================================================
   Py-operators MOBILE parts (W6-P6.1 barrel) — the shared phone
   primitives (Hint lane, MCard, the D15 §8 `asg` token builder)
   + step 5 (parentheses). One importer:
   py-operators-scene-mobile.tsx. D15-line (FINISH-LINE 20): the
   phone steps run the SHARED PyCodePanel (bar on the running
   statement) and the bindings ride the SHARED PyVarsTable — both
   inside the at-rest stage window (the measured ~270 u crop at
   390), the accepted py-exceptions phone pattern.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Aura } from "../shared";
import { Stamp } from "./py-operators-kit";
import { PyCodePanel, PyVarsTable, type PyCodeTok } from "./py-code-panel";
import type { PyOperatorsLabels } from "./py-operators-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const CYAN = "var(--net-cyan)";
const ACC = "var(--mod-python)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

export const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

/* the compact (390x230) hint lane: <= 2 lines above the code row at y 58 */
export function HintC({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [24, 46] : [36];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* D15 §8: one code line per statement — name VIOLET, operator
   AMBER, literal CYAN (the desktop scene's own helper). */
export const asg = (name: string, ...rest: Array<[string, "op" | "lit" | "var"]>): PyCodeTok[] => [
  [name, VIOLET],
  [" = ", INK2],
  ...rest.map(([t, k]): PyCodeTok => [t, k === "op" ? AMBER : k === "var" ? VIOLET : CYAN]),
];

type PTNode = { x: number; y: number; label: string; color: string; at: number };
type PTEdge = { x1: number; y1: number; x2: number; y2: number; at: number };

function PT({ x0, stroke, title, cardAt, nodes, edges, result, bubble }: {
  x0: number; stroke: string; title: string; cardAt: number;
  nodes: PTNode[]; edges: PTEdge[];
  result: { label: string; color: string; at: number };
  bubble?: { x: number; y: number; rx: number; ry: number; at: number };
}) {
  const cx = x0 + 92;
  return (
    <g>
      <motion.rect x={x0} y={206} width={184} height={174} rx={14} fill="var(--card)" stroke={stroke} strokeWidth={stroke === GREEN ? 2 : 1.6} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: cardAt, ...EASE }} />
      <g data-dw-code="true">
        <Lbl x={cx} y={230} size={16} weight={700} fill="var(--stage-ink)">{title}</Lbl>
      </g>
      {edges.map((e, i) => (
        <motion.path key={`e${i}`} d={`M ${e.x1} ${e.y1} L ${e.x2} ${e.y2}`} fill="none" stroke={INK3} strokeWidth={1.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: e.at, duration: 0.35, ease: "linear" }} />
      ))}
      {bubble ? (
        <motion.ellipse cx={bubble.x} cy={bubble.y} rx={bubble.rx} ry={bubble.ry} fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 5" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.9 }} transition={{ delay: bubble.at, duration: 0.5, ease: "linear" }} />
      ) : null}
      {nodes.map((n) => (
        <Stamp key={`${n.label}-${n.x}`} at={n.at} ox={n.x} oy={n.y} from={0.6}><Chip x={n.x} y={n.y} label={n.label} color={n.color} fontSize={16} h={26} /></Stamp>
      ))}
      <g data-dw-code="true">
        <Stamp at={result.at} ox={cx} oy={360}>
          <Aura x={cx} y={360} r={24} color={result.color} pulse={false} />
          <Chip x={cx} y={360} label={result.label} color={result.color} fontSize={16} h={28} glow />
        </Stamp>
      </g>
    </g>
  );
}

const TREE_L = {
  x0: 8, stroke: "var(--hairline)", title: "2 + 3 * 4", cardAt: 0.05,
  nodes: [
    { x: 100, y: 262, label: "+", color: VIOLET, at: 0.3 }, { x: 55, y: 298, label: "2", color: CYAN, at: 0.65 },
    { x: 145, y: 298, label: "*", color: AMBER, at: 0.85 }, { x: 117, y: 334, label: "3", color: CYAN, at: 1.2 },
    { x: 167, y: 334, label: "4", color: CYAN, at: 1.35 },
  ] as PTNode[],
  edges: [
    { x1: 100, y1: 272, x2: 55, y2: 288, at: 0.45 }, { x1: 100, y1: 272, x2: 145, y2: 288, at: 0.65 },
    { x1: 145, y1: 308, x2: 117, y2: 324, at: 1.0 }, { x1: 145, y1: 308, x2: 167, y2: 324, at: 1.15 },
  ] as PTEdge[],
  result: { label: "14", color: GREEN, at: 2.15 },
};
const TREE_R = {
  x0: 198, stroke: GREEN, title: "(2 + 3) * 4", cardAt: 0.35,
  nodes: [
    { x: 290, y: 262, label: "*", color: VIOLET, at: 1.3 }, { x: 248, y: 298, label: "+", color: AMBER, at: 1.65 },
    { x: 338, y: 298, label: "4", color: CYAN, at: 1.85 }, { x: 223, y: 334, label: "2", color: CYAN, at: 2.2 },
    { x: 273, y: 334, label: "3", color: CYAN, at: 2.35 },
  ] as PTNode[],
  edges: [
    { x1: 290, y1: 272, x2: 248, y2: 288, at: 1.45 }, { x1: 290, y1: 272, x2: 338, y2: 288, at: 1.65 },
    { x1: 248, y1: 308, x2: 223, y2: 324, at: 2.0 }, { x1: 248, y1: 308, x2: 273, y2: 324, at: 2.15 },
  ] as PTEdge[],
  result: { label: "20", color: GREEN, at: 3.25 },
  bubble: { x: 248, y: 298, rx: 40, ry: 20, at: 2.45 },
};

export function StepParens({ labels: L }: { labels: PyOperatorsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      <PyCodePanel x={16} y={110} w={218} lineNumbers={false} size={16} active={1}
        lines={[asg("a", ["2", "lit"], [" + ", "op"], ["3", "lit"], [" * ", "op"], ["4", "lit"]), asg("b", ["(2", "lit"], [" + ", "op"], ["3)", "lit"], [" * ", "op"], ["4", "lit"])]} />
      <PyVarsTable x={246} y={110} w={128} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "a", value: "14" }, { name: "b", value: "20", fresh: true }]} />
      <PT {...TREE_L} />
      <PT {...TREE_R} />
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.precedence}</Lbl>
        <Stamp at={3.55} ox={195} oy={520} from={0.3}><Chip x={195} y={520} label={L.parenthesesWin} color={GREEN} fontSize={16} h={30} /></Stamp>
      </MCard>
    </motion.g>
  );
}
