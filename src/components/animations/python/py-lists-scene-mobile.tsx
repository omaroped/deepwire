"use client";

/* ============================================================
   Py-lists scene — MOBILE composition (D14-py phone lane).
   Below 640 px the 960×540 stage scaled the labels to ~4.6 px —
   the P1 reject; authored AT the phone width instead: Scene
   390×680 (rendered ≈ 358 px) = title, a ≤3-line hint lane
   (wrap 40 chars), the step's geometry in y 110..430, a
   full-width note/readout card y 446..636, and nothing under
   16 u (≈ 14.7 px @390 / 13.5 px @360 — the ≥12 px law at BOTH
   widths). Same truth, zero copied data (TEAM §12): the five
   desktop steps re-stacked, animations at phone coords; the
   SAME typed labels ride through (PyListsLabels) + the Arabic
   item strings by reference from py-lists-scene-texts. Index
   badges stamp at 16 u (the desktop kit cells/tags render 14 u
   — under the phone floor, so the shelf glyphs are phone-local);
   code lines stay LTR islands under data-dw-code (Q3.5 — the
   fruits row keeps its CodeTspan islands exactly like desktop,
   so ", " between two RTL runs cannot flip the list order,
   UAX#9 N1); the slice window sits on the kept cells (1..2) and
   gates the rest of the step on stepT (ORDERS 23:03: the highlight
   IS the slice range from entry — it never glides from index 0);
   no interactive step on desktop → no touch targets. One
   importer: py-lists-scene.tsx (useNarrowViewport(640),
   SSR-safe D4l — server + first client render stay desktop).

   D15-line (FINISH-LINE 20, w1i round 8): every step RUNS its
   line and rides the SHARED machinery — PyCodePanel (bar on the
   running statement) + PyVarsTable (size 16) — the accepted
   py-operators→py-loops phone pattern. s1: the fruits line runs
   (bar on it) + the fruits table. s2: the a/b reads (bar on
   `b = fruits[-1]`, the desktop truth) + the a/b table. s3: the
   append/pop program (bar on `last = fruits.pop()`) + the
   fruits/last table — the fake MCode bands retire and the
   append/pop chips retire into the panel rows — disclosed,
   never a shrink. Steps 4–5 in py-lists-scene-mobile-parts.tsx.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl } from "../shared";
import { CodeTspan } from "../scene-text";
import { Pop, Fade, QueryFlight, DrawPath, ACC, CYAN, GREEN, AMBER, VIOLET } from "./py-lists-kit";
import { PyListsShelfFit, PyListsGrowFit } from "./py-lists-scene-mobile-steps";
import type { PyListsLabels } from "./py-lists-labels";
import { PyCodePanel, PyVarsTable, PyLitValue } from "./py-code-panel";
import { Hint, MCard, MNote, ShelfCell, StepSlice, StepComprehension } from "./py-lists-scene-mobile-parts";
import { FRUITS, PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3, PY_LISTS_SCENE_T4, PY_LISTS_SCENE_T5,
  PY_LISTS_SCENE_T11, PY_LISTS_SCENE_T12 } from "./py-lists-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)";

export function PyListsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyListsLabels;
}) {
  /* FL65-w8b: the census-red steps s1 + s3 ride the compact
     390x230 bounded-fit redraws (the FL27/w7c pattern) — the
     680 canvas keeps the uncensus'd s2/s4/s5 until their own order. */
  if (step === 0) return <PyListsShelfFit labels={L} />;
  if (step === 2) return <PyListsGrowFit labels={L} />;
  return (
    <Scene title={L.title} dwg="DWG PY-07 · LISTS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 1 ? <StepAddressing labels={L} /> : null}
      {step === 3 ? <StepSlice labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepComprehension labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 2: direct & negative addressing ---------- */

function StepAddressing({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the two reads run (the bar ON `b = fruits[-1]`, the
          desktop truth) + the a/b table — the fake readout pair keeps
          its card echo below */}
      <PyCodePanel x={16} y={110} w={218} lineNumbers={false} size={16} active={1}
        lines={[
          <text key="a-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>a</tspan><tspan fill={INK2}> = </tspan><tspan fill={VIOLET}>fruits</tspan><tspan fill={CYAN}>[0]</tspan>
          </text>,
          <text key="b-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>b</tspan><tspan fill={INK2}> = </tspan><tspan fill={VIOLET}>fruits</tspan><tspan fill={AMBER}>[-1]</tspan>
          </text>,
        ]} />
      <PyVarsTable x={246} y={110} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "a", value: `\u2066${PY_LISTS_SCENE_T4}\u2069` }, { name: "b", value: `\u2066${PY_LISTS_SCENE_T5}\u2069`, fresh: true }]} />
      {/* the shelf with dual numbering: 0,1,2 above / -3,-2,-1 below —
          D15-line: the query chips + their captions and the result pops
          RETIRE (the panel rows a/b and the fresh table row carry them;
          disclosed, never a shrink) — the shelf keeps its fully visible
          at-rest pixels inside the ~278 u phone window */}
      <Fade delay={0.25} y={14}>
        {FRUITS.map((it, i) => (<ShelfCell key={it} x={57 + i * 96} y={216} label={it} />))}
        {[0, 1, 2].map((i) => (
          <Pop key={`p${i}`} x={100 + i * 96} y={206} delay={0.6 + i * 0.25}><Lbl x={100 + i * 96} y={206} size={16} weight={700} fill={CYAN}>{i}</Lbl></Pop>
        ))}
        {[-3, -2, -1].map((v, i) => (
          <Pop key={`n${i}`} x={100 + i * 96} y={300} delay={0.9 + i * 0.25}><Lbl x={100 + i * 96} y={300} size={16} weight={700} fill={AMBER}>{v}</Lbl></Pop>
        ))}
      </Fade>
      {/* jump 1: the a-row query dot flies straight into cell 0 */}
      <QueryFlight color={CYAN} xs={[110, 95, 95, 95]} ys={[132, 228, 238, 242]} times={[0, 0.5, 0.9, 1]}
        opKeys={[0, 1, 1, 0]} delay={1.2} dur={0.9} flashX={57} flashY={216} flashDelay={1.5} />
      {/* jump 2: the b-row query dot hops backward cell by cell to the far end */}
      <QueryFlight color={AMBER} xs={[340, 316, 292, 292, 292]} ys={[296, 274, 254, 248, 244]} times={[0, 0.3, 0.62, 0.88, 1]}
        opKeys={[0, 1, 1, 1, 0]} delay={1.9} dur={1.2} flashX={249} flashY={216} flashDelay={2.5} />
      <MCard>
        {/* D15-line: the card code echoes retire — the panel IS the reads
            now (a 2-row echo island would re-trip the census active rule);
            the titles keep the positive/negative caption (disclosed,
            never a shrink) */}
        <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>{L.positiveIndex}</Lbl>
        <Lbl x={195} y={546} size={16} weight={700} fill={AMBER}>{L.negativeIndex}</Lbl>
      </MCard>
    </motion.g>
  );
}

