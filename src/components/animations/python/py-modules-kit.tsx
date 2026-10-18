"use client";

/* ============================================================
   Py-modules scene kit — shared glyphs & choreography helpers
   for the MODULES guided scene. Imported by py-modules-scene.tsx
   ONLY (the ≤390-line ratchet split). Static geometry + dumb
   motion wrappers live here; all step choreography lives in
   the scene file.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { SCENE_EASE as EASE } from "../motion";

/* ---------- deterministic math ---------- */
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** progress window: 0 before a, 1 after b, linear between */
export const win = (a: number, b: number, u: number) => clamp01((u - a) / (b - a));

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

/** code row — data-dw-code contract (Q3.5 LTR exemption); Arabic
 *  fragments ride inside CodeTspan LTR islands supplied by the caller */
export function CodeRow({
  x,
  y,
  size = 13,
  anchor = "start",
  fill = "var(--stage-ink)",
  children,
}: {
  x: number;
  y: number;
  size?: number;
  anchor?: "start" | "middle" | "end";
  fill?: string;
  children: React.ReactNode;
}) {
  return (
    <text x={x} y={y} className="svg-lbl" fontSize={size} fontWeight={500} textAnchor={anchor} dominantBaseline="middle" fill={fill} data-dw-code="true">
      {children}
    </text>
  );
}

/* ---------- arrowhead (trig → q2 quantizer) ---------- */

const q2 = (v: number) => Math.round(v * 100) / 100;

export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = ((angleDeg - 152) * Math.PI) / 180;
  const b2 = ((angleDeg + 152) * Math.PI) / 180;
  const p = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

/* ---------- the mytools.py document ---------- */

export function FileDoc({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const fold = 34;
  return (
    <g>
      <path
        d={`M ${x} ${y} L ${x + w - fold} ${y} L ${x + w} ${y + fold} L ${x + w} ${y + h} L ${x} ${y + h} Z`}
        fill="var(--card)"
        stroke="var(--ink-3)"
        strokeWidth={2}
      />
      <path d={`M ${x + w - fold} ${y} L ${x + w - fold} ${y + fold} L ${x + w} ${y + fold}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={x + 20} y1={y + h / 2 - 22 + i * 22} x2={x + w - 20} y2={y + h / 2 - 22 + i * 22} stroke="var(--hairline)" strokeWidth={2.2} opacity={0.8} />
      ))}
    </g>
  );
}

/* ---------- the module crate (plate label + optional tool slot) ---------- */

export function Crate({
  x,
  y,
  w,
  h,
  label,
  slot,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  slot?: "left" | "right";
}) {
  const cy = y + h / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
      <line x1={x + 16} y1={y + 16} x2={x + w - 16} y2={y + h - 16} stroke="var(--hairline)" strokeWidth={1.3} opacity={0.65} />
      <line x1={x + w - 16} y1={y + 16} x2={x + 16} y2={y + h - 16} stroke="var(--hairline)" strokeWidth={1.3} opacity={0.65} />
      <rect x={x + w / 2 - 60} y={y - 14} width={120} height={28} rx={9} fill={ACC} />
      <Lbl x={x + w / 2} y={y + 0.5} size={13} weight={800} fill="var(--card)">
        {label}
      </Lbl>
      {slot ? (
        <rect x={slot === "left" ? x - 6 : x + w - 6} y={cy - 15} width={12} height={30} rx={4} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} />
      ) : null}
    </g>
  );
}

/** one tool row on a crate's face (y = row center) */
export function CrateRow({ x, y, w, label, color, opacity = 1 }: { x: number; y: number; w: number; label: string; color: string; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y - 16} width={w} height={32} rx={8} fill="var(--panel)" stroke={color} strokeWidth={1.5} />
      <Lbl x={x + w / 2} y={y + 0.5} size={12.5} weight={600} fill={color}>
        {label}
      </Lbl>
    </g>
  );
}

/* ---------- the __main__ doors ---------- */

export function DoorFrame({ x, y, w, h, danger = false }: { x: number; y: number; w: number; h: number; danger?: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={12}
      fill="var(--panel)"
      stroke={danger ? DANGER : "var(--ink-3)"}
      strokeWidth={2}
      strokeDasharray={danger ? "7 6" : undefined}
    />
  );
}

export function DoorFlap({ x, y, w, h, dashed = false }: { x: number; y: number; w: number; h: number; dashed?: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={9}
        fill="var(--card)"
        stroke={dashed ? DANGER : "var(--ink-3)"}
        strokeWidth={2.2}
        strokeDasharray={dashed ? "7 6" : undefined}
      />
      <circle cx={x + w - 26} cy={y + h / 2} r={4.5} fill={dashed ? DANGER : "var(--ink-3)"} />
    </g>
  );
}

/* ---------- the package folder ---------- */

export function FolderBack({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const tabW = 230;
  return (
    <g>
      <path d={`M ${x} ${y + 32} L ${x} ${y} L ${x + tabW - 20} ${y} L ${x + tabW} ${y + 32} Z`} fill="var(--panel)" stroke={ACC} strokeWidth={2.2} />
      <rect x={x} y={y + 32} width={w} height={h - 32} rx={10} fill="var(--panel)" stroke={ACC} strokeWidth={2.4} />
    </g>
  );
}

export function FolderFlap({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />;
}
