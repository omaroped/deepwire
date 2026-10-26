"use client";

/* ============================================================
   Py-conditions guided scene (960×540) — DWG PY-04 · CONDITIONS
   The through-line: a program stops at a fork, asks, and chooses.
   1. the question fork — the lamp evaluates (green beat, danger
      beat), then both fork arms draw themselves to True/False
   2. two branches, no third — the execution dot crosses the if
      body and docks in the grade cell while the else arm dims
      under a dashed "leapt" ribbon
   3. the chain of checks — if / elif / else gates on a fall rail:
      valve 1 rejects (Cross), valve 2 accepts (Check + glow),
      the else gate is never read
   4. a condition within a condition — stepT drives the depth dive:
      the dot descends lane by lane, nested blocks light per depth,
      the badge stamps, then the dot climbs back up
   5. choosing in one line — the ternary relay flips, the true
      branch lights, the result stamps into the label cell

   Phone (D14-py, ORDERS 17:11): below 640 px this scene renders the
   authored-at-phone composition py-conditions-scene-mobile (390×680,
   nothing under 16 u — the P1 reject «رمز@11.3» class) via the
   SSR-safe useNarrowViewport(640) flip.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyConditionsLabels } from "./py-conditions-labels";
import {
  CodeRow, Dot, Bulb, BulbPulse, MemoryCell, GlowBox, DrawPath, Stamp, FooterChip, Valve, Row, TravelDot, GateBand,
} from "./py-conditions-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import {
  PY_CONDITIONS_SCENE_X1, PY_CONDITIONS_SCENE_X2, PY_CONDITIONS_SCENE_X3, PY_CONDITIONS_SCENE_X4, PY_CONDITIONS_SCENE_X5,
  PY_CONDITIONS_SCENE_T6, PY_CONDITIONS_SCENE_T7, PY_CONDITIONS_SCENE_T8, PY_CONDITIONS_SCENE_T9,
} from "./py-conditions-scene-texts";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyConditionsMobileScene } from "./py-conditions-scene-mobile";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/* window: 0→1 across [a,b] of stepT (deterministic) */
const win = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

export function PyConditionsScene({ step, stepT = 0, labels }: GuidedSceneProps<PyConditionsLabels>) {
  const L = labels;
  /* ---------- D14-py phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage scaled the labels to ~4.6 px
     (the P1 reject — this scene's worst node «رمز@11.3»); switch
     to the authored-at-phone layout of py-conditions-scene-mobile
     (390×680, nothing under 16 u). SSR-safe like the accepted
     D4l pattern: the server render and the first client render
     are desktop, then matchMedia flips — never the home page. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <PyConditionsMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG PY-04 · CONDITIONS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepFork labels={L} /> : null}
      {step === 1 ? <StepTwo labels={L} /> : null}
      {step === 2 ? <StepChain labels={L} /> : null}
      {step === 3 ? <StepNested labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepTernary labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the question fork ---------- */

function StepFork({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s1Hint}</Lbl>
      {/* the condition lamp — two evaluation beats, then it settles true */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <rect x={310} y={132} width={340} height={64} rx={14} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
        <Bulb x={352} y={164} r={13} />
        <BulbPulse x={352} y={164} r={13} color={GREEN} keys={[0, 1, 0.6, 0.6, 1]} times={[0, 0.16, 0.28, 0.62, 0.78]} delay={0.5} dur={2.2} />
        <BulbPulse x={352} y={164} r={13} color={DANGER} keys={[0, 0, 1, 0.6, 0]} times={[0, 0.4, 0.54, 0.64, 0.74]} delay={0.5} dur={2.2} />
        <g data-dw-code="true">
          <Lbl x={380} y={164} size={15.5} weight={700} anchor="start" fill="var(--stage-ink)">{L.s1Question}</Lbl>
        </g>
      </motion.g>
      {/* the junction below the lamp */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <line x1={480} y1={196} x2={480} y2={210} stroke={INK3} strokeWidth={1.6} />
        <circle cx={480} cy={217} r={6.5} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      </motion.g>
      {/* the fork arms draw themselves; at settle the true arm repaints green */}
      <DrawPath d="M 474 224 C 420 252 350 268 306 336" color={INK3} width={2.2} delay={2.2} dur={0.7} />
      <DrawPath d="M 486 224 C 540 252 610 268 654 336" color={INK3} width={2.2} delay={2.45} dur={0.7} />
      <DrawPath d="M 474 224 C 420 252 350 268 306 336" color={GREEN} width={2.6} delay={3.05} dur={0.5} />
      {/* the two verdicts stamp at the arm ends */}
      <Stamp x={300} y={362} delay={2.95}>
        <Chip x={300} y={362} label={L.trueChip} color={GREEN} fontSize={13} h={30} />
      </Stamp>
      <Stamp x={660} y={362} delay={3.15}>
        <Chip x={660} y={362} label={L.falseChip} color={DANGER} fontSize={13} h={30} />
      </Stamp>
      {/* the settle glow: the answer lands on True */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 0.5 }}>
        <Aura x={352} y={164} r={26} color={GREEN} pulse={false} />
        <circle cx={352} cy={164} r={19} fill="none" stroke={GREEN} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.8} />
      </motion.g>
      <FooterChip x={480} y={478} label={L.s1Verdict} color={GREEN} delay={3.5} />
    </motion.g>
  );
}

/* ---------- Step 2: two branches, no third ---------- */

const S1_DOT = {
  xs: [280, 280, 348, 352, 352, 436, 560, 630],
  ys: [176, 196, 206, 226, 236, 248, 214, 200],
  times: [0, 0.12, 0.26, 0.4, 0.5, 0.62, 0.82, 1],
};

function StepTwo({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s2Hint}</Lbl>
      {/* the code — rows stagger 0.25; the else arm dims once the leap is drawn */}
      <Row delay={0.25}>
        <CodeRow x={140} y={176} parts={[["if ", AMBER], ["score >= 90", CYAN], [":", INK2]]} />
      </Row>
      <Row delay={0.5}>
        <CodeRow x={180} y={226} parts={PY_CONDITIONS_SCENE_T6} />
      </Row>
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.35 }} transition={{ delay: 2.5, duration: 0.5 }}>
        <Row delay={0.75}>
          <CodeRow x={140} y={292} parts={[["else", AMBER], [":", INK2]]} />
        </Row>
        <Row delay={1.0}>
          <GlowBox x={168} y={322} w={200} h={40} color={INK3} />
          <CodeRow x={180} y={342} parts={PY_CONDITIONS_SCENE_T7} />
        </Row>
      </motion.g>
      {/* the true body breathes while the dot crosses */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.6] }}
        transition={{ delay: 0.5, duration: 2.3, times: [0, 0.25, 0.55, 1] }}>
        <GlowBox x={168} y={206} w={200} h={40} color={GREEN} tint={0.2} />
      </motion.g>
      {/* the grade memory cell — the dot docks into its slot */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <MemoryCell x={620} y={162} w={220} h={76} name="grade" />
      </motion.g>
      {/* the §8 variables table — grade carries the value the taken
          body just wrote (fresh); the machine cell keeps its dock */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 0.5 }}>
        <PyVarsTable x={690} y={290} w={200} title={L.varsTitle}
          rows={[{ name: "grade", value: PY_CONDITIONS_SCENE_X1.trim(), fresh: true }]} />
      </motion.g>
      <Stamp x={730} y={205} delay={2.85}>
        <Lbl x={730} y={205} size={18} weight={800} fill={GREEN}>{PY_CONDITIONS_SCENE_X1.trim()}</Lbl>
      </Stamp>
      <Stamp x={852} y={156} delay={3.0}>
        <Check x={852} y={156} size={16} color={GREEN} />
      </Stamp>
      {/* the execution dot — leaves the if test, crosses the body, docks in the cell */}
      <TravelDot xs={S1_DOT.xs} ys={S1_DOT.ys} times={S1_DOT.times} delay={0.9} dur={1.9} />
      {/* the leap over else — dashed ribbon draws itself, the chip rides it */}
      <DrawPath d="M 360 246 C 420 320 460 370 520 402" color={DANGER} width={2} dash="6 6" delay={2.0} dur={0.8} />
      <motion.g
        initial={{ opacity: 0, x: 380, y: 282 }}
        animate={{ opacity: [0, 1, 1, 0], x: [380, 450, 520, 520], y: [282, 350, 402, 402] }}
        transition={{ delay: 2.15, duration: 0.9, times: [0, 0.25, 0.85, 1], ease: "linear" }}
      >
        <Chip x={0} y={0} label={L.skipped} color={DANGER} fontSize={12} h={26} />
      </motion.g>
      <FooterChip x={280} y={478} label={`${L.ifBranch} · ${L.executed}`} color={GREEN} delay={3.3} />
      <FooterChip x={680} y={478} label={`${L.elseBranch} · ${L.skipped}`} color={DANGER} delay={3.55} />
    </motion.g>
  );
}

/* ---------- Step 3: the chain of checks ---------- */

const S2_DOT = {
  xs: [110, 110, 110, 140, 240, 305, 350],
  ys: [128, 172, 258, 280, 294, 309, 313],
  times: [0, 0.13, 0.4, 0.56, 0.76, 0.92, 1],
};

function StepChain({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s3Hint}</Lbl>
      {/* the fall rail */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 0.15, duration: 0.5 }}>
        <line x1={110} y1={148} x2={110} y2={392} stroke={INK3} strokeWidth={1.4} strokeDasharray="5 6" />
        <path d="M 104 390 L 110 400 L 116 390 Z" fill={INK3} />
      </motion.g>
      {/* gate 1 — if: tested and fails (Cross stays) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.55 }} transition={{ delay: 2.4, duration: 0.5 }}>
          <GateBand y={146} parts={[["if ", AMBER], ["score >= 90", CYAN], [":", INK2]]} />
        </motion.g>
        <motion.rect x={140} y={146} width={310} height={52} rx={10} fill="none" stroke={DANGER} strokeWidth={2}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ delay: 1.2, duration: 0.7, times: [0, 0.4, 1] }} />
        <Valve x={110} y={172} />
        <Stamp x={110} y={172} delay={1.2}>
          <Cross x={110} y={172} size={15} color={DANGER} />
        </Stamp>
      </motion.g>
      {/* gate 2 — elif: proves true, its block alone runs */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <GateBand y={232} parts={[["elif ", AMBER], ["score >= 80", CYAN], [":", INK2]]} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.4 }}>
          <GlowBox x={140} y={232} w={310} h={52} color={GREEN} tint={0.16} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.5 }}>
          <Aura x={110} y={258} r={24} color={GREEN} pulse={false} />
        </motion.g>
        <Valve x={110} y={258} />
        <Stamp x={110} y={258} delay={1.8}>
          <Check x={110} y={258} size={15} color={GREEN} />
        </Stamp>
      </motion.g>
      {/* gate 3 — else: never read (the dot never reaches it) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.75, ...EASE }}>
        <GateBand y={344} parts={[["else", AMBER], [":", INK2]]} dim dash />
        <Valve x={110} y={370} dim />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.75 }} transition={{ delay: 3.2, duration: 0.4 }}>
        <Chip x={560} y={370} label={L.notRead} color={INK3} fontSize={12} h={27} />
      </motion.g>
      {/* the accepted block appears — the dot parks inside it */}
      <Stamp x={315} y={313} delay={2.2} dur={0.4}>
        {/* the accepted block — the D15 shared panel; the row is the
            line the chain actually ran */}
        <PyCodePanel x={190} y={297} w={250} active={0} lines={[PY_CONDITIONS_SCENE_T7]} />
      </Stamp>
      {/* the dot enters the top, falls gate to gate, then turns into the winner */}
      <TravelDot xs={S2_DOT.xs} ys={S2_DOT.ys} times={S2_DOT.times} delay={0.9} dur={2.2} />
      <FooterChip x={480} y={478} label={L.firstTrue} color={GREEN} delay={3.6} />
    </motion.g>
  );
}

/* ---------- Step 4: a condition within a condition (stepT dive) ---------- */

const LANES = [124, 184, 244];
const ROWS_Y = [176, 230, 284];
const SEG = [
  { a: 0, b: 0.16, from: 0, to: 0 },
  { a: 0.16, b: 0.32, from: 0, to: 1 },
  { a: 0.32, b: 0.5, from: 1, to: 1 },
  { a: 0.5, b: 0.64, from: 1, to: 2 },
  { a: 0.64, b: 0.86, from: 2, to: 2 },
  { a: 0.86, b: 1.001, from: 2, to: 0 },
];

function StepNested({ labels: L, stepT }: { labels: PyConditionsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* the dive: level 0 → 1 → 2, dwell on each row, then climb back */
  const s = SEG.find((g) => t >= g.a && t < g.b) ?? SEG[SEG.length - 1];
  const u = win(t, s.a, s.b);
  const dx = lerp(LANES[s.from], LANES[s.to], u);
  const dy = lerp(ROWS_Y[s.from], ROWS_Y[s.to], u);
  const vWin = win(t, 0.66, 0.76);
  const rows: Array<{ x: number; y: number; parts: Array<[string, string]> }> = [
    { x: 140, y: 176, parts: [["if ", AMBER], ["logged_in", CYAN], [":", INK2]] },
    { x: 200, y: 230, parts: [["if ", AMBER], ["score >= 90", CYAN], [":", INK2]] },
    { x: 260, y: 284, parts: PY_CONDITIONS_SCENE_T8 },
    { x: 200, y: 338, parts: [["else", AMBER], [":", INK2]] },
    { x: 260, y: 392, parts: PY_CONDITIONS_SCENE_T9 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s4Hint}</Lbl>
      {/* the indentation ruler — depth lanes 1..3 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.2, duration: 0.5 }}>
        <Lbl x={88} y={150} size={12} fill={INK2}>{L.indentation}</Lbl>
        {[140, 200, 260].map((x, i) => (
          <g key={x}>
            <line x1={x} y1={160} x2={x} y2={420} stroke="var(--hairline)" strokeWidth={1.2} strokeDasharray="3 6" />
            <Lbl x={x} y={150} size={12} fill={INK2}>{`${i + 1}`}</Lbl>
          </g>
        ))}
      </motion.g>
      {/* the nested code — the inner else stays dim (not taken) */}
      {rows.map((r, i) => (
        <Row key={i} delay={0.25 + i * 0.25}>
          <g opacity={i >= 3 ? 0.45 : 1}>
            <CodeRow x={r.x} y={r.y} parts={r.parts} />
          </g>
        </Row>
      ))}
      {/* nested blocks light per depth */}
      <g opacity={0.35 + 0.65 * win(t, 0.24, 0.34)}>
        <GlowBox x={188} y={210} w={250} h={200} color={GREEN} />
      </g>
      <g opacity={win(t, 0.58, 0.68)}>
        <GlowBox x={248} y={264} w={190} h={40} color={GREEN} tint={0.2} />
      </g>
      <Lbl x={108} y={259} size={12} fill={ACC}>{L.deeper}</Lbl>
      {/* the badge memory cell stamps when the dot reaches the deepest row */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <MemoryCell x={620} y={170} w={220} h={86} name="badge" />
      </motion.g>
      <g transform={`translate(730 223) scale(${1.4 - 0.4 * vWin}) translate(-730 -223)`} opacity={vWin}>
        <Lbl x={730} y={223} size={18} weight={800} fill={GREEN}>{PY_CONDITIONS_SCENE_X2.trim()}</Lbl>
      </g>
      <g opacity={win(t, 0.76, 0.84)}>
        <Check x={852} y={164} size={16} color={GREEN} />
      </g>
      {/* the dot dives one level deeper per beat, then climbs back */}
      <g transform={`translate(${dx} ${dy})`}>
        <Dot />
      </g>
      <g opacity={win(t, 0.88, 0.96)}>
        <Chip x={480} y={478} label={L.s4Return} color={ACC} fontSize={12.5} h={28} />
      </g>
    </motion.g>
  );
}

/* ---------- Step 5: choosing in one line ---------- */

function StepTernary({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s5Hint}</Lbl>
      <Lbl x={480} y={128} size={12.5} fill={INK2}>{L.ternaryLine}</Lbl>
      {/* the one-line ternary (code row, data-dw-code exemption) */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        {/* the one-line ternary — the D15 shared panel; the row keeps
            its tspans (all-ASCII fragments) at the authored 15 u */}
        <PyCodePanel x={170} y={154} w={620} size={15} active={0} lines={[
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
    </motion.g>
  );
}
