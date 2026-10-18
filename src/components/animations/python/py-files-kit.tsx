"use client";

/* ============================================================
   Py-files scene kit — shared glyphs & choreography helpers for
   the FILES guided scene. Imported by py-files-scene.tsx ONLY
   (the ≤390-line ratchet split). Static geometry + dumb motion
   wrappers live here; all step choreography lives in the scene.
   No trig anywhere in this scene → no q2 sites needed (motion
   waves are modulo/abs triangle arithmetic, ULP-stable).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check } from "../shared";
import { CodeTspan } from "../scene-text";
import { SCENE_EASE as EASE } from "../motion";

/* ---------- palette tokens (CSS vars only) ---------- */
export const ACC = "var(--mod-python)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const DANGER = "var(--danger)";

/* ---------- deterministic stepT math ---------- */
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** normalized progress inside the [a, b] window of u (0 before, 1 after) */
export const win = (u: number, a: number, b: number) => clamp01((u - a) / (b - a));
/** triangle wave −1..1 of v (modulo/abs — no trig, hydration-stable) */
export function tri(v: number): number {
  const p = ((v % 2) + 2) % 2;
  return p < 1 ? 2 * p - 1 : 1 - 2 * (p - 1);
}

/* ---------- motion wrappers (scene owns all timings) ---------- */

/** scale/opacity stamp-pop — tags, chips, verdict marks */
export function Pop({ x, y, delay = 0, children }: { x: number; y: number; delay?: number; children: React.ReactNode }) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.75 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, ...EASE }}
      style={{ transformOrigin: `${x}px ${y}px` }}
    >
      {children}
    </motion.g>
  );
}

/** fade/lift entrance */
export function Fade({ delay = 0, y = 10, children }: { delay?: number; y?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      {children}
    </motion.g>
  );
}

/** the packets pattern: a glyph riding a waypoint route, linear ease,
 * opacity windowed to vanish at the far end (scene owns the timings) */
export function Flyer({ delay, dur, times, xs, ys, children }: { delay: number; dur: number; times: number[]; xs: number[]; ys: number[]; children: React.ReactNode }) {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0], x: xs, y: ys }}
      transition={{ delay, duration: dur, times, ease: "linear", opacity: { delay, duration: dur, times: [0, 0.12, 0.85, 1] } }}
    >
      {children}
    </motion.g>
  );
}

/** verdict stamp: Check inside a Pop */
export function PopCheck({ x, y, delay, size = 16, color }: { x: number; y: number; delay: number; size?: number; color: string }) {
  return (
    <Pop x={x} y={y} delay={delay}>
      <Check x={x} y={y} size={size} color={color} />
    </Pop>
  );
}

/* ---------- furniture glyphs ---------- */

/** document glyph — folded corner + optional content rules */
export function FileGlyph({ x, y, scale = 1, hot = false, lines = true }: { x: number; y: number; scale?: number; hot?: boolean; lines?: boolean }) {
  const stroke = hot ? ACC : "var(--ink-3)";
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M -40 -50 L 12 -50 L 40 -22 L 40 50 L -40 50 Z" fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.12 : 1} />
      <path d="M -40 -50 L 12 -50 L 40 -22 L 40 50 L -40 50 Z" fill="none" stroke={stroke} strokeWidth={2} />
      <path d="M 12 -50 L 12 -22 L 40 -22" fill="none" stroke={stroke} strokeWidth={1.6} />
      {lines
        ? [0, 1, 2].map((i) => (
            <line key={i} x1={-26} y1={-12 + i * 18} x2={26} y2={-12 + i * 18} stroke={hot ? ACC : "var(--hairline)"} strokeWidth={2.2} opacity={0.8} />
          ))
        : null}
    </g>
  );
}

/** the key card (centered at 0,0 — the caller positions/flies it) */
export function KeyCard() {
  return (
    <g>
      <rect x={-20} y={-12} width={40} height={24} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={2} className="dw-glow-python" />
      <circle cx={-9} cy={0} r={4.5} fill="none" stroke={ACC} strokeWidth={1.8} />
      <line x1={-4.5} y1={0} x2={12} y2={0} stroke={ACC} strokeWidth={1.8} strokeLinecap="round" />
      <line x1={8} y1={0} x2={8} y2={4.5} stroke={ACC} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

/** door glyph — frame + leaf; leafScale 1 = shut, 0.12 = open (hinge left) */
export function DoorGlyph({ x, y, color, leafScale = 1 }: { x: number; y: number; color: string; leafScale?: number }) {
  const hingeX = x - 24;
  return (
    <g>
      <rect x={x - 28} y={y - 48} width={56} height={96} rx={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={2} />
      <motion.g animate={{ scaleX: leafScale }} transition={{ duration: 0 }} style={{ transformOrigin: `${hingeX}px ${y}px` }}>
        <rect x={x - 24} y={y - 44} width={48} height={88} rx={4} fill="var(--panel)" stroke={color} strokeWidth={2} />
        <circle cx={x + 16} cy={y} r={2.6} fill={color} />
      </motion.g>
    </g>
  );
}

/** disk platter — rings + hub (the scene spins the sector marks) */
export function PlatterGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={58} fill="var(--card)" stroke={AMBER} strokeWidth={2.4} />
      <circle cx={x} cy={y} r={40} fill="none" stroke={AMBER} strokeWidth={1.2} strokeDasharray="5 6" opacity={0.6} />
      <circle cx={x} cy={y} r={10} fill="none" stroke={AMBER} strokeWidth={2} />
    </g>
  );
}

/** cup glyph — trapezoid outline centered (x, y); the scene animates the fill */
export function CupGlyph({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M ${x - 32} ${y - 31} L ${x + 32} ${y - 31} L ${x + 24} ${y + 31} L ${x - 24} ${y + 31} Z`}
      fill="none"
      stroke="var(--ink-3)"
      strokeWidth={2}
    />
  );
}

/** byte tile — hex literal cell (terminology); the caller flies it */
export function ByteTile({ hex, color }: { hex: string; color: string }) {
  return (
    <g>
      <rect x={-15} y={-12} width={30} height={24} rx={5} fill="var(--card)" stroke={color} strokeWidth={1.5} />
      <Lbl x={0} y={0.5} size={12} weight={700} anchor="middle" fill={color}>
        {hex}
      </Lbl>
    </g>
  );
}

/** one stacked line chip inside the readlines rack */
export function RackChip({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x - 58} y={y - 9.5} width={116} height={19} rx={5} fill="var(--panel)" stroke={AMBER} strokeWidth={1.4} />
      <Lbl x={x} y={y + 0.5} size={12} anchor="middle" fill="var(--ink-2)">
        {label}
      </Lbl>
    </g>
  );
}

/** encoding gate — two posts + lintel + its name chip above */
export function Gate({ y, label, color }: { y: number; label: string; color: string }) {
  return (
    <g>
      <rect x={372} y={y - 30} width={8} height={70} rx={3} fill="var(--card)" stroke={color} strokeWidth={2} />
      <rect x={412} y={y - 30} width={8} height={70} rx={3} fill="var(--card)" stroke={color} strokeWidth={2} />
      <rect x={372} y={y - 40} width={48} height={12} rx={4} fill="var(--card)" stroke={color} strokeWidth={2} />
      <Chip x={400} y={y - 62} label={label} color={color} fontSize={12} h={26} />
    </g>
  );
}

/* ---------- code + route + composite beat helpers ---------- */

/** polyline path d from waypoints */
export function pathD(pts: Array<[number, number]>): string {
  return `M ${pts[0][0]} ${pts[0][1]}` + pts.slice(1).map((p) => ` L ${p[0]} ${p[1]}`).join("");
}

/** LTR code row (data-dw-code contract, Q3.5) — anchor start */
export function CodeRow({ x, y, size = 13.5, children }: { x: number; y: number; size?: number; children: React.ReactNode }) {
  return (
    <text x={x} y={y} className="svg-lbl" fontSize={size} textAnchor="start" dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
      {children}
    </text>
  );
}

/** S5 byte-tile march: emerges at (x0,y0), threads the gate, lands at
 * (landX,landY); rest=true keeps the landed tile visible (the scramble pile) */
export function TileFlight({ hex, color, delay, x0, y0, landX, landY, rot = 0, rest = false }: { hex: string; color: string; delay: number; x0: number; y0: number; landX: number; landY: number; rot?: number; rest?: boolean }) {
  return (
    <motion.g
      initial={{ opacity: 0, x: x0, y: y0 }}
      animate={{ opacity: rest ? [0, 1, 1, 0.9] : [0, 1, 1, 0], x: [x0, x0 + 50, x0 + 130, landX], y: [y0, y0, y0 - 6, landY], rotate: [0, 0, rot / 2, rot] }}
      transition={{ delay, duration: 0.6, times: [0, 0.3, 0.6, 1], ease: "linear", opacity: { delay, duration: 0.6, times: [0, 0.12, 0.82, 1] } }}
    >
      <ByteTile hex={hex} color={color} />
    </motion.g>
  );
}

/** a Python repr result row (code contract): → prefix + LTR island */
export function ResultRow({ x, y, delay, color, text }: { x: number; y: number; delay: number; color: string; text: string }) {
  return (
    <Fade delay={delay} y={8}>
      <text x={x} y={y} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
        <tspan fill="var(--ink-3)">→ </tspan>
        <CodeTspan text={text} fill={color} />
      </text>
    </Fade>
  );
}
