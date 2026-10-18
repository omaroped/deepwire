"use client";

/* ============================================================
   Rb-kinematics glyph kit — pure deterministic geometry for the
   kinematics scene (imported by rb-kinematics-scene.tsx only;
   no prose — labels live in rb-kinematics-scene-labels.ts).
   - planar 3R FK (REST → TARGET sweep); EVERY trig-derived
     coordinate passes through q2 (Node/browser ULP hydration law)
   - ArmGlyph: links + claws + bearings (+ optional breathing
     active joint — the sanctioned SMIL halo)
   - armSegs / trajPath / pointAt: the sampled tool-tip
     trajectory and the stepT rider position (pure functions)
   - domeDots: the painted reach-dome sample ring
   - STAMP: the shared scale-stamp keyframe beat
   ============================================================ */

import React from "react";
import { Aura, Bearing } from "../shared";

const ACC = "var(--mod-robotics)";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const RAD = Math.PI / 180;
/* quantize — Node/browser trig differ in the last ULP (hydration law) */
export const q2 = (v: number) => Math.round(v * 100) / 100;

/* ---------- planar 3R arm ---------- */
const L1 = 96;
const L2 = 78;
const L3 = 52;
export const REST: [number, number, number] = [-78, 42, 36];
const TARGET: [number, number, number] = [-64, 84, 42];

const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
/** the joint-sweep ramp — deterministic pure function of stepT */
export const sweep = (stepT: number) => smooth(stepT * 1.15);
export const lerpPose = (k: number): [number, number, number] =>
  REST.map((r, i) => r + (TARGET[i] - r) * k) as [number, number, number];

export function fk(base: { x: number; y: number }, pose: [number, number, number]) {
  const a1 = pose[0] * RAD;
  const a2 = a1 + pose[1] * RAD;
  const a3 = a2 + pose[2] * RAD;
  const j2 = { x: q2(base.x + L1 * Math.cos(a1)), y: q2(base.y + L1 * Math.sin(a1)) };
  const j3 = { x: q2(j2.x + L2 * Math.cos(a2)), y: q2(j2.y + L2 * Math.sin(a2)) };
  const tip = { x: q2(j3.x + L3 * Math.cos(a3)), y: q2(j3.y + L3 * Math.sin(a3)) };
  return { j2, j3, tip, a3 };
}

/* the three link segments (the draw-on build choreography uses these) */
export function armSegs(base: { x: number; y: number }, pose: [number, number, number]) {
  const { j2, j3, tip } = fk(base, pose);
  return [
    [base.x, base.y, j2.x, j2.y],
    [j2.x, j2.y, j3.x, j3.y],
    [j3.x, j3.y, tip.x, tip.y],
  ] as Array<[number, number, number, number]>;
}

/* sampled REST→TARGET tool-tip trajectory (every point q2'd) */
export function trajPath(base: { x: number; y: number }, n = 30) {
  const pts = Array.from({ length: n + 1 }, (_, i) => fk(base, lerpPose(i / n)).tip);
  const d = `M ${pts[0].x} ${pts[0].y}` + pts.slice(1).map((p) => ` L ${p.x} ${p.y}`).join("");
  return { d, pts };
}

/* point at fraction u along a sampled polyline (lerp only — no trig) */
export function pointAt(pts: Array<{ x: number; y: number }>, u: number) {
  const t = clamp01(u) * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(t));
  const f = t - i;
  return { x: q2(pts[i].x + f * (pts[i + 1].x - pts[i].x)), y: q2(pts[i].y + f * (pts[i + 1].y - pts[i].y)) };
}

/* the reach-dome sample ring (upper semicircle, q2'd) */
export function domeDots(cx: number, cy: number, r: number, n = 25) {
  return Array.from({ length: n }, (_, i) => {
    const a = (Math.PI * i) / (n - 1);
    return { x: q2(cx + r * Math.cos(a)), y: q2(cy - r * Math.sin(a)) };
  });
}

/* shared stamp keyframes (the times beat for chips/counters) */
export const STAMP: { scale: number[]; opacity: number[]; times: number[] } = {
  scale: [1.45, 0.95, 1],
  opacity: [0, 1, 1],
  times: [0, 0.55, 1],
};

/* ---------- the arm glyph (static build; draw-on is scene-side) ---------- */

export function ArmGlyph({
  base,
  pose,
  glow = false,
  activeJoint = 0,
}: {
  base: { x: number; y: number };
  pose: [number, number, number];
  glow?: boolean;
  /** 1..3 — the awake joint's bearing breathes (sanctioned SMIL halo) */
  activeJoint?: number;
}) {
  const { j2, j3, tip, a3 } = fk(base, pose);
  const fx = Math.cos(a3);
  const fy = Math.sin(a3);
  /* claw endpoints — trig-derived → q2 */
  const c1 = { x: q2(tip.x + (fx * 0.5 - fy * 0.87) * 17), y: q2(tip.y + (fy * 0.5 + fx * 0.87) * 17) };
  const c2 = { x: q2(tip.x + (fx * 0.5 + fy * 0.87) * 17), y: q2(tip.y + (fy * 0.5 - fx * 0.87) * 17) };
  return (
    <g>
      <rect x={base.x - 35} y={base.y} width={70} height={16} rx={3} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
      <line x1={base.x} y1={base.y} x2={j2.x} y2={j2.y} stroke={ACC} strokeWidth={12} strokeLinecap="round" />
      <line x1={base.x} y1={base.y} x2={j2.x} y2={j2.y} stroke="var(--card)" strokeWidth={6.5} strokeLinecap="round" />
      <line x1={j2.x} y1={j2.y} x2={j3.x} y2={j3.y} stroke={ACC} strokeWidth={10} strokeLinecap="round" />
      <line x1={j2.x} y1={j2.y} x2={j3.x} y2={j3.y} stroke="var(--card)" strokeWidth={5} strokeLinecap="round" />
      <line x1={j3.x} y1={j3.y} x2={tip.x} y2={tip.y} stroke={ACC} strokeWidth={7} strokeLinecap="round" />
      <line x1={tip.x} y1={tip.y} x2={c1.x} y2={c1.y} stroke="var(--ink-2)" strokeWidth={3} strokeLinecap="round" />
      <line x1={tip.x} y1={tip.y} x2={c2.x} y2={c2.y} stroke="var(--ink-2)" strokeWidth={3} strokeLinecap="round" />
      <Bearing x={base.x} y={base.y} n={1} active={activeJoint === 1} />
      <Bearing x={j2.x} y={j2.y} n={2} active={activeJoint === 2} />
      <Bearing x={j3.x} y={j3.y} n={3} active={activeJoint === 3} />
      {glow ? <Aura x={tip.x} y={tip.y} r={26} color={ACC} pulse={false} peak={0.7} /> : null}
    </g>
  );
}
