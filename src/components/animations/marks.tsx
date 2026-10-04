"use client";

/* ============================================================
   Marks & effects: Check/Cross, Bearing, DimLine, Aura, MotionTrail,
   BitCell — small stand-alone scene marks.
   Q8.2: split from shared.tsx, code verbatim; shared.tsx is the barrel.
   ============================================================ */

import { MixedLbl } from "./scene-text";

/* ---------- Status marks ---------- */

export function Check({ x, y, size = 18, color = "var(--net-green)" }: { x: number; y: number; size?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 18})`} className="dw-elev">
      <circle r={11} fill="var(--card)" stroke={color} strokeWidth={2} />
      <path d="M -5 0 L -1.5 4 L 6 -4" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export function Cross({ x, y, size = 18, color = "var(--danger)" }: { x: number; y: number; size?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 18})`} className="dw-elev">
      <circle r={11} fill="var(--card)" stroke={color} strokeWidth={2} />
      <path d="M -4.5 -4.5 L 4.5 4.5 M 4.5 -4.5 L -4.5 4.5" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

/* ---------- Revolute bearing (robotics) — drawn ABOVE links ---------- */

export function Bearing({
  x,
  y,
  n,
  r = 10,
  active = false,
}: {
  x: number;
  y: number;
  n?: number;
  r?: number;
  /** active joints breathe a soft halo (SMIL opacity — audit-safe) */
  active?: boolean;
}) {
  /* Step 8 — concentric precision: outer race + inner hub ring +
     quadrant crosshair through the hub; numbered tag gains a
     collar ring. Overall footprint (r, tag offset) preserved. */
  const hub = r * 0.42;
  const q = r * 0.6;
  return (
    <g>
      {active ? (
        <circle cx={x} cy={y} r={r * 1.9} fill="none" stroke="var(--mod-robotics)" strokeWidth={2}>
          <animate attributeName="opacity" values="0;0.32;0" dur="3.6s" repeatCount="indefinite" />
        </circle>
      ) : null}
      <circle cx={x} cy={y} r={r} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <circle cx={x} cy={y} r={hub} fill="none" stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.85} />
      <g stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.8}>
        <line x1={x - q} y1={y} x2={x + q} y2={y} />
        <line x1={x} y1={y - q} x2={x} y2={y + q} />
      </g>
      {n !== undefined ? (
        <g>
          <circle cx={x + r + 2} cy={y - r - 2} r={9.5} fill="none" stroke="var(--mod-robotics)" strokeWidth={1} opacity={0.55} />
          <circle cx={x + r + 2} cy={y - r - 2} r={8} fill="var(--mod-robotics)" />
          <text x={x + r + 2} y={y - r - 2} className="svg-lbl" fontSize={11} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--card)">
            {n}
          </text>
        </g>
      ) : null}
    </g>
  );
}

/* ---------- Dimension line with end ticks (blueprint) ---------- */

export function DimLine({
  x1,
  y1,
  x2,
  y2,
  label,
  color = "var(--ink-3)",
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  color?: string;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  /* Step 8 — precision fix: ticks are ALWAYS perpendicular to the
     measured run and the label offsets to the side on vertical
     runs. Previously vertical dimension lines drew PARALLEL ticks
     (near-invisible) and centered the label ON the line. */
  const horizontal = Math.abs(x2 - x1) >= Math.abs(y2 - y1);
  const tick = (x: number, y: number) =>
    horizontal ? (
      <line x1={x} y1={y - 5} x2={x} y2={y + 5} />
    ) : (
      <line x1={x - 5} y1={y} x2={x + 5} y2={y} />
    );
  return (
    <g stroke={color} strokeWidth={1.2}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {tick(x1, y1)}
      {tick(x2, y2)}
      {label ? (
        horizontal ? (
          <MixedLbl x={mx} y={my - 8} size={12} fill={color} anchor="middle" text={label} />
        ) : (
          <MixedLbl x={mx + 8} y={my + 4} size={12} anchor="middle" fill={color} text={label} />
        )
      ) : null}
    </g>
  );
}

/* ---------- Step 8 — Aura: radial glow beneath active elements ---------- */

/**
 * Soft luminous halo (packet in flight, sensor eye, live port).
 * Radial-gradient circle — no CSS filter (usable even inside
 * ambient loops), bounded geometry, optional SMIL breath
 * (opacity-only: settle probe never sees it). Place BEFORE the
 * element it glows behind. `suffix` disambiguates two auras at
 * identical coordinates in one scene.
 */
export function Aura({
  x,
  y,
  r = 26,
  color = "var(--net-cyan)",
  pulse = true,
  dur = 3.6,
  peak = 0.9,
  suffix = "",
}: {
  x: number;
  y: number;
  r?: number;
  color?: string;
  pulse?: boolean;
  dur?: number;
  peak?: number;
  suffix?: string;
}) {
  const id = `dw-aura-${Math.round(x)}-${Math.round(y)}-${Math.round(r)}${suffix ? `-${suffix}` : ""}`;
  const rest = Math.max(0, peak * 0.72);
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      <radialGradient id={id}>
        <stop offset="0%" stopColor={color} stopOpacity={0.5 * peak} />
        <stop offset="45%" stopColor={color} stopOpacity={0.2 * peak} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </radialGradient>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`}>
        {pulse ? (
          <animate attributeName="opacity" values={`${peak};${rest.toFixed(2)};${peak}`} dur={`${dur}s`} repeatCount="indefinite" />
        ) : null}
      </circle>
    </g>
  );
}

/* ---------- Step 8 — MotionTrail: comet fade behind a mover ---------- */

/**
 * Three round-capped segments fading in width and opacity,
 * lagged behind the element center. Direction is the element's
 * travel direction; the tail extends opposite. Static geometry
 * (deterministic); pair with the mover inside one motion group.
 */
export function MotionTrail({
  x,
  y,
  dir = "right",
  len = 26,
  color = "var(--net-cyan)",
  width = 5,
}: {
  x: number;
  y: number;
  dir?: "right" | "left" | "up" | "down";
  len?: number;
  color?: string;
  width?: number;
}) {
  const dirs: Record<string, [number, number]> = {
    right: [-1, 0],
    left: [1, 0],
    up: [0, 1],
    down: [0, -1],
  };
  const v = dirs[dir];
  const ux = v[0];
  const uy = v[1];
  const start = 9; /* gap behind the element center */
  const seg = (a: number, b: number, w: number, o: number) => (
    <line
      x1={x + ux * a}
      y1={y + uy * a}
      x2={x + ux * b}
      y2={y + uy * b}
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      opacity={o}
    />
  );
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      {seg(start, start + len * 0.5, width, 0.4)}
      {seg(start + len * 0.55, start + len * 0.82, width * 0.7, 0.22)}
      {seg(start + len * 0.86, start + len, width * 0.45, 0.1)}
    </g>
  );
}

/* ---------- Grid of bit cells (ip-address & friends) ---------- */

export function BitCell({
  x,
  y,
  size = 34,
  on,
  color,
  label,
  onToggle,
  index,
}: {
  x: number;
  y: number;
  size?: number;
  on: boolean;
  color: string;
  label?: string;
  onToggle?: () => void;
  index: number;
}) {
  const interactive = Boolean(onToggle);
  return (
    <g
      style={interactive ? { cursor: "pointer" } : undefined}
      onClick={onToggle}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onToggle?.();
              }
            }
          : undefined
      }
      aria-label={interactive ? `bit ${index} ${on ? "on" : "off"}` : undefined}
    >
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        rx={6}
        fill={on ? color : "var(--card)"}
        stroke={on ? color : "var(--ink-3)"}
        strokeWidth={1.6}
        opacity={on ? 0.92 : 0.85}
      />
      <text
        x={x + size / 2}
        y={y + size / 2 + 1}
        className="svg-lbl"
        fontSize={16}
        fontWeight={600}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={on ? "var(--card)" : "var(--ink-2)"}
      >
        {label ?? (on ? "1" : "0")}
      </text>
    </g>
  );
}
