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
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import type { PyConditionsLabels } from "./py-conditions-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel"; /* D15-line: the running line + bar + the bindings table */
import { Hint, MCard, CRow, GlowRect, MStamp, StepNested, StepTernary } from "./py-conditions-scene-mobile-parts";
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
  return (
    <Scene title={L.title} dwg="DWG PY-04 · CONDITIONS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepFork labels={L} /> : null}
      {step === 1 ? <StepTwo labels={L} /> : null}
      {step === 2 ? <StepChain labels={L} /> : null}
      {step === 3 ? <StepNested labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepTernary labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the question fork ---------- */
function StepFork({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line: the question runs — score = 95 makes the lamp true */}
      <PyCodePanel x={16} y={110} w={218} lineNumbers={false} size={16} active={1}
        lines={[ [["score", VIOLET], [" = ", INK2], ["95", AMBER]], [["if ", AMBER], ["score >= 90", CYAN], [":", INK2]] ]} />
      <PyVarsTable x={246} y={110} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "score", value: "95", fresh: true }]} />
      {/* the condition lamp — two evaluation beats, then it settles true */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <rect x={55} y={182} width={280} height={52} rx={14} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
        <g><circle cx={84} cy={208} r={12} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
          <path d="M 80.5 212.5 L 84 203.5 L 87.5 212.5" fill="none" stroke={INK2} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" /></g>
        <motion.circle cx={84} cy={208} r={12} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.6, 0.6, 1] }} transition={{ delay: 0.5, duration: 2.2, times: [0, 0.16, 0.28, 0.62, 0.78] }} />
        <motion.circle cx={84} cy={208} r={12} fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 0.6, 0] }} transition={{ delay: 0.5, duration: 2.2, times: [0, 0.4, 0.54, 0.64, 0.74] }} />
        <g data-dw-code="true"><Lbl x={110} y={212} size={16} weight={700} anchor="start" fill="var(--stage-ink)">{L.s1Question}</Lbl></g>
      </motion.g>
      {/* the junction, then both fork arms draw themselves — the true arm repaints green */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <line x1={195} y1={234} x2={195} y2={252} stroke={INK3} strokeWidth={1.6} />
        <circle cx={195} cy={258} r={6.5} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      </motion.g>
      <MPath d="M 189 264 C 150 300 115 330 105 396" color={INK3} delay={2.2} />
      <MPath d="M 201 264 C 240 300 275 330 285 396" color={INK3} delay={2.45} />
      <MPath d="M 189 264 C 150 300 115 330 105 396" color={GREEN} width={2.6} delay={3.05} dur={0.5} />
      {/* the two verdicts stamp at the arm ends */}
      <MStamp x={105} y={420} delay={2.95}><Chip x={105} y={420} label={L.trueChip} color={GREEN} fontSize={16} h={30} /></MStamp>
      <MStamp x={285} y={420} delay={3.15}><Chip x={285} y={420} label={L.falseChip} color={DANGER} fontSize={16} h={30} /></MStamp>
      {/* the settle glow: the answer lands on True */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 0.5 }}>
        <Aura x={84} y={208} r={24} color={GREEN} pulse={false} />
        <circle cx={84} cy={208} r={17} fill="none" stroke={GREEN} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.8} />
      </motion.g>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.s1Verdict}</Lbl>
        <Lbl x={195} y={512} size={16} fill={INK2}>{L.s1Question}</Lbl>
      </MCard>
    </motion.g>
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

/* ---------- step 3: the chain of checks ---------- */
function StepChain({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line: the bindings (score 85 → grade "جيد") */}
      <PyVarsTable x={16} y={110} w={146} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "score", value: "85" }, { name: "grade", value: `\u2066${PY_CONDITIONS_SCENE_T7[1][0]}\u2069`, fresh: true }]} />
      {/* the fall rail */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 0.15, duration: 0.5 }}>
        <line x1={40} y1={208} x2={40} y2={404} stroke={INK3} strokeWidth={1.4} strokeDasharray="5 6" />
        <path d="M 34 402 L 40 412 L 46 402 Z" fill={INK3} />
      </motion.g>
      {/* gate 1 — if: tested and fails (Cross stays) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.55 }} transition={{ delay: 2.4, duration: 0.5 }}>
          <rect x={64} y={204} width={280} height={40} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} />
          <CRow x={80} y={230} parts={[["if ", AMBER], ["score >= 90", CYAN], [":", INK2]]} />
        </motion.g>
        <motion.rect x={64} y={204} width={280} height={40} rx={10} fill="none" stroke={DANGER} strokeWidth={2} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ delay: 1.2, duration: 0.7, times: [0, 0.4, 1] }} />
        <circle cx={40} cy={224} r={13} fill="var(--card)" stroke={INK2} strokeWidth={1.6} opacity={0.9} />
        <MStamp x={40} y={224} delay={1.2}><Cross x={40} y={224} size={16} color={DANGER} /></MStamp>
      </motion.g>
      {/* gate 2 — elif: proves true, its block alone runs */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <rect x={64} y={252} width={280} height={40} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} />
        <CRow x={80} y={278} parts={[["elif ", AMBER], ["score >= 80", CYAN], [":", INK2]]} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.4 }}>
          <GlowRect x={64} y={252} w={280} h={40} color={GREEN} tint={0.16} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.5 }}>
          <Aura x={40} y={272} r={22} color={GREEN} pulse={false} />
        </motion.g>
        <circle cx={40} cy={272} r={13} fill="var(--card)" stroke={INK2} strokeWidth={1.6} opacity={0.9} />
        <MStamp x={40} y={272} delay={1.8}><Check x={40} y={272} size={16} color={GREEN} /></MStamp>
      </motion.g>
      {/* the accepted block IS the shared panel now — the bar sits on
          the row the chain actually ran (the desktop truth) */}
      <MStamp x={195} y={312} delay={2.2} dur={0.4}>
        <PyCodePanel x={64} y={296} w={280} lineNumbers={false} size={16} active={0} stroke={GREEN} lines={[PY_CONDITIONS_SCENE_T7]} />
      </MStamp>
      {/* gate 3 — else: never read (the dot never reaches it) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.75, ...EASE }}>
        <g opacity={0.5}>
          <rect x={64} y={344} width={280} height={40} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} strokeDasharray="5 5" />
          <CRow x={80} y={370} parts={[["else", AMBER], [":", INK2]]} />
          <circle cx={40} cy={364} r={13} fill="var(--card)" stroke={INK3} strokeWidth={1.6} strokeDasharray="4 4" />
        </g>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.75 }} transition={{ delay: 3.2, duration: 0.4 }}>
        <Chip x={195} y={424} label={L.notRead} color={INK3} fontSize={16} h={28} />
      </motion.g>
      {/* the dot enters the top, falls gate to gate, then turns into the winner */}
      <MTravel xs={[40, 40, 40, 90, 150, 210]} ys={[206, 224, 272, 296, 312, 316]} times={[0, 0.14, 0.42, 0.6, 0.82, 1]} delay={0.9} dur={2.2} />
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.firstTrue}</Lbl>
        <Lbl x={195} y={512} size={16} fill={INK2}>{L.notRead}</Lbl>
      </MCard>
    </motion.g>
  );
}
