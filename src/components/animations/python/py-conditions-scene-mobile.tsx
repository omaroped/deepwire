"use client";

/* ============================================================
   Py-conditions scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11). Below 640 px the 960×540 stage scaled the
   labels to ~4.6 px — the P1 reject flagged this scene's worst
   node at «رمز@11.3». Authored AT the phone width (390×680):
   title, a ≤3-line hint lane, the step's geometry in the
   y 110..430 band, a full-width readout card at y 446..636,
   nothing under 16 u. Same truth, zero copied data (TEAM §12):
   the desktop steps re-stacked, the SAME typed labels ride
   through (PyConditionsLabels), the Arabic code literals come
   from py-conditions-scene-texts, and every desktop animation
   (pathLength draws, linear+times flights, the stepT chain dot
   / nested dive, the ternary beam flip) keeps its timing. One
   importer: py-conditions-scene.tsx (useNarrowViewport(640),
   SSR-safe D4l — server and first client render stay desktop).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import type { PyConditionsLabels } from "./py-conditions-labels";
import {
  PY_CONDITIONS_SCENE_X1, PY_CONDITIONS_SCENE_X2, PY_CONDITIONS_SCENE_X3, PY_CONDITIONS_SCENE_X4, PY_CONDITIONS_SCENE_X5,
  PY_CONDITIONS_SCENE_T6, PY_CONDITIONS_SCENE_T7, PY_CONDITIONS_SCENE_T8, PY_CONDITIONS_SCENE_T9,
} from "./py-conditions-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)", CYAN = "var(--net-cyan)", GREEN = "var(--net-green)", AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)", DANGER = "var(--danger)", INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/* window: 0→1 across [a,b] of stepT (deterministic) */
const win = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};
function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}
function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />{children}
    </motion.g>
  );
}
function MNote({ title, text }: { title: string; text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  return (<>
    <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{title}</Lbl>
    {lines.map((ln, i) => (<Lbl key={i} x={195} y={508 + i * 24} size={16} fill={INK2}>{ln}</Lbl>))}
  </>);
}
/* one LTR code line at 16 u — tspans keep mixed Latin/Arabic literals in
   reading order (Q3.5); `delay` adds the staggered slide-in row entrance */
function CRow({ x, y, parts, delay }: { x: number; y: number; parts: Array<[string, string]>; delay?: number }) {
  const row = (
    <g data-dw-code="true">
      <Lbl x={x} y={y} size={16} anchor="start" fill="var(--stage-ink)">{parts.map((p, i) => (<tspan key={i} fill={p[1]}>{p[0]}</tspan>))}</Lbl>
    </g>
  );
  return delay === undefined ? row : (
    <motion.g initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, ...EASE }}>{row}</motion.g>
  );
}
/* stamp-in wrapper (scale 1.5 → 1) */
function MStamp({ x, y, delay, dur = 0.45, children }: { x: number; y: number; delay: number; dur?: number; children: React.ReactNode }) {
  return (<motion.g initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...EASE, delay, duration: dur }} style={{ transformOrigin: `${x}px ${y}px` }}>{children}</motion.g>);
}
/* translucent block glow (the desktop kit's GlowBox) */
function GlowRect({ x, y, w, h, color, tint = 0.14 }: { x: number; y: number; w: number; h: number; color: string; tint?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={color} opacity={tint} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={color} strokeWidth={1.3} opacity={0.55} />
    </g>
  );
}
/* self-drawing stroke (pathLength draw-on, linear) */
function MPath({ d, color, width = 2.2, dash, delay, dur = 0.7 }: { d: string; color: string; width?: number; dash?: string; delay: number; dur?: number }) {
  return (<motion.path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay, duration: dur, ease: "linear" }} />);
}
/* the execution dot (mobile scale) */
function MDot() {
  return (
    <g>
      <circle r={11} fill={ACC} opacity={0.25} /><circle r={6.5} fill={ACC} className="dw-glow-python" /><circle r={2.2} fill="var(--card)" opacity={0.85} />
    </g>
  );
}
/* traveling dot on a waypoint route (linear + times) */
function MTravel({ xs, ys, times, delay, dur }: { xs: number[]; ys: number[]; times: number[]; delay: number; dur: number }) {
  return (
    <motion.g initial={{ opacity: 0, x: xs[0], y: ys[0] }} animate={{ opacity: [0, 1, 1, 0], x: xs, y: ys }} transition={{ delay, duration: dur, times, ease: "linear", opacity: { duration: dur, delay, times: [0, 0.08, 0.88, 1] } }}>
      <MDot />
    </motion.g>
  );
}
/* the condition lamp bulb (pulse overlays are written by the steps) */
function MBulb({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={12} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <path d={`M ${x - 3.5} ${y + 4.5} L ${x} ${y - 4.5} L ${x + 3.5} ${y + 4.5}`} fill="none" stroke={INK2} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
/* memory cell with an empty dashed slot — the name renders at 16 u
   (the kit cell's 12 u name is exactly the P1 class we are killing) */
function MCell({ x, y, w = 200, h = 76, name }: { x: number; y: number; w?: number; h?: number; name: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
      <Lbl x={x + w / 2} y={y + 24} size={16} fill={INK2}>{name}</Lbl>
      <rect x={x + 30} y={y + h - 46} width={w - 60} height={26} rx={7} fill="none" stroke={INK3} strokeWidth={1.2} strokeDasharray="4 4" />
    </g>
  );
}

export function PyConditionsMobileScene({ step, stepT = 0, labels: L }: { step: number; stepT: number; labels: PyConditionsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-04 · CONDITIONS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepFork labels={L} /> : null}
      {step === 1 ? <StepTwo labels={L} /> : null}
      {step === 2 ? <StepChain labels={L} /> : null}
      {step === 3 ? <StepNested labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepTernary labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the question fork ---------- */
function StepFork({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* the condition lamp — two evaluation beats, then it settles true */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <rect x={55} y={116} width={280} height={52} rx={14} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
        <MBulb x={84} y={142} />
        <motion.circle cx={84} cy={142} r={12} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.6, 0.6, 1] }} transition={{ delay: 0.5, duration: 2.2, times: [0, 0.16, 0.28, 0.62, 0.78] }} />
        <motion.circle cx={84} cy={142} r={12} fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 0.6, 0] }} transition={{ delay: 0.5, duration: 2.2, times: [0, 0.4, 0.54, 0.64, 0.74] }} />
        <g data-dw-code="true"><Lbl x={110} y={146} size={16} weight={700} anchor="start" fill="var(--stage-ink)">{L.s1Question}</Lbl></g>
      </motion.g>
      {/* the junction, then both fork arms draw themselves — the true arm repaints green */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <line x1={195} y1={168} x2={195} y2={186} stroke={INK3} strokeWidth={1.6} />
        <circle cx={195} cy={192} r={6.5} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      </motion.g>
      <MPath d="M 189 198 C 150 240 115 290 105 358" color={INK3} delay={2.2} />
      <MPath d="M 201 198 C 240 240 275 290 285 358" color={INK3} delay={2.45} />
      <MPath d="M 189 198 C 150 240 115 290 105 358" color={GREEN} width={2.6} delay={3.05} dur={0.5} />
      {/* the two verdicts stamp at the arm ends */}
      <MStamp x={105} y={384} delay={2.95}><Chip x={105} y={384} label={L.trueChip} color={GREEN} fontSize={16} h={30} /></MStamp>
      <MStamp x={285} y={384} delay={3.15}><Chip x={285} y={384} label={L.falseChip} color={DANGER} fontSize={16} h={30} /></MStamp>
      {/* the settle glow: the answer lands on True */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 0.5 }}>
        <Aura x={84} y={142} r={24} color={GREEN} pulse={false} />
        <circle cx={84} cy={142} r={17} fill="none" stroke={GREEN} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.8} />
      </motion.g>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.s1Verdict}</Lbl>
        <CRow x={150} y={512} parts={[[L.s1Question, CYAN]]} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: two branches, no third ---------- */
function StepTwo({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <CRow x={44} y={136} delay={0.25} parts={[["if ", AMBER], ["score >= 90", CYAN], [":", INK2]]} />
      {/* the true body breathes while the dot crosses */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.6] }} transition={{ delay: 0.5, duration: 2.3, times: [0, 0.25, 0.55, 1] }}>
        <GlowRect x={58} y={156} w={210} h={40} color={GREEN} tint={0.2} />
      </motion.g>
      <CRow x={76} y={176} delay={0.5} parts={PY_CONDITIONS_SCENE_T6} />
      {/* the else arm dims once the leap is drawn */}
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.35 }} transition={{ delay: 2.5, duration: 0.5 }}>
        <CRow x={44} y={236} delay={0.75} parts={[["else", AMBER], [":", INK2]]} />
        <GlowRect x={58} y={250} w={210} h={40} color={INK3} />
        <CRow x={76} y={276} delay={1.0} parts={PY_CONDITIONS_SCENE_T7} />
      </motion.g>
      {/* the leap over else — dashed ribbon draws itself, the chip rides it */}
      <MPath d="M 214 182 C 290 220 320 270 288 314" color={DANGER} width={2} dash="6 6" delay={2.0} />
      <motion.g initial={{ opacity: 0, x: 214, y: 182 }} animate={{ opacity: [0, 1, 1, 0], x: [214, 296, 288, 288], y: [182, 244, 300, 314] }} transition={{ delay: 2.15, duration: 0.9, times: [0, 0.25, 0.85, 1], ease: "linear" }}>
        <Chip x={0} y={0} label={L.skipped} color={DANGER} fontSize={16} h={28} />
      </motion.g>
      {/* the grade memory cell — the dot docks into its slot */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <MCell x={180} y={318} w={180} name="grade" />
      </motion.g>
      <MStamp x={270} y={361} delay={2.85}><Lbl x={270} y={361} size={18} weight={800} fill={GREEN}>{PY_CONDITIONS_SCENE_X1.trim()}</Lbl></MStamp>
      <MStamp x={350} y={326} delay={3.0}><Check x={350} y={326} size={16} color={GREEN} /></MStamp>
      {/* the execution dot — leaves the if test, crosses the body, docks in the cell */}
      <MTravel xs={[60, 95, 145, 195, 230, 252]} ys={[136, 176, 196, 246, 300, 344]} times={[0, 0.16, 0.34, 0.56, 0.78, 1]} delay={0.9} dur={1.9} />
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{`${L.ifBranch} · ${L.executed}`}</Lbl>
        <Lbl x={195} y={512} size={16} weight={700} fill={DANGER}>{`${L.elseBranch} · ${L.skipped}`}</Lbl>
        <CRow x={116} y={552} parts={PY_CONDITIONS_SCENE_T6} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: the chain of checks ---------- */
function StepChain({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* the fall rail */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 0.15, duration: 0.5 }}>
        <line x1={40} y1={114} x2={40} y2={348} stroke={INK3} strokeWidth={1.4} strokeDasharray="5 6" />
        <path d="M 34 346 L 40 356 L 46 346 Z" fill={INK3} />
      </motion.g>
      {/* gate 1 — if: tested and fails (Cross stays) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.55 }} transition={{ delay: 2.4, duration: 0.5 }}>
          <rect x={64} y={116} width={280} height={40} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} />
          <CRow x={80} y={142} parts={[["if ", AMBER], ["score >= 90", CYAN], [":", INK2]]} />
        </motion.g>
        <motion.rect x={64} y={116} width={280} height={40} rx={10} fill="none" stroke={DANGER} strokeWidth={2} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ delay: 1.2, duration: 0.7, times: [0, 0.4, 1] }} />
        <circle cx={40} cy={136} r={13} fill="var(--card)" stroke={INK2} strokeWidth={1.6} opacity={0.9} />
        <MStamp x={40} y={136} delay={1.2}><Cross x={40} y={136} size={16} color={DANGER} /></MStamp>
      </motion.g>
      {/* gate 2 — elif: proves true, its block alone runs */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <rect x={64} y={176} width={280} height={40} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} />
        <CRow x={80} y={202} parts={[["elif ", AMBER], ["score >= 80", CYAN], [":", INK2]]} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.4 }}>
          <GlowRect x={64} y={176} w={280} h={40} color={GREEN} tint={0.16} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.5 }}>
          <Aura x={40} y={196} r={22} color={GREEN} pulse={false} />
        </motion.g>
        <circle cx={40} cy={196} r={13} fill="var(--card)" stroke={INK2} strokeWidth={1.6} opacity={0.9} />
        <MStamp x={40} y={196} delay={1.8}><Check x={40} y={196} size={16} color={GREEN} /></MStamp>
      </motion.g>
      {/* the accepted block appears between the gates — the dot parks inside it */}
      <MStamp x={195} y={260} delay={2.2} dur={0.4}>
        <rect x={64} y={240} width={280} height={40} rx={8} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
        <CRow x={96} y={266} parts={PY_CONDITIONS_SCENE_T7} />
      </MStamp>
      {/* gate 3 — else: never read (the dot never reaches it) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.75, ...EASE }}>
        <g opacity={0.5}>
          <rect x={64} y={300} width={280} height={40} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} strokeDasharray="5 5" />
          <CRow x={80} y={326} parts={[["else", AMBER], [":", INK2]]} />
          <circle cx={40} cy={320} r={13} fill="var(--card)" stroke={INK3} strokeWidth={1.6} strokeDasharray="4 4" />
        </g>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.75 }} transition={{ delay: 3.2, duration: 0.4 }}>
        <Chip x={195} y={384} label={L.notRead} color={INK3} fontSize={16} h={28} />
      </motion.g>
      {/* the dot enters the top, falls gate to gate, then turns into the winner */}
      <MTravel xs={[40, 40, 40, 90, 150, 210]} ys={[108, 136, 196, 232, 254, 260]} times={[0, 0.14, 0.42, 0.6, 0.82, 1]} delay={0.9} dur={2.2} />
      <MCard>
        <MNote title={L.firstTrue} text={L.notRead} />
        <CRow x={116} y={566} parts={PY_CONDITIONS_SCENE_T7} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: a condition within a condition (stepT dive) ---------- */
const LANES_M = [28, 60, 92], ROWS_M = [134, 168, 202];
const SEG = [
  { a: 0, b: 0.16, from: 0, to: 0 }, { a: 0.16, b: 0.32, from: 0, to: 1 }, { a: 0.32, b: 0.5, from: 1, to: 1 },
  { a: 0.5, b: 0.64, from: 1, to: 2 }, { a: 0.64, b: 0.86, from: 2, to: 2 }, { a: 0.86, b: 1.001, from: 2, to: 0 },
];

function StepNested({ labels: L, stepT }: { labels: PyConditionsLabels; stepT: number }) {
  const t = clamp01(stepT);
  const s = SEG.find((g) => t >= g.a && t < g.b) ?? SEG[SEG.length - 1];
  const u = win(t, s.a, s.b);
  const dx = lerp(LANES_M[s.from], LANES_M[s.to], u);
  const dy = lerp(ROWS_M[s.from], ROWS_M[s.to], u);
  const vWin = win(t, 0.66, 0.76);
  const rows: Array<{ x: number; y: number; parts: Array<[string, string]> }> = [
    { x: 44, y: 134, parts: [["if ", AMBER], ["logged_in", CYAN], [":", INK2]] }, { x: 76, y: 168, parts: [["if ", AMBER], ["score >= 90", CYAN], [":", INK2]] },
    { x: 108, y: 202, parts: PY_CONDITIONS_SCENE_T8 }, { x: 76, y: 236, parts: [["else", AMBER], [":", INK2]] },
    { x: 108, y: 270, parts: PY_CONDITIONS_SCENE_T9 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* the indentation ruler — depth lanes 1..3 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.2, duration: 0.5 }}>
        <Lbl x={325} y={112} size={16} fill={INK2}>{L.indentation}</Lbl>
        {[44, 76, 108].map((x, i) => (
          <g key={x}>
            <line x1={x} y1={118} x2={x} y2={296} stroke="var(--hairline)" strokeWidth={1.2} strokeDasharray="3 6" />
            <Lbl x={x} y={112} size={16} fill={INK2}>{`${i + 1}`}</Lbl>
          </g>
        ))}
      </motion.g>
      {/* the nested code — the inner else stays dim (not taken) */}
      {rows.map((r, i) => (
        <g key={i} opacity={i >= 3 ? 0.45 : 1}>
          <CRow x={r.x} y={r.y} delay={0.25 + i * 0.25} parts={r.parts} />
        </g>
      ))}
      {/* nested blocks light per depth */}
      <g opacity={0.35 + 0.65 * win(t, 0.24, 0.34)}>
        <GlowRect x={60} y={152} w={270} h={110} color={GREEN} />
      </g>
      <g opacity={win(t, 0.58, 0.68)}>
        <GlowRect x={92} y={186} w={230} h={32} color={GREEN} tint={0.2} />
      </g>
      <Lbl x={258} y={202} size={16} fill={ACC}>{L.deeper}</Lbl>
      {/* the badge memory cell stamps when the dot reaches the deepest row */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <MCell x={95} y={310} w={200} name="badge" />
      </motion.g>
      <g transform={`translate(195 353) scale(${1.4 - 0.4 * vWin}) translate(-195 -353)`} opacity={vWin}>
        <Lbl x={195} y={353} size={18} weight={800} fill={GREEN}>{PY_CONDITIONS_SCENE_X2.trim()}</Lbl>
      </g>
      <g opacity={win(t, 0.76, 0.84)}>
        <Check x={282} y={318} size={16} color={GREEN} />
      </g>
      {/* the dot dives one level deeper per beat, then climbs back */}
      <g transform={`translate(${dx} ${dy})`}><MDot /></g>
      <MCard>
        <CRow x={122} y={482} parts={PY_CONDITIONS_SCENE_T8} />
        <Lbl x={195} y={518} size={16} weight={700} fill={ACC}>{L.s4Return}</Lbl>
        <Lbl x={195} y={550} size={16} fill={INK2}>{`${L.indentation} · ${L.deeper}`}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: choosing in one line ---------- */
function StepTernary({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* the one-line ternary, wrapped to two rows at phone width (LTR island) */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <rect x={16} y={112} width={358} height={78} rx={12} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
        <g data-dw-code="true">
          <Lbl x={36} y={140} size={16} anchor="start" fill="var(--stage-ink)"><tspan fill={VIOLET}>label</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>{PY_CONDITIONS_SCENE_X3}</tspan></Lbl>
          <Lbl x={68} y={170} size={16} anchor="start" fill="var(--stage-ink)"><tspan fill={AMBER}>if </tspan><tspan fill={CYAN}>score {">="} 60</tspan><tspan fill={AMBER}> else </tspan><tspan fill={DANGER}>{PY_CONDITIONS_SCENE_X4}</tspan></Lbl>
        </g>
      </motion.g>
      {/* the lamp feeds the relay */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
        <MBulb x={195} y={228} />
        <motion.circle cx={195} cy={228} r={12} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.6] }} transition={{ delay: 0.9, duration: 0.9, times: [0, 0.45, 1] }} />
        <line x1={195} y1={240} x2={195} y2={266} stroke={INK3} strokeWidth={1.6} />
        <polygon points="195 262, 179 290, 211 290" fill={ACC} opacity={0.9} />
      </motion.g>
      {/* the flip — the beam tilts and settles on the true side */}
      <motion.g initial={{ rotate: 0 }} animate={{ rotate: [0, -9, 5, -9] }} transition={{ delay: 1.5, duration: 1.3, times: [0, 0.4, 0.7, 1], ease: "easeInOut" }} style={{ transformOrigin: "195px 292px" }}>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 0.5 }}>
          <Aura x={95} y={292} r={22} color={GREEN} pulse={false} />
        </motion.g>
        <line x1={95} y1={292} x2={295} y2={292} stroke={ACC} strokeWidth={3} strokeLinecap="round" />
        <circle cx={95} cy={292} r={13} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <motion.circle cx={95} cy={292} r={13} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 2.0, duration: 0.4 }} />
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.4 }} transition={{ delay: 2.0, duration: 0.4 }}>
          <circle cx={295} cy={292} r={13} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        </motion.g>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
        <Lbl x={95} y={322} size={16} weight={700} fill={GREEN}>{L.trueChip}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.45] }} transition={{ delay: 1.3, duration: 1.2, times: [0, 0.5, 1] }}>
        <Lbl x={295} y={322} size={16} weight={700} fill={DANGER}>{L.falseChip}</Lbl>
      </motion.g>
      {/* the result stamps into the label cell */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <MCell x={120} y={344} w={150} name="label" />
      </motion.g>
      <MStamp x={195} y={387} delay={2.9}><Lbl x={195} y={387} size={18} weight={800} fill={GREEN}>{PY_CONDITIONS_SCENE_X5.trim()}</Lbl></MStamp>
      <MStamp x={258} y={352} delay={3.15}><Check x={258} y={352} size={16} color={GREEN} /></MStamp>
      <MCard>
        <MNote title={L.ternaryLine} text={L.s5Hint} />
        <CRow x={136} y={574} parts={[["label = ", VIOLET], [PY_CONDITIONS_SCENE_X5.trim(), GREEN]]} />
      </MCard>
    </motion.g>
  );
}

