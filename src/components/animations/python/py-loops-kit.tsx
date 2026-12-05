"use client";

/* ============================================================
   Py-loops kit — shared glyphs for the loops scene
   (imported by py-loops-scene.tsx only).
   CodeRow · Dot · GlowBox · DrawPath · Stamp · FooterChip ·
   HandGlyph · BeadGlyph · NumBall · PrintRow · StatusRow ·
   Magnifier · Lamp · TrackStop · BreakWall · ItemCell ·
   PanelCard · ReadoutCard · DropBall · GateBall · TickValue ·
   CounterCard — plus the deterministic stepT window helpers
   the bead-walk choreography reads.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, MixedLbl } from "../shared";
import { SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK3 = "var(--ink-3)";

/* ---------- deterministic windows (stepT choreography) ---------- */

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** 0→1 across [a,b] of the step clock */
export const win = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

/* ---------- one syntax-colored code line (data-dw-code contract) ---------- */

export function CodeRow({ x, y, parts, size = 13.5 }: {
  x: number; y: number; parts: Array<[string, string]>; size?: number;
}) {
  return (
    <g data-dw-code="true">
      <Lbl x={x} y={y + 1} size={size} anchor="start" fill="var(--stage-ink)">
        {parts.map((p, i) => (<tspan key={i} fill={p[1]}>{p[0]}</tspan>))}
      </Lbl>
    </g>
  );
}

/* ---------- the execution dot ---------- */

export function Dot({ color = ACC }: { color?: string }) {
  return (
    <g>
      <circle r={11} fill={color} opacity={0.25} />
      <circle r={6.5} fill={color} className="dw-glow-python" />
      <circle r={2.2} fill="var(--card)" opacity={0.85} />
    </g>
  );
}

/* ---------- translucent block glow ---------- */

export function GlowBox({ x, y, w, h, color, tint = 0.14 }: {
  x: number; y: number; w: number; h: number; color: string; tint?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={color} opacity={tint} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={color} strokeWidth={1.3} opacity={0.55} />
    </g>
  );
}

/* ---------- self-drawing stroke (pathLength draw-on) ---------- */

export function DrawPath({ d, color, width = 2.2, dash, delay, dur = 0.7, opacity = 1 }: {
  d: string; color: string; width?: number; dash?: string; delay: number; dur?: number; opacity?: number;
}) {
  return (
    <motion.path
      d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash}
      strokeLinecap="round" opacity={opacity}
      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
      transition={{ delay, duration: dur, ease: "linear" }}
    />
  );
}

/* ---------- stamp-in wrapper (scale 1.5 → 1) ---------- */

export function Stamp({ x, y, delay, dur = 0.45, children }: {
  x: number; y: number; delay: number; dur?: number; children: React.ReactNode;
}) {
  return (
    <motion.g initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ ...EASE, delay, duration: dur }} style={{ transformOrigin: `${x}px ${y}px` }}>
      {children}
    </motion.g>
  );
}

/* ---------- pop-in verdict chip ---------- */

export function FooterChip({ x, y, label, color, delay, fontSize = 12.5 }: {
  x: number; y: number; label: string; color: string; delay: number; fontSize?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      <Chip x={x} y={y} label={label} color={color} fontSize={fontSize} h={28} />
    </motion.g>
  );
}

/* ---------- the for-hand: plate + stem + gripping fingers ---------- */

export function HandGlyph({ label }: { label: string }) {
  return (
    <g>
      <rect x={-32} y={-46} width={64} height={24} rx={7} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
      <Lbl x={0} y={-33} size={12} weight={700} anchor="middle" fill={VIOLET}>{label}</Lbl>
      <line x1={0} y1={-22} x2={0} y2={-4} stroke={VIOLET} strokeWidth={2} />
      <path d="M -16 0 C -10 12 10 12 16 0" fill="none" stroke={VIOLET} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

/* ---------- one bead on the wire (idle · visited · active) ---------- */

export function BeadGlyph({ word, state }: { word: string; state: "idle" | "visited" | "active" }) {
  const r = state === "active" ? 34 : 26;
  const ring = state === "active" ? ACC : state === "visited" ? GREEN : INK3;
  return (
    <g>
      <circle r={r} fill={state === "active" ? ACC : "var(--card)"} opacity={state === "active" ? 0.16 : 1} />
      <circle r={r} fill="none" stroke={ring} strokeWidth={state === "active" ? 2.4 : 1.7}
        strokeDasharray={state === "visited" ? "4 3" : undefined}
        className={state === "active" ? "dw-glow-python" : undefined} />
      <Lbl x={0} y={1} size={14} weight={state === "active" ? 800 : 600} anchor="middle"
        fill={state === "active" ? ACC : "var(--ink-2)"}>{word}</Lbl>
    </g>
  );
}

/* ---------- one range(5) number ball ---------- */

export function NumBall({ n, color }: { n: number; color: string }) {
  return (
    <g>
      <circle r={16} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <Lbl x={0} y={1} size={14} weight={800} anchor="middle" fill={color}>{`${n}`}</Lbl>
    </g>
  );
}

/* ---------- console row: print(word) typing in three chunks ---------- */

export function PrintRow({ x, y, word, ops }: {
  x: number; y: number; word: string; ops: [number, number, number];
}) {
  return (
    <text x={x} y={y} className="svg-lbl" fontSize={12.5} textAnchor="middle" dominantBaseline="middle"
      fill="var(--stage-ink)" data-dw-code="true">
      <tspan fill={GREEN} opacity={ops[0]}>print(</tspan>
      <tspan fill={VIOLET} opacity={ops[1]}>{word}</tspan>
      <tspan fill={GREEN} opacity={ops[2]}>)</tspan>
    </text>
  );
}

/* ---------- output lane row: code letter left, prose status right ---------- */

export function StatusRow({ y, lx, rx, letter, status, statusFill, dim = false, delay }: {
  y: number; lx: number; rx: number; letter: string; status: string; statusFill: string; dim?: boolean; delay: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, ...EASE }}>
      <text x={lx} y={y} className="svg-lbl" fontSize={12.5} textAnchor="start" dominantBaseline="middle"
        fill={dim ? INK3 : "var(--ink-2)"} data-dw-code="true">{letter}</text>
      <MixedLbl x={rx} y={y} size={12} fill={statusFill} anchor="end" phys="end" text={status} />
    </motion.g>
  );
}

/* ---------- the hunting magnifier ---------- */

export function Magnifier() {
  return (
    <g>
      <circle r={26} fill={ACC} opacity={0.08} />
      <circle r={26} fill="none" stroke={ACC} strokeWidth={2.2} />
      <line x1={18} y1={18} x2={32} y2={32} stroke={ACC} strokeWidth={2.6} strokeLinecap="round" />
    </g>
  );
}

/* ---------- the while lamp (green state swaps to danger in-scene) ---------- */

export function Lamp({ x, y, r = 24, color }: { x: number; y: number; r?: number; color: string }) {
  return (
    <g>
      <line x1={x} y1={y - r - 2} x2={x} y2={y - r - 18} stroke={color} strokeWidth={2} />
      <circle cx={x} cy={y} r={r} fill="var(--card)" stroke={color} strokeWidth={2.2} />
      <circle cx={x} cy={y} r={11} fill={color} opacity={0.8} />
    </g>
  );
}

/* ---------- one lever-track stop (plain · amber continue · dim never) ---------- */

export function TrackStop({ x, y, letter, kind = "plain" }: {
  x: number; y: number; letter: string; kind?: "plain" | "amber" | "dim";
}) {
  const dim = kind === "dim";
  return (
    <g opacity={dim ? 0.55 : 1}>
      <circle cx={x} cy={y} r={20} fill={kind === "amber" ? AMBER : "var(--card)"} opacity={kind === "amber" ? 0.15 : 1} />
      <circle cx={x} cy={y} r={20} fill="none" stroke={dim ? INK3 : kind === "amber" ? AMBER : INK3}
        strokeWidth={1.8} strokeDasharray={dim ? "4 4" : undefined} />
      <Lbl x={x} y={y + 1} size={13} weight={700} anchor="middle" fill={dim ? INK3 : "var(--ink-2)"}>{letter}</Lbl>
    </g>
  );
}

/* ---------- the break wall ---------- */

export function BreakWall({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={24} height={72} rx={4} fill="var(--panel)" stroke={DANGER} strokeWidth={2.2} />
      {[18, 34, 50].map((dy) => (
        <line key={dy} x1={x + 4} y1={y + dy} x2={x + 20} y2={y + dy} stroke={DANGER} strokeWidth={1.6} />
      ))}
    </g>
  );
}

/* ---------- one inspected item cell (loop-else hunt) ---------- */

export function ItemCell({ x, y, w, h, word }: {
  x: number; y: number; w: number; h: number; word: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <Lbl x={x + w / 2} y={y + 26} size={12.5} anchor="middle" fill="var(--ink-2)">{word}</Lbl>
    </g>
  );
}

/* ---------- output panel card with its fixed header lane ---------- */

export function PanelCard({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={x + 16} y={y + 18} size={12} anchor="start" fill="var(--ink-2)">output</Lbl>
    </g>
  );
}

/* ---------- S0 current-item readout (green binding flash on grip) ---------- */

export function ReadoutCard({ x, y, header, value, flash }: {
  x: number; y: number; header: string; value: string; flash: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={140} height={80} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
      <Lbl x={x + 70} y={y + 24} size={12} fill="var(--ink-2)">{header}</Lbl>
      <Lbl x={x + 70} y={y + 54} size={15} weight={800} anchor="middle" fill={ACC}>{value}</Lbl>
      <rect x={x - 2} y={y - 2} width={144} height={84} rx={12} fill="none" stroke={GREEN} strokeWidth={2} opacity={flash} />
    </g>
  );
}

/* ---------- S1 faucet drip: fall onto the rail, bounce, roll to socket ---------- */

export function DropBall({ n, sx, delay }: { n: number; sx: number; delay: number }) {
  return (
    <motion.g
      initial={{ opacity: 0, x: 396, y: 264 }}
      animate={{ opacity: 1, x: [396, 396, sx], y: [264, 308, 300, 308] }}
      transition={{
        delay, duration: 0.85, ease: "linear",
        x: { times: [0, 0.44, 1] }, y: { times: [0, 0.32, 0.44, 0.58] },
        opacity: { delay, duration: 0.12 },
      }}
    >
      <NumBall n={n} color={CYAN} />
    </motion.g>
  );
}

/* ---------- S1 the excluded bound: rolls to the gate, bounces back, fades ---------- */

export function GateBall() {
  return (
    <motion.g
      initial={{ opacity: 0, x: 396, y: 264 }}
      animate={{ opacity: [0, 1, 1, 1, 0], x: [396, 396, 740, 716, 722], y: [264, 308, 308, 308, 308] }}
      transition={{
        delay: 2.95, duration: 1.05, ease: "linear",
        x: { times: [0, 0.1, 0.55, 0.78, 1] }, y: { times: [0, 0.18, 1] },
        opacity: { delay: 2.95, duration: 1.05, times: [0, 0.08, 0.6, 0.82, 1] },
      }}
    >
      <NumBall n={5} color={DANGER} />
    </motion.g>
  );
}

/* ---------- S2 counter tick value (one shared timeline via times) ---------- */

export function TickValue({ x, y, value, color, keys, times, dur }: {
  x: number; y: number; value: string; color: string; keys: number[]; times: number[]; dur: number;
}) {
  return (
    <motion.g initial={{ opacity: keys[0] }} animate={{ opacity: keys }}
      transition={{ duration: dur, times, ease: "linear" }}>
      <Lbl x={x} y={y} size={20} weight={800} anchor="middle" fill={color}>{value}</Lbl>
    </motion.g>
  );
}

/* ---------- S2 the count card: 3 → 2 → 1 → 0 on one clock ---------- */

export function CounterCard({ x, y, dur }: { x: number; y: number; dur: number }) {
  return (
    <g>
      <rect x={x} y={y} width={136} height={88} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
      <Lbl x={x + 68} y={y + 24} size={12} fill="var(--ink-2)">count</Lbl>
      <TickValue x={x + 68} y={y + 64} value="3" color={VIOLET} keys={[1, 1, 0, 0]} times={[0, 0.52, 0.54, 1]} dur={dur} />
      <TickValue x={x + 68} y={y + 64} value="2" color={VIOLET} keys={[0, 0, 1, 0]} times={[0, 0.52, 0.54, 1]} dur={dur} />
      <TickValue x={x + 68} y={y + 64} value="1" color={VIOLET} keys={[0, 0, 1, 0]} times={[0, 0.69, 0.71, 1]} dur={dur} />
      <TickValue x={x + 68} y={y + 64} value="0" color={DANGER} keys={[0, 0, 1]} times={[0, 0.86, 0.88]} dur={dur} />
    </g>
  );
}

/* a straight wire/track from x0 to x1 that stops at each disc [cx, r]
   it threads, so the wire never runs through the disc's label */
export function gapSegs(x0: number, x1: number, holes: Array<[number, number]>): Array<[number, number]> {
  const segs: Array<[number, number]> = [];
  let from = x0;
  for (const [c, r] of [...holes].sort((p, q) => p[0] - q[0])) {
    if (c - r > from) segs.push([from, c - r]);
    from = Math.max(from, c + r);
  }
  if (x1 > from) segs.push([from, x1]);
  return segs;
}
