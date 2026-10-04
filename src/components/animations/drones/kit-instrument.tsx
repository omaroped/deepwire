"use client";

/* Drones kit — instruments & annotations: force vectors, PWM traces,
   flight readouts and the struck-out mark.
   Split from kit.tsx (Q8.2); the kit's design laws live in kit.tsx. */

import { Lbl, modTextSafe } from "../shared";
import { DR_ACCENT } from "./kit-tokens";

/* ------------------------------------------------------------
   ForceArrow — aerodynamic force vector
   ------------------------------------------------------------ */

export function ForceArrow({
  x,
  y,
  dx,
  dy,
  label,
  color = DR_ACCENT,
  dashed = false,
  width = 3,
  shaftClass,
}: {
  x: number;
  y: number;
  dx: number;
  dy: number;
  label?: string;
  color?: string;
  dashed?: boolean;
  width?: number;
  /** S086: stable class on the shaft line — lets teaching contracts measure vector length */
  shaftClass?: string;
}) {
  const len = Math.hypot(dx, dy);
  if (len < 4) return null;
  const ux = dx / len;
  const uy = dy / len;
  const head = 10;
  const bx = x + dx - ux * head;
  const by = y + dy - uy * head;
  /* label placed at the arrow's midpoint, offset perpendicular */
  const lx = x + dx / 2 - uy * 16;
  const ly = y + dy / 2 + ux * 16;
  return (
    <g>
      <line
        x1={x}
        y1={y}
        x2={x + dx}
        y2={y + dy}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? "6 5" : undefined}
        className={shaftClass}
      />
      <path d={`M ${x + dx} ${y + dy} L ${bx - uy * head * 0.6} ${by + ux * head * 0.6} L ${bx + uy * head * 0.6} ${by - ux * head * 0.6} Z`} fill={color} />
      {label ? (
        <Lbl x={lx} y={ly} size={13.5} weight={700} fill={modTextSafe(color)}>
          {label}
        </Lbl>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------
   PwmTrace — pulse-width-modulation square wave
   ------------------------------------------------------------ */

function pwmPath(x: number, y: number, w: number, h: number, cycles: number, duty: number): string {
  const period = w / cycles;
  const dHigh = period * duty;
  let d = `M ${x} ${y}`;
  for (let i = 0; i < cycles; i++) {
    const px = x + i * period;
    d += ` L ${px} ${y} L ${px} ${y - h} L ${px + dHigh} ${y - h} L ${px + dHigh} ${y}`;
  }
  d += ` L ${x + w} ${y}`;
  return d;
}

export function PwmTrace({
  x,
  y,
  w = 300,
  h = 56,
  cycles = 4,
  duty = 0.5,
  color = "var(--net-amber)",
  activeDuty,
  traceClass,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  cycles?: number;
  /** 0..1 — fraction of each period that is HIGH */
  duty?: number;
  color?: string;
  /** when set, draws a second ghost trace at the previous duty */
  activeDuty?: number;
  /** additive (S089): stable class on the active trace path for the contracts */
  traceClass?: string;
}) {
  return (
    <g>
      {activeDuty !== undefined ? (
        <path d={pwmPath(x, y, w, h, cycles, activeDuty)} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" opacity={0.7} />
      ) : null}
      <path d={pwmPath(x, y, w, h, cycles, duty)} fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="miter" className={traceClass ? `dw-glow-amber ${traceClass}` : "dw-glow-amber"} />
      {/* baseline */}
      <line x1={x - 8} y1={y} x2={x + w + 8} y2={y} stroke="var(--ink-3)" strokeWidth={1} opacity={0.6} />
    </g>
  );
}
/* ------------------------------------------------------------
   Cross — the "struck-out" mark (e.g. the absent pilot)
   Two rounded strokes crossing at (x, y), sheet-ink color.
   ------------------------------------------------------------ */

export function Cross({
  x,
  y,
  size = 26,
  color = "var(--ink-2)",
  width = 3,
  opacity = 0.9,
}: {
  x: number;
  y: number;
  /** half-diagonal of each stroke */
  size?: number;
  color?: string;
  width?: number;
  opacity?: number;
}) {
  const s = size * 0.5;
  return (
    <g stroke={color} strokeWidth={width} strokeLinecap="round" opacity={opacity} fill="none" aria-hidden="true">
      <line x1={x - s} y1={y - s} x2={x + s} y2={y + s} />
      <line x1={x - s} y1={y + s} x2={x + s} y2={y - s} />
    </g>
  );
}
/* ------------------------------------------------------------
   Readout — mono flight value chip (used in telemetry sandboxes)
   ------------------------------------------------------------ */

export function Readout({
  x,
  y,
  label,
  value,
  color = DR_ACCENT,
  w = 132,
}: {
  x: number;
  y: number;
  label: string;
  value: string;
  color?: string;
  w?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={54} rx={8} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.2} className="dw-elev" />
      <rect x={x} y={y} width={3.5} height={54} rx={2} fill={color} />
      {/* Q3.7d: label/value rows spaced for Arabic line boxes (Plex Sans
         Arabic bboxes are ~1.6em tall — 18px row gap made label×value
         bboxes intersect; 24px clears them) */}
      <Lbl x={x + 14} y={y + 14} size={11} fill="var(--ink-3)" anchor="start">
        {label}
      </Lbl>
      <Lbl x={x + 14} y={y + 38} size={16} weight={700} fill={modTextSafe(color)} anchor="start">
        {value}
      </Lbl>
    </g>
  );
}
