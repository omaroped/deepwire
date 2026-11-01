"use client";

/* ============================================================
   Py-modules scene — MOBILE composition (D14-py phone lane,
   task 17-b). Below 640 px the 960×540 stage scaled labels to
   ~4.6 px — the P1 reject; authored AT the phone instead:
   Scene 390×680, hint lane ≤3 lines, step geometry y 110..430,
   readout card y 446..636, nothing under 16 u. Same truth,
   zero copied data (TEAM §12): the five desktop steps
   re-stacked in order, labels by reference (PyModulesLabels +
   the texts literals X1/X4); D15-line: every step runs the SHARED
   PyCodePanel (bar on the running line) and the bindings ride the
   phone-local MVars table. One importer: py-modules-scene.tsx
   (useNarrowViewport(640), SSR-safe D4l).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura, CodeTspan } from "../shared";
import type { PyModulesLabels } from "./py-modules-labels";
import { PY_MODULES_SCENE_X1, PY_MODULES_SCENE_X4 } from "./py-modules-scene-texts";
import { PyCodePanel } from "./py-code-panel"; /* D15-line: the running line + bar, same machinery as desktop */
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const STAGE = "var(--stage-ink)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const win = (a: number, b: number, u: number) => clamp01((u - a) / (b - a));
const q2 = (v: number) => Math.round(v * 100) / 100;

/* point at fraction u along a waypoint route (deterministic) */function routeAt(route: Array<[number, number]>, u: number): [number, number] {
  const t = clamp01(u) * (route.length - 1), i = Math.min(route.length - 2, Math.floor(t)), f = t - i;
  return [route[i][0] + f * (route[i + 1][0] - route[i][0]), route[i][1] + f * (route[i + 1][1] - route[i][1])];
}

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  return cur ? [...out, cur] : out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}



function Fade({ delay, dx = 0, dy = 0, children }: { delay: number; dx?: number; dy?: number; children: React.ReactNode }) {
  return <motion.g initial={{ opacity: 0, x: dx, y: dy }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay, duration: 0.4, ease: CURVE.standard }}>{children}</motion.g>;
}

function Stamp({ x, y, delay, from = 0.5, children }: { x: number; y: number; delay: number; from?: number; children: React.ReactNode }) {
  return <motion.g initial={{ opacity: 0, scale: from }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, duration: 0.25, ease: CURVE.standard }} style={{ transformOrigin: `${x}px ${y}px` }}>{children}</motion.g>;
}

function Flight({ xs, ys, times, delay, dur, hold = false, children }: { xs: number[]; ys: number[]; times: number[]; delay: number; dur: number; hold?: boolean; children: React.ReactNode }) {
  return <motion.g initial={{ opacity: 0, x: xs[0], y: ys[0] }} animate={{ opacity: hold ? [0, 1, 1] : [0, 1, 1, 0], x: xs, y: ys }} transition={{ delay, duration: dur, times, ease: "linear", opacity: { delay, duration: dur, times: hold ? [0, 0.1, 1] : [0, 0.08, 0.85, 1] } }}>{children}</motion.g>;
}

function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = ((angleDeg - 152) * Math.PI) / 180, b2 = ((angleDeg + 152) * Math.PI) / 180;
  const p = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

/* phone-local glyphs (the desktop kit renders 12.5–13 u — under floor) */

function FileGlyph({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const f = 24;
  return <g>
    <path d={`M ${x} ${y} L ${x + w - f} ${y} L ${x + w} ${y + f} L ${x + w} ${y + h} L ${x} ${y + h} Z`} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={2} />
    <path d={`M ${x + w - f} ${y} L ${x + w - f} ${y + f} L ${x + w} ${y + f}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
    {[0, 1, 2].map((i) => <line key={i} x1={x + 12} y1={y + h / 2 - 18 + i * 18} x2={x + w - 12} y2={y + h / 2 - 18 + i * 18} stroke="var(--hairline)" strokeWidth={2} opacity={0.8} />)}
  </g>;
}

function MCrate({ x, y, w, h, label, slot }: { x: number; y: number; w: number; h: number; label: string; slot?: "left" | "right" }) {
  return <g>
    <rect x={x} y={y} width={w} height={h} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
    <rect x={x + w / 2 - 64} y={y - 14} width={128} height={28} rx={9} fill={ACC} />
    <Lbl x={x + w / 2} y={y + 0.5} size={16} weight={800} fill="var(--card)">{label}</Lbl>
    {slot ? <rect x={slot === "left" ? x - 7 : x + w - 7} y={y + h / 2 - 16} width={14} height={32} rx={5} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} /> : null}
  </g>;
}

function MRow({ x, y, w, h = 24, label, color, opacity = 1, card = false }: { x: number; y: number; w: number; h?: number; label: string; color: string; opacity?: number; card?: boolean }) {
  return <g opacity={opacity}>
    <rect x={x} y={y - h / 2} width={w} height={h} rx={8} fill={card ? "var(--card)" : "var(--panel)"} stroke={color} strokeWidth={1.5} />
    <Lbl x={x + w / 2} y={y + 0.5} size={16} weight={600} fill={color}>{label}</Lbl>
  </g>;
}

/* the D15 §8 vars table, phone-local: title + one row per binding (the
   fresh green edge rides the row that the step just wrote) */
function MVars({ x, y, w, title, rows }: { x: number; y: number; w: number; title: string; rows: Array<{ name: string; value: string }> }) {
  return <g data-dw-vars="true">
    <rect x={x} y={y} width={w} height={72 + (rows.length - 1) * 26} rx={10} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1} />
    <Lbl x={x + w / 2} y={y + 16} size={16} weight={700} fill={INK2}>{title}</Lbl>
    {rows.map((r, i) => (<g key={r.name}>
      {i === 0 ? <rect x={x + 4} y={y + 32} width={3} height={30} rx={1.5} fill={GREEN} /> : null}
      <Lbl x={x + 12} y={y + 47 + i * 26} size={16} weight={600} anchor="start" fill={STAGE}>{r.name}</Lbl>
      <Lbl x={x + w - 10} y={y + 47 + i * 26} size={16} weight={600} anchor="end" fill={i === 0 ? GREEN : INK2}>{r.value}</Lbl>
    </g>))}
  </g>;
}

function MDoor({ x, y, w, h, danger = false }: { x: number; y: number; w: number; h: number; danger?: boolean }) {
  return <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--panel)" stroke={danger ? DANGER : "var(--ink-3)"} strokeWidth={2} strokeDasharray={danger ? "7 6" : undefined} />;
}

function MFlap({ x, y, w, h, dashed = false }: { x: number; y: number; w: number; h: number; dashed?: boolean }) {
  return <g>
    <rect x={x} y={y} width={w} height={h} rx={9} fill="var(--card)" stroke={dashed ? DANGER : "var(--ink-3)"} strokeWidth={2.2} strokeDasharray={dashed ? "7 6" : undefined} />
    <circle cx={x + w - 24} cy={y + h / 2} r={4.5} fill={dashed ? DANGER : "var(--ink-3)"} />
  </g>;
}

function MFolder({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <g>
    <path d={`M ${x} ${y + 32} L ${x} ${y} L ${x + w - 36} ${y} L ${x + w - 16} ${y + 32} Z`} fill="var(--panel)" stroke={ACC} strokeWidth={2.2} />
    <rect x={x} y={y + 32} width={w} height={h - 32} rx={10} fill="var(--panel)" stroke={ACC} strokeWidth={2.4} />
  </g>;
}

export function PyModulesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyModulesLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-12 · MODULES" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepFileToModule labels={L} /> : null}
      {step === 1 ? <StepImport labels={L} /> : null}
      {step === 2 ? <StepFromImport labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepMainGuard labels={L} /> : null}
      {step === 4 ? <StepPackages labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the file becomes a module ---------- */
function StepFileToModule({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line: the line that makes the file a module runs here */}
      <Fade delay={0.15}>
        <PyCodePanel x={16} y={118} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="import-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER} fontWeight={700}>import</tspan><tspan fill={CYAN} fontWeight={600}> mytools</tspan>
          </text>,
        ]} />
      </Fade>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 90, 150], scaleX: [1, 1, 0.5, 0.16] }} transition={{ delay: 0.3, duration: 1.9, times: [0, 0.2, 0.5, 1], ease: "linear" }} style={{ transformOrigin: "74px 260px" }}>
        <FileGlyph x={34} y={200} w={80} h={120} />
      </motion.g>
      <Fade delay={0.35}><Chip x={74} y={348} label={L.fileChip} color={CYAN} fontSize={16} h={28} /></Fade>
      <motion.path d="M 122 260 L 196 260" fill="none" stroke={ACC} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.5, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.45, duration: 0.1 }}>{arrowHead(202, 260, 0, ACC)}</motion.g>
      <Fade delay={1.2}><Lbl x={160} y={238} size={16} weight={700} fill={ACC}>import</Lbl></Fade>
      {/* the crate stamps in; the plate relabels (D14-py) */}
      <motion.g initial={{ opacity: 0, scale: 1.18, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.0, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "288px 260px" }}>
        <Aura x={288} y={260} r={110} color={ACC} pulse={false} />
        <MCrate x={198} y={196} w={180} h={128} label="" />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0, 0] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.12, 0.52, 0.56, 1] }}>
          <Lbl x={288} y={196.5} size={16} weight={800} fill="var(--card)">{L.fileChip}</Lbl></motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.54, 0.62, 1] }}>
          <Lbl x={288} y={196.5} size={16} weight={800} fill="var(--card)">{L.moduleChip}</Lbl></motion.g>
        {["greet()", "helper()"].map((nm, i) => (
          <Stamp key={nm} x={288} y={252 + i * 36} delay={2.55 + i * 0.25} from={1.5}><MRow x={214} y={252 + i * 36} w={148} label={nm} color={GREEN} /></Stamp>
        ))}
      </motion.g>
      <Stamp x={362} y={214} delay={3.35}><Check x={362} y={214} size={16} color={GREEN} /></Stamp>
      <Fade delay={3.55}><Lbl x={288} y={352} size={16} fill={INK2}>{L.wholeModule}</Lbl></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>{L.fileChip} → {L.moduleChip}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={CYAN}>{L.fileChip}</tspan><tspan fill={INK2}> → </tspan><tspan fill={ACC} fontWeight={800}>{L.moduleChip}</tspan></Lbl></g>
        <Lbl x={195} y={554} size={16} weight={700} fill={GREEN}>{L.wholeModule} ✓</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={592} size={16} fill={INK2}><tspan fill={GREEN}>greet()</tspan><tspan fill={INK2}> · </tspan><tspan fill={GREEN}>helper()</tspan></Lbl></g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: import fetches the whole module ---------- */
function StepImport({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the whole-module import runs; the binding it writes
          sits in the variables table beside the crate */}
      <Fade delay={0.15}>
        <PyCodePanel x={16} y={118} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="import-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER} fontWeight={700}>import</tspan><tspan fill={CYAN} fontWeight={600}> math</tspan>
          </text>,
        ]} />
      </Fade>
      <Fade delay={0.5}><MVars x={252} y={180} w={114} title={L.varsTitle} rows={[{ name: "math", value: "module" }]} /></Fade>
      {/* the math crate drops onto the namespace shelf + settles */}
      <motion.g initial={{ opacity: 0, y: -150 }} animate={{ opacity: [0, 1, 1, 1], y: [-150, 6, -12, 0] }} transition={{ delay: 0.6, duration: 1.15, times: [0, 0.62, 0.8, 1], ease: "linear" }}>
        <MCrate x={36} y={232} w={196} h={124} label="math" slot="left" />
      </motion.g>
      {["pi", "sqrt()", "floor()", "sin()"].map((nm, i) => (
        <Stamp key={nm} x={134} y={254 + i * 26} delay={1.8 + i * 0.25}><MRow x={50} y={254 + i * 26} w={168} label={nm} color={GREEN} /></Stamp>
      ))}
      <motion.path d="M 24 368 L 244 368" fill="none" stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.5, ease: "linear" }} />
      <Fade delay={0.7}><Lbl x={134} y={390} size={16} fill={INK2}>{L.namespaceShelf}</Lbl></Fade>
      <motion.path d="M 40 292 L 110 292 L 140 320 L 140 392" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.45, duration: 0.45, ease: "linear" }} />
      <Flight xs={[40, 110, 140, 140]} ys={[292, 292, 320, 392]} times={[0, 0.42, 0.72, 1]} delay={2.8} dur={1.05}>
        <Chip x={0} y={0} label="sqrt" color={GREEN} fontSize={16} h={28} lift />
      </Flight>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={VIOLET}>{L.namespaced}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={CYAN} fontWeight={700}>math</tspan><tspan fill={INK2}>.</tspan><tspan fill={GREEN} fontWeight={600}>sqrt(16)</tspan></Lbl></g>
        <Stamp x={195} y={556} delay={3.9} from={1.5}>
          <g data-dw-code="true"><Lbl x={195} y={556} size={18} weight={800} fill={GREEN}>→ 4.0</Lbl></g>
        </Stamp>
        <Stamp x={300} y={556} delay={4.1}><Check x={300} y={556} size={16} color={GREEN} /></Stamp>
        <Lbl x={195} y={592} size={16} fill={INK2}>{L.pullOut}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: from … import … as (stepT-driven) ---------- */
const ROUTE: Array<[number, number]> = [[109, 266], [252, 266], [300, 292]];

function StepFromImport({ labels: L, stepT }: { labels: PyModulesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const gate = win(0.06, 0.26, u), dim = 1 - 0.68 * gate, pull = win(0.16, 0.46, u);
  const [fx, fy] = routeAt(ROUTE, pull);
  const shown = win(0.16, 0.3, u), flyerV = shown * (1 - win(0.42, 0.48, u));
  const tagV = win(0.44, 0.52, u), flip = win(0.5, 0.66, u);
  const sq = Math.max(0.05, Math.abs(1 - 2 * flip)), aliased = flip >= 0.5;
  const settled = win(0.66, 0.72, u), resultV = win(0.7, 0.78, u), checkV = win(0.86, 0.92, u);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line: the from-import-as line runs; the alias lands in the
          variables table (root = built-in sqrt, the nickname binding) */}
      <Fade delay={0.15}>
        <PyCodePanel x={16} y={118} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="from-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER} fontWeight={700}>from</tspan><tspan fill={CYAN} fontWeight={600}> math</tspan><tspan fill={AMBER} fontWeight={700}> import</tspan><tspan fill={GREEN} fontWeight={600}> sqrt</tspan><tspan fill={AMBER} fontWeight={700}> as</tspan><tspan fill={VIOLET} fontWeight={700}> root</tspan>
          </text>,
        ]} />
      </Fade>
      <Fade delay={0.5}><MVars x={252} y={180} w={114} title={L.varsTitle} rows={[{ name: "root", value: "built-in sqrt" }]} /></Fade>
      <MCrate x={24} y={200} w={170} h={150} label="math" />
      <g opacity={dim}>
        <MRow x={38} y={238} w={142} label="pi" color={GREEN} />
        <MRow x={38} y={294} w={142} label="floor()" color={GREEN} />
      </g>
      <MRow x={38} y={266} w={142} label="sqrt()" color={AMBER} opacity={1 - shown} />
      <g style={{ transformOrigin: "197px 266px", transform: `rotate(${-80 * gate}deg)` }}>
        <rect x={190} y={244} width={14} height={44} rx={4} fill={ACC} opacity={0.9} />
      </g>
      <g opacity={win(0.3, 0.38, u)}><Lbl x={120} y={374} size={16} fill={INK2}>{L.othersStay}</Lbl></g>
      <motion.path d="M 109 266 L 252 266 L 300 292" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5" opacity={0.8 * pull} initial={{ pathLength: 0 }} animate={{ pathLength: pull }} transition={{ duration: 0.05, ease: "linear" }} />
      <g transform={`translate(${fx} ${fy})`} opacity={flyerV}>
        <Chip x={0} y={0} label="sqrt" color={GREEN} fontSize={16} h={28} lift />
      </g>
      {/* the direct-name card: the tag flips sqrt → root in place */}
      <Fade delay={0.45}>
        <rect x={226} y={204} width={150} height={168} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={301} y={228} size={16} weight={700} fill={VIOLET}>{L.directName}</Lbl>
      </Fade>
      <rect x={257} y={244} width={88} height={36} rx={9} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="4 4" opacity={0.7} />
      <g opacity={tagV}>
        <g style={{ transformOrigin: "301px 262px", transform: `scaleX(${sq})` }}>
          <rect x={257} y={244} width={88} height={36} rx={9} fill="var(--panel)" stroke={aliased ? VIOLET : GREEN} strokeWidth={2} /></g>
        <g opacity={aliased ? 0 : 1}><Lbl x={301} y={262.5} size={16} weight={700} fill={GREEN}>sqrt</Lbl></g>
        <g opacity={aliased ? 1 : 0}><Lbl x={301} y={262.5} size={16} weight={700} fill={VIOLET}>root</Lbl></g>
      </g>
      <g opacity={settled}>
        <path d="M 301 280 L 301 292" stroke={AMBER} strokeWidth={2} fill="none" />
        {arrowHead(301, 296, 90, AMBER, 8)}
        <Chip x={301} y={314} label={L.aliasChip} color={AMBER} fontSize={16} h={28} />
      </g>
      <g opacity={resultV}>
        <g data-dw-code="true"><Lbl x={294} y={350} size={16} fill={STAGE}><tspan fill={VIOLET}>root(9)</tspan><tspan fill={INK2}> → </tspan><tspan fill={CYAN}>3.0</tspan></Lbl></g>
      </g>
      <g opacity={checkV}><Check x={356} y={350} size={16} color={GREEN} /></g>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={VIOLET}>{L.directName}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>root(9)</tspan><tspan fill={INK2}> → </tspan><tspan fill={CYAN} fontWeight={800}>3.0</tspan></Lbl></g>
        <Check x={330} y={516} size={16} color={GREEN} />
        <Chip x={110} y={556} label={L.aliasChip} color={AMBER} fontSize={16} h={28} />
        <Lbl x={272} y={556} size={16} weight={700} fill={VIOLET}>{PY_MODULES_SCENE_X1}</Lbl>
        <Lbl x={195} y={592} size={16} fill={INK2}>{L.othersStay}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: the __main__ guard — two doors ---------- */
function StepMainGuard({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the guard line runs; the __name__ binding it reads
          rides the variables table inside the direct-run door */}
      <Fade delay={0.15}>
        <PyCodePanel x={16} y={118} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="guard-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER} fontWeight={700}>if</tspan><tspan fill={CYAN} fontWeight={600}> __name__</tspan><tspan fill={INK2}> == </tspan><tspan fill={GREEN} fontWeight={600}>{'"__main__"'}</tspan><tspan fill={INK2}>:</tspan>
          </text>,
        ]} />
      </Fade>
      <Fade delay={0.5}><Chip x={195} y={192} label={L.mainGuard} color={ACC} fontSize={16} h={28} /></Fade>
      <motion.path d="M 195 208 C 195 226 106 220 106 238" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.85, duration: 0.5, ease: "linear" }} />
      <motion.path d="M 195 208 C 195 226 294 220 294 238" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.05, duration: 0.5, ease: "linear" }} />
      {/* LEFT — python mytools.py: the door opens and the block runs */}
      <Stamp x={106} y={254} delay={1.3}><Chip x={106} y={254} label={L.directRun} color={GREEN} fontSize={16} h={28} /></Stamp>
      <MDoor x={16} y={270} w={180} h={126} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.25, 1] }}>
        <MVars x={30} y={282} w={152} title={L.varsTitle} rows={[{ name: "__name__", value: '"__main__"' }]} />
        <motion.rect x={28} y={312} width={156} height={22} rx={6} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.1, 0.16] }} transition={{ delay: 1.9, duration: 1.0, times: [0, 0.3, 0.6, 1] }} />
        <g data-dw-code="true"><Lbl x={106} y={366} size={16} weight={600} fill={GREEN}>run_tests()</Lbl></g>
        <Stamp x={168} y={366} delay={2.5}><Check x={168} y={366} size={16} color={GREEN} /></Stamp>
      </motion.g>
      <motion.g initial={{ scaleX: 1, opacity: 1 }} animate={{ scaleX: [1, 0.72, 0.08], opacity: [1, 1, 0] }} transition={{ delay: 1.15, duration: 0.9, times: [0, 0.45, 1], ease: "linear" }} style={{ transformOrigin: "22px 333px" }}>
        <MFlap x={22} y={276} w={168} h={114} />
      </motion.g>
      <Fade delay={2.7}><Lbl x={106} y={414} size={16} fill={INK2}>{L.runsMain}</Lbl></Fade>
      {/* RIGHT — import mytools: the door stays shut */}
      <Stamp x={294} y={254} delay={1.55}><Chip x={294} y={254} label={L.imported} color={VIOLET} fontSize={16} h={28} /></Stamp>
      <MDoor x={204} y={270} w={180} h={126} danger />
      <motion.g initial={{ x: 0 }} animate={{ x: [0, -4, 4, -2, 0] }} transition={{ delay: 1.3, duration: 0.5, times: [0, 0.3, 0.55, 0.8, 1], ease: "linear" }}>
        <MFlap x={210} y={276} w={168} h={114} dashed />
        <g data-dw-code="true"><Lbl x={294} y={306} size={16} fill={STAGE}><tspan fill={VIOLET}>__name__</tspan><tspan fill={INK2}> = </tspan><tspan fill={VIOLET}>{'"mytools"'}</tspan></Lbl></g>
      </motion.g>
      <Fade delay={1.95}><Cross x={294} y={342} size={17} color={DANGER} /></Fade>
      <Fade delay={2.2}><Chip x={294} y={378} label={L.skipped} color={DANGER} fontSize={16} h={28} filled={false} /></Fade>
      <Fade delay={2.7}><Lbl x={294} y={414} size={16} fill={INK2}>{L.staysShut}</Lbl></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.mainGuard}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={GREEN} fontWeight={700}>python mytools.py</tspan></Lbl></g>
        <Check x={330} y={516} size={16} color={GREEN} />
        <g data-dw-code="true"><Lbl x={195} y={554} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>import mytools</tspan></Lbl></g>
        <Cross x={330} y={554} size={16} color={DANGER} />
        <Lbl x={195} y={592} size={16} fill={INK2}>{L.staysShut}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: packages gather modules ---------- */
function StepPackages({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: the package import runs; the package name it binds
          rides the variables table */}
      <Fade delay={0.15}>
        <PyCodePanel x={16} y={118} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="pkg-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER} fontWeight={700}>import</tspan><tspan fill={CYAN} fontWeight={600}> shop</tspan><tspan fill={INK2}>.</tspan><tspan fill={GREEN} fontWeight={600}>cart</tspan>
          </text>,
        ]} />
      </Fade>
      <Fade delay={0.5}><MVars x={252} y={180} w={114} title={L.varsTitle} rows={[{ name: "shop", value: "package" }]} /></Fade>
      <Fade delay={0.2}>
        <MFolder x={24} y={196} w={190} h={174} />
        <Stamp x={64} y={212} delay={0.5}><Chip x={64} y={212} label={L.packageChip} color={ACC} fontSize={16} h={26} /></Stamp>
      </Fade>
      {/* two module drawers slide in behind the flap */}
      {[{ nm: "cart.py", y: 262, dx: -120 }, { nm: "prices.py", y: 306, dx: 130 }].map((d, i) => (
        <motion.g key={d.nm} initial={{ opacity: 0, x: d.dx }} animate={{ opacity: [0, 1, 1], x: [d.dx, 0, 0] }} transition={{ delay: 1.35 + i * 0.25, duration: 0.8, times: [0, 0.3, 1], ease: "linear", opacity: { delay: 1.35 + i * 0.25, duration: 0.2 } }}>
          <MRow x={38} y={d.y} w={162} h={36} label={d.nm} color={GREEN} card />
        </motion.g>
      ))}
      <motion.g initial={{ scaleY: 1 }} animate={{ scaleY: [1, 0.7, 0.06] }} transition={{ delay: 0.7, duration: 0.7, times: [0, 0.4, 1], ease: "linear" }} style={{ transformOrigin: "119px 366px" }}>
        <rect x={28} y={222} width={182} height={144} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      </motion.g>
      {/* the __init__.py stamp lands on the folder tab */}
      <Stamp x={144} y={212} delay={2.55} from={1.6}><Chip x={144} y={212} label={L.initFile} color={ACC} fontSize={16} h={26} /></Stamp>
      <motion.path d="M 214 296 C 234 296 234 312 246 312" fill="none" stroke={VIOLET} strokeWidth={2.2} strokeDasharray="6 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.9, duration: 0.5, ease: "linear" }} />
      <motion.circle r={5} fill={VIOLET} initial={{ opacity: 0, cx: 214, cy: 296 }} animate={{ opacity: [0, 1, 1, 0], cx: [214, 228, 238, 246], cy: [296, 296, 312, 312] }} transition={{ delay: 3.0, duration: 0.7, times: [0, 0.35, 0.75, 1], ease: "linear" }} />
      <Fade delay={3.35}>
        <rect x={250} y={252} width={124} height={112} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={312} y={278} size={16} fill={INK2}>{L.importPath}</Lbl>
        <g data-dw-code="true"><Lbl x={312} y={316} size={16} fill={STAGE}><tspan fill={CYAN} fontWeight={600}>shop</tspan><tspan fill={INK2}>.</tspan><tspan fill={GREEN} fontWeight={700}>cart</tspan></Lbl></g>
        <Stamp x={312} y={344} delay={3.8}><Check x={312} y={344} size={16} color={GREEN} /></Stamp>
      </Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.packageChip} + {L.initFile}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={AMBER} fontWeight={700}>import</tspan><tspan fill={CYAN} fontWeight={600}> shop</tspan><tspan fill={INK2}>.</tspan><tspan fill={GREEN} fontWeight={700}>cart</tspan></Lbl></g>
        <Check x={330} y={516} size={16} color={GREEN} />
        <g data-dw-code="true"><Lbl x={195} y={554} size={16} fill={STAGE}><tspan fill={GREEN}>cart.py</tspan><tspan fill={INK2}> · </tspan><tspan fill={GREEN}>prices.py</tspan></Lbl></g>
        <Lbl x={195} y={592} size={16} fill={INK2}>{L.importPath}</Lbl>
      </MCard>
    </motion.g>
  );
}
