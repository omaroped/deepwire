"use client";

/* ============================================================
   Py-conditions scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11). Below 640 px the 960×540 stage scaled the
   labels to ~4.6 px — the P1 reject flagged this scene's worst
   node at «رمز@11.3». Authored AT the phone width (390×680):
   title, a ≤3-line hint lane, the step's geometry in the
   y 110..430 band, a full-width readout card at y 446..636,
   nothing under 16 u. Same truth, zero copied data (TEAM §12):
   the desktop steps re-stacked, the SAME typed labels ride
   through (PyConditionsLabels), the Arabic code literals come
   from py-conditions-scene-texts, and every desktop animation
   (pathLength draws, linear+times flights, the stepT chain dot
   / nested dive, the ternary beam flip) keeps its timing. One
   importer: py-conditions-scene.tsx (useNarrowViewport(640),
   SSR-safe D4l — server and first client render stay desktop).

   D15-line (FINISH-LINE 20, w1i round 6): every step RUNS its
   line and rides the SHARED machinery — PyCodePanel (bar on the
   running statement) + PyVarsTable (size 16) — the accepted
   py-operators/py-types/py-variables phone pattern. s1: the
   card's code echo retires (the panel IS the question now). s2:
   the 4 stacked CRows retire into the 5-row panel (the desktop
   program) and the body glow / else dim ride the panel rows;
   the grade cell keeps its dock. s3: the accepted block becomes
   the shared panel itself (bar on the row the chain ran). Steps
   4–5 live in py-conditions-scene-mobile-parts.tsx (W6-P6.1
   barrel). Disclosed, never a shrink — the information moves
   into the machine-readable surface. File budget ≤ 400.

   FL65-w8b (Director 19:02, the census-red PYTHON rows): the
   census steps s1 + s3 ride the COMPACT 390x230 bounded-fit
   redraws in py-conditions-scene-mobile-steps.tsx (the FL27/
   w7c pattern) — the 680 canvas kept the uncensus'd s2/s4/s5.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check } from "../shared";
import type { PyConditionsLabels } from "./py-conditions-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel"; /* D15-line: the running line + bar + the bindings table */
import { Hint, MCard, GlowRect, MStamp, StepNested, StepTernary } from "./py-conditions-scene-mobile-parts";
import { PyConditionsForkFit, PyConditionsChainFit } from "./py-conditions-scene-mobile-steps";
import {
  PY_CONDITIONS_SCENE_X1, PY_CONDITIONS_SCENE_T6, PY_CONDITIONS_SCENE_T7,
} from "./py-conditions-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)", CYAN = "var(--net-cyan)", GREEN = "var(--net-green)", AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)", DANGER = "var(--danger)", INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
/* self-drawing stroke (pathLength draw-on, linear) */
function MPath({ d, color, width = 2.2, dash, delay, dur = 0.7 }: { d: string; color: string; width?: number; dash?: string; delay: number; dur?: number }) {
  return (<motion.path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay, duration: dur, ease: "linear" }} />);
}
/* traveling dot on a waypoint route (linear + times) */
function MTravel({ xs, ys, times, delay, dur }: { xs: number[]; ys: number[]; times: number[]; delay: number; dur: number }) {
  return (
    <motion.g initial={{ opacity: 0, x: xs[0], y: ys[0] }} animate={{ opacity: [0, 1, 1, 0], x: xs, y: ys }} transition={{ delay, duration: dur, times, ease: "linear", opacity: { duration: dur, delay, times: [0, 0.08, 0.88, 1] } }}>
      <g><circle r={11} fill={ACC} opacity={0.25} /><circle r={6.5} fill={ACC} className="dw-glow-python" /><circle r={2.2} fill="var(--card)" opacity={0.85} /></g>
    </motion.g>
  );
}

export function PyConditionsMobileScene({ step, stepT = 0, labels: L }: { step: number; stepT: number; labels: PyConditionsLabels }) {
  /* FL65-w8b: the census-red steps s1 + s3 ride the compact
     390x230 bounded-fit redraws (the FL27/w7c pattern) — the
     680 canvas keeps the uncensus'd s2/s4/s5 until their own order. */
  if (step === 0) return <PyConditionsForkFit labels={L} />;
  if (step === 2) return <PyConditionsChainFit labels={L} />;
  return (
    <Scene title={L.title} dwg="DWG PY-04 · CONDITIONS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 1 ? <StepTwo labels={L} /> : null}
      {step === 3 ? <StepNested labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepTernary labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 2: two branches, no third ---------- */
function StepTwo({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the whole 5-row program runs — the bar sits on the
          row the taken body wrote; the stacked CRows retired into it */}
      <PyCodePanel x={16} y={110} w={200} lineNumbers={false} size={16} active={2} lines={[
        [["score", VIOLET], [" = ", INK2], ["95", AMBER]],
        [["if ", AMBER], ["score >= 90", CYAN], [":", INK2]],
        [["    ", INK2], ...PY_CONDITIONS_SCENE_T6],
        [["else", AMBER], [":", INK2]],
        [["    ", INK2], ...PY_CONDITIONS_SCENE_T7],
      ]} />
      <PyVarsTable x={228} y={110} w={146} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "score", value: "95" }, { name: "grade", value: PY_CONDITIONS_SCENE_X1.trim(), fresh: true }]} />
      {/* the true body breathes while the dot crosses (rides panel row 2) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.6] }} transition={{ delay: 0.5, duration: 2.3, times: [0, 0.25, 0.55, 1] }}>
        <GlowRect x={22} y={163} w={188} h={22} color={GREEN} tint={0.2} />
      </motion.g>
      {/* the else rows dim once the leap is drawn (the desktop idiom) */}
      <motion.rect x={22} y={188} width={188} height={54} rx={6} fill="var(--panel)"
        initial={{ opacity: 0 }} animate={{ opacity: 0.65 }} transition={{ delay: 2.5, duration: 0.5 }} />
      {/* the leap over else — dashed ribbon draws itself, the chip rides it */}
      <MPath d="M 220 152 C 300 200 330 280 288 330" color={DANGER} width={2} dash="6 6" delay={2.0} />
      <motion.g initial={{ opacity: 0, x: 220, y: 152 }} animate={{ opacity: [0, 1, 1, 0], x: [220, 300, 288, 288], y: [152, 240, 310, 330] }} transition={{ delay: 2.15, duration: 0.9, times: [0, 0.25, 0.85, 1], ease: "linear" }}>
        <Chip x={0} y={0} label={L.skipped} color={DANGER} fontSize={16} h={28} />
      </motion.g>
      {/* the grade memory cell — the dot docks into its slot */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <g>
          <rect x={180} y={340} width={180} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
          <Lbl x={270} y={364} size={16} fill={INK2}>grade</Lbl>
          <rect x={210} y={370} width={120} height={26} rx={7} fill="none" stroke={INK3} strokeWidth={1.2} strokeDasharray="4 4" />
        </g>
      </motion.g>
      <MStamp x={270} y={383} delay={2.85}><Lbl x={270} y={383} size={18} weight={800} fill={GREEN}>{PY_CONDITIONS_SCENE_X1.trim()}</Lbl></MStamp>
      <MStamp x={350} y={346} delay={3.0}><Check x={350} y={346} size={16} color={GREEN} /></MStamp>
      {/* the execution dot — leaves the if test, crosses the body, docks in the cell */}
      <MTravel xs={[60, 100, 140, 190, 235, 252]} ys={[149, 175, 201, 260, 320, 380]} times={[0, 0.16, 0.34, 0.56, 0.78, 1]} delay={0.9} dur={1.9} />
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{`${L.ifBranch} · ${L.executed}`}</Lbl>
        <Lbl x={195} y={512} size={16} weight={700} fill={DANGER}>{`${L.elseBranch} · ${L.skipped}`}</Lbl>
      </MCard>
    </motion.g>
  );
}
