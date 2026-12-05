"use client";

/* ============================================================
   Py-lists scene — MOBILE STEPS — FL65-w8b COMPACT REDRAW
   (Director 19:02; claim docs/team/claims/FL65-py-phone-fit-w8b.md).
   The D14 390x680 canvas rendered s1+s3 at 592.8/540.5 css tall on
   the bounded 240/184 u band — clip 353/357, svgOver 352.8/356.5
   (the d18-fit tall-svg class, 8 census rows RED).

   THE FIX PATTERN IS W7C'S (py-variables FL52 + py-libraries FL27):
   the census-red steps re-authored at 390x230 (rendered 200.5/182.8 px
   — the whole svg INSIDE the band, the accepted py-libraries-s1
   signature): hint <= 2 lines at y 18/36, geometry y 48..182 above
   the DWG plate (top 186), every Lbl size >= 16 u, labels by
   reference (PyListsLabels + PY_LISTS_SCENE_*; zero inline bilingual),
   the SAME truth re-laid-out.

   The §8 cells keep the cell-order contract (the lists cell-order law
   SSRs THIS composition at s1/s3): each fruits value rides the
   PyVarsTable valueNode shape — the value as its OWN LTR-isolate text
   (direction:ltr + unicode-bidi:isolate) with one CodeTspan island per
   literal (PyLitValue) — so the leftmost glyph is "[" and the Arabic
   clusters read in code order in BOTH locales. The rows use the
   phone-local VarsRow idiom (the accepted py-dicts FL65 shape; the
   shared PyVarsTable's 40 u chrome cannot fit twice in the 230 canvas).

   s1 (the shelf): the running line (bar on it), the fruits §8 row,
   the shelf (3 cells h24, 16 u labels), the index badges 0/1/2, the
   zero-origin bracket + the 0 at its left end. Disclosed retire (the
   narration card carries VERBATIM): «الترقيم من الصفر» (indexFromZero
   — the badges + bracket + 0 carry it on stage) and the len(fruits) → 3
   line (narration: «len(fruits) يعطي 3»).
   s3 (grow & shrink): the TWO running lines (bar on pop), the shelf
   row (3 cells + the dashed dock; the append cell docks hot and the
   pop cell lifts out — the desktop beats), the DISCRETE len 3 → len 4
   → len 3 swaps at the row's left, and the TWO §8 rows (fruits + the
   fresh last) in ONE data-dw-vars group at the proven 22 u row pitch.
   Disclosed retire: «تتغير في مكانها: لا نسخ ولا استبدال» (narration
   verbatim; the len swaps + the dock beats carry it).
   Steps 2/4/5 ride their own compact redraws (py-lists-scene-mobile +
   -parts, reusing Hint/VarsRow/CellM from here); no 680 canvas remains.
   File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyListsLabels } from "./py-lists-labels";
import { PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3, PY_LISTS_SCENE_T11, PY_LISTS_SCENE_T12 } from "./py-lists-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DrawPath, Pop, Fade } from "./py-lists-kit";
import { PyCodePanel, PyLitValue } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";

/* greedy wrap at 36 chars — <= 2 lines, clear of the corner brackets */
const wrapLines = (s: string): string[] => {
  if (s.length <= 36) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 36 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [19, 39] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={15.5} fill={INK2}>{ln}</Lbl>))}</>;
}

/* the §8 row (data-dw-vars; the PyVarsTable valueNode shape: the value
   as its OWN LTR-isolate text with one CodeTspan island per literal) */
export function VarsRow({ y, name, valueNode, value, fresh = false }: {
  y: number; name: string; valueNode?: React.ReactNode; value: string; fresh?: boolean;
}) {
  return (
    <g data-dw-vars="true">
      {fresh ? <rect x={36} y={y - 11} width={4} height={22} rx={2} fill={GREEN} /> : null}
      <g data-dw-code="true">
        <Lbl x={52} y={y} size={16} anchor="start" fill={VIOLET} weight={700}>{name}</Lbl>
      </g>
      {valueNode ? (
        <text x={374} y={y} className="svg-lbl" fontSize={16} textAnchor="end" dominantBaseline="middle" fill={INK2}
          style={{ whiteSpace: "pre", direction: "ltr", unicodeBidi: "isolate" }} data-dw-code="true" aria-label={value}>
          {valueNode}
        </text>
      ) : (
        <g data-dw-code="true">
          <Lbl x={374} y={y} size={16} anchor="end" fill={GREEN}>{value}</Lbl>
        </g>
      )}
    </g>
  );
}

/* the shelf cell (the mobile ShelfCell, compact h24) */
export function CellM({ x, y, w = 88, label, hot = false, dim = false }: {
  x: number; y: number; w?: number; label: string; hot?: boolean; dim?: boolean;
}) {
  return (
    <g opacity={dim ? 0.6 : 1}>
      <rect x={x} y={y} width={w} height={24} rx={8} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.12 : 1} />
      <rect x={x} y={y} width={w} height={24} rx={8} fill="none" stroke={hot ? ACC : "var(--hairline)"} strokeWidth={hot ? 2.2 : 1.6} />
      <Lbl x={x + w / 2} y={y + 12} size={16} weight={600} fill={hot ? ACC : INK2}>{label}</Lbl>
    </g>
  );
}

/* ---------- s1 (census rows 1..4): the shelf, redrawn ---------- */

export const FRUITS = [PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3].map((t) => t.slice(1, -1));

export function PyListsShelfFit({ labels: L }: { labels: PyListsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-06 · LISTS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* D15-line: the shelf line runs (the bar ON it) */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0}
          lines={[
            <text key="fr-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={VIOLET}>fruits</tspan>
              <tspan fill={INK2}> = [</tspan>
              <tspan fill={GREEN}><CodeTspan text={PY_LISTS_SCENE_T1} />, <CodeTspan text={PY_LISTS_SCENE_T2} />, <CodeTspan text={PY_LISTS_SCENE_T3} /></tspan>
              <tspan fill={INK2}>]</tspan>
            </text>,
          ]} />
        {/* the §8 fruits row (the cell-order contract shape) */}
        <VarsRow y={100} name="fruits"
          valueNode={<PyLitValue open="[" close="]" items={[PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3]} />}
          value={`[${PY_LISTS_SCENE_T1}, ${PY_LISTS_SCENE_T2}, ${PY_LISTS_SCENE_T3}]`} />
        {/* the shelf builds cell by cell (stagger 0.25) */}
        {FRUITS.map((it, i) => (
          <motion.g key={it} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
            <CellM x={57 + i * 96} y={118} label={it} />
          </motion.g>
        ))}
        {/* the index badges stamp in at 16 u */}
        {[0, 1, 2].map((i) => (
          <Pop key={i} x={100 + i * 96} y={160} delay={1.15 + i * 0.25}><Lbl x={100 + i * 96} y={160} size={16} weight={700} fill={CYAN}>{i}</Lbl></Pop>
        ))}
        {/* the zero-origin bracket draws itself under the badges */}
        <DrawPath d="M 57 174 H 335" color={CYAN} delay={1.75} dur={0.6} />
        <Pop x={46} y={176} delay={2.3}><Lbl x={46} y={176} size={16} weight={700} fill={CYAN}>0</Lbl></Pop>
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): grow & shrink, redrawn ---------- */

export function PyListsGrowFit({ labels: L }: { labels: PyListsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-06 · LISTS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* D15-line: append then pop run (the bar ON `last = fruits.pop()`) */}
        <PyCodePanel x={16} y={54} w={358} lineNumbers={false} size={16} active={1}
          lines={[
            <text key="app-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={VIOLET}>fruits</tspan><tspan fill={GREEN}>.append</tspan>
              <tspan fill={GREEN}><CodeTspan text={PY_LISTS_SCENE_T11} /></tspan>
            </text>,
            <text key="pop-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={VIOLET}>last</tspan><tspan fill={INK2}> = </tspan><tspan fill={VIOLET}>fruits</tspan><tspan fill={AMBER}>.pop()</tspan>
            </text>,
          ]} />
        {/* the shelf row: 3 cells + the dashed dock; the len swaps ride left */}
        <Fade delay={0.25}>
          {FRUITS.map((it, i) => (<CellM key={it} x={63 + i * 76} y={106} w={68} label={it} />))}
        </Fade>
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0, 0.6] }}
          transition={{ duration: 4.3, times: [0, 0.35, 0.42, 0.9, 1] }}>
          <rect x={291} y={106} width={68} height={24} rx={8} fill="none" stroke={INK3} strokeWidth={1.4} strokeDasharray="4 4" opacity={0.6} />
        </motion.g>
        <motion.g initial={{ opacity: 0, x: 30 }} animate={{ opacity: [0, 1, 1, 0], x: [30, 0, 0, 0] }}
          transition={{ delay: 1.2, duration: 1.3, times: [0, 0.15, 0.8, 1] }}>
          <CellM x={291} y={106} w={68} label={PY_LISTS_SCENE_T12.slice(1, -1)} hot />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 12, 24], y: [0, 0, -22, -44] }}
          transition={{ delay: 2.55, duration: 1.3, times: [0, 0.08, 0.5, 1] }}>
          <CellM x={291} y={106} w={68} label={PY_LISTS_SCENE_T12.slice(1, -1)} />
        </motion.g>
        {/* the DISCRETE len swaps: 3 → 4 → 3 */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 0.25, duration: 1.4, times: [0, 0.15, 0.9, 1] }}>
          <Lbl x={24} y={118} size={16} weight={700} fill={INK2} anchor="start">len 3</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 1.75, duration: 1.15, times: [0, 0.09, 0.85, 1] }}>
          <Lbl x={24} y={118} size={16} weight={800} fill={GREEN} anchor="start">len 4</Lbl>
        </motion.g>
        <Pop x={24} y={118} delay={3.0}><Lbl x={24} y={118} size={16} weight={800} fill={AMBER} anchor="start">len 3</Lbl></Pop>
        {/* the TWO §8 rows (one data-dw-vars group, the 22 u pitch) */}
        <g>
          <VarsRow y={146} name="fruits"
            valueNode={<PyLitValue open="[" close="]" items={[PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3]} />}
            value={`[${PY_LISTS_SCENE_T1}, ${PY_LISTS_SCENE_T2}, ${PY_LISTS_SCENE_T3}]`} />
          <VarsRow y={168} name="last" value={`\u2066${PY_LISTS_SCENE_T12}\u2069`} fresh />
        </g>
      </motion.g>
    </Scene>
  );
}
