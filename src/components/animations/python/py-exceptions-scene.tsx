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
import { PY_EXCEPTIONS_SCENE_X1 } from "./py-exceptions-scene-texts";
import { StepTypes, StepElseFinally, StepRaise } from "./py-exceptions-scene-parts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, win, bez, Pop, Fade, ErrorDot, NetGlyph, Ripple, TypeLine } from "./py-exceptions-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel"; /* D15-line census: s1/s3/s4 carry the running line (the census line), s2/s5 the recovered/raised values ride a real PyVarsTable */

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

      {/* D15-line: the line that halts the program runs here — the halt
          step has no variable state (the assignment never completes), so
          the census demands NO table on this step */}
      <Fade delay={0.5} y={-6}>
        <PyCodePanel x={350} y={292} w={260} lineNumbers={false} active={0} lines={[
          <text key="halt-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>n</tspan>
            <tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={CYAN}>int(</tspan>
            <tspan fill={GREEN}>""</tspan>
            <tspan fill={CYAN}>)</tspan>
          </text>,
        ]} />
      </Fade>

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

      {/* the recovered program line — D15-line: the recovered value rides
          a real PyVarsTable (n = 0, the fresh write) with the continue
          verdict under it */}
      <g opacity={win(u, 0.75, 0.12)}>
        <rect x={520} y={330} width={250} height={128} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <PyVarsTable x={528} y={338} w={234} size={12.5} titleSize={13.5} title={L.varsTitle}
          rows={[{ name: "n", value: "0", fresh: true }]} />
        <Check x={645} y={428} size={16} color={GREEN} />
        <Lbl x={645} y={448} size={12} fill={GREEN}>
          {L.programContinues}
        </Lbl>
      </g>
    </motion.g>
  );
}
