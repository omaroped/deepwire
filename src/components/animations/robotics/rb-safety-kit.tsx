"use client";

/* ============================================================
   Rb-safety glyph kit — the shared cast: the 2-link ArmGlyph
   (drawn at the zero pose, both joints wrapped in framer rotate
   groups so the scene passes keyframe arrays without the kit
   knowing the choreography), the standing WorkerGlyph, and the
   rocking balance ScaleGlyph for the ethics verdict, plus the
   open-arc helper behind the speed arcs. Imported by
   rb-safety-scene.tsx exclusively.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import type { Transition } from "framer-motion";

const rad = (a: number) => (a * Math.PI) / 180;
/* quantize — Node/browser trig differ in the last ULP (hydration law) */
const q2 = (v: number) => Math.round(v * 100) / 100;

/* open arc a0→a1 (clockwise, SVG y-down) */
export function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const x0 = q2(cx + r * Math.cos(rad(a0)));
  const y0 = q2(cy + r * Math.sin(rad(a0)));
  const x1 = q2(cx + r * Math.cos(rad(a1)));
  const y1 = q2(cy + r * Math.sin(rad(a1)));
  return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`;
}

export interface JointSpin {
  rotate: number[] | number;
  transition: Transition;
}

/* 2-link revolute arm, links straight up from the base plate;
   joint discs live INSIDE their rotating groups (rotation-symmetric)
   so they stay welded to the links at every angle */
export function ArmGlyph({
  bx,
  by,
  color,
  l1 = 84,
  l2 = 64,
  shoulder,
  elbow,
}: {
  bx: number;
  by: number;
  color: string;
  l1?: number;
  l2?: number;
  shoulder?: JointSpin;
  elbow?: JointSpin;
}) {
  const ey = by - l1;
  const tip = ey - l2;
  return (
    <g>
      <rect x={bx - 30} y={by + 6} width={60} height={9} rx={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
      <rect x={bx - 10} y={by - 8} width={20} height={16} rx={3} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
      <motion.g style={{ transformOrigin: `${bx}px ${by}px` }} animate={{ rotate: shoulder?.rotate ?? 0 }} transition={shoulder?.transition}>
        <line x1={bx} y1={by} x2={bx} y2={ey} stroke={color} strokeWidth={7} strokeLinecap="round" className="dw-glow-robotics" />
        <circle cx={bx} cy={by} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
        <motion.g style={{ transformOrigin: `${bx}px ${ey}px` }} animate={{ rotate: elbow?.rotate ?? 0 }} transition={elbow?.transition}>
          <line x1={bx} y1={ey} x2={bx} y2={tip} stroke={color} strokeWidth={5.5} strokeLinecap="round" className="dw-glow-robotics" />
          <path
            d={`M ${bx - 8} ${tip + 5} L ${bx - 8} ${tip - 5} M ${bx + 8} ${tip + 5} L ${bx + 8} ${tip - 5}`}
            fill="none"
            stroke="var(--ink-2)"
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <circle cx={bx} cy={ey} r={5.5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
        </motion.g>
      </motion.g>
      <circle cx={bx} cy={by} r={3} fill={color} />
    </g>
  );
}

/* standing figure, feet at (x, y): hard hat, body, arms, legs */
export function WorkerGlyph({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g stroke={color} strokeWidth={2.4} strokeLinecap="round" fill="none">
      <path d={`M ${x - 10} ${y - 64} Q ${x} ${y - 77} ${x + 10} ${y - 64}`} />
      <circle cx={x} cy={y - 58} r={8.5} />
      <line x1={x} y1={y - 49} x2={x} y2={y - 24} />
      <line x1={x} y1={y - 42} x2={x - 9} y2={y - 28} />
      <line x1={x} y1={y - 42} x2={x + 9} y2={y - 28} />
      <line x1={x} y1={y - 24} x2={x - 8} y2={y} />
      <line x1={x} y1={y - 24} x2={x + 8} y2={y} />
    </g>
  );
}

/* balance scale: the beam rocks gently (pans ride with it) —
   the ethics questions are weighed, not answered */
export function ScaleGlyph({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  const beamY = cy - 38;
  return (
    <g>
      <rect x={cx - 26} y={cy + 8} width={52} height={9} rx={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
      <line x1={cx} y1={cy + 8} x2={cx} y2={beamY} stroke="var(--ink-2)" strokeWidth={5} strokeLinecap="round" />
      <motion.g
        style={{ transformOrigin: `${cx}px ${beamY}px` }}
        animate={{ rotate: [0, -5, 0, 5, 0] }}
        transition={{ duration: 5, times: [0, 0.25, 0.5, 0.75, 1], ease: "easeInOut", repeat: Infinity }}
      >
        <line x1={cx - 74} y1={beamY} x2={cx + 74} y2={beamY} stroke={color} strokeWidth={4} strokeLinecap="round" />
        <circle cx={cx} cy={beamY} r={5.5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
        {[-74, 74].map((dx) => (
          <g key={dx}>
            <line x1={cx + dx} y1={beamY} x2={cx + dx} y2={beamY + 30} stroke="var(--ink-3)" strokeWidth={1.6} />
            <line x1={cx + dx - 21} y1={beamY + 30} x2={cx + dx + 21} y2={beamY + 30} stroke={color} strokeWidth={1.6} opacity={0.5} />
            <path
              d={`M ${cx + dx - 21} ${beamY + 30} Q ${cx + dx} ${beamY + 46} ${cx + dx + 21} ${beamY + 30}`}
              fill="none"
              stroke={color}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
          </g>
        ))}
      </motion.g>
    </g>
  );
}
