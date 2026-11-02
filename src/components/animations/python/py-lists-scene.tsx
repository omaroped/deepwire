"use client";
/* Py-lists guided scene (960×540) — DWG PY-07 · LISTS
   A list is a numbered shelf that lives in place:
   1 the shelf assembles cell by cell, index tags 0,1,2, the zero-
     origin bracket draws itself under them · 2 addressing: a query
     dot flies dead-straight into [0], the [-1] dot hops backward
     cell by cell · 3 in-place growth: an append cell docks (3→4),
     a pop cell lifts out and fades (4→3), the shelf never moves ·
   4 the slice window (stepT-driven): sits on indexes 1..2 from
     entry (ORDERS 23:03 — the highlight IS the slice range), right
     gate EXCLUDED, ghosts rise to a newborn
     shelf · 5 comprehension conveyor: source dots ride the n**2
     machine, results pop onto the result shelf, the code line
     sweeps its glow word by word. */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Cross, Check } from "../shared";
import { CodeTspan } from "../scene-text";
import type { GuidedSceneProps } from "../registry";
import type { PyListsLabels } from "./py-lists-labels";
import {
  FRUITS,
  PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3, PY_LISTS_SCENE_T4, PY_LISTS_SCENE_T5,
  PY_LISTS_SCENE_T6, PY_LISTS_SCENE_T9, PY_LISTS_SCENE_T10,
  PY_LISTS_SCENE_T11, PY_LISTS_SCENE_T12, PY_LISTS_SCENE_T13,
} from "./py-lists-scene-texts";
import {
  ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01,
  Cell, GhostCell, Pop, Fade, StampRow, QueryFlight, DrawPath,
} from "./py-lists-kit";
import { PyCodePanel, PyVarsTable, PyLitValue } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyListsMobileScene } from "./py-lists-scene-mobile";
import { StepComprehension } from "./py-lists-scene-parts";

export function PyListsScene({ step, stepT = 0, labels }: GuidedSceneProps<PyListsLabels>) {
  const L = labels;
  /* D14-py phone (390): below 640 px the mobile scene renders (SSR-safe D4l). */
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
        <motion.g key={it} initial={{ opacity: 0, x: 42 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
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
            ORDERS 08:08: the list cell rides the valueNode path — ONE LTR
            isolate + one CodeTspan island per quoted literal — the fruits
            read [ first in code order in BOTH locales (a bare string
            merges the items into one RTL run, UAX#9 N1 — the reopened
            mirror; born RED in py-lists-cell-order). */}
        <PyVarsTable x={690} y={396} w={180} size={12.5} titleSize={13.5} title={L.varsTitle}
          rows={[{ name: "fruits", value: `[${PY_LISTS_SCENE_T1}, ${PY_LISTS_SCENE_T2}, ${PY_LISTS_SCENE_T3}]`,
            valueNode: <PyLitValue open="[" close="]" items={[PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3]} /> }]} />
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
      <QueryFlight color={CYAN} xs={[232, 300, 373, 373]} ys={[218, 240, 262, 262]}
        times={[0, 0.15, 0.9, 1]} opKeys={[0, 1, 1, 0]} delay={1.2} dur={0.9} flashX={330} flashY={272} flashDelay={1.5} />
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
      <QueryFlight color={AMBER} xs={[748, 668, 596, 565, 565]} ys={[410, 372, 330, 300, 300]}
        times={[0, 0.3, 0.62, 0.88, 1]} opKeys={[0, 1, 1, 1, 0]} delay={1.9} dur={1.2} flashX={522} flashY={272} flashDelay={2.5} />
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

      {/* D15 §8: the two reads run (python3: fruits[0] → "تمر", fruits[-1] → "هيل") */}
      <Fade delay={0.6}>
        <PyCodePanel x={660} y={140} w={270} active={1} lines={[
          <text key="a-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>a</tspan><tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={VIOLET}>fruits</tspan><tspan fill={CYAN}>[0]</tspan>
          </text>,
          <text key="b-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>b</tspan><tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={VIOLET}>fruits</tspan><tspan fill={AMBER}>[-1]</tspan>
          </text>,
        ]} />
        <PyVarsTable x={660} y={212} w={270} title={L.varsTitle}
          rows={[{ name: "a", value: `\u2066${PY_LISTS_SCENE_T4}\u2069` }, { name: "b", value: `\u2066${PY_LISTS_SCENE_T5}\u2069`, fresh: true }]} />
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
      <motion.path d="M 782 216 L 690 254" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.5, ease: "linear" }} />
      {FRUITS.map((it, i) => (
        <Cell key={`r2-${it}`} x={310 + i * 96} y={242} label={it} />
      ))}
      <motion.g initial={{ opacity: 0, x: 64 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.55, ease: CURVE.standard, opacity: { delay: 1.2, duration: 0.2 } }}>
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
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 12, 24, 36], y: [0, -18, -34, -48] }}
        transition={{ delay: 2.2, duration: 1.3, times: [0, 0.2, 0.65, 1], ease: "linear", opacity: { delay: 2.2, duration: 0.3 } }}>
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

      {/* D15 §8: append then pop run on the same list (python3: len 4 → pop
          returns "سكر" → len 3, the original three stay) */}
      <Fade delay={0.4}>
        <PyCodePanel x={120} y={414} w={330} active={1} lines={[
          <text key="app-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>fruits</tspan><tspan fill={GREEN}>.append</tspan>
            <CodeTspan text={PY_LISTS_SCENE_T11} fill={GREEN} />
          </text>,
          <text key="pop-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>last</tspan><tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={VIOLET}>fruits</tspan><tspan fill={AMBER}>.pop()</tspan>
          </text>,
        ]} />
        <PyVarsTable x={480} y={410} w={360} size={12.5} titleSize={13.5} title={L.varsTitle}
          rows={[
            { name: "fruits", value: `[${PY_LISTS_SCENE_T1}, ${PY_LISTS_SCENE_T2}, ${PY_LISTS_SCENE_T3}]`,
              valueNode: <PyLitValue open="[" close="]" items={[PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3]} /> },
            { name: "last", value: `\u2066${PY_LISTS_SCENE_T12}\u2069`, fresh: true },
          ]} />
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 4: a slice with an excluded bound (stepT-driven) ---------- */

/* pure functions of stepT — every frame a deterministic scrub.
   ORDERS 23:03: the highlight is the slice range from ENTRY — the
   window sits on indexes 1 and 2 ([1:3], start included, stop
   excluded) for the whole step; it never glides in from index 0. */
const sliceWindow = (u: number) => ({ x: 371, w: 192 });
const cellSpan = (i: number) => ({ a: 280 + i * 96, b: 366 + i * 96 });

/* Python's repr quotes str items with single quotes. The per-literal
   LTR islands ride the VALUE NODE (PyLitValue) — the old iso() string
   marks retire with the mirror (ORDERS 08:08). */
const q = (v: string) => `'${v.slice(1, -1)}'`;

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

      {/* the shelf — the kept cells stay hot under the window (the
          slice range, no time gate: the highlight must survive rest) */}
      {items.map((it, i) => {
        const s = cellSpan(i);
        const hot = win.x < s.b && win.x + win.w > s.a;
        return <Cell key={it} x={s.a} y={212} label={it} hot={hot} />;
      })}
      {items.map((_, i) => (
        <Pop key={`tag-${i}`} x={323 + i * 96} y={296} delay={0.35 + i * 0.15}>
          <Lbl x={323 + i * 96} y={296} size={12.5} weight={700} fill={i === 1 || i === 2 ? GREEN : "var(--ink-3)"}>
            {i}
          </Lbl>
        </Pop>
      ))}

      {/* the selection window — static, on the slice range */}
      <rect x={win.x} y={206} width={win.w} height={70} rx={10} fill={GREEN} opacity={0.12} />
      <rect x={win.x} y={206} width={win.w} height={70} rx={10} fill="none" stroke={GREEN} strokeWidth={2.2} opacity={0.9} />

      {/* the included left gate draws itself; the right gate stays excluded */}
      <motion.path d="M 371 184 V 288" fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: gateL }} transition={{ duration: 0 }} />
      {/* ORDERS 01:16: the exclusion label lives ABOVE the dashed line,
          clear of cell 3 — it used to overprint the سكر box text. The
          label sits above the cross (the EN gloss «excluded» is wider
          than «مستثنى», and the cross keeps 2 u clear of it). */}
      <g opacity={gateR}>
        <line x1={548} y1={184} x2={548} y2={288} stroke={DANGER} strokeWidth={2.4} strokeDasharray="5 4" />
        <Cross x={590} y={202} size={14} />
        <Lbl x={600} y={186} size={12} fill={DANGER}>
          {L.excluded}
        </Lbl>
      </g>
      <Lbl x={371} y={172} size={12} fill={GREEN} opacity={gateL}>
        {L.gateIn}
      </Lbl>
      <Lbl x={548} y={172} size={12} fill={DANGER} opacity={gateR}>
        {L.gateOut}
      </Lbl>

      {/* ghost copies rise to a newborn shelf on the right */}
      <motion.path d="M 419 240 C 480 154 540 134 598 146" fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: connectors }} transition={{ duration: 0 }} />
      <motion.path d="M 515 240 C 570 170 640 150 694 146" fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: connectors }} transition={{ duration: 0 }} />
      {/* ORDERS 01:16: the copied cards ride 16 u higher so their index
          labels clear row 0 (the «0» tag touched the سكر box top edge) */}
      <g opacity={ghosts}>
        <GhostCell x={600} y={116} label={PY_LISTS_SCENE_T9} />
        <GhostCell x={696} y={116} label={PY_LISTS_SCENE_T10} />
      </g>
      <Lbl x={643} y={194} size={12.5} weight={700} fill={GREEN} opacity={clamp01((u - 0.82) / 0.1)}>0</Lbl>
      <Lbl x={739} y={194} size={12.5} weight={700} fill={GREEN} opacity={clamp01((u - 0.9) / 0.1)}>1</Lbl>

      {/* code + result — the D15 shared panel on the slice line (a
          slice READ binds a new list; fruits[1:3] = … would be a slice
          assignment, so the line names its result) */}
      <Fade delay={0.4} y={14}>
        <PyCodePanel x={250} y={396} w={330} active={0} lines={[
          <text key="slice-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>part</tspan>
            <tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={VIOLET}>fruits</tspan>
            <tspan fill={CYAN}>[1:3]</tspan>
          </text>,
        ]} />
        <Check x={610} y={410} size={18} color={GREEN} />
      </Fade>
      {/* §8 table (python3: part = fruits[1:3] → ['قهوة', 'هيل']; fruits keeps 4 items) */}
      <Fade delay={0.4} y={14}>
        <PyVarsTable x={640} y={388} w={250} size={12.5} titleSize={13} title={L.varsTitle} rows={[{
          /* ORDERS 08:08: the cell is ONE LTR isolate (direction:ltr +
             unicode-bidi:isolate on the text element) and each quoted
             literal rides its own CodeTspan island — code order holds in
             BOTH locales; the earlier "SVG ignores CSS isolation" note
             was the N1 run-merge without per-item islands (disproven by
             scripts/dbg-d15-bidi-probe2.mjs, variant E). */
          name: "part", value: `[${q(PY_LISTS_SCENE_T9)}, ${q(PY_LISTS_SCENE_T10)}]`, fresh: u >= 0.82,
          valueNode: <PyLitValue open="[" close="]" items={[q(PY_LISTS_SCENE_T9), q(PY_LISTS_SCENE_T10)]} />,
        }]} />
      </Fade>

      <Chip x={480} y={470} label={L.sliceSyntax} color={GREEN} fontSize={11.5} h={26} w={140} />
    </motion.g>
  );
}
