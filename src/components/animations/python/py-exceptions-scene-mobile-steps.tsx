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
   FL52-rows-w7c (Director IM 02:59, the w3e allsteps census 4eccd8e):
   the REMAINING steps s2/s4/s5 re-authored compact 390x230 below — the
   390x680 canvas retires with its last step (ALL five steps now ride
   the bounded-fit redraws; the router is a pure 5-way switch; the
   parts barrel deleted with its last importer). The disclosed retires
   are quoted per Fit in the FL52 block below.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, ErrorDot, Fade, Pop, FlashRect, Ripple, TypeLine, ArrowHead, clamp01, win, bez, q2 } from "./py-exceptions-kit";
import type { PyExceptionsLabels } from "./py-exceptions-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { PY_EXCEPTIONS_SCENE_X1, PY_EXCEPTIONS_SCENE_X2 } from "./py-exceptions-scene-texts";
import { CodeTspan } from "../scene-text";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { wrapHintWidth } from "./py-hint-wrap";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)", INKAN = "var(--ink-3)";
const STAGE = "var(--stage-ink)";
/* per-script wrap budget — the Arabic rendering is denser per char and
   keeps the accepted 36 (the w8b bracket lesson); the Latin rendering
   needs 44 so the EN hint's FULL sentence fits its two lines (the
   Director's 02:57 reopen — the EN caption was cut at "…and the whole").
   <= 2 lines above the geometry band; the narrower AR wrap keeps the AR
   line-1 clear of the stage's top corner brackets */
const wrapLines = (s: string): string[] => {
  if (!/[\u0600-\u06FF]/.test(s)) {
    /* EN: width-aware — 2 lines at 13.5 u when they fit, else 3 lines at 12.5 u;
       every line clears the corner brackets (the title-card-air law) */
    const two = wrapHintWidth(s, 13.5);
    return two.length <= 2 ? two : wrapHintWidth(s, 16);
  }
  const budget = /[\u0600-\u06FF]/.test(s) ? 38 : 54;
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
  const lines = wrapLines(text);
  /* 3 lines: 16.5 u pitch (12 u overprinted); geometry shifts by hintDy */
  const ys = lines.length <= 1 ? [24] : lines.length === 2 ? [17, 33] : [14.5, 29.25, 44];
  const size = 15.5;
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={size} fill={INK2}>{ln}</Lbl>))}</>;
}

/* 3-line hint: the geometry shifts down by HINT3_DY inside the 230 u canvas */
const HINT3_DY = 7;
const hintDy = (text: string): number => (wrapLines(text).length > 2 ? HINT3_DY : 0);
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
          <rect x={16} y={46} width={358} height={46} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <motion.line x1={64} y1={60} x2={326} y2={60} stroke={GREEN} strokeWidth={3} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: (186 - 64) / (326 - 64) }} transition={{ delay: 0.6, duration: 1.2, ease: "linear" }} />
          <line x1={186} y1={60} x2={326} y2={60} stroke={INK3} strokeWidth={2} strokeDasharray="3 7" opacity={0.5} />
          {STOPS.map((s, i) => (
            <motion.g key={s.t} initial={{ opacity: 0 }} animate={{ opacity: s.ok === null ? 0.4 : 1 }} transition={{ delay: 0.7 + i * 0.3, duration: 0.3 }}>
              <circle cx={s.x} cy={60} r={5} fill={s.ok === true ? GREEN : s.ok === false ? DANGER : INK3} />
              <Lbl x={s.x} y={80} size={16} fill={s.ok === false ? DANGER : INK3}>{s.t}</Lbl>
            </motion.g>
          ))}
        </Fade>
        {/* the boom marker */}
        <Pop x={186} y={60} delay={1.8}>
          <circle cx={186} cy={60} r={15} fill={DANGER} opacity={0.18} />
          <Cross x={186} y={60} size={18} />
        </Pop>
        {/* D15-line: the line that halts everything, bar on it;
            the traceback header rides as the panel's right tag */}
        <Fade delay={0.5} y={-4}>
          <PyCodePanel x={16} y={96} w={358} lineNumbers={false} size={16} active={0} lines={[
            <text key="halt-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={VIOLET}>n</tspan>
              <tspan fill={INK2}> = </tspan>
              <tspan fill={CYAN}>int(</tspan>
              <tspan fill={GREEN}>""</tspan>
              <tspan fill={CYAN}>)</tspan>
            </text>,
          ]} />
        </Fade>
        <Lbl x={366} y={143} size={16} weight={700} anchor="end" fill={DANGER}>{L.traceback}</Lbl>
        {/* the stage dims — everything halts */}
        <motion.rect x={14} y={46} width={362} height={136} fill="var(--stage-bg)" initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} transition={{ delay: 2.75, duration: 0.4 }} />
        {/* the falling error ball — no net below */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 1, 0], x: [186, 192, 196, 200], y: [60, 100, 120, 143] }}
          transition={{ delay: 1.9, duration: 0.9, times: [0, 0.35, 0.7, 1], ease: "easeIn", opacity: { delay: 1.9, duration: 0.9, times: [0, 0.08, 0.9, 0.98, 1] } }}>
          <ErrorDot />
        </motion.g>
        {/* impact + the two verdicts flanking it; the cross rides the
            impact point (the error lands on the mark) so the traceback
            tag can own the row's right end clear of the band */}
        <Ripple x={200} y={143} delay={2.6} r={24} />
        <Fade delay={2.75}><Chip x={92} y={143} label={L.haltEverything} color={DANGER} fontSize={16} h={26} /></Fade>
        <Fade delay={2.75}><Lbl x={254} y={143} size={16} weight={700} fill={DANGER}>{L.noNet}</Lbl></Fade>
        <Fade delay={2.7}><Cross x={200} y={143} size={16} color={DANGER} /></Fade>
        {/* the traceback's machine line types itself out (the bottom row) */}
        <Fade delay={2.7} y={8}>
          <TypeLine id="mtb-2" x={40} y={170} text="ValueError: invalid literal for int()" w={312} delay={2.9} size={16} />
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
        {/* D15-line: the matching row IS the running line — one row, the ValueError handler */}
        <PyCodePanel x={16} y={48} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="match-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={AMBER}>except</tspan>
            <tspan fill={DANGER}> ValueError</tspan>
            <tspan fill={INK2}>:</tspan>
          </text>,
        ]} />
        {/* the four handler rows */}
        <motion.rect x={16} y={80} width={358} height={96} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6}
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.6, ease: "linear", opacity: { delay: 0.15, duration: 0.3 } }} />
        {TYPES.map((t, i) => {
          const cy = 94 + i * 22;
          return (
            <motion.g key={t.name} initial={{ opacity: 0, x: i % 2 === 0 ? -14 : 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.22, ...EASE }}>
              <motion.g initial={{ opacity: 1 }} animate={{ opacity: i === 0 ? 1 : [1, 1, 0.5, 0.5] }} transition={{ delay: 1.6, duration: 0.5, times: [0, 0.3, 0.7, 1] }}>
                {i === 0 ? <rect x={22} y={cy - 10} width={346} height={20} rx={6} fill={DANGER} opacity={0.08} /> : null}
                {i === 0 ? <rect x={24} y={cy - 8} width={3} height={16} rx={1.5} fill={t.c} /> : null}
                <Lbl x={38} y={cy} size={16} anchor="start" fill={STAGE}>
                  <tspan fill={AMBER}>except</tspan><tspan fill={t.c}>{` ${t.name}`}</tspan><tspan fill={INK2}>:</tspan>
                </Lbl>
                <Lbl x={362} y={cy} size={16} anchor="end" fill={INKAN}>{t.when}</Lbl>
              </motion.g>
            </motion.g>
          );
        })}
        {/* the ValueError pill flies to its matching row and docks */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [44, 70, 90], y: [94, 94, 94] }}
          transition={{ delay: 1.7, duration: 0.9, times: [0, 0.3, 0.85, 1], ease: "linear" }}>
          <MTyped label="ValueError" color={DANGER} />
        </motion.g>
        <FlashRect x={30} y={83} w={122} h={22} color={DANGER} delay={2.6} dur={0.7} hold />
        <Pop x={220} y={94} delay={2.7}><Check x={220} y={94} size={16} color={GREEN} /></Pop>
      </motion.g>
    </Scene>
  );
}

/* flying typed-exception pill — phone redraw of the kit TypedDot at 16 u
   (origin-centered; the parent motion.g owns the route) — moved in from
   the deleted parts barrel (FL52-rows-w7c) */
export function MTyped({ label, color = DANGER }: { label: string; color?: string }) {
  return (
    <g transform="translate(-58 -13)">
      <rect x={58} y={13} width={116} height={26} rx={13} fill="var(--card)" stroke={color} strokeWidth={1.8} className="dw-glow-python" />
      <g data-dw-code="true"><Lbl x={116} y={13.5} size={16} weight={700} fill={color}>{label}</Lbl></g>
    </g>
  );
}

/* ============================================================
   FL52-rows-w7c (Director 02:59): s2/s4/s5 re-authored compact
   390x230 — the 680 canvas retired; the disclosed retires ride
   the narration VERBATIM (quoted in the router header).
   ============================================================ */

/* the safety net (the mobile MNet's mesh, y as a prop — the compact
   band hangs the net beside the recovered-value table) */
function NetCompact({ x, w, y, draw, s }: { x: number; w: number; y: number; draw: number; s: number }) {
  const cx = x + w / 2;
  return (
    <g>
      <line x1={x} y1={y + 18} x2={x} y2={y - 6} stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" />
      <line x1={x + w} y1={y + 18} x2={x + w} y2={y - 6} stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" />
      <g transform={`translate(0 ${q2(y * (1 - s))}) scale(1 ${q2(s)})`}>
        <line x1={x} y1={y} x2={x + w} y2={y} stroke={GREEN} strokeWidth={2.6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={q2(1 - clamp01(draw * 1.6))} />
        <path d={`M ${x} ${y} Q ${cx} ${y + 18} ${x + w} ${y}`} fill="none" stroke={GREEN} strokeWidth={2.6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={q2(1 - clamp01(draw))} />
        {[1, 2, 3, 4, 5, 6].map((k) => {
          const f = k / 7;
          return <line key={k} x1={q2(x + w * f)} y1={y} x2={q2(x + w * f)} y2={q2(y + 18 * f * (1 - f) * 4)} stroke={GREEN} strokeWidth={1.6} opacity={0.78 * clamp01(draw * 1.4 - 0.3)} />;
        })}
      </g>
    </g>
  );
}

/* ---------- s2 (FL52-rows): the try / except net ---------- */

export function PyExceptionsNetFit({ labels: L, stepT }: { labels: PyExceptionsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const isScrubbing = stepT > 0;
  const draw = isScrubbing ? win(u, 0.05, 0.25) : 1;
  const stretch = isScrubbing ? 1 + 0.22 * Math.sin(Math.min(1, win(u, 0.55, 0.18)) * Math.PI) : 1;
  const fall = isScrubbing ? win(u, 0.3, 0.25) : 1;
  const [bx, by] = bez([195, 108], [240, 138], [300, 158], fall);
  const ballOn = isScrubbing ? win(u, 0.28, 0.06) : 1;
  const caughtOn = isScrubbing ? win(u, 0.58, 0.1) : 1;
  const dy = hintDy(L.s2Hint);
  return (
    <Scene title={L.title} dwg="DWG PY-14 · EXCEPTIONS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s2Hint} />
        <g transform={`translate(0 ${dy})`}>
        {/* D15-line: the shared panel — the bar rides the except row once
            the catch lands (stepT), exactly like the desktop net step */}
        <PyCodePanel x={16} y={51} w={358} lineNumbers={false} size={16}
          active={1} lines={[
          <text key="try-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={AMBER}>try</tspan><tspan fill={INK2}>:</tspan><tspan fill={CYAN}>  n = int(</tspan><tspan fill={GREEN}>""</tspan><tspan fill={CYAN}>)</tspan>
          </text>,
          <text key="except-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={AMBER}>except</tspan><tspan fill={VIOLET}> ValueError</tspan><tspan fill={INK2}>:</tspan><tspan fill={CYAN}>  n = 0</tspan>
          </text>,
        ]} />
        {/* the except row flashes green once the catch lands */}
        <rect x={24} y={80} width={342} height={20} rx={6} fill={GREEN} opacity={0.16 * (isScrubbing ? win(u, 0.62, 0.1) : 1)} />
        {/* D15 §8: the recovered value */}
        <PyVarsTable x={16} y={114} w={130} rowH={20} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "n", value: "0", fresh: true }]} />
        {/* the net draws itself, then stretches on the catch (stepT) */}
        <NetCompact x={230} w={140} y={162 - dy} draw={draw} s={stretch} />
        <Lbl x={214} y={150 - dy} size={16} weight={700} anchor="end" fill={GREEN} opacity={caughtOn}>{L.caught}</Lbl>
        {/* the falling error ball — resting in net at rest, falls on scrub */}
        <g opacity={ballOn}>
          <g transform={`translate(${bx} ${by - dy})`}><ErrorDot /></g>
        </g>
        </g>
      </motion.g>
    </Scene>
  );
}

/* ---------- s4 (FL52-rows): the three paths ---------- */

/* the compact path block: the CHIP only (the parts MBlock's caption
   retires — the frame-read fix: the chip and the caption collided on
   one 34 u row; the captions ride the narration VERBATIM) */
function PathBlock({ x, y, w, chip, color }: { x: number; y: number; w: number; chip: string; color: string }) {
  const pw = Math.max(48, Math.round(chip.length * 8.4) + 12);
  return (
    <g>
      <rect x={x} y={y} width={w} height={26} rx={13} fill="var(--card)" stroke={color} strokeWidth={2} />
      <rect x={x + 8} y={y + 5} width={pw} height={16} rx={6} fill={color} />
      <Lbl x={x + 8 + pw / 2} y={y + 13.5} size={16} weight={700} fill="var(--card)">{chip}</Lbl>
    </g>
  );
}

export function PyExceptionsLanesFit({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-14 · EXCEPTIONS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s4Hint} />
        {/* D15-line: the else/finally structure runs as code — the bar
            rests on finally (the always-exit path is the punchline) */}
        <PyCodePanel x={16} y={48} w={358} lineNumbers={false} size={16} active={2} lines={[
          <text key="try-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={AMBER}>try</tspan><tspan fill={INK2}>:</tspan><tspan fill={CYAN}>  n = int(input())</tspan>
          </text>,
          <text key="else-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={AMBER}>else</tspan><tspan fill={INK2}>:</tspan><tspan fill={CYAN}>  use(n)</tspan>
          </text>,
          <text key="finally-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={AMBER}>finally</tspan><tspan fill={INK2}>:</tspan><tspan fill={CYAN}>  close()</tspan>
          </text>,
        ]} />
        {/* the two lanes leave the panel and land on their blocks */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
          <path d="M 120 134 C 106 140 96 144 90 148" fill="none" stroke={GREEN} strokeWidth={2.2} />
          <ArrowHead x={89} y={150} rot={112} color={GREEN} />
          <Lbl x={48} y={142} size={16} fill={GREEN}>{L.successLane}</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.5 }}>
          <path d="M 270 134 C 284 140 294 144 300 148" fill="none" stroke={DANGER} strokeWidth={2.2} strokeDasharray="6 4" />
          <ArrowHead x={301} y={150} rot={68} color={DANGER} />
          <Lbl x={344} y={142} size={16} fill={DANGER}>{L.errorLane}</Lbl>
        </motion.g>
        {/* the two path blocks (the parts MBlock's chip + caption; the
            blocks' code rows are the panel's own rows 1-2) */}
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, ...EASE }}>
          <PathBlock x={24} y={158} w={130} chip={`${L.elseChip}:`} color={GREEN} />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, ...EASE }}>
          <PathBlock x={206} y={158} w={140} chip="except:" color={DANGER} />
        </motion.g>
      </motion.g>
    </Scene>
  );
}

/* ---------- s5 (FL52-rows): raise broadcasts your error ---------- */

export function PyExceptionsRaiseFit({ labels: L }: { labels: PyExceptionsLabels }) {
  /* the 230 u canvas: panel rows tighten (22 → 20 u under a 3-line hint)
     so the 56-58 u bindings table ends >= 4 u above the plate (186) */
  const t3 = hintDy(L.s5Hint) > 0;
  const pY = t3 ? 58 : 46, rH = t3 ? 20 : 22, tY = pY + 3 * rH + 8;
  return (
    <Scene title={L.title} dwg="DWG PY-14 · EXCEPTIONS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s5Hint} />
        {/* D15-line: the bar rests on the raise row (the deliberate
            throw); the frame's state rides the call card below */}
        <PyCodePanel x={16} y={pY} w={358} rowH={rH} lineNumbers={false} size={16} active={2} lines={[
          <text key="def-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={AMBER}>def</tspan><tspan fill={CYAN}> set_age</tspan><tspan fill={INK2}>(</tspan><tspan fill={VIOLET}>age</tspan><tspan fill={INK2}>):</tspan>
          </text>,
          <text key="if-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={AMBER}>    if</tspan><tspan fill={VIOLET}> age</tspan><tspan fill={INK2}> &lt; 0:</tspan>
          </text>,
          <text key="raise-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={DANGER}>        raise</tspan><tspan fill={VIOLET}> ValueError(</tspan><tspan fill={GREEN}><CodeTspan text={PY_EXCEPTIONS_SCENE_X1} /></tspan><tspan fill={VIOLET}>)</tspan>
          </text>,
        ]} />
        <motion.rect x={24} y={pY + 2 * rH + 3} width={342} height={rH} rx={6} fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: 0.14 }} transition={{ delay: 1.1, duration: 0.5 }} />
        {/* D15 §8: the age argument variable in the frame */}
        <PyVarsTable x={16} y={tY} w={150} rowH={t3 ? 16 : 18} size={16} titleSize={16} title={L.varsTitle} rows={[{ name: "age", value: "-5" }]} />
        {/* the deliberate throw — the arc to the handler card */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [160, 190, 218], y: [tY + 19, tY + 32, tY + 22] }}
          transition={{ delay: 1.4, duration: 1.1, times: [0, 0.5, 1], ease: "linear", opacity: { delay: 1.4, duration: 1.1, times: [0, 0.06, 0.85, 1] } }}>
          <ErrorDot />
        </motion.g>
        <Ripple x={244} y={tY + 22} delay={2.5} />
        <Fade delay={2.2}>
          <rect x={224} y={tY} width={150} height={44} rx={10} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
          <Lbl x={299} y={tY + 16} size={16} weight={700} fill={DANGER}>{L.valueError}</Lbl>
          <Lbl x={299} y={tY + 36} size={16} fill={INK2}>{PY_EXCEPTIONS_SCENE_X2.trim()}</Lbl>
        </Fade>
      </motion.g>
    </Scene>
  );
}
