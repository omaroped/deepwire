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
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import { Pop, Fade, QueryFlight, DrawPath, Rotor, ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01 } from "./py-lists-kit";
import type { PyListsLabels } from "./py-lists-labels";
import { MCode, Hint, MCard, MNote, ShelfCell, GhostBox, Bead, StepSlice, StepComprehension } from "./py-lists-scene-mobile-parts";
import { FRUITS, PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3, PY_LISTS_SCENE_T4, PY_LISTS_SCENE_T5, PY_LISTS_SCENE_T6, PY_LISTS_SCENE_T9,
  PY_LISTS_SCENE_T10, PY_LISTS_SCENE_T11, PY_LISTS_SCENE_T12, PY_LISTS_SCENE_T13, PY_LISTS_SCENE_T13_AR } from "./py-lists-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)";

export function PyListsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyListsLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-07 · LISTS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepShelf labels={L} /> : null}
      {step === 1 ? <StepAddressing labels={L} /> : null}
      {step === 2 ? <StepGrowShrink labels={L} /> : null}
      {step === 3 ? <StepSlice labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepComprehension labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the shelf assembles, numbered from zero ---------- */

function StepShelf({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* Q3.5 data-dw-code: Python source reads LTR; each Arabic literal is
          a CodeTspan LTR island (UAX#9 N1 guard) — same structure as desktop */}
      <MCode>
        <text x={36} y={144} className="svg-lbl" fontSize={16} textAnchor="start" dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>fruits</tspan>
          <tspan fill={INK2}> = [</tspan>
          <tspan fill={GREEN}><CodeTspan text={PY_LISTS_SCENE_T1} />, <CodeTspan text={PY_LISTS_SCENE_T2} />, <CodeTspan text={PY_LISTS_SCENE_T3} /></tspan>
          <tspan fill={INK2}>]</tspan>
        </text>
      </MCode>
      {/* the cells slide in left-to-right (stagger 0.25 law) */}
      {FRUITS.map((it, i) => (
        <motion.g key={it} initial={{ opacity: 0, x: 42 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
          <ShelfCell x={57 + i * 96} y={228} label={it} />
        </motion.g>
      ))}
      {/* index badges stamp in at 16 u */}
      {[0, 1, 2].map((i) => (
        <Pop key={i} x={100 + i * 96} y={314} delay={1.15 + i * 0.25}><Lbl x={100 + i * 96} y={314} size={16} weight={700} fill={CYAN}>{i}</Lbl></Pop>
      ))}
      {/* the zero-origin bracket draws itself under the badges */}
      <DrawPath d="M 57 338 H 335" color={CYAN} delay={1.75} dur={0.6} />
      <Pop x={46} y={362} delay={2.3}><Lbl x={46} y={362} size={16} weight={700} fill={CYAN}>0</Lbl></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>{L.indexFromZero}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={516} size={17} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>len</tspan><tspan fill={INK2}>(</tspan><tspan fill={VIOLET}>fruits</tspan>
            <tspan fill={INK2}>) → </tspan><tspan fill={CYAN}>3</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: direct & negative addressing ---------- */

function StepAddressing({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* the two query chips + their captions */}
      <Fade delay={0.2}>
        <Chip x={110} y={146} label="fruits[0]" color={CYAN} fontSize={16} h={28} />
        <Lbl x={110} y={176} size={16} fill={CYAN}>{L.directJump}</Lbl>
      </Fade>
      <Fade delay={0.35}>
        <Chip x={290} y={146} label="fruits[-1]" color={AMBER} fontSize={16} h={28} />
        <Lbl x={290} y={176} size={16} fill={AMBER}>{L.reverseJump}</Lbl>
      </Fade>
      {/* the shelf with dual numbering: 0,1,2 above / -3,-2,-1 below */}
      <Fade delay={0.25} y={14}>
        {FRUITS.map((it, i) => (<ShelfCell key={it} x={57 + i * 96} y={222} label={it} />))}
        {[0, 1, 2].map((i) => (
          <Pop key={`p${i}`} x={100 + i * 96} y={204} delay={0.6 + i * 0.25}><Lbl x={100 + i * 96} y={204} size={16} weight={700} fill={CYAN}>{i}</Lbl></Pop>
        ))}
        {[-3, -2, -1].map((v, i) => (
          <Pop key={`n${i}`} x={100 + i * 96} y={308} delay={0.9 + i * 0.25}><Lbl x={100 + i * 96} y={308} size={16} weight={700} fill={AMBER}>{v}</Lbl></Pop>
        ))}
      </Fade>
      {/* jump 1: the [0] query dot flies straight into cell 0 */}
      <QueryFlight color={CYAN} xs={[110, 95, 95, 95]} ys={[152, 238, 244, 244]} times={[0, 0.5, 0.9, 1]}
        opKeys={[0, 1, 1, 0]} delay={1.2} dur={0.9} flashX={57} flashY={222} flashDelay={1.5} />
      <Pop x={100} y={348} delay={2.05}><Lbl x={100} y={348} size={16} weight={800} fill={CYAN}>{PY_LISTS_SCENE_T1}</Lbl></Pop>
      {/* jump 2: the [-1] dot hops backward cell by cell to the far end */}
      <QueryFlight color={AMBER} xs={[340, 316, 292, 292, 292]} ys={[340, 314, 288, 282, 282]} times={[0, 0.3, 0.62, 0.88, 1]}
        opKeys={[0, 1, 1, 1, 0]} delay={1.9} dur={1.2} flashX={249} flashY={222} flashDelay={2.5} />
      <Pop x={292} y={348} delay={3.0}><Lbl x={292} y={348} size={16} weight={800} fill={AMBER}>{PY_LISTS_SCENE_T5}</Lbl></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>{L.positiveIndex}</Lbl>
        <Lbl x={195} y={546} size={16} weight={700} fill={AMBER}>{L.negativeIndex}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>fruits</tspan><tspan fill={INK2}>[0] → </tspan><tspan fill={GREEN}>{PY_LISTS_SCENE_T4}</tspan>
          </Lbl>
          <Lbl x={195} y={580} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>fruits</tspan><tspan fill={INK2}>[-1] → </tspan><tspan fill={GREEN}>{PY_LISTS_SCENE_T5}</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: growing & shrinking in place ---------- */

function StepGrowShrink({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      <Fade delay={0.85}>
        <Chip x={195} y={170} label={`${L.appendChip}${PY_LISTS_SCENE_T11}`} color={GREEN} fontSize={16} h={28} />
      </Fade>
      {/* the leader lands ON the dock slot's top edge (it used to stop
          4 px short and float in empty space — the 12:07 L21 note) */}
      <motion.path d="M 262 180 L 325 244" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.5, ease: "linear" }} />
      {/* ONE shelf row, four slots — the shelf itself never moves */}
      <Fade delay={0.25}>
        {FRUITS.map((it, i) => (<ShelfCell key={it} x={63 + i * 76} y={246} w={68} h={40} label={it} />))}
      </Fade>
      {/* len swaps: DISCRETE — the outgoing count reaches 0 before the next rises */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 0.25, duration: 1.4, times: [0, 0.15, 0.9, 1] }}>
        <Lbl x={54} y={266} size={16} weight={700} fill={INK2} anchor="end">len 3</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 1.75, duration: 1.15, times: [0, 0.09, 0.85, 1] }}>
        <Lbl x={54} y={266} size={16} weight={800} fill={GREEN} anchor="end">len 4</Lbl>
      </motion.g>
      <Pop x={54} y={266} delay={3.0}><Lbl x={54} y={266} size={16} weight={800} fill={AMBER} anchor="end">len 3</Lbl></Pop>
      {/* the empty dock slot fades as the append cell slides in — and
          returns once the pop empties it again (the dock IS empty at
          rest; the leader then points at a visible slot, not at blank
          space — the 12:07 L21 note, both halves) */}
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0, 0.6] }}
        transition={{ duration: 4.3, times: [0, 0.35, 0.42, 0.9, 1] }}>
        <rect x={291} y={246} width={68} height={40} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 4" opacity={0.6} />
      </motion.g>
      {/* append: the new cell slides in and docks hot */}
      <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: [0, 1, 1, 0], x: [40, 0, 0, 0] }}
        transition={{ delay: 1.2, duration: 1.3, times: [0, 0.15, 0.8, 1] }}>
        <ShelfCell x={291} y={246} w={68} h={40} label={PY_LISTS_SCENE_T12} hot />
      </motion.g>
      {/* pop: the last cell lifts out and fades — the shelf stays put */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 14, 28], y: [0, 0, -30, -60] }}
        transition={{ delay: 2.55, duration: 1.3, times: [0, 0.08, 0.5, 1] }}>
        <ShelfCell x={291} y={246} w={68} h={40} label={PY_LISTS_SCENE_T12} />
      </motion.g>
      <Fade delay={1.6}>
        <Chip x={195} y={334} label={`${L.popChip}${L.lang === "ar" ? PY_LISTS_SCENE_T13_AR : PY_LISTS_SCENE_T13}`} color={AMBER} fontSize={16} h={28} />
      </Fade>
      <MCard><MNote title={L.inPlace} text={L.originalStays} /></MCard>
    </motion.g>
  );
}
