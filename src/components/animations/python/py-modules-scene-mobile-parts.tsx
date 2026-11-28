"use client";
/* py-modules MOBILE scene — PARTS module (the ≤400-line split,
   ORDERS 12:26, the W6-P6.1 barrel pattern). The shared phone
   primitives plus steps 3 and 5 live here verbatim; the mobile scene
   file imports them back. Step 4 (StepMainGuard) STAYS in
   py-modules-scene-mobile.tsx — the R7 flap law pins its
   `<motion.g initial={{ scaleX: 1 … MFlap` match to that file's
   source. Same 390×680 truth, same clocks, zero copied data. One
   importer: py-modules-scene-mobile.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check } from "../shared";
import type { PyModulesLabels } from "./py-modules-labels";
import { PY_MODULES_SCENE_X1 } from "./py-modules-scene-texts";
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

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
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

export function Fade({ delay, dx = 0, dy = 0, children }: { delay: number; dx?: number; dy?: number; children: React.ReactNode }) {
  return <motion.g initial={{ opacity: 0, x: dx, y: dy }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay, duration: 0.4, ease: CURVE.standard }}>{children}</motion.g>;
}

export function Stamp({ x, y, delay, from = 0.5, children }: { x: number; y: number; delay: number; from?: number; children: React.ReactNode }) {
  return <motion.g initial={{ opacity: 0, scale: from }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, duration: 0.25, ease: CURVE.standard }} style={{ transformOrigin: `${x}px ${y}px` }}>{children}</motion.g>;
}

export function Flight({ xs, ys, times, delay, dur, hold = false, children }: { xs: number[]; ys: number[]; times: number[]; delay: number; dur: number; hold?: boolean; children: React.ReactNode }) {
  return <motion.g initial={{ opacity: 0, x: xs[0], y: ys[0] }} animate={{ opacity: hold ? [0, 1, 1] : [0, 1, 1, 0], x: xs, y: ys }} transition={{ delay, duration: dur, times, ease: "linear", opacity: { delay, duration: dur, times: hold ? [0, 0.1, 1] : [0, 0.08, 0.85, 1] } }}>{children}</motion.g>;
}

export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = ((angleDeg - 152) * Math.PI) / 180, b2 = ((angleDeg + 152) * Math.PI) / 180;
  const p = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

/* phone-local glyphs (the desktop kit renders 12.5–13 u — under floor) */

export function FileGlyph({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const f = 24;
  return <g>
    <path d={`M ${x} ${y} L ${x + w - f} ${y} L ${x + w} ${y + f} L ${x + w} ${y + h} L ${x} ${y + h} Z`} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={2} />
    <path d={`M ${x + w - f} ${y} L ${x + w - f} ${y + f} L ${x + w} ${y + f}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
    {[0, 1, 2].map((i) => <line key={i} x1={x + 12} y1={y + h / 2 - 18 + i * 18} x2={x + w - 12} y2={y + h / 2 - 18 + i * 18} stroke="var(--hairline)" strokeWidth={2} opacity={0.8} />)}
  </g>;
}

export function MCrate({ x, y, w, h, label, slot }: { x: number; y: number; w: number; h: number; label: string; slot?: "left" | "right" }) {
  return <g>
    <rect x={x} y={y} width={w} height={h} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
    <rect x={x + w / 2 - 64} y={y - 14} width={128} height={28} rx={9} fill={ACC} />
    <Lbl x={x + w / 2} y={y + 0.5} size={16} weight={800} fill="var(--card)">{label}</Lbl>
    {slot ? <rect x={slot === "left" ? x - 7 : x + w - 7} y={y + h / 2 - 16} width={14} height={32} rx={5} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} /> : null}
  </g>;
}

export function MRow({ x, y, w, h = 24, label, color, opacity = 1, card = false }: { x: number; y: number; w: number; h?: number; label: string; color: string; opacity?: number; card?: boolean }) {
  return <g opacity={opacity}>
    <rect x={x} y={y - h / 2} width={w} height={h} rx={8} fill={card ? "var(--card)" : "var(--panel)"} stroke={color} strokeWidth={1.5} />
    <Lbl x={x + w / 2} y={y + 0.5} size={16} weight={600} fill={color}>{label}</Lbl>
  </g>;
}

/* the D15 §8 vars table, phone-local: the title caption, then one row per
   binding (the fresh green edge rides the row the step just wrote). The
   NAME and the VALUE share ONE baseline — the census reads a row by its
   baseline (name left, value right); a two-baseline row reads as two bands */
export function MVars({ x, y, w, title, rows }: { x: number; y: number; w: number; title: string; rows: Array<{ name: string; value: string }> }) {
  return (
    <g data-dw-vars="true">
      <rect x={x} y={y} width={w} height={58 + (rows.length - 1) * 26} rx={10} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1} />
      <Lbl x={x + w / 2} y={y + 14} size={16} weight={700} fill={INK2}>{title}</Lbl>
      {rows.map((r, i) => (
        <g key={r.name}>
          {i === 0 ? <rect x={x + 4} y={y + 28} width={3} height={20} rx={1.5} fill={GREEN} /> : null}
          <Lbl x={x + 12} y={y + 38 + i * 26} size={16} weight={600} anchor="start" fill={STAGE}>{r.name}</Lbl>
          <Lbl x={x + w - 10} y={y + 38 + i * 26} size={16} weight={600} anchor="end" fill={i === 0 ? GREEN : INK2}>{r.value}</Lbl>
        </g>
      ))}
    </g>
  );
}

export function MDoor({ x, y, w, h, danger = false }: { x: number; y: number; w: number; h: number; danger?: boolean }) {
  return <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--panel)" stroke={danger ? DANGER : "var(--ink-3)"} strokeWidth={2} strokeDasharray={danger ? "7 6" : undefined} />;
}

export function MFlap({ x, y, w, h, dashed = false }: { x: number; y: number; w: number; h: number; dashed?: boolean }) {
  return <g>
    <rect x={x} y={y} width={w} height={h} rx={9} fill="var(--card)" stroke={dashed ? DANGER : "var(--ink-3)"} strokeWidth={2.2} strokeDasharray={dashed ? "7 6" : undefined} />
    <circle cx={x + w - 24} cy={y + h / 2} r={4.5} fill={dashed ? DANGER : "var(--ink-3)"} />
  </g>;
}

export function MFolder({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <g>
    <path d={`M ${x} ${y + 32} L ${x} ${y} L ${x + w - 36} ${y} L ${x + w - 16} ${y + 32} Z`} fill="var(--panel)" stroke={ACC} strokeWidth={2.2} />
    <rect x={x} y={y + 32} width={w} height={h - 32} rx={10} fill="var(--panel)" stroke={ACC} strokeWidth={2.4} />
  </g>;
}

/* ---------- step 3: from … import … as (stepT-driven) ---------- */
const ROUTE: Array<[number, number]> = [[109, 266], [252, 266], [300, 292]];

export function StepFromImport({ labels: L, stepT }: { labels: PyModulesLabels; stepT: number }) {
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

/* ---------- step 5: packages gather modules ---------- */
export function StepPackages({ labels: L }: { labels: PyModulesLabels }) {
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
      <Fade delay={0.5}><MVars x={244} y={180} w={128} title={L.varsTitle} rows={[{ name: "shop", value: "package" }]} /></Fade>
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
