"use client";
/* Py-exceptions scene — PARTS module (the ≤400-line split, W6-P6.1).
   Steps 3–5 (typed rows, else/finally lanes, raise broadcast) live
   here; the scene file imports them. Same 960×540 truth, same clocks,
   zero copied data. D15-line: s3 carries the running except-row panel
   (the ValueError row), s4 the try/else/finally panel with the bar on
   finally, s5 the age = −5 variables table. One importer:
   py-exceptions-scene.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Note, Check, Cross } from "../shared";
import type { PyExceptionsLabels } from "./py-exceptions-labels";
import { PY_EXCEPTIONS_SCENE_X1, PY_EXCEPTIONS_SCENE_X2, PY_EXCEPTIONS_SCENE_X3 } from "./py-exceptions-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, ErrorDot, Pop, Fade, TypedDot, LaneBlock, ArrowHead, FlashRect, Ripple } from "./py-exceptions-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* ---------- Step 3: catch the specific type ---------- */

const TYPES = [
  { y: 190, name: "ValueError", when: 'int("")', c: DANGER },
  { y: 270, name: "KeyError", when: 'user["x"]', c: AMBER },
  { y: 350, name: "IndexError", when: "lst[99]", c: VIOLET },
  { y: 430, name: "FileNotFoundError", when: 'open("x")', c: CYAN },
];

export function StepTypes({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {TYPES.map((t, i) => (
        <motion.g key={t.name} initial={{ opacity: 0, x: i % 2 === 0 ? -18 : 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.22, ...EASE }}>
          <motion.g initial={{ opacity: 1 }} animate={{ opacity: i === 0 ? 1 : [1, 1, 0.45, 0.45] }} transition={{ delay: 1.6, duration: 0.5, times: [0, 0.3, 0.7, 1] }}>
            <rect x={220} y={t.y - 28} width={520} height={60} rx={12} fill="var(--card)" stroke={t.c} strokeWidth={2} />
            <rect x={240} y={t.y - 16} width={190} height={34} rx={8} fill={t.c} opacity={0.12} />
            <Lbl x={335} y={t.y + 2} size={12.5} weight={800} fill={t.c}>
              {t.name}
            </Lbl>
            <Lbl x={470} y={t.y + 2} size={12} anchor="start" fill="var(--ink-2)">
              {t.when}
            </Lbl>
            <Lbl x={724} y={t.y + 2} size={14} anchor="end" fill={t.c}>
              {`except ${t.name}:`}
            </Lbl>
          </motion.g>
        </motion.g>
      ))}

      {/* the ValueError dot flies to its matching row — parks just above it */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 1], x: [150, 250, 335, 335], y: [112, 126, 144, 144] }}
        transition={{ delay: 1.7, duration: 0.9, times: [0, 0.35, 0.9, 1], ease: "linear", opacity: { delay: 1.7, duration: 0.2 } }}>
        <TypedDot w={112} label="ValueError" />
      </motion.g>
      <FlashRect x={240} y={174} w={190} h={34} color={DANGER} delay={2.6} dur={0.7} hold />
      <Pop x={452} y={190} delay={2.7}>
        <Check x={452} y={190} size={16} color={GREEN} />
      </Pop>

      {/* D15-line: the matching row IS the running line — one row, the
          ValueError handler, highlighted; no variable state on this step
          (the handler rows name their types, nothing binds) */}
      <Fade delay={0.5} y={-6}>
        <PyCodePanel x={380} y={470} w={220} lineNumbers={false} active={0} lines={[
          <text key="match-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>except</tspan>
            <tspan fill={DANGER}> ValueError</tspan>
            <tspan fill="var(--ink-2)">:</tspan>
          </text>,
        ]} />
      </Fade>

      <Chip x={790} y={150} label={L.specificType} color={ACC} fontSize={12} h={24} w={140} />
    </motion.g>
  );
}

/* ---------- Step 4: else and finally — two lanes, one rail ---------- */

export function StepElseFinally({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the try block */}
      <Fade delay={0.25}>
        <LaneBlock x={170} y={170} w={200} h={130} chip="try:" color={AMBER} row="n = int(input())" caption={L.riskyWork} />
      </Fade>

      {/* D15-line: the else/finally structure as the running code — the
          bar rests on finally (the always-exit path is the step's
          punchline); no variable state (flow, not bindings) */}
      <Fade delay={0.4} y={-6}>
        <PyCodePanel x={710} y={180} w={230} lineNumbers={false} active={2} lines={[
          <text key="try-row" className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>try</tspan><tspan fill="var(--ink-2)">:</tspan><tspan fill={CYAN}>  n = int(input())</tspan>
          </text>,
          <text key="else-row" className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>else</tspan><tspan fill="var(--ink-2)">:</tspan><tspan fill={CYAN}>  use(n)</tspan>
          </text>,
          <text key="finally-row" className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>finally</tspan><tspan fill="var(--ink-2)">:</tspan><tspan fill={CYAN}>  close()</tspan>
          </text>,
        ]} />
      </Fade>

      {/* the success lane → else */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <path d="M 376 210 C 420 210 430 210 466 210" fill="none" stroke={GREEN} strokeWidth={2.2} />
        <ArrowHead x={478} y={210} color={GREEN} />
        <Lbl x={428} y={190} size={12} fill={GREEN}>
          {L.successLane}
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, ...EASE }}>
        <LaneBlock x={490} y={170} w={180} h={130} chip={`${L.elseChip}:`} color={GREEN} caption={L.elseRuns} />
      </motion.g>

      {/* the error lane → except */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.5 }}>
        <path d="M 376 290 C 420 310 440 330 476 348" fill="none" stroke={DANGER} strokeWidth={2.2} strokeDasharray="6 4" />
        <ArrowHead x={486} y={352} rot={28} color={DANGER} />
        {/* below-left of the dashed lane (at 430,322 the lane ran through it) */}
        <Lbl x={400} y={346} size={12} fill={DANGER}>
          {L.errorLane}
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, ...EASE }}>
        <LaneBlock x={490} y={340} w={180} h={110} chip="except:" color={DANGER} caption={L.exceptHandles} />
      </motion.g>

      {/* the finally rail — under everything, on both paths */}
      <Fade delay={2.0} y={16}>
        <rect x={170} y={458} width={500} height={40} rx={10} fill={ACC} opacity={0.1} />
        <rect x={170} y={458} width={500} height={40} rx={10} fill="none" stroke={ACC} strokeWidth={2.2} />
        <Chip x={250} y={478} label={`${L.finallyChip}:`} color={ACC} fontSize={12} h={28} w={110} />
        <Lbl x={470} y={479} size={12} fill="var(--ink-2)">
          {L.alwaysRuns}
        </Lbl>
        <path d="M 270 304 L 270 454" stroke={ACC} strokeWidth={1.4} strokeDasharray="3 5" opacity={0.6} fill="none" />
      </Fade>

      {/* the two convergence dots — both lanes end in finally */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [270, 520, 580, 580], y: [235, 235, 300, 452] }}
        transition={{ delay: 2.4, duration: 1.2, times: [0, 0.35, 0.6, 1], ease: "linear", opacity: { delay: 2.4, duration: 1.2, times: [0, 0.08, 0.9, 1] } }}>
        <circle r={6} fill={GREEN} className="dw-glow-python" />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [270, 480, 580, 580], y: [285, 350, 400, 452] }}
        transition={{ delay: 2.7, duration: 1.2, times: [0, 0.35, 0.65, 1], ease: "linear", opacity: { delay: 2.7, duration: 1.2, times: [0, 0.08, 0.9, 1] } }}>
        <circle r={6} fill={DANGER} className="dw-glow-python" />
      </motion.g>
      {/* finally flashes on each pass */}
      <FlashRect x={176} y={462} w={488} h={32} color={ACC} delay={3.5} dur={0.4} peak={0.2} />
      <FlashRect x={176} y={462} w={488} h={32} color={ACC} delay={3.85} dur={0.4} peak={0.2} />

      <Fade delay={2.3}>
        <Note x={710} y={420} w={190} title={L.finallyChip} lines={[L.alwaysRuns]} color={ACC} />
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 5: raise broadcasts your error ---------- */

export function StepRaise({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the D15 shared panel — the raise function; the authored danger
          flash stays (the raise semantic, painted after the rows exactly
          as accepted, re-tracked onto the 26 u pitch); the if/raise rows
          keep their Python indent in the token text */}
      <Fade delay={0.2} y={-8}>
        <PyCodePanel x={230} y={160} w={500} size={13.5} active={2} lines={[
          <text key="def-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>def</tspan>
            <tspan fill={CYAN}> set_age</tspan>
            <tspan fill="var(--ink-2)">(</tspan>
            <tspan fill={VIOLET}>age</tspan>
            <tspan fill="var(--ink-2)">):</tspan>
          </text>,
          <text key="if-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>    if</tspan>
            <tspan fill={VIOLET}> age</tspan>
            <tspan fill="var(--ink-2)"> &lt; 0:</tspan>
          </text>,
          <text key="raise-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={DANGER}>        raise</tspan>
            <tspan fill={VIOLET}> ValueError(</tspan>
            <tspan fill={GREEN}>{PY_EXCEPTIONS_SCENE_X1}</tspan>
            <tspan fill={VIOLET}>)</tspan>
          </text>,
        ]} />
        <motion.rect x={310} y={213} width={330} height={26} rx={6} fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: 0.14 }} transition={{ delay: 1.1, duration: 0.5 }} />
      </Fade>

      {/* the broadcast scene */}
      <Fade delay={0.6} y={16}>
        <rect x={150} y={300} width={660} height={190} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <rect x={190} y={330} width={190} height={60} rx={10} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={285} y={364} size={12.5} weight={700} fill={CYAN}>
          set_age(-5)
        </Lbl>
      </Fade>

      {/* the deliberate throw — a high arc */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 1, 0], x: [390, 434, 478, 519, 560], y: [360, 318, 303, 314, 352] }}
        transition={{ delay: 1.4, duration: 1.1, times: [0, 0.25, 0.5, 0.75, 1], ease: "linear", opacity: { delay: 1.4, duration: 1.1, times: [0, 0.06, 0.85, 0.97, 1] } }}>
        <ErrorDot />
      </motion.g>
      <Chip x={440} y={400} label={L.raiseChip} color={DANGER} fontSize={13} h={26} w={100} />

      {/* the broadcast rings + the received error */}
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cx={560} cy={360} r={14 + i * 14} fill="none" stroke={DANGER} strokeWidth={1.6}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.7, 0] }} transition={{ delay: 2.55 + i * 0.18, duration: 0.9 }} />
      ))}
      <Ripple x={560} y={352} delay={2.5} />
      <Fade delay={2.8} y={-10}>
        <Lbl x={700} y={316} size={12} weight={700} fill={DANGER}>
          {L.handler}
        </Lbl>
        <rect x={610} y={330} width={180} height={60} rx={10} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        <Lbl x={700} y={352} size={12} weight={700} fill={DANGER}>
          {L.valueError}
        </Lbl>
        <Lbl x={700} y={374} size={12} fill="var(--ink-2)">
          {PY_EXCEPTIONS_SCENE_X2}
        </Lbl>
      </Fade>
      {/* D15-line: the frame's state at the raise — age carries −5 when
          the guard fires (set_age(−5) bound it before the throw) */}
      <Fade delay={0.7} y={-6}>
        <PyVarsTable x={800} y={230} w={150} size={12.5} titleSize={13.5} title={L.varsTitle}
          rows={[{ name: "age", value: "-5", fresh: true }]} />
      </Fade>
      <Fade delay={3.1}>
        <Lbl x={480} y={452} size={12} fill="var(--ink-2)">
          {L.yourError} {PY_EXCEPTIONS_SCENE_X3}
        </Lbl>
      </Fade>
    </motion.g>
  );
}
