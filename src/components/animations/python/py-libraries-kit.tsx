"use client";

/* ============================================================
   Py-libraries kit — shared glyphs for the libraries scene
   (imported by py-libraries-scene.tsx only).
   clamp01/routeAt (deterministic stepT route interpolation) ·
   CodeRow (pure-Latin data-dw-code rows) · Dot · DrawPath ·
   Stamp · FooterChip · CrateGlyph · CoderGlyph · StarGlyph.
   No trig anywhere — the q2 quantizer is not applicable.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip } from "../shared";
import { SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const INK3 = "var(--ink-3)";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* point at fraction u along a waypoint route (deterministic) */
export function routeAt(route: Array<[number, number]>, u: number): [number, number] {
  const t = clamp01(u) * (route.length - 1);
  const i = Math.min(route.length - 2, Math.floor(t));
  const f = t - i;
  return [route[i][0] + f * (route[i + 1][0] - route[i][0]), route[i][1] + f * (route[i + 1][1] - route[i][1])];
}

/* ---------- one pure-Latin code line (data-dw-code contract) ---------- */

export function CodeRow({ x, y, parts, size = 13 }: {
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

/* ---------- the execution / download dot ---------- */

export function Dot({ color = ACC }: { color?: string }) {
  return (
    <g>
      <circle r={11} fill={color} opacity={0.25} />
      <circle r={6.5} fill={color} className="dw-glow-python" />
      <circle r={2.2} fill="var(--card)" opacity={0.85} />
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

export function FooterChip({ x, y, label, color, delay, fontSize = 12.5, w }: {
  x: number; y: number; label: string; color: string; delay: number; fontSize?: number; w?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      <Chip x={x} y={y} label={label} color={color} fontSize={fontSize} h={28} w={w} />
    </motion.g>
  );
}

/* ---------- one standard-library crate ---------- */

export function CrateGlyph({ x, y, name, color }: { x: number; y: number; name: string; color: string }) {
  return (
    <g>
      <rect x={x - 85} y={y - 28} width={170} height={56} rx={10} fill="var(--panel)" stroke={color} strokeWidth={1.8} />
      <rect x={x - 85} y={y - 28} width={170} height={10} rx={5} fill={color} opacity={0.35} />
      <Lbl x={x} y={y + 4} size={13.5} weight={700} anchor="middle" fill={color}>{name}</Lbl>
    </g>
  );
}

/* ---------- the lone coder (head + shoulders) ---------- */

export function CoderGlyph() {
  return (
    <g>
      <circle cx={0} cy={-12} r={7} fill="var(--card)" stroke={INK3} strokeWidth={1.8} />
      <path d="M -15 10 Q 0 -6 15 10" fill="none" stroke={INK3} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

/* ---------- a library star (constellation node) ---------- */

export function StarGlyph({ color = ACC }: { color?: string }) {
  return (
    <g>
      <circle r={15} fill="none" stroke={color} strokeWidth={1} opacity={0.4} />
      <path d="M 0 -10 L 2.4 -2.4 L 10 0 L 2.4 2.4 L 0 10 L -2.4 2.4 L -10 0 L -2.4 -2.4 Z" fill={color} opacity={0.9} />
    </g>
  );
}
