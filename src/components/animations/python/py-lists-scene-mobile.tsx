"use client";

/* ============================================================
   Py-lists scene — MOBILE composition (D14-py phone lane).
   Below 640 px the 960×540 stage scaled the labels to ~4.6 px —
   the P1 reject; authored AT the phone width instead, nothing
   under 16 u in this file. Same truth, zero copied data (TEAM
   §12): the SAME typed labels ride through (PyListsLabels) + the
   Arabic item strings by reference from py-lists-scene-texts;
   code lines stay LTR islands under data-dw-code (Q3.5). One
   importer: py-lists-scene.tsx (useNarrowViewport(640), SSR-safe
   D4l — server + first client render stay desktop).

   PHONE-FIT (all five steps compact, bounded-fit): on a 390x844
   phone the stage frame is 240 px tall and the svg renders ~340 px
   wide, so a 390-wide viewBox must stay <= 270 u tall or its lower
   part scrolls out of the frame. s1/s3 already rode the 390x230
   redraws (py-lists-scene-mobile-steps); s2/s4/s5 now follow (the
   py-dicts FL52 pattern) and the 390x680 canvas retires:
   - s2 (390x230, here): the two reads (bar on b = fruits[-1]), the
     a/b box, the shelf with BOTH numberings (0 1 2 above, -3 -2 -1
     below), the two query flights (straight into cell 0, backward
     to the far end), the «positive index» / «negative index» legend.
   - s4 (slice) + s5 (comprehension), both 390x230: in -parts.
   (the 360x740 frame is 184 px for a ~310 px svg: <= 230 u is the
   binding budget, the same canvas py-dicts rides)
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl } from "../shared";
import { Pop, Fade, ACC, CYAN, GREEN, AMBER, VIOLET } from "./py-lists-kit";
import { PyListsShelfFit, PyListsGrowFit, CellM, FRUITS } from "./py-lists-scene-mobile-steps";
import type { PyListsLabels } from "./py-lists-labels";
import { PyCodePanel } from "./py-code-panel";
import { HintW, PyListsSliceFit, PyListsComprehensionFit } from "./py-lists-scene-mobile-parts";
import { PY_LISTS_SCENE_T4, PY_LISTS_SCENE_T5 } from "./py-lists-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";

export function PyListsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyListsLabels;
}) {
  if (step === 0) return <PyListsShelfFit labels={L} />;
  if (step === 1) return <PyListsAddressingFit labels={L} />;
  if (step === 2) return <PyListsGrowFit labels={L} />;
  if (step === 3) return <PyListsSliceFit labels={L} stepT={stepT} />;
  return <PyListsComprehensionFit labels={L} />;
}

/* ---------- s2 (390x270): direct & negative addressing ---------- */

const CELL_X = [16, 96, 176];
const SHELF_Y = 140;

/* one query dot flight + the landing cell's flash (compact h24 cell) */
function Flight({ color, xs, ys, times, delay, dur, cell }: {
  color: string; xs: number[]; ys: number[]; times: number[]; delay: number; dur: number; cell: number;
}) {
  return (
    <>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: xs.map((_, i) => (i === 0 || i === xs.length - 1 ? 0 : 1)), x: xs, y: ys }}
        transition={{ delay, duration: dur, times, ease: "linear", opacity: { delay, duration: dur, times } }}>
        <circle cx={0} cy={0} r={6} fill={color} className="dw-glow-python" />
      </motion.g>
      <motion.rect x={CELL_X[cell]} y={SHELF_Y} width={72} height={24} rx={8} fill={color}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.16, 0] }} transition={{ delay: delay + dur - 0.1, duration: 1.0, times: [0, 0.2, 0.8, 1] }} />
    </>
  );
}

function PyListsAddressingFit({ labels: L }: { labels: PyListsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-06 · LISTS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <HintW text={L.s2Hint} />
        {/* D15-line: the two reads run (the bar ON `b = fruits[-1]`) */}
        <PyCodePanel x={16} y={52} w={218} lineNumbers={false} size={16} active={1}
          lines={[
            <text key="a-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={VIOLET}>a</tspan><tspan fill={INK2}> = </tspan><tspan fill={VIOLET}>fruits</tspan><tspan fill={CYAN}>[0]</tspan>
            </text>,
            <text key="b-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={VIOLET}>b</tspan><tspan fill={INK2}> = </tspan><tspan fill={VIOLET}>fruits</tspan><tspan fill={AMBER}>[-1]</tspan>
            </text>,
          ]} />
        {/* the a/b §8 box (one data-dw-vars group) */}
        <g data-dw-vars="true">
          <rect x={246} y={54} width={128} height={64} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1} opacity={0.98} />
          <Lbl x={262} y={67} size={16} weight={700} anchor="start" fill={INK2}>{L.varsTitle}</Lbl>
          <Lbl x={262} y={86} size={16} anchor="start" fill={STAGE}>a</Lbl>
          <Lbl x={360} y={86} size={16} anchor="end" fill={INK2}>{`⁦${PY_LISTS_SCENE_T4}⁩`}</Lbl>
          <rect x={250} y={98} width={3} height={14} rx={1.5} fill={GREEN} />
          <Lbl x={262} y={105} size={16} anchor="start" fill={STAGE}>b</Lbl>
          <Lbl x={360} y={105} size={16} anchor="end" fill={GREEN}>{`⁦${PY_LISTS_SCENE_T5}⁩`}</Lbl>
        </g>
        {/* the shelf with dual numbering: 0 1 2 above, -3 -2 -1 below */}
        <Fade delay={0.25} y={10}>
          {FRUITS.map((it, i) => (<CellM key={it} x={CELL_X[i]} y={SHELF_Y} w={72} label={it} />))}
        </Fade>
        {[0, 1, 2].map((i) => (
          <Pop key={`p${i}`} x={CELL_X[i] + 36} y={130} delay={0.6 + i * 0.25}><Lbl x={CELL_X[i] + 36} y={130} size={16} weight={700} fill={CYAN}>{i}</Lbl></Pop>
        ))}
        {[-3, -2, -1].map((v, i) => (
          <Pop key={`n${i}`} x={CELL_X[i] + 36} y={176} delay={0.9 + i * 0.25}><Lbl x={CELL_X[i] + 36} y={176} size={16} weight={700} fill={AMBER}>{v}</Lbl></Pop>
        ))}
        {/* jump 1: the a-row dot flies straight into cell 0 */}
        <Flight color={CYAN} xs={[110, 52, 52, 52]} ys={[88, 120, 152, 152]} times={[0, 0.5, 0.9, 1]} delay={1.2} dur={0.9} cell={0} />
        {/* jump 2: the b-row dot hops backward from the far end */}
        <Flight color={AMBER} xs={[262, 252, 236, 220, 212]} ys={[152, 152, 152, 152, 152]} times={[0, 0.3, 0.62, 0.88, 1]} delay={1.9} dur={1.2} cell={2} />
        {/* the legend: each numbering named on its own row */}
        <Lbl x={312} y={130} size={16} weight={700} fill={CYAN}>{L.positiveIndex}</Lbl>
        <Lbl x={312} y={176} size={16} weight={700} fill={AMBER}>{L.negativeIndex}</Lbl>
      </motion.g>
    </Scene>
  );
}
