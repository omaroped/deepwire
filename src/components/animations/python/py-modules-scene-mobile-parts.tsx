"use client";
/* py-modules MOBILE scene — PARTS module (the W6-P6.1 barrel
   pattern): the phone-local glyph primitives shared by the compact
   390x230 bounded-fit steps (py-modules-scene-mobile.tsx +
   py-modules-scene-mobile-steps.tsx). PHONE-FIT: the 390x680 step
   bodies (StepFromImport / StepPackages) and the 680-only chrome
   (Hint / MCard / MVars / MFolder / arrowHead) retired with the last
   680 step; every step now rides the compact grid. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { EASE as CURVE } from "../motion";

const ACC = "var(--mod-python)";
const DANGER = "var(--danger)";

export function Stamp({ x, y, delay, from = 0.5, children }: { x: number; y: number; delay: number; from?: number; children: React.ReactNode }) {
  return <motion.g initial={{ opacity: 0, scale: from }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, duration: 0.25, ease: CURVE.standard }} style={{ transformOrigin: `${x}px ${y}px` }}>{children}</motion.g>;
}
export function Flight({ xs, ys, times, delay, dur, hold = false, children }: { xs: number[]; ys: number[]; times: number[]; delay: number; dur: number; hold?: boolean; children: React.ReactNode }) {
  return <motion.g initial={{ opacity: 0, x: xs[0], y: ys[0] }} animate={{ opacity: hold ? [0, 1, 1] : [0, 1, 1, 0], x: xs, y: ys }} transition={{ delay, duration: dur, times, ease: "linear", opacity: { delay, duration: dur, times: hold ? [0, 0.1, 1] : [0, 0.08, 0.85, 1] } }}>{children}</motion.g>;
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

export function MDoor({ x, y, w, h, danger = false }: { x: number; y: number; w: number; h: number; danger?: boolean }) {
  return <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--panel)" stroke={danger ? DANGER : "var(--ink-3)"} strokeWidth={2} strokeDasharray={danger ? "7 6" : undefined} />;
}

export function MFlap({ x, y, w, h, dashed = false }: { x: number; y: number; w: number; h: number; dashed?: boolean }) {
  return <g>
    <rect x={x} y={y} width={w} height={h} rx={9} fill="var(--card)" stroke={dashed ? DANGER : "var(--ink-3)"} strokeWidth={2.2} strokeDasharray={dashed ? "7 6" : undefined} />
    <circle cx={x + w - 24} cy={y + h / 2} r={4.5} fill={dashed ? DANGER : "var(--ink-3)"} />
  </g>;
}

