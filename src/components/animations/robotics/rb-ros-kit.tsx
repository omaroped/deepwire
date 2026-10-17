"use client";

/* ============================================================
   Rb-ros glyph kit — node glyphs (eye / brain / gear / wheel),
   message payloads (photo frame / cmd arrow), the fake & real
   rovers, the sim grid world. Pure geometry only (no prose —
   labels live in rb-ros-scene-labels.ts); imported by
   rb-ros-scene.tsx exclusively.
   ============================================================ */

import React from "react";

const CYAN = "var(--net-cyan)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-robotics)";
const INK3 = "var(--ink-3)";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rad = (a: number) => (a * Math.PI) / 180;
/* quantize — Node/browser trig differ in the last ULP (hydration law) */
const q2 = (v: number) => Math.round(v * 100) / 100;

/* small filled triangle pointing along `angleDeg` (0 = +x, y down) */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = rad(angleDeg - 152);
  const b2 = rad(angleDeg + 152);
  const p = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

/* /camera — the eye */
export function EyeGlyph({ x, y, color = CYAN }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -15 0 C -8 -9 8 -9 15 0 C 8 9 -8 9 -15 0 Z" fill="var(--card)" stroke={color} strokeWidth={2} />
      <circle r={4.5} fill={color} />
      <circle cx={1.6} cy={-1.6} r={1.3} fill="var(--card)" />
    </g>
  );
}

/* /planner — the brain */
export function BrainGlyph({ x, y, color = VIOLET }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M -12 2 C -16 -6 -9 -14 -1 -11 C 3 -16 12 -12 11 -5 C 15 -2 14 6 8 7 L -7 7 C -12 7 -14 6 -12 2 Z"
        fill="var(--card)" stroke={color} strokeWidth={2} strokeLinejoin="round"
      />
      <g fill="none" stroke={color} strokeWidth={1.4} strokeLinecap="round" opacity={0.7}>
        <path d="M -2 -10 C -3 -6 -5 -5 -8 -4" />
        <path d="M 1 -11 C 1 -7 3 -5 7 -4" />
        <path d="M -1 0 C 2 -1 4 1 4 4" />
      </g>
    </g>
  );
}

/* /driver — the gear */
export function GearGlyph({ x, y, color = AMBER }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = rad(i * 45);
        return (
          <line key={i}
            x1={q2(11 * Math.cos(a))} y1={q2(11 * Math.sin(a))}
            x2={q2(16 * Math.cos(a))} y2={q2(16 * Math.sin(a))}
            stroke={color} strokeWidth={3.4} strokeLinecap="round"
          />
        );
      })}
      <circle r={11} fill="var(--card)" stroke={color} strokeWidth={2.2} />
      <circle r={4} fill="none" stroke={color} strokeWidth={1.8} />
    </g>
  );
}

/* the driver's wheel — spins while commands land (scene owns rotation) */
export function WheelGlyph({ x, y, color = AMBER, r = 14 }: { x: number; y: number; color?: string; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="dw-glow-robotics">
      <circle r={r} fill="var(--card)" stroke={color} strokeWidth={2.6} />
      {[0, 60, 120].map((a) => (
        <line key={a}
          x1={-r * 0.82 * Math.cos(rad(a))} y1={-r * 0.82 * Math.sin(rad(a))}
          x2={r * 0.82 * Math.cos(rad(a))} y2={r * 0.82 * Math.sin(rad(a))}
          stroke={color} strokeWidth={1.8} opacity={0.8}
        />
      ))}
      <circle r={2.6} fill={color} />
    </g>
  );
}

/* a message payload: the photo frame racing camera → planner */
export function PhotoFrameGlyph({ color = CYAN }: { color?: string }) {
  return (
    <g className="dw-glow-robotics">
      <rect x={-12} y={-9} width={24} height={18} rx={2.5} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <circle cx={5.5} cy={-3.5} r={1.8} fill={color} />
      <path d="M -9 5 L -3 -1 L 1 3 L 4 0 L 9 5" fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/* a message payload: the speed command racing planner → driver */
export function CmdArrowGlyph({ color = VIOLET }: { color?: string }) {
  return (
    <g className="dw-glow-robotics" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M -9 0 H 4" />
      <path d="M -1 -5 L 7 0 L -1 5" />
    </g>
  );
}

/* METAL — the real rover (body center at x,y) */
export function RoverReal({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1={0} y1={-19} x2={0} y2={-30} stroke={INK3} strokeWidth={2} />
      <circle cy={-32} r={3} fill={ACC} />
      <rect x={-45} y={-19} width={90} height={38} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      <circle cx={-23} cy={19} r={9} fill="var(--panel)" stroke={INK3} strokeWidth={1.8} />
      <circle cx={23} cy={19} r={9} fill="var(--panel)" stroke={INK3} strokeWidth={1.8} />
      <circle cx={22} cy={-4} r={3.2} fill={CYAN} />
      <circle cx={10} cy={-4} r={3.2} fill={CYAN} opacity={0.55} />
    </g>
  );
}

/* SIM — the same rover, faked (dashed) */
export function RoverFake({ x, y, color = ACC }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={0.9}>
      <rect x={-17} y={-9} width={34} height={18} rx={5} fill="none" stroke={color} strokeWidth={1.8} strokeDasharray="4 3" />
      <circle cx={-8} cy={11} r={4.5} fill="none" stroke={INK3} strokeWidth={1.5} strokeDasharray="3 2.5" />
      <circle cx={8} cy={11} r={4.5} fill="none" stroke={INK3} strokeWidth={1.5} strokeDasharray="3 2.5" />
      <circle cx={10} cy={-1} r={2.2} fill="none" stroke={color} strokeWidth={1.5} strokeDasharray="2.5 2" />
    </g>
  );
}

/* SIM — the grid world (4×4, one amber obstacle cell) */
export function GridWorld() {
  const x = 155;
  const y = 224;
  const s = 30;
  const n = 4;
  let d = "";
  for (let i = 0; i <= n; i++) d += `M ${x + i * s} ${y} V ${y + n * s} M ${x} ${y + i * s} H ${x + n * s} `;
  return (
    <g>
      <path d={d} fill="none" stroke={INK3} strokeWidth={1.1} opacity={0.55} />
      <rect x={x + 3 * s + 3} y={y + 3} width={s - 6} height={s - 6} rx={3} fill={AMBER} opacity={0.28} />
    </g>
  );
}
