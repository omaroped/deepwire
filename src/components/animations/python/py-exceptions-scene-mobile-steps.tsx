"use client";

/* ============================================================
   Py-exceptions scene — MOBILE STEPS — FL65-w8b COMPACT REDRAW
   (Director 19:02; claim docs/team/claims/FL65-py-phone-fit-w8b.md).
   The D14 390x680 canvas rendered s1+s3 at 592.8/540.5 css tall on
   the bounded 240/184 u band — clip 353/357, svgOver 352.8/356.5
   (the d18-fit tall-svg class, 8 census rows RED).

   THE FIX PATTERN IS W7C'S (py-variables FL52 + py-libraries FL27):
   the census-red steps re-authored at 390x230 (rendered 200.5/182.8 px
   — the whole svg INSIDE the band, the accepted py-libraries-s1
   signature): hint <= 2 lines at y 18/36, geometry y 48..182 above
   the DWG plate (top 186), every Lbl size / Chip fontSize >= 16 u,
   labels by reference (PyExceptionsLabels; zero inline bilingual),
   the SAME truth re-laid-out. English/code text rows ride the ~17 u
   glyph box at the proven 26-28 u pitches; the hint's own 18 u
   two-line pitch is the accepted density.

   s1 (halt): the program timeline card compresses to h56 (stops +
   labels INSIDE), the running line stays the shared PyCodePanel
   (bar on it), the L.traceback header re-homes as the panel's
   right tag, the falling ball keeps its easeIn route into the
   impact row (Ripple + noNet + haltEverything flanking), the stage
   dim keeps its beat, and the traceback's machine line
   «ValueError: invalid literal for int()» stays the typed bottom
   row (the TypeLine clip). NOTHING textual dropped — the old
   190 u traceback CARD was the container; its three lines all
   remain on stage.
   s3 (the specific type): the four handler rows compress to ONE
   code line each («except {Type}:» + the raising call right) inside
   one container rect — the old per-row card+panel chrome (h62 each
   = 248 u) was the space; every type, every raising call and the
   D15 bar treatment (the ValueError row tinted + bar) remain. The
   typed pill keeps its dock + flash + check. Disclosed retire (the
   narration card carries it verbatim): the MCard summary lines and
   the L.specificType chip (the container's rows ARE that verdict).
   Steps 2/4/5 (the uncensus'd s2/s4/s5) stay on the 680 composition.
   File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, ErrorDot, Fade, Pop, FlashRect, Ripple, TypeLine } from "./py-exceptions-kit";
import { MTyped } from "./py-exceptions-scene-mobile-parts";
import type { PyExceptionsLabels } from "./py-exceptions-labels";
import { PyCodePanel } from "./py-code-panel";
import { CodeTspan } from "../scene-text";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)", INKAN = "var(--ink-3)";
const STAGE = "var(--stage-ink)";

/* per-script wrap budget — the Arabic rendering is denser per char and
   keeps the accepted 36 (the w8b bracket lesson); the Latin rendering
   needs 44 so the EN hint's FULL sentence fits its two lines (the
   Director's 02:57 reopen — the EN caption was cut at "…and the whole").
   <= 2 lines above the geometry band; the narrower AR wrap keeps the AR
   line-1 clear of the stage's top corner brackets */
const wrapLines = (s: string): string[] => {
  const budget = /[\u0600-\u06FF]/.test(s) ? 36 : 44;
  if (s.length <= budget) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > budget && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [18, 36] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* ---------- s1 (census rows 1..4): the halt, redrawn ---------- */

const STOPS = [
  { x: 64, t: "start", ok: true },
  { x: 122, t: "load", ok: true },
  { x: 186, t: 'int("")', ok: false },
  { x: 262, t: "save()", ok: null },
  { x: 314, t: "done", ok: null },
];

export function PyExceptionsHaltFit({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-14 · EXCEPTIONS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* the program timeline — alive then dead (compressed card) */}
        <Fade delay={0.25} y={10}>
          <rect x={16} y={46} width={358} height={50} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <motion.line x1={64} y1={62} x2={326} y2={62} stroke={GREEN} strokeWidth={3} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: (186 - 64) / (326 - 64) }} transition={{ delay: 0.6, duration: 1.2, ease: "linear" }} />
          <line x1={186} y1={62} x2={326} y2={62} stroke={INK3} strokeWidth={2} strokeDasharray="3 7" opacity={0.5} />
          {STOPS.map((s, i) => (
            <motion.g key={s.t} initial={{ opacity: 0 }} animate={{ opacity: s.ok === null ? 0.4 : 1 }} transition={{ delay: 0.7 + i * 0.3, duration: 0.3 }}>
              <circle cx={s.x} cy={62} r={5} fill={s.ok === true ? GREEN : s.ok === false ? DANGER : INK3} />
              <Lbl x={s.x} y={84} size={16} fill={s.ok === false ? DANGER : INK3}>{s.t}</Lbl>
            </motion.g>
          ))}
        </Fade>
        {/* the boom marker */}
        <Pop x={186} y={62} delay={1.8}>
          <circle cx={186} cy={62} r={15} fill={DANGER} opacity={0.18} />
          <Cross x={186} y={62} size={18} />
        </Pop>
        {/* D15-line: the line that halts everything, bar on it;
            the traceback header rides as the panel's right tag */}
        <Fade delay={0.5} y={-4}>
          <PyCodePanel x={16} y={101} w={358} lineNumbers={false} size={16} active={0} lines={[
            <text key="halt-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={VIOLET}>n</tspan>
              <tspan fill={INK2}> = </tspan>
              <tspan fill={CYAN}>int(</tspan>
              <tspan fill={GREEN}>""</tspan>
              <tspan fill={CYAN}>)</tspan>
            </text>,
          ]} />
        </Fade>
        <Lbl x={366} y={150} size={16} weight={700} anchor="end" fill={DANGER}>{L.traceback}</Lbl>
        {/* the stage dims — everything halts */}
        <motion.rect x={14} y={46} width={362} height={136} fill="var(--stage-bg)" initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} transition={{ delay: 2.75, duration: 0.4 }} />
        {/* the falling error ball — no net below */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 1, 0], x: [186, 184, 184, 184], y: [62, 104, 124, 150] }}
          transition={{ delay: 1.9, duration: 0.9, times: [0, 0.35, 0.7, 1], ease: "easeIn", opacity: { delay: 1.9, duration: 0.9, times: [0, 0.08, 0.9, 0.98, 1] } }}>
          <ErrorDot />
        </motion.g>
        {/* impact + the two verdicts flanking it; the cross rides the
            impact point (the error lands on the mark) so the traceback
            tag can own the row's right end clear of the band */}
        <Ripple x={184} y={150} delay={2.8} />
        <Fade delay={2.95}><Chip x={84} y={150} label={L.haltEverything} color={DANGER} fontSize={16} h={26} /></Fade>
        <Fade delay={2.95}><Lbl x={252} y={150} size={16} weight={700} fill={DANGER}>{L.noNet}</Lbl></Fade>
        <Fade delay={2.9}><Cross x={184} y={150} size={16} color={DANGER} /></Fade>
        {/* the traceback's machine line types itself out (the bottom row) */}
        <Fade delay={2.9} y={8}>
          <TypeLine id="mtb-2" x={40} y={172} text="ValueError: invalid literal for int()" w={312} delay={3.5} size={16} />
        </Fade>
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): the specific type, redrawn ---------- */

const TYPES = [
  { name: "ValueError", when: 'int("")', c: DANGER },
  { name: "KeyError", when: 'user["x"]', c: AMBER },
  { name: "IndexError", when: "lst[99]", c: VIOLET },
  { name: "FileNotFoundError", when: 'open("x")', c: CYAN },
];

export function PyExceptionsTypesFit({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-14 · EXCEPTIONS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* the four handler rows, ONE code line each */}
        <motion.rect x={16} y={52} width={358} height={120} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6}
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.6, ease: "linear", opacity: { delay: 0.15, duration: 0.3 } }} />
        {TYPES.map((t, i) => {
          const cy = 74 + i * 28;
          return (
            <motion.g key={t.name} initial={{ opacity: 0, x: i % 2 === 0 ? -14 : 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.22, ...EASE }}>
              <motion.g animate={{ opacity: i === 0 ? 1 : [1, 1, 0.5, 0.5] }} transition={{ delay: 1.6, duration: 0.5, times: [0, 0.3, 0.7, 1] }}>
                {i === 0 ? <rect x={22} y={cy - 13} width={346} height={26} rx={8} fill={DANGER} opacity={0.08} /> : null}
                {i === 0 ? <rect x={24} y={cy - 9} width={3} height={18} rx={1.5} fill={t.c} /> : null}
                <g data-dw-code="true">
                  <Lbl x={38} y={cy} size={16} anchor="start" fill={STAGE}>
                    <tspan fill={AMBER}>except</tspan><tspan fill={t.c}>{` ${t.name}`}</tspan><tspan fill={INK2}>:</tspan>
                  </Lbl>
                </g>
                <g data-dw-code="true">
                  <Lbl x={362} y={cy} size={16} anchor="end" fill={INKAN}>{t.when}</Lbl>
                </g>
              </motion.g>
            </motion.g>
          );
        })}
        {/* the ValueError pill flies to its matching row and docks */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [44, 70, 90], y: [74, 74, 74] }}
          transition={{ delay: 1.7, duration: 0.9, times: [0, 0.3, 0.85, 1], ease: "linear" }}>
          <MTyped label="ValueError" color={DANGER} />
        </motion.g>
        <FlashRect x={30} y={61} w={122} h={26} color={DANGER} delay={2.6} dur={0.7} hold />
        <Pop x={220} y={74} delay={2.7}><Check x={220} y={74} size={16} color={GREEN} /></Pop>
      </motion.g>
    </Scene>
  );
}
