"use client";
/* Py-exceptions MOBILE scene — PARTS module (the ≤400-line split,
   W6-P6.1). Phone steps 3–5 (typed rows, else/finally lanes, raise
   broadcast) live here; the mobile scene imports them. Same 390×680
   truth, same clocks, zero copied data. D15-line: s3's four handler
   rows are shared-panel strips (the ValueError row carries the bar),
   s4 the try/else/finally panel with the bar on finally, s5 the raise
   panel + the age = −5 variables table. One importer:
   py-exceptions-scene-mobile.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyExceptionsLabels } from "./py-exceptions-labels";
import { PY_EXCEPTIONS_SCENE_X1, PY_EXCEPTIONS_SCENE_X2, PY_EXCEPTIONS_SCENE_X3 } from "./py-exceptions-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, ErrorDot, Fade, Pop, FlashRect, Ripple, ArrowHead, clamp01 } from "./py-exceptions-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { Hint, MCard, MBlock, wrapLines } from "./py-exceptions-scene-mobile";

/* flying typed-exception pill — phone redraw of the kit TypedDot at 16 u
   (origin-centered; the parent motion.g owns the route) */
export function MTyped({ label, color = DANGER }: { label: string; color?: string }) {
  return (
    <g transform="translate(-58 -13)">
      <rect x={58} y={13} width={116} height={26} rx={13} fill="var(--card)" stroke={color} strokeWidth={1.8} className="dw-glow-python" />
      <g data-dw-code="true"><Lbl x={116} y={13.5} size={16} weight={700} fill={color}>{label}</Lbl></g>
    </g>
  );
}


const INK2 = "var(--ink-2)";
const STAGE = "var(--stage-ink)";

/* ---------- step 3: catch the specific type ---------- */
const ROWS = [
  { y: 158, name: "ValueError", when: 'int("")', c: DANGER },
  { y: 220, name: "KeyError", when: 'user["x"]', c: AMBER },
  { y: 282, name: "IndexError", when: "lst[99]", c: VIOLET },
  { y: 344, name: "FileNotFoundError", when: 'open("x")', c: CYAN },
];

export function StepTypes({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {ROWS.map((t, i) => (
        <motion.g key={t.name} initial={{ opacity: 0, x: i % 2 === 0 ? -18 : 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.22, ...EASE }}>
          <motion.g animate={{ opacity: i === 0 ? 1 : [1, 1, 0.45, 0.45] }} transition={{ delay: 1.6, duration: 0.5, times: [0, 0.3, 0.7, 1] }}>
            <rect x={28} y={t.y - 28} width={334} height={62} rx={12} fill="var(--card)" stroke={t.c} strokeWidth={2} />
            <Chip x={96} y={t.y - 10} label={t.name} color={t.c} fontSize={16} h={26} />
            <g data-dw-code="true"><Lbl x={350} y={t.y - 10} size={16} anchor="end" fill={INK2}>{t.when}</Lbl></g>
            {/* D15-line: each handler row IS a code row — the matching
                ValueError row carries the bar, the others rest idle */}
            <Fade delay={0.4}>
              <PyCodePanel x={96} y={t.y + 4} w={266} lineNumbers={false} size={16} active={i === 0 ? 0 : -1} lines={[
                <text key={`ex-${t.name}`} className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
                  <tspan fill={AMBER}>except</tspan><tspan fill={t.c}>{` ${t.name}`}</tspan><tspan fill={INK2}>:</tspan>
                </text>,
              ]} />
            </Fade>
          </motion.g>
        </motion.g>
      ))}
      {/* the ValueError dot flies to its matching row — docks into the
          name pill, the flash takes over (discrete swap, lists-law) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [56, 96], y: [114, 140] }}
        transition={{ delay: 1.7, duration: 0.9, times: [0, 0.3, 0.85, 1], ease: "linear" }}>
        <MTyped label="ValueError" color={DANGER} />
      </motion.g>
      <FlashRect x={38} y={127} w={116} h={26} color={DANGER} delay={2.6} dur={0.7} hold />
      <Pop x={220} y={140} delay={2.7}><Check x={220} y={140} size={16} color={GREEN} /></Pop>
      <Fade delay={2.9}><Chip x={195} y={396} label={L.specificType} color={ACC} fontSize={16} h={28} /></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.specificType}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} weight={700} fill={DANGER}>except ValueError:</Lbl></g>
        <Lbl x={195} y={556} size={16} weight={700} fill={GREEN}>{L.valueError} · {L.caught}</Lbl>
        <Check x={330} y={556} size={16} color={GREEN} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: else and finally — two lanes, one rail ---------- */
export function StepElseFinally({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the else/finally structure runs as code — the bar rests
          on finally (the always-exit path is the punchline); no variable
          state on this step. The lanes compress under it. */}
      <Fade delay={0.3} y={-6}>
        <PyCodePanel x={16} y={106} w={358} lineNumbers={false} size={16} active={2} lines={[
          <text key="try-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>try</tspan><tspan fill={INK2}>:</tspan><tspan fill={CYAN}>  n = int(input())</tspan>
          </text>,
          <text key="else-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>else</tspan><tspan fill={INK2}>:</tspan><tspan fill={CYAN}>  use(n)</tspan>
          </text>,
          <text key="finally-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>finally</tspan><tspan fill={INK2}>:</tspan><tspan fill={CYAN}>  close()</tspan>
          </text>,
        ]} />
      </Fade>
      {/* the try block (the risky row inside) */}
      <Fade delay={0.25}>
        <MBlock x={95} y={200} w={200} h={84} chip="try:" color={AMBER} row="n = int(input())" caption={L.riskyWork} />
      </Fade>
      {/* the success lane → else */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <path d="M 140 288 C 122 300 114 302 110 310" fill="none" stroke={GREEN} strokeWidth={2.2} />
        <ArrowHead x={109} y={314} rot={112} color={GREEN} />
        <Lbl x={58} y={296} size={16} fill={GREEN}>{L.successLane}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, ...EASE }}>
        <MBlock x={24} y={318} w={164} h={72} chip={`${L.elseChip}:`} color={GREEN} caption={L.elseRuns} />
      </motion.g>
      {/* the error lane → except */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.5 }}>
        <path d="M 250 288 C 268 300 276 302 280 310" fill="none" stroke={DANGER} strokeWidth={2.2} strokeDasharray="6 4" />
        <ArrowHead x={281} y={314} rot={68} color={DANGER} />
        <Lbl x={326} y={296} size={16} fill={DANGER}>{L.errorLane}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, ...EASE }}>
        <MBlock x={206} y={318} w={160} h={72} chip="except:" color={DANGER} caption={L.exceptHandles} />
      </motion.g>
      {/* the finally rail — under everything, on both paths */}
      <Fade delay={2.0} y={16}>
        <rect x={28} y={398} width={334} height={40} rx={10} fill={ACC} opacity={0.1} />
        <rect x={28} y={398} width={334} height={40} rx={10} fill="none" stroke={ACC} strokeWidth={2.2} />
        <Chip x={99} y={418} label={`${L.finallyChip}:`} color={ACC} fontSize={16} h={26} />
        <Lbl x={272} y={419} size={16} fill={INK2}>{L.alwaysRuns}</Lbl>
        <line x1={197} y1={288} x2={197} y2={394} stroke={ACC} strokeWidth={1.4} strokeDasharray="3 5" opacity={0.6} />
      </Fade>
      {/* the two convergence dots — both lanes end in finally */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [140, 106, 106], y: [288, 320, 398] }}
        transition={{ delay: 2.4, duration: 1.2, times: [0, 0.35, 1], ease: "linear", opacity: { delay: 2.4, duration: 1.2, times: [0, 0.08, 0.9, 1] } }}>
        <circle r={6} fill={GREEN} className="dw-glow-python" />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [250, 286, 286], y: [288, 320, 398] }}
        transition={{ delay: 2.7, duration: 1.2, times: [0, 0.35, 1], ease: "linear", opacity: { delay: 2.7, duration: 1.2, times: [0, 0.08, 0.9, 1] } }}>
        <circle r={6} fill={DANGER} className="dw-glow-python" />
      </motion.g>
      {/* finally flashes on each pass */}
      <FlashRect x={32} y={402} w={326} h={32} color={ACC} delay={3.5} dur={0.4} peak={0.2} />
      <FlashRect x={32} y={402} w={326} h={32} color={ACC} delay={3.85} dur={0.4} peak={0.2} />
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.successLane}{L.flowArrow}{L.elseChip}</Lbl>
        <Lbl x={195} y={512} size={16} fill={INK2}>{L.elseRuns}</Lbl>
        <Lbl x={195} y={550} size={16} weight={700} fill={ACC}>{L.finallyChip}: {L.alwaysRuns}</Lbl>
        <Check x={330} y={550} size={16} color={ACC} />
        <Lbl x={195} y={588} size={16} weight={700} fill={DANGER}>{L.errorLane}{L.flowArrow}{L.exceptHandles}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: raise broadcasts your error ---------- */
export function StepRaise({ labels: L }: { labels: PyExceptionsLabels }) {
  const x3 = wrapLines(PY_EXCEPTIONS_SCENE_X3).slice(0, 2);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: the shared panel replaces the hand-drawn band — the
          bar rests on the raise row (the deliberate throw); the frame's
          state (age = −5) rides the variables table beside the scene */}
      <Fade delay={0.2} y={-6}>
        <PyCodePanel x={16} y={106} w={358} lineNumbers={false} size={16} active={2} lines={[
          <text key="def-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>def</tspan><tspan fill={CYAN}> set_age</tspan><tspan fill={INK2}>(</tspan><tspan fill={VIOLET}>age</tspan><tspan fill={INK2}>):</tspan>
          </text>,
          <text key="if-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>    if</tspan><tspan fill={VIOLET}> age</tspan><tspan fill={INK2}> &lt; 0:</tspan>
          </text>,
          <text key="raise-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={DANGER}>        raise</tspan><tspan fill={VIOLET}> ValueError(</tspan><tspan fill={GREEN}><CodeTspan text={PY_EXCEPTIONS_SCENE_X1} /></tspan><tspan fill={VIOLET}>)</tspan>
          </text>,
        ]} />
      </Fade>
      <motion.rect x={24} y={175} width={342} height={20} rx={6} fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: 0.14 }} transition={{ delay: 1.1, duration: 0.5 }} />
      <Fade delay={0.5} y={-6}>
        <PyVarsTable x={210} y={198} w={150} size={16} title={L.varsTitle} titleSize={16}
          rows={[{ name: "age", value: "-5", fresh: true }]} />
      </Fade>
      {/* the broadcast scene */}
      <Fade delay={0.6} y={16}>
        <rect x={28} y={252} width={132} height={54} rx={10} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
        <g data-dw-code="true"><Lbl x={94} y={279} size={16} weight={700} fill={CYAN}>set_age(-5)</Lbl></g>
      </Fade>
      <Fade delay={1.2}><Chip x={94} y={330} label={L.raiseChip} color={DANGER} fontSize={16} h={26} /></Fade>
      {/* the deliberate throw — a high arc */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [166, 210, 186], y: [272, 236, 340] }}
        transition={{ delay: 1.4, duration: 1.1, times: [0, 0.5, 1], ease: "linear", opacity: { delay: 1.4, duration: 1.1, times: [0, 0.06, 0.85, 1] } }}>
        <ErrorDot />
      </motion.g>
      {/* the broadcast rings + the received error */}
      <Ripple x={186} y={340} delay={2.5} />
      <Fade delay={2.8}>
        <Lbl x={286} y={306} size={16} weight={700} fill={DANGER}>{L.handler}</Lbl>
        <rect x={210} y={318} width={152} height={64} rx={10} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        <Lbl x={286} y={340} size={16} weight={700} fill={DANGER}>{L.valueError}</Lbl>
        <Lbl x={286} y={366} size={16} fill={INK2}>{PY_EXCEPTIONS_SCENE_X2}</Lbl>
      </Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={DANGER}>{L.yourError}</Lbl>
        <Cross x={330} y={478} size={16} color={DANGER} />
        {x3.map((ln, i) => <Lbl key={i} x={195} y={514 + i * 28} size={16} fill={INK2}>{ln}</Lbl>)}
      </MCard>
    </motion.g>
  );
}
