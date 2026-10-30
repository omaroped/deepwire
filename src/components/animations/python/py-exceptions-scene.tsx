"use client";

/* ============================================================
   Py-exceptions guided scene (960×540) — DWG PY-14 · EXCEPTIONS
   The through-line: an error is a ball you either catch or die by.
   1. uncaught — the timeline runs to the boom, the error ball falls
      with NO net, the stage dims, the traceback types itself out
   2. the try/except net (stepT-driven) — the net draws itself first,
      the ball falls into it, the weave stretches on the catch, the
      except row flashes and the program continues
   3. catch the specific type — the four common exceptions as rows;
      a ValueError dot flies in, the other rows dim, the matching
      row snaps + Check
   4. else and finally — two lanes: success → else, error → except;
      BOTH lanes converge into finally, which flashes on each pass
   5. raise — the code hurls its own error along a high arc; it
      lands, broadcasts rings, and the handler above receives it
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyExceptionsLabels } from "./py-exceptions-labels";
import { PY_EXCEPTIONS_SCENE_X1, PY_EXCEPTIONS_SCENE_X2, PY_EXCEPTIONS_SCENE_X3 } from "./py-exceptions-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, win, bez, Pop, Fade, ErrorDot, TypedDot, NetGlyph, LaneBlock, ArrowHead, FlashRect, Ripple, TypeLine } from "./py-exceptions-kit";
import { PyCodePanel } from "./py-code-panel"; /* D15 skip: no PyVarsTable — the recovered-n card IS the value display (D15 deviation, ORDERS 01:10 audit) */

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyExceptionsMobileScene } from "./py-exceptions-scene-mobile";

export function PyExceptionsScene({ step, stepT = 0, labels }: GuidedSceneProps<PyExceptionsLabels>) {
  const L = labels;
  const narrow = useNarrowViewport(640);
  if (narrow) { return <PyExceptionsMobileScene step={step} stepT={stepT} labels={L} />; } /* D14-py phone */
  return (
    <Scene title={L.title} dwg="DWG PY-14 · EXCEPTIONS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepHalt labels={L} /> : null}
      {step === 1 ? <StepNet labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepTypes labels={L} /> : null}
      {step === 3 ? <StepElseFinally labels={L} /> : null}
      {step === 4 ? <StepRaise labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the error halts everything ---------- */

function StepHalt({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the program timeline — alive then dead */}
      <Fade delay={0.25} y={14}>
        <rect x={150} y={170} width={660} height={120} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <motion.line x1={180} y1={216} x2={790} y2={216} stroke={GREEN} strokeWidth={3} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: (480 - 180) / (790 - 180) }} transition={{ delay: 0.6, duration: 1.2, ease: "linear" }} />
        <line x1={480} y1={216} x2={790} y2={216} stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="3 7" opacity={0.5} />
        {[
          { x: 240, t: "start", ok: true },
          { x: 360, t: "load", ok: true },
          { x: 480, t: 'int("")', ok: false },
          { x: 640, t: "save()", ok: null },
          { x: 760, t: "done", ok: null },
        ].map((s, i) => (
          <motion.g key={s.t} initial={{ opacity: 0 }} animate={{ opacity: s.ok === null ? 0.4 : 1 }} transition={{ delay: 0.7 + i * 0.3, duration: 0.3 }}>
            <circle cx={s.x} cy={216} r={5} fill={s.ok === true ? GREEN : s.ok === false ? DANGER : "var(--ink-3)"} />
            <Lbl x={s.x} y={248} size={12} fill={s.ok === false ? DANGER : "var(--ink-3)"}>
              {s.t}
            </Lbl>
          </motion.g>
        ))}
      </Fade>

      {/* the boom marker */}
      <Pop x={480} y={216} delay={1.8}>
        <circle cx={480} cy={216} r={17} fill={DANGER} opacity={0.18} />
        <Cross x={480} y={216} size={18} />
      </Pop>

      {/* the falling error ball — no net below */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 1, 0], x: [480, 470, 478, 470, 470], y: [232, 320, 400, 452, 452] }}
        transition={{ delay: 1.9, duration: 0.9, times: [0, 0.3, 0.65, 0.95, 1], ease: "easeIn", opacity: { delay: 1.9, duration: 0.9, times: [0, 0.08, 0.9, 0.98, 1] } }}>
        <ErrorDot />
      </motion.g>

      {/* the stage dims — everything halts */}
      <motion.rect x={40} y={120} width={880} height={380} fill="var(--stage-bg)"
        initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} transition={{ delay: 2.75, duration: 0.4 }} />

      {/* impact + the verdict */}
      <Ripple x={470} y={452} delay={2.8} />
      <Fade delay={2.95}>
        <Lbl x={560} y={452} size={12} weight={700} fill={DANGER}>
          {L.noNet}
        </Lbl>
      </Fade>

      {/* the traceback card types itself out (above the dim) */}
      <Fade delay={2.9} y={16}>
        <rect x={250} y={330} width={460} height={150} rx={12} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        <TypeLine id="tb-1" x={300} y={362} text={L.traceback} w={190} delay={3.1} size={12.5} />
        <TypeLine id="tb-2" x={300} y={392} text="ValueError: invalid literal for int()" w={310} delay={3.5} size={12.5} />
        <TypeLine id="tb-3" x={300} y={422} text={L.noNet} w={300} delay={3.9} size={12} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.3, duration: 0.25 }}>
          <Cross x={660} y={398} size={18} />
        </motion.g>
      </Fade>

      <Fade delay={4.4}>
        <Chip x={480} y={506} label={L.haltEverything} color={DANGER} fontSize={11.5} h={26} w={200} />
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 2: the try / except net (stepT-driven) ---------- */

function StepNet({ labels: L, stepT }: { labels: PyExceptionsLabels; stepT: number }) {
  const u = clamp01(stepT);
  /* D15-audit running line: try/int (row 0) until the catch lands at
     the accepted 0.62 boundary, then except (row 1) — bar == flash row */
  const active = win(u, 0.62, 0.1) > 0 ? 1 : 0;
  const draw = win(u, 0.05, 0.25);
  const stretch = 1 + 0.22 * Math.sin(Math.min(1, win(u, 0.55, 0.18)) * Math.PI);
  const fall = win(u, 0.3, 0.25);
  const [bx, by] = bez([340, 336], [340, 380], [340, 415], fall);
  const ballOn = win(u, 0.28, 0.06);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the D15 shared panel — the try/except net code; the authored
          green catch-flash stays (the caught semantic, painted after
          the rows exactly as accepted, re-tracked onto the 26 u pitch) */}
      <Fade delay={0.2} y={-8}>
        <PyCodePanel x={270} y={151} w={420} size={13.5} active={active} lines={[
          <text key="try-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>try</tspan>
            <tspan fill="var(--ink-2)">:</tspan>
            <tspan fill={CYAN}>  n = int(</tspan>
            <tspan fill={GREEN}>&quot;&quot;</tspan>
            <tspan fill={CYAN}>)</tspan>
          </text>,
          <text key="except-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>except</tspan>
            <tspan fill={VIOLET}> ValueError</tspan>
            <tspan fill="var(--ink-2)">:</tspan>
            <tspan fill={CYAN}>  n = 0</tspan>
          </text>,
        ]} />
        {/* the except row flashes green once the catch lands */}
        <rect x={286} y={178} width={392} height={26} rx={6} fill={GREEN} opacity={0.16 * win(u, 0.62, 0.1)} />
      </Fade>

      {/* the arena */}
      <Fade delay={0.4} y={14}>
        <rect x={150} y={250} width={660} height={230} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <line x1={300} y1={300} x2={380} y2={300} stroke="var(--ink-3)" strokeWidth={2.4} />
        <line x1={340} y1={300} x2={340} y2={330} stroke="var(--ink-3)" strokeWidth={1.6} />
      </Fade>

      {/* the net draws itself, then stretches on the catch (stepT) */}
      <NetGlyph x={270} w={140} draw={draw} s={stretch} />
      <Lbl x={340} y={478} size={12} fill={GREEN}>
        {L.theNet} · except
      </Lbl>
      <Lbl x={262} y={420} size={12} weight={700} anchor="end" fill={GREEN} opacity={win(u, 0.58, 0.1)}>
        {L.caught}
      </Lbl>

      {/* the falling error ball — pure function of stepT */}
      <g opacity={ballOn}>
        <g transform={`translate(${bx} ${by})`}>
          <ErrorDot />
        </g>
      </g>

      {/* the recovered program line */}
      <g opacity={win(u, 0.75, 0.12)}>
        <rect x={520} y={330} width={250} height={104} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={645} y={358} size={12.5} fill={GREEN}>
          n = 0
        </Lbl>
        <Check x={645} y={386} size={18} color={GREEN} />
        <Lbl x={645} y={414} size={12} fill={GREEN}>
          {L.programContinues}
        </Lbl>
      </g>
    </motion.g>
  );
}

/* ---------- Step 3: catch the specific type ---------- */

const TYPES = [
  { y: 190, name: "ValueError", when: 'int("")', c: DANGER },
  { y: 270, name: "KeyError", when: 'user["x"]', c: AMBER },
  { y: 350, name: "IndexError", when: "lst[99]", c: VIOLET },
  { y: 430, name: "FileNotFoundError", when: 'open("x")', c: CYAN },
];

function StepTypes({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {TYPES.map((t, i) => (
        <motion.g key={t.name} initial={{ opacity: 0, x: i % 2 === 0 ? -18 : 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.22, ...EASE }}>
          <motion.g animate={{ opacity: i === 0 ? 1 : [1, 1, 0.45, 0.45] }} transition={{ delay: 1.6, duration: 0.5, times: [0, 0.3, 0.7, 1] }}>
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

      <Chip x={790} y={150} label={L.specificType} color={ACC} fontSize={12} h={24} w={140} />
    </motion.g>
  );
}

/* ---------- Step 4: else and finally — two lanes, one rail ---------- */

function StepElseFinally({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the try block */}
      <Fade delay={0.25}>
        <LaneBlock x={170} y={170} w={200} h={130} chip="try:" color={AMBER} row="n = int(input())" caption={L.riskyWork} />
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
        <Lbl x={430} y={322} size={12} fill={DANGER}>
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

function StepRaise({ labels: L }: { labels: PyExceptionsLabels }) {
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
      <Chip x={440} y={400} label={L.raiseChip} color={DANGER} fontSize={11.5} h={26} w={100} />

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
      <Fade delay={3.1}>
        <Lbl x={480} y={452} size={12} fill="var(--ink-2)">
          {L.yourError} {PY_EXCEPTIONS_SCENE_X3}
        </Lbl>
      </Fade>
    </motion.g>
  );
}
