"use client";

/* ============================================================
   Py-lists scene kit — shared glyphs & choreography helpers for
   the LISTS guided scene. Imported by py-lists-scene.tsx ONLY
   (the ≤390-line ratchet split). Static geometry + dumb motion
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

/* ---------- palette tokens (CSS vars only) ---------- */
export const ACC = "var(--mod-python)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const DANGER = "var(--danger)";

/* ---------- shelf cells ---------- */

export function Cell({
  x,
  y,
  w = 86,
  h = 56,
  label,
  hot = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label?: string;
  hot?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.14 : 1} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={hot ? ACC : "var(--ink-3)"} strokeWidth={hot ? 2.4 : 1.8} />
      {label ? (
        <Lbl x={x + w / 2} y={y + h / 2 + 1} size={14} weight={hot ? 800 : 600} fill={hot ? ACC : "var(--ink-2)"}>
          {label}
        </Lbl>
      ) : null}
    </g>
  );
}

/** dashed copy cell — the slice ghost */
export function GhostCell({ x, y, w = 86, h = 56, label }: { x: number; y: number; w?: number; h?: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" opacity={0.9} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="5 4" />
      <Lbl x={x + w / 2} y={y + h / 2 + 1} size={14} weight={600} fill="var(--ink-2)">
        {label}
      </Lbl>
    </g>
  );
}

/** empty dock slot (append dock / result slots) */
export function SlotCell({ x, y, w = 86, h = 56 }: { x: number; y: number; w?: number; h?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 4" opacity={0.6} />;
}

/** shelf rail */
export function Rail({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return <line x1={x1} y1={y} x2={x2} y2={y} stroke="var(--ink-3)" strokeWidth={3} strokeLinecap="round" />;
}

/** index tag (12.5px — ≥12px law) */
export function Tag({
  x,
  y,
  children,
  color = "var(--ink-3)",
  weight = 700,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  color?: string;
  weight?: number;
}) {
  return (
    <Lbl x={x} y={y} size={12.5} weight={weight} anchor="middle" fill={color}>
      {children}
    </Lbl>
  );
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

/** a row of index tags stamping in left-to-right (0.25s stagger law) */
export function StampRow({
  xs,
  y,
  values,
  delay = 0,
  step = 0.25,
  color = "var(--ink-3)",
}: {
  xs: number[];
  y: number;
  values?: number[];
  delay?: number;
  step?: number;
  color?: string;
}) {
  return (
    <>
      {xs.map((x, i) => (
        <Pop key={i} x={x} y={y} delay={delay + i * step}>
          <Tag x={x} y={y} color={color}>
            {values ? values[i] : i}
          </Tag>
        </Pop>
      ))}
    </>
  );
}

/* ---------- conveyor glyphs ---------- */

export function NumDot({ x, y, n, color, r = 14 }: { x: number; y: number; n: number; color: string; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <Lbl x={x} y={y + 0.5} size={13} weight={700} anchor="middle" fill={color}>
        {n}
      </Lbl>
    </g>
  );
}

/** the n**2 machine rotor — spin driven by stepT (deterministic) */
export function Rotor({ x, y, spin, r = 8 }: { x: number; y: number; spin: number; r?: number }) {
  return (
    <g transform={`rotate(${spin} ${x} ${y})`}>
      <circle cx={x} cy={y} r={r} fill="none" stroke={ACC} strokeWidth={1.6} />
      <g stroke={ACC} strokeWidth={1.3} opacity={0.85}>
        <line x1={x - r} y1={y} x2={x + r} y2={y} />
        <line x1={x} y1={y - r} x2={x} y2={y + r} />
      </g>
    </g>
  );
}

/* ---------- code furniture ---------- */

export function CodePanel({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--panel)" />;
}

export function CodeText({ x, y, children, size = 13.5 }: { x: number; y: number; children: React.ReactNode; size?: number }) {
  return (
    <text x={x} y={y} className="svg-lbl" fontSize={size} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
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

/* ---------- addressing flight: query dot + cell flash (S1) ---------- */

export function QueryFlight({ color, xs, ys, times, opKeys, delay, dur, flashX, flashY, flashDelay }: {
  color: string; xs: number[]; ys: number[]; times: number[]; opKeys: number[];
  delay: number; dur: number; flashX: number; flashY: number; flashDelay: number;
}) {
  return (
    <>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: opKeys, x: xs, y: ys }}
        transition={{ delay, duration: dur, times, ease: "linear", opacity: { delay, duration: 0.2 } }}>
        <circle cx={0} cy={0} r={7} fill={color} className="dw-glow-python" />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.16, 0.16, 0] }} transition={{ delay: flashDelay, duration: 1.2, times: [0, 0.2, 0.4, 0.8, 1] }}>
        <rect x={flashX} y={flashY} width={86} height={56} rx={10} fill={color} />
      </motion.g>
    </>
  );
}

/* ---------- self-drawing stroke (time-based draw-on) ---------- */

export function DrawPath({ d, color, width = 2, dash, delay, dur = 0.6 }: {
  d: string; color: string; width?: number; dash?: string; delay: number; dur?: number;
}) {
  return (
    <motion.path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round"
      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay, duration: dur, ease: "linear" }} />
  );
}
