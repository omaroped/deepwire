"use client";

/* ============================================================
   Py-lists guided scene (960×540) — DWG PY-07 · LISTS
   The through-line: a list is a numbered shelf that lives in place.
   1. the shelf assembles cell by cell; index tags stamp 0,1,2 and
      the zero-origin bracket draws itself under them
   2. addressing — a query dot flies dead-straight into [0]; the
      [-1] dot hops backward cell by cell to the far end
   3. in-place growth — an append cell slides in and docks (len 3→4),
      a pop cell lifts out and fades (len 4→3); the shelf never moves
   4. the slice window (stepT-driven): glides right over the cells,
      settles on 1..2, the left gate draws in, the right gate stays
      EXCLUDED (danger), ghost copies rise to a newborn shelf
   5. the comprehension conveyor — each source dot rides into the
      n**2 machine, the rotor spins, results pop onto the result
      shelf while the code line sweeps its glow word by word
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Cross, Check } from "../shared";
import { CodeTspan } from "../scene-text";
import type { GuidedSceneProps } from "../registry";
import type { PyListsLabels } from "./py-lists-labels";
import { FRUITS, PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3, PY_LISTS_SCENE_T4, PY_LISTS_SCENE_T5, PY_LISTS_SCENE_T6, PY_LISTS_SCENE_X7, PY_LISTS_SCENE_X8, PY_LISTS_SCENE_T9, PY_LISTS_SCENE_T10, PY_LISTS_SCENE_T11, PY_LISTS_SCENE_T12, PY_LISTS_SCENE_T13 } from "./py-lists-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, Cell, GhostCell, Pop, Fade, StampRow, NumDot, Rotor, QueryFlight, DrawPath } from "./py-lists-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyListsMobileScene } from "./py-lists-scene-mobile";

export function PyListsScene({ step, stepT = 0, labels }: GuidedSceneProps<PyListsLabels>) {
  const L = labels;
  /* D14-py phone (390): below 640 px switch to py-lists-scene-mobile
     (390×680, ≥16 u). SSR-safe D4l: first render stays desktop. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <PyListsMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG PY-07 · LISTS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepShelf labels={L} /> : null}
      {step === 1 ? <StepAddressing labels={L} /> : null}
      {step === 2 ? <StepGrowShrink labels={L} /> : null}
      {step === 3 ? <StepSlice labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepComprehension labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: a shelf numbered from zero ---------- */

function StepShelf({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      <Fade delay={0.2} y={-8}>
        <Chip x={480} y={166} label={L.indexFromZero} color={CYAN} fontSize={11.5} h={27} w={200} />
      </Fade>

      {/* the cells slide in left-to-right (stagger 0.25 law) */}
      {FRUITS.map((it, i) => (
        <motion.g key={it} initial={{ opacity: 0, x: 42 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
          <Cell x={330 + i * 96} y={252} label={it} />
        </motion.g>
      ))}

      {/* index tags stamp in */}
      <StampRow xs={[373, 469, 565]} y={340} values={[0, 1, 2]} delay={1.15} color={CYAN} />

      {/* the zero-origin bracket draws itself under the tags (the
          zero stamp rides 13.5 u — the 1440 stage scale puts 12 u
          under the 12 px floor; vt caught it on unmodified dev) */}
      <DrawPath d="M 336 358 H 602" color={CYAN} delay={1.75} dur={0.6} />
      <Pop x={330} y={382} delay={2.3}><Lbl x={330} y={382} size={13.5} weight={700} fill={CYAN}>0</Lbl></Pop>

      {/* the code — the D15 shared panel, the binding line runs.
          data-dw-code: Python source is intentionally LTR; each Arabic
          literal is a CodeTspan LTR island (Q3.5, UAX#9 N1). */}
      <Fade delay={0.9}>
        <PyCodePanel x={300} y={414} w={360} active={0} lines={[
          <text key="bind-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>fruits</tspan>
            <tspan fill="var(--ink-2)"> = [</tspan>
            <tspan fill={GREEN}><CodeTspan text={PY_LISTS_SCENE_T1} />, <CodeTspan text={PY_LISTS_SCENE_T2} />, <CodeTspan text={PY_LISTS_SCENE_T3} /></tspan>
            <tspan fill="var(--ink-2)">]</tspan>
          </text>,
        ]} />
        {/* the §8 variables table — the name is born bound to the shelf.
            The composed list value rides ONE LRI…PDI isolate (the rb-ik
            bidi pattern): the quoted Arabic items keep code order LTR
            inside the table's Lbl instead of re-resolving RTL (UAX#9 N1). */}
        <PyVarsTable x={690} y={396} w={180} size={12.5} titleSize={13.5} title={L.varsTitle}
          rows={[{ name: "fruits", value: `\u2066[${PY_LISTS_SCENE_T1}, ${PY_LISTS_SCENE_T2}, ${PY_LISTS_SCENE_T3}]\u2069` }]} />
      </Fade>

      <Fade delay={1.4} y={10}>
        <Note x={700} y={160} w={200} title="len(fruits)" lines={["→ 3"]} color={CYAN} />
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 2: direct & negative addressing ---------- */

function StepAddressing({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the shelf with dual numbering: 0,1,2 above / -3,-2,-1 below */}
      <Fade delay={0.25} y={14}>
        {FRUITS.map((it, i) => (
          <Cell key={it} x={330 + i * 96} y={272} label={it} />
        ))}
        <Lbl x={276} y={244} size={12} fill={CYAN} anchor="end">
          {L.positiveIndex}
        </Lbl>
        <Lbl x={276} y={372} size={12} fill={AMBER} anchor="end">
          {L.negativeIndex}
        </Lbl>
      </Fade>
      <StampRow xs={[373, 469, 565]} y={244} values={[0, 1, 2]} delay={0.6} color={CYAN} />
      <StampRow xs={[373, 469, 565]} y={372} values={[-3, -2, -1]} delay={0.9} color={AMBER} />

      {/* jump 1: the [0] query dot flies dead-straight into cell 0 */}
      <Fade delay={0.2}>
        <Chip x={180} y={210} label="fruits[0]" color={CYAN} fontSize={11} h={26} w={120} />
        <Lbl x={180} y={278} size={12} fill={CYAN}>
          {L.directJump}
        </Lbl>
      </Fade>
      <QueryFlight color={CYAN} xs={[232, 300, 373, 373]} ys={[218, 240, 262, 262]} times={[0, 0.15, 0.9, 1]} opKeys={[0, 1, 1, 0]} delay={1.2} dur={0.9} flashX={330} flashY={272} flashDelay={1.5} />
      <Pop x={373} y={212} delay={2.05}>
        <Lbl x={373} y={212} size={13} weight={800} fill={CYAN}>
          {PY_LISTS_SCENE_T1}
        </Lbl>
      </Pop>

      {/* jump 2: the [-1] dot hops backward cell by cell to the far end */}
      <Fade delay={0.35}>
        <Chip x={762} y={420} label="fruits[-1]" color={AMBER} fontSize={11} h={26} w={124} />
        <Lbl x={762} y={458} size={12} fill={AMBER}>
          {L.reverseJump}
        </Lbl>
      </Fade>
      <QueryFlight color={AMBER} xs={[748, 668, 596, 565, 565]} ys={[410, 372, 330, 300, 300]} times={[0, 0.3, 0.62, 0.88, 1]} opKeys={[0, 1, 1, 1, 0]} delay={1.9} dur={1.2} flashX={522} flashY={272} flashDelay={2.5} />
      <Pop x={565} y={212} delay={3.0}>
        <Lbl x={565} y={212} size={13} weight={800} fill={AMBER}>
          {PY_LISTS_SCENE_T5}
        </Lbl>
      </Pop>

      {/* the two results */}
      <Fade delay={3.2} y={12}>
        <rect x={380} y={430} width={200} height={46} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <text x={480} y={454} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={GREEN} data-dw-code="true">
          <CodeTspan text={PY_LISTS_SCENE_T4} /> · <CodeTspan text={PY_LISTS_SCENE_T5} />
        </text>
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 3: growing & shrinking in place ---------- */

function StepGrowShrink({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* before: 3 cells, len 3 */}
      <Fade delay={0.25} y={-10}>
        {FRUITS.map((it, i) => (
          <Cell key={it} x={310 + i * 96} y={142} label={it} />
        ))}
        <Lbl x={290} y={170} size={12} fill="var(--ink-2)" anchor="end">
          len 3
        </Lbl>
      </Fade>

      {/* append: the new cell slides in and docks at the end */}
      <Fade delay={0.85}>
        <Chip x={810} y={200} label={`${L.appendChip}${PY_LISTS_SCENE_T11}`} color={GREEN} fontSize={12} h={26} w={180} />
      </Fade>
      <motion.path d="M 782 216 L 700 244" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.5, ease: "linear" }} />
      {FRUITS.map((it, i) => (
        <Cell key={`r2-${it}`} x={310 + i * 96} y={242} label={it} />
      ))}
      <motion.g initial={{ opacity: 0, x: 64 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.55, ease: CURVE.standard, opacity: { delay: 1.2, duration: 0.2 } }}>
        <Cell x={598} y={242} label={PY_LISTS_SCENE_T12} hot />
      </motion.g>
      <Pop x={290} y={270} delay={1.7}>
        <Lbl x={290} y={270} size={12} weight={800} fill={GREEN} anchor="end">
          len 4
        </Lbl>
      </Pop>

      {/* pop: the last cell lifts out and fades — the shelf stays put */}
      <Fade delay={1.6} y={12}>
        {FRUITS.map((it, i) => (
          <Cell key={`r3-${it}`} x={310 + i * 96} y={347} label={it} />
        ))}
        <Chip x={670} y={375} label={`${L.popChip}${PY_LISTS_SCENE_T13}`} color={AMBER} fontSize={12} h={28} w={180} />
      </Fade>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 12, 24, 36], y: [0, -18, -34, -48] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.2, 0.65, 1], ease: "linear", opacity: { delay: 2.2, duration: 0.3 } }}>
        <Cell x={598} y={347} label={PY_LISTS_SCENE_T12} />
      </motion.g>
      <Pop x={290} y={375} delay={2.9}>
        <Lbl x={290} y={375} size={12} weight={800} fill={AMBER} anchor="end">
          len 3
        </Lbl>
      </Pop>

      <Fade delay={0.5} y={10}>
        <Note x={600} y={128} w={300} title={L.inPlace} lines={[L.originalStays]} color={ACC} />
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 4: a slice with an excluded bound (stepT-driven) ---------- */

/* pure functions of stepT — every frame a deterministic scrub */
const sliceWindow = (u: number) => ({ x: 275 + clamp01(u / 0.45) * 96, w: 96 + clamp01((u - 0.45) / 0.25) * 96 });
const cellSpan = (i: number) => ({ a: 280 + i * 96, b: 366 + i * 96 });

function StepSlice({ labels: L, stepT }: { labels: PyListsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const win = sliceWindow(u);
  const gateL = clamp01((u - 0.5) / 0.15);
  const gateR = clamp01((u - 0.72) / 0.12);
  const ghosts = clamp01((u - 0.58) / 0.16);
  const connectors = clamp01((u - 0.62) / 0.2);
  const items = PY_LISTS_SCENE_T6;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the shelf — cells flash hot as the window passes over them */}
      {items.map((it, i) => {
        const s = cellSpan(i);
        const hot = win.x < s.b && win.x + win.w > s.a && u < 0.9;
        return <Cell key={it} x={s.a} y={212} label={it} hot={hot} />;
      })}
      {items.map((_, i) => (
        <Pop key={`tag-${i}`} x={323 + i * 96} y={296} delay={0.35 + i * 0.15}>
          <Lbl x={323 + i * 96} y={296} size={12.5} weight={700} fill={i === 1 || i === 2 ? GREEN : "var(--ink-3)"}>
            {i}
          </Lbl>
        </Pop>
      ))}

      {/* the gliding selection window */}
      <rect x={win.x} y={206} width={win.w} height={70} rx={10} fill={GREEN} opacity={0.12} />
      <rect x={win.x} y={206} width={win.w} height={70} rx={10} fill="none" stroke={GREEN} strokeWidth={2.2} opacity={0.9} />

      {/* the included left gate draws itself; the right gate stays excluded */}
      <motion.path d="M 371 184 V 288" fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: gateL }} transition={{ duration: 0 }} />
      <g opacity={gateR}>
        <line x1={548} y1={184} x2={548} y2={288} stroke={DANGER} strokeWidth={2.4} strokeDasharray="5 4" />
        <Cross x={590} y={200} size={14} />
        <Lbl x={590} y={228} size={12} fill={DANGER}>
          {L.excluded}
        </Lbl>
      </g>
      <Lbl x={371} y={172} size={12} fill={GREEN} opacity={gateL}>
        {PY_LISTS_SCENE_X7}
      </Lbl>
      <Lbl x={548} y={172} size={12} fill={DANGER} opacity={gateR}>
        {PY_LISTS_SCENE_X8}
      </Lbl>

      {/* ghost copies rise to a newborn shelf on the right */}
      <motion.path d="M 419 240 C 480 170 540 150 598 162" fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: connectors }} transition={{ duration: 0 }} />
      <motion.path d="M 515 240 C 570 186 640 166 694 162" fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: connectors }} transition={{ duration: 0 }} />
      <g opacity={ghosts}>
        <GhostCell x={600} y={132} label={PY_LISTS_SCENE_T9} />
        <GhostCell x={696} y={132} label={PY_LISTS_SCENE_T10} />
      </g>
      <Lbl x={643} y={210} size={12.5} weight={700} fill={GREEN} opacity={clamp01((u - 0.82) / 0.1)}>0</Lbl>
      <Lbl x={739} y={210} size={12.5} weight={700} fill={GREEN} opacity={clamp01((u - 0.9) / 0.1)}>1</Lbl>

      {/* code + result — the D15 shared panel on the slice line */}
      <Fade delay={0.4} y={14}>
        <PyCodePanel x={280} y={396} w={400} active={0} lines={[
          <text key="slice-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>fruits</tspan>
            <tspan fill={CYAN}>[1:3]</tspan>
            <tspan fill="var(--ink-2)"> = [</tspan>
            <tspan fill={GREEN}><CodeTspan text={PY_LISTS_SCENE_T9} />, <CodeTspan text={PY_LISTS_SCENE_T10} /></tspan>
            <tspan fill="var(--ink-2)">]</tspan>
          </text>,
        ]} />
        <Check x={720} y={410} size={18} color={GREEN} />
      </Fade>

      <Chip x={480} y={470} label={L.sliceSyntax} color={GREEN} fontSize={11.5} h={26} w={140} />
    </motion.g>
  );
}

/* ---------- Step 5: a list born in one line ---------- */

function StepComprehension({ labels: L }: { labels: PyListsLabels }) {
  /* the conveyor: 1,2,3 ride into the machine; 1,4,9 pop onto the shelf */
  const SRC = [260, 330, 400];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the code + its sweeping glow — the D15 shared panel; the
          sweep rides the new row band (y 164–188) */}
      <Fade delay={0.2} y={-8}>
        <PyCodePanel x={240} y={160} w={480} active={0} lines={[
          <text key="comp-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>squares</tspan>
            <tspan fill="var(--ink-2)"> = [</tspan>
            <tspan fill={CYAN}>n**2</tspan>
            <tspan fill={AMBER}> for</tspan>
            <tspan fill={VIOLET}> n</tspan>
            <tspan fill={AMBER}> in</tspan>
            <tspan fill={CYAN}> (1, 2, 3)</tspan>
            <tspan fill="var(--ink-2)">]</tspan>
          </text>,
        ]} />
        <motion.rect x={248} y={164} width={120} height={24} rx={8} fill={ACC}
          initial={{ opacity: 0.1, x: 0 }} animate={{ opacity: [0.1, 0.14, 0.1], x: [0, 180, 340] }}
          transition={{ delay: 0.5, duration: 2.2, times: [0, 0.5, 1], ease: "linear" }} />
      </Fade>

      {/* source beads */}
      {SRC.map((sx, i) => (
        <Fade key={i} delay={0.5 + i * 0.2}>
          <NumDot x={sx} y={300} n={i + 1} color={CYAN} />
        </Fade>
      ))}

      {/* the machine + its spinning rotor */}
      <Fade delay={0.9}>
        <rect x={440} y={262} width={120} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <motion.g animate={{ rotate: [0, 360] }} transition={{ delay: 1.2, duration: 2, ease: "linear", repeat: Infinity }} style={{ transformOrigin: "500px 284px" }}>
          <Rotor x={500} y={284} spin={0} r={8} />
        </motion.g>
        <Lbl x={500} y={314} size={13} weight={800} fill={ACC}>
          n**2
        </Lbl>
      </Fade>

      {/* the ride-in: each dot travels into the machine mouth */}
      {[0, 1, 2].map((i) => (
        <motion.g key={`ride-${i}`} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [SRC[i], SRC[i] + 60, 436, 470], y: [300, 300, 300, 300] }}
          transition={{ delay: 1.15 + i * 0.5, duration: 0.85, times: [0, 0.15, 0.85, 1], ease: "linear", opacity: { delay: 1.15 + i * 0.5, duration: 0.15 } }}>
          <circle cx={0} cy={0} r={13} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
          <Lbl x={0} y={1} size={13} weight={700} anchor="middle" fill={CYAN}>
            {i + 1}
          </Lbl>
        </motion.g>
      ))}
      {/* machine flash per arrival */}
      {[0, 1, 2].map((i) => (
        <motion.rect key={`flash-${i}`} x={440} y={262} width={120} height={76} rx={12} fill={ACC}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.18, 0] }} transition={{ delay: 1.9 + i * 0.5, duration: 0.5, times: [0, 0.35, 1] }} />
      ))}

      {/* flow arrows + the result shelf */}
      <path d="M 344 300 L 432 300" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 5" opacity={0.6} />
      <path d="M 566 300 L 640 300" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 5" opacity={0.6} />
      {["1", "4", "9"].map((v, i) => (
        <g key={v}>
          <Cell x={646 + i * 70} y={273} w={60} h={54} />
          <Pop x={676 + i * 70} y={300} delay={2.0 + i * 0.5}>
            <Lbl x={676 + i * 70} y={301} size={14} weight={800} fill={GREEN}>
              {v}
            </Lbl>
          </Pop>
        </g>
      ))}

      <Fade delay={0.8}>
        <Chip x={480} y={430} label={L.comprehension} color={ACC} fontSize={11.5} h={27} w={170} />
      </Fade>
      <Lbl x={480} y={474} size={12} fill="var(--ink-2)">
        {L.bornInOneLine}
      </Lbl>
    </motion.g>
  );
}
