"use client";

/* ============================================================
   Py-exceptions scene kit — shared glyphs & helpers for the
   EXCEPTIONS guided scene. Imported by py-exceptions-scene.tsx
   ONLY (the ≤390-line ratchet split). Static geometry + dumb
   motion wrappers live here; all step choreography (windows,
   routes, timings) stays in the scene file.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, MixedLbl } from "../shared";
import { CodeTspan } from "../scene-text";
import { SCENE_EASE as EASE } from "../motion";

/* ---------- palette tokens (CSS vars only) ---------- */
export const ACC = "var(--mod-python)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const DANGER = "var(--danger)";

/* ---------- deterministic math (stepT scrub-safety) ---------- */
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** linear interpolation for stepT-driven movers */
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** normalized window: 0 before a, 1 after a+len, linear between */
export const win = (u: number, a: number, len: number) => clamp01((u - a) / len);
/** q2 quantizer law — every stepT-derived coordinate passes through */
export const q2 = (v: number) => Math.round(v * 100) / 100;
/** point at t on the quadratic bezier (p0, ctrl, p1) — arithmetic only */
export function bez(p0: [number, number], c: [number, number], p1: [number, number], t: number): [number, number] {
  const m = 1 - t;
  return [
    q2(m * m * p0[0] + 2 * m * t * c[0] + t * t * p1[0]),
    q2(m * m * p0[1] + 2 * m * t * c[1] + t * t * p1[1]),
  ];
}

/* ---------- motion wrappers (scene owns all timings) ---------- */

/** fade/lift entrance */
export function Fade({ delay = 0, y = 10, children }: { delay?: number; y?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      {children}
    </motion.g>
  );
}

/** scale/opacity stamp-pop — verdict marks */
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

/* ---------- glyph: the bare error ball (the acrobat) ---------- */

export function ErrorDot({ color = DANGER }: { color?: string }) {
  return (
    <g className="dw-glow-python">
      <circle r={13} fill={color} />
      <line x1={0} y1={-5.5} x2={0} y2={1.5} stroke="var(--card)" strokeWidth={2.6} strokeLinecap="round" />
      <circle cy={5.5} r={1.7} fill="var(--card)" />
    </g>
  );
}

/* ---------- glyph: typed exception chip (the flying error) ---------- */

export function TypedDot({ w, label, color = DANGER }: { w: number; label: string; color?: string }) {
  return (
    <g>
      <rect x={-w / 2} y={-13} width={w} height={26} rx={13} fill="var(--card)" stroke={color} strokeWidth={1.6} className="dw-glow-python" />
      <text x={0} y={1} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={color} data-dw-code="true">
        <CodeTspan text={label} />
      </text>
    </g>
  );
}

/* ---------- glyph: the safety net (draws itself, stretches) ----------
   Rope at NET_ROPE_Y between two posts; belly sags NET_SAG; the whole
   weave scales vertically by `s` around the rope (the catch bounce).
   `draw` (0..1) reveals rope + belly + mesh via dashoffset. */
export const NET_ROPE_Y = 428;
export const NET_SAG = 22;

export function NetGlyph({ x, w, draw = 1, s = 1, color = GREEN }: { x: number; w: number; draw?: number; s?: number; color?: string }) {
  const y = NET_ROPE_Y;
  const cx = x + w / 2;
  const d = q2(clamp01(draw));
  return (
    <g>
      <line x1={x} y1={470} x2={x} y2={y - 8} stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" />
      <line x1={x + w} y1={470} x2={x + w} y2={y - 8} stroke="var(--ink-3)" strokeWidth={2.4} strokeLinecap="round" />
      <g transform={`translate(0 ${q2(y * (1 - s))}) scale(1 ${q2(s)})`}>
        <line x1={x} y1={y} x2={x + w} y2={y} stroke={color} strokeWidth={2.6} strokeLinecap="round"
          pathLength={1} strokeDasharray="1 1" strokeDashoffset={q2(1 - clamp01(d * 1.6))} />
        <path d={`M ${x} ${y} Q ${cx} ${y + 2 * NET_SAG} ${x + w} ${y}`} fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round"
          pathLength={1} strokeDasharray="1 1" strokeDashoffset={q2(1 - d)} />
        {[0.2, 0.4, 0.6, 0.8].map((f) => (
          <line key={f} x1={q2(x + w * f)} y1={y} x2={q2(x + w * f)} y2={q2(y + 4 * NET_SAG * f * (1 - f))}
            stroke={color} strokeWidth={1.4} opacity={0.55 * clamp01(d * 1.4 - 0.4)} />
        ))}
      </g>
    </g>
  );
}

/* ---------- glyph: catcher glove chip (specific-type step) ---------- */

export function Glove({ x, y, w, label, color }: { x: number; y: number; w: number; label: string; color: string }) {
  return (
    <g>
      <path d={`M ${q2(x - w / 2 + 8)} ${y - 16} Q ${x} ${y - 42} ${q2(x + w / 2 - 8)} ${y - 16}`}
        fill="none" stroke={color} strokeWidth={2} strokeDasharray="5 4" opacity={0.75} />
      <rect x={q2(x - w / 2)} y={y - 15} width={w} height={30} rx={15} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <Lbl x={x} y={y + 0.5} size={12.5} weight={700} anchor="middle" fill={color}>
        {label}
      </Lbl>
    </g>
  );
}

/* ---------- glyph: lane station block (else / finally step) ---------- */

export function LaneBlock({ x, y, w, h, chip, color, caption, row }: {
  x: number; y: number; w: number; h: number; chip: string; color: string; caption?: string; row?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={color} strokeWidth={2} />
      <Chip x={x + w / 2} y={y + 22} label={chip} color={color} fontSize={12.5} h={26} />
      {row ? (
        <text x={x + w / 2} y={y + 52} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle"
          fill="var(--stage-ink)" data-dw-code="true">
          {row}
        </text>
      ) : null}
      {caption ? <MixedLbl x={x + w / 2} y={y + h - 16} size={12} fill="var(--ink-2)" text={caption} /> : null}
    </g>
  );
}

/* ---------- glyph: fixed arrowhead (authored angle, no trig) ---------- */

export function ArrowHead({ x, y, rot = 0, color, s = 1 }: { x: number; y: number; rot?: number; color: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M 0 -6 L 11 0 L 0 6 Z" fill={color} />
    </g>
  );
}

/* ---------- effect: transient highlight rect ---------- */

export function FlashRect({ x, y, w, h, color, delay = 0, dur = 0.5, peak = 0.16, hold = false }: {
  x: number; y: number; w: number; h: number; color: string; delay?: number; dur?: number; peak?: number; hold?: boolean;
}) {
  return (
    <motion.rect x={x} y={y} width={w} height={h} rx={6} fill={color}
      initial={{ opacity: 0 }}
      animate={{ opacity: hold ? [0, peak, peak * 0.6] : [0, peak, 0] }}
      transition={{ delay, duration: dur, times: hold ? [0, 0.4, 1] : [0, 0.45, 1] }} />
  );
}

/* ---------- effect: broadcast ripple (landing rings) ---------- */

export function Ripple({ x, y, color = DANGER, delay = 0, r = 46 }: { x: number; y: number; color?: string; delay?: number; r?: number }) {
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cx={x} cy={y} r={12} fill="none" stroke={color} strokeWidth={1.8}
          initial={{ opacity: 0, r: 12 }} animate={{ opacity: [0, 0.7, 0], r: [12, r, r] }}
          transition={{ delay: delay + i * 0.16, duration: 0.8, times: [0, 0.3, 1], ease: "linear" }} />
      ))}
    </g>
  );
}

/* ---------- effect: type-on line (traceback typing, clip reveal) ---------- */

export function TypeLine({ id, x, y, text, w, delay = 0, dur = 0.45, size = 12.5 }: {
  id: string; x: number; y: number; text: string; w: number; delay?: number; dur?: number; size?: number;
}) {
  return (
    <g data-dw-code="true">
      <clipPath id={id}>
        <motion.rect x={x - 6} y={y - 10} height={20} rx={3}
          initial={{ width: 0 }}
          animate={{ width: [0, Math.round(w * 0.55), w] }}
          transition={{ delay, duration: dur, times: [0, 0.55, 1], ease: "linear" }} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Lbl x={x} y={y} size={size} anchor="start" fill="var(--ink-2)">
          {text}
        </Lbl>
      </g>
    </g>
  );
}
