"use client";

/* ============================================================
   Py-functions scene kit — shared glyphs & choreography helpers
   for the FUNCTIONS guided scene. Imported by py-functions-scene.tsx
   ONLY (the ≤390-line ratchet split). Static geometry + dumb motion
   wrappers live here; all step choreography lives in the scene.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { SCENE_EASE as EASE } from "../motion";

/* ---------- deterministic math ---------- */
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** trig-derived coordinates pass through q2 (ULP hydration law) */
export const q2 = (v: number) => Math.round(v * 100) / 100;

/** point at fraction u along a waypoint route (deterministic) */
export function routeAt(route: Array<[number, number]>, u: number): [number, number] {
  const t = clamp01(u) * (route.length - 1);
  const i = Math.min(route.length - 2, Math.floor(t));
  const f = t - i;
  return [route[i][0] + f * (route[i + 1][0] - route[i][0]), route[i][1] + f * (route[i + 1][1] - route[i][1])];
}

/* ---------- palette tokens (CSS vars only) ---------- */
export const ACC = "var(--mod-python)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const DANGER = "var(--danger)";

/* ---------- the greet machine ---------- */

/** the input funnel trapezoid on the machine's left wall */
export const funnelD = (x: number, y: number, w: number) =>
  `M ${x - w / 2 - 34} ${y - 18} L ${x - w / 2} ${y - 30} L ${x - w / 2} ${y + 30} L ${x - w / 2 - 34} ${y + 18} Z`;

/** the gear — spokes quantized through q2 (trig ULP hydration law) */
export function Gear({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const ca = Math.cos((a * Math.PI) / 180);
        const sa = Math.sin((a * Math.PI) / 180);
        return <line key={a} x1={q2(ca * 10)} y1={q2(sa * 10)} x2={q2(ca * 17)} y2={q2(sa * 17)} stroke="var(--ink-3)" strokeWidth={2.6} strokeLinecap="round" />;
      })}
      <circle r={9} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
    </g>
  );
}

/** the name plate (stamped by step 1, static afterwards) */
export function NamePlate({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x - 70} y={y - 15} width={140} height={30} rx={9} fill={ACC} />
      <Lbl x={x} y={y + 1} size={13.5} weight={800} anchor="middle" fill="var(--card)">
        {label}
      </Lbl>
    </g>
  );
}

/** the full idle machine (steps 2–5) */
export function Machine({ x, y, w = 340, h = 200, label }: { x: number; y: number; w?: number; h?: number; label: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={18} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
      <path d={funnelD(x, y, w)} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
      <rect x={x + w / 2 - 4} y={y - 14} width={12} height={28} rx={3} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} />
      <Gear x={x - 80} y={y} />
      <NamePlate x={x} y={y - h / 2} label={label} />
    </g>
  );
}

/* ---------- motion wrappers (scene owns all timings) ---------- */

/** scale/opacity stamp-pop — chips, verdict marks, arrowheads */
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

/* ---------- code furniture ---------- */

export function CodePanel({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--panel)" />;
}

/** code row — data-dw-code contract (Q3.5 LTR exemption); Arabic
 *  literals ride inside CodeTspan LTR islands supplied by the caller */
export function CodeText({
  x,
  y,
  children,
  size = 13.5,
  anchor = "start",
  fill = "var(--stage-ink)",
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  anchor?: "start" | "middle" | "end";
  fill?: string;
}) {
  return (
    <text x={x} y={y} className="svg-lbl" fontSize={size} textAnchor={anchor} dominantBaseline="middle" fill={fill} data-dw-code="true">
      {children}
    </text>
  );
}

/* ---------- arrowhead (trig → q2 quantizer) ---------- */

export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = ((angleDeg - 152) * Math.PI) / 180;
  const b2 = ((angleDeg + 152) * Math.PI) / 180;
  const p = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}
