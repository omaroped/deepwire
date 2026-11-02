"use client";

/* ============================================================
   Py-exceptions scene — MOBILE composition (D14-py phone lane).
   Below 640 px the 960×540 stage scaled the labels to ~4.6 px —
   the P1 reject; authored AT the phone width instead: Scene
   390×680 = title, a ≤3-line 16 u hint lane, the step's
   geometry in y 110..430, a full-width readout card y 446..636,
   nothing under 16 u (≈ 14.7 px @390 / 13.5 px @360 — the ≥12 px
   law at BOTH widths). Same truth, zero copied data (TEAM §12):
   the five desktop steps re-stacked — 1 uncaught boom + typed
   traceback, 2 the try/except net (stepT), 3 typed rows, 4
   else/finally lanes, 5 raise broadcast. D15-line: every step
   carries the SHARED PyCodePanel (running line + highlight bar)
   and s2/s5 the shared PyVarsTable, all inside the at-rest stage
   window (y ≤ ~350); the Arabic raise literal rides through
   CodeTspan. The SAME typed labels (PyExceptionsLabels) plus
   X1..X3 from py-exceptions-scene-texts — no inline strings.
   One importer: py-exceptions-scene.tsx (the SSR-safe
   useNarrowViewport(640) D4l flip).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyExceptionsLabels } from "./py-exceptions-labels";
import { PY_EXCEPTIONS_SCENE_X1 } from "./py-exceptions-scene-texts";
import { StepTypes, StepElseFinally, StepRaise } from "./py-exceptions-scene-mobile-parts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, ErrorDot, Fade, Pop, Ripple, TypeLine, clamp01, win, bez, q2 } from "./py-exceptions-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel"; /* D15-line: the phone steps carry the SAME running line + vars the census holds — panels sit in the at-rest stage window (y ≤ ~350) */
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const INK2 = "var(--ink-2)";
const STAGE = "var(--stage-ink)";

/* greedy wrap — lines stay ≤ 333 px inside the 358 px stage */
export const wrapLines = (s: string): string[] => {
  const words = s.split(/\s+/).filter(Boolean);
  if (!words.length) return [""];
  const out: string[] = [];
  let cur = "";
  for (const w of words) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  /* ORDERS 20:58 title-card air: the 3-line lane lifts so line 3 clears
     the code surface (y 106/118) by >= 4 px — was [54, 76, 98] */
  const ys = lines.length >= 3 ? [50, 70, 90] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* lane station block — phone redraw of the kit LaneBlock at 16 u */
export function MBlock({ x, y, w, h, chip, color, caption, row }: {
  x: number; y: number; w: number; h: number; chip: string; color: string; caption?: string; row?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={color} strokeWidth={2} />
      <Chip x={x + w / 2} y={y + 22} label={chip} color={color} fontSize={16} h={26} />
      {row ? <g data-dw-code="true"><Lbl x={x + w / 2} y={y + 50} size={16} fill={STAGE}>{row}</Lbl></g> : null}
      {caption ? <Lbl x={x + w / 2} y={y + h - 18} size={16} fill={INK2}>{caption}</Lbl> : null}
    </g>
  );
}

/* phone net — redraw of the kit NetGlyph at phone coords (rope y 396,
   sag 18); draws itself via dashoffset, stretches around the rope */
function MNet({ x, w, draw, s }: { x: number; w: number; draw: number; s: number }) {
  const y = 396;
  const cx = x + w / 2;
  const d = q2(clamp01(draw));
  return (
    <g>
      <line x1={x} y1={414} x2={x} y2={y - 6} stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" />
      <line x1={x + w} y1={414} x2={x + w} y2={y - 6} stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" />
      <g transform={`translate(0 ${q2(y * (1 - s))}) scale(1 ${q2(s)})`}>
        <line x1={x} y1={y} x2={x + w} y2={y} stroke={GREEN} strokeWidth={2.6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={q2(1 - clamp01(d * 1.6))} />
        <path d={`M ${x} ${y} Q ${cx} ${y + 36} ${x + w} ${y}`} fill="none" stroke={GREEN} strokeWidth={2.6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={q2(1 - d)} />
        {/* the woven mesh: six verticals riding the sag curve + two
            horizontal weaves at the sag's third-points — the net must
            READ as a net, not two posts and a rope (ORDERS 16:44 L21) */}
        {[1, 2, 3, 4, 5, 6].map((k) => {
          const f = k / 7;
          return <line key={k} x1={q2(x + w * f)} y1={y} x2={q2(x + w * f)} y2={q2(y + 72 * f * (1 - f))} stroke={GREEN} strokeWidth={1.6} opacity={0.78 * clamp01(d * 1.4 - 0.3)} />;
        })}
        {[1 / 3, 2 / 3].map((t) => {
          const yy = q2(y + 72 * t * (1 - t));
          const half = q2(w * (0.5 - Math.abs(t - 0.5)) * 0.98);
          return <line key={t} x1={q2(cx - half)} y1={yy} x2={q2(cx + half)} y2={yy} stroke={GREEN} strokeWidth={1.6} opacity={0.6 * clamp01(d * 1.4 - 0.3)} />;
        })}
      </g>
    </g>
  );
}


export function PyExceptionsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyExceptionsLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-14 · EXCEPTIONS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepHalt labels={L} /> : null}
      {step === 1 ? <StepNet labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepTypes labels={L} /> : null}
      {step === 3 ? <StepElseFinally labels={L} /> : null}
      {step === 4 ? <StepRaise labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the error halts everything ---------- */
function StepHalt({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* the program timeline — alive then dead */}
      <Fade delay={0.25} y={14}>
        <rect x={28} y={142} width={334} height={92} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <motion.line x1={64} y1={182} x2={326} y2={182} stroke={GREEN} strokeWidth={3} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: (186 - 64) / (326 - 64) }} transition={{ delay: 0.6, duration: 1.2, ease: "linear" }} />
        <line x1={186} y1={182} x2={326} y2={182} stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="3 7" opacity={0.5} />
        {[
          { x: 64, t: "start", ok: true },
          { x: 122, t: "load", ok: true },
          { x: 186, t: 'int("")', ok: false },
          { x: 262, t: "save()", ok: null },
          { x: 314, t: "done", ok: null },
        ].map((s, i) => (
          <motion.g key={s.t} initial={{ opacity: 0 }} animate={{ opacity: s.ok === null ? 0.4 : 1 }} transition={{ delay: 0.7 + i * 0.3, duration: 0.3 }}>
            <circle cx={s.x} cy={182} r={5} fill={s.ok === true ? GREEN : s.ok === false ? DANGER : "var(--ink-3)"} />
            <Lbl x={s.x} y={210} size={16} fill={s.ok === false ? DANGER : "var(--ink-3)"}>{s.t}</Lbl>
          </motion.g>
        ))}
      </Fade>
      {/* the boom marker */}
      <Pop x={186} y={182} delay={1.8}>
        <circle cx={186} cy={182} r={15} fill={DANGER} opacity={0.18} />
        <Cross x={186} y={182} size={18} />
      </Pop>
      {/* D15-line: the line that halts everything, on stage — no variable
          state on this step (the assignment never completes), so no table */}
      <Fade delay={0.5} y={-6}>
        <PyCodePanel x={16} y={252} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="halt-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>n</tspan>
            <tspan fill={INK2}> = </tspan>
            <tspan fill={CYAN}>int(</tspan>
            <tspan fill={GREEN}>""</tspan>
            <tspan fill={CYAN}>)</tspan>
          </text>,
        ]} />
      </Fade>
      {/* the falling error ball — no net below */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 1, 0], x: [186, 180, 184, 180, 180], y: [200, 276, 344, 392, 392] }}
        transition={{ delay: 1.9, duration: 0.9, times: [0, 0.3, 0.65, 0.95, 1], ease: "easeIn", opacity: { delay: 1.9, duration: 0.9, times: [0, 0.08, 0.9, 0.98, 1] } }}>
        <ErrorDot />
      </motion.g>
      {/* the stage dims — everything halts */}
      <motion.rect x={14} y={132} width={362} height={300} fill="var(--stage-bg)" initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} transition={{ delay: 2.75, duration: 0.4 }} />
      {/* impact + the verdict */}
      <Ripple x={180} y={392} delay={2.8} />
      <Fade delay={2.95}><Lbl x={262} y={392} size={16} weight={700} fill={DANGER}>{L.noNet}</Lbl></Fade>
      {/* the traceback card types itself out (above the dim) */}
      <Fade delay={2.9} y={16}>
        <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        <TypeLine id="mtb-1" x={36} y={482} text={L.traceback} w={140} delay={3.1} size={16} />
        <TypeLine id="mtb-2" x={36} y={516} text="ValueError: invalid literal for int()" w={312} delay={3.5} size={16} />
        <TypeLine id="mtb-3" x={36} y={550} text={L.noNet} w={120} delay={3.9} size={16} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.3, duration: 0.25 }}>
          <Cross x={340} y={482} size={18} />
        </motion.g>
        <Fade delay={4.4}><Chip x={195} y={598} label={L.haltEverything} color={DANGER} fontSize={16} h={28} /></Fade>
      </Fade>
    </motion.g>
  );
}

/* ---------- step 2: the try / except net (stepT-driven) ---------- */
function StepNet({ labels: L, stepT }: { labels: PyExceptionsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const draw = win(u, 0.05, 0.25);
  const stretch = 1 + 0.22 * Math.sin(Math.min(1, win(u, 0.55, 0.18)) * Math.PI);
  const fall = win(u, 0.3, 0.25);
  const [bx, by] = bez([195, 252], [195, 330], [195, 404], fall);
  const ballOn = win(u, 0.28, 0.06);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the shared panel replaces the hand-drawn band — the
          bar rides the except row once the catch lands (stepT), exactly
          like the desktop net step */}
      <Fade delay={0.2} y={-6}>
        <PyCodePanel x={16} y={118} w={358} lineNumbers={false} size={16}
          active={win(u, 0.62, 0.1) > 0 ? 1 : 0} lines={[
          <text key="try-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>try</tspan><tspan fill={INK2}>:</tspan><tspan fill={CYAN}>  n = int(</tspan><tspan fill={GREEN}>""</tspan><tspan fill={CYAN}>)</tspan>
          </text>,
          <text key="except-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>except</tspan><tspan fill={VIOLET}> ValueError</tspan><tspan fill={INK2}>:</tspan><tspan fill={CYAN}>  n = 0</tspan>
          </text>,
        ]} />
      </Fade>
      {/* the except row flashes green once the catch lands */}
      <rect x={24} y={147} width={342} height={20} rx={6} fill={GREEN} opacity={0.16 * win(u, 0.62, 0.1)} />
      {/* D15-line: the recovered value in a real variables table */}
      <Fade delay={0.5} y={-6}>
        <PyVarsTable x={120} y={186} w={150} size={16} title={L.varsTitle} titleSize={16}
          rows={[{ name: "n", value: "0", fresh: true }]} />
      </Fade>
      {/* the net draws itself, then stretches on the catch (stepT) */}
      <MNet x={130} w={140} draw={draw} s={stretch} />
      <Lbl x={106} y={372} size={16} weight={700} anchor="end" fill={GREEN} opacity={win(u, 0.58, 0.1)}>{L.caught}</Lbl>
      {/* the falling error ball — pure function of stepT */}
      <g opacity={ballOn}>
        <g transform={`translate(${bx} ${by})`}><ErrorDot /></g>
      </g>
      {/* the recovered program line */}
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.theNet} · except</Lbl>
        <g opacity={win(u, 0.75, 0.12)}>
          <g data-dw-code="true"><Lbl x={195} y={516} size={16} weight={700} fill={CYAN}>n = 0</Lbl></g>
          <Check x={195} y={552} size={18} color={GREEN} />
          <Lbl x={195} y={588} size={16} weight={700} fill={GREEN}>{L.programContinues}</Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}
