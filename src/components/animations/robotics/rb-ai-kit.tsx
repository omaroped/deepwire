"use client";

/* ============================================================
   Rb-ai glyph kit — the scripted arm rep (nested rotate chain),
   pick boxes, reward cookies, the goal flag, the sim grid, the
   skill spark, the static mini arm and the flowing stream dot.
   Pure geometry + one deterministic keyframe rep; imported by
   rb-ai-scene.tsx exclusively.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";

const ACC = "var(--mod-robotics)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rad = (a: number) => (a * Math.PI) / 180;

/* small filled triangle pointing along `angleDeg` (0 = +x, y down) */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = rad(angleDeg - 152);
  const b2 = rad(angleDeg + 152);
  /* q2: Node/browser trig differ in the last ULP (hydration law) */
  const q2 = (v: number) => Math.round(v * 100) / 100;
  const p = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

export function pathD(pts: Array<[number, number]>): string {
  return `M ${pts[0][0]} ${pts[0][1]}` + pts.slice(1).map((p) => ` L ${p[0]} ${p[1]}`).join("");
}

/* point at fraction u along a polyline (deterministic placement) */
export function pointAt(pts: Array<[number, number]>, u: number): [number, number] {
  const t = clamp01(u);
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  let d = t * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i]) {
      const f = lens[i] === 0 ? 0 : d / lens[i];
      return [pts[i][0] + f * (pts[i + 1][0] - pts[i][0]), pts[i][1] + f * (pts[i + 1][1] - pts[i][1])];
    }
    d -= lens[i];
  }
  return pts[pts.length - 1];
}

/* ---------- step 1: one scripted pick-place rep ---------- */

/* the two poses, precomputed: pick (a1 118°, a2 46°) puts the gripper
   on the scripted box at (349, 335); place (a1 62°, a2 −46°) drops it
   into the bin at (611, 335) — the rep dwells at both ends */
const A1 = [118, 118, 90, 62, 90, 118];
const A2 = [46, 46, 0, -46, 0, 46];
const TIMES = [0, 0.12, 0.35, 0.6, 0.8, 1];

export function ScriptArm({ delay, dim = false, carry = true }: { delay: number; dim?: boolean; carry?: boolean }) {
  const full = dim ? 0.4 : 1;
  const swing = { delay, duration: 1.15, times: TIMES, ease: "linear" as const };
  return (
    <motion.g
      initial={{ opacity: 0, rotate: A1[0] }}
      animate={{ opacity: [0, full, full, 0], rotate: A1 }}
      transition={{
        rotate: swing,
        opacity: { delay, duration: 1.3, times: [0, 0.05, 0.92, 1], ease: "linear" },
      }}
      style={{ transformOrigin: "480px 218px" }}
    >
      <line x1={480} y1={218} x2={580} y2={218} stroke={ACC} strokeWidth={11} strokeLinecap="round" />
      <line x1={480} y1={218} x2={580} y2={218} stroke="var(--card)" strokeWidth={5} strokeLinecap="round" />
      <circle cx={580} cy={218} r={7.5} fill="var(--card)" stroke={INK2} strokeWidth={2} />
      <motion.g initial={{ rotate: A2[0] }} animate={{ rotate: A2 }} transition={swing} style={{ transformOrigin: "580px 218px" }}>
        <line x1={580} y1={218} x2={668} y2={218} stroke={ACC} strokeWidth={9} strokeLinecap="round" />
        <line x1={580} y1={218} x2={668} y2={218} stroke="var(--card)" strokeWidth={4} strokeLinecap="round" />
        <line x1={668} y1={218} x2={684} y2={209} stroke={INK2} strokeWidth={3.5} strokeLinecap="round" />
        <line x1={668} y1={218} x2={684} y2={227} stroke={INK2} strokeWidth={3.5} strokeLinecap="round" />
        {carry ? (
          <motion.rect x={652} y={206} width={32} height={24} rx={3} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0, 0] }}
            transition={{ delay, duration: 1.15, times: [0, 0.1, 0.62, 0.72, 1], ease: "linear" }} />
        ) : null}
      </motion.g>
    </motion.g>
  );
}

/* a box waiting on the pick spot: appears just before its rep, is
   gone at the grab; `off` = the fourth box, off-position, never taken */
export function PickBox({ delay, cx, cy, off = false }: { delay: number; cx: number; cy: number; off?: boolean }) {
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={off ? { opacity: [0, 1, 1] } : { opacity: [0, 1, 1, 0] }}
      transition={off ? { delay, duration: 0.4, times: [0, 0.5, 1] } : { delay, duration: 0.35, times: [0, 0.3, 0.6, 1] }}
    >
      <g transform={off ? `rotate(-8 ${cx} ${cy})` : undefined}>
        <rect x={cx - 16} y={cy - 11} width={32} height={22} rx={3}
          fill="var(--panel)" stroke={off ? DANGER : "var(--ink-2)"} strokeWidth={1.6} />
      </g>
    </motion.g>
  );
}

/* ---------- step 2: reward cookies + goal flag ---------- */

export function Cookie({ x, y, op }: { x: number; y: number; op: number }) {
  return (
    <g opacity={op}>
      <circle cx={x} cy={y} r={5.5} fill={AMBER} stroke="var(--card)" strokeWidth={1.5} />
      <circle cx={x} cy={y} r={2} fill="var(--card)" opacity={0.55} />
    </g>
  );
}

export function FlagGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x} y1={y - 40} x2={x} y2={y} stroke="var(--net-green)" strokeWidth={2.5} strokeLinecap="round" />
      <path d={`M ${x} ${y - 40} L ${x + 22} ${y - 33} L ${x} ${y - 26} Z`} fill="var(--net-green)" />
    </g>
  );
}

/* ---------- step 3: the sim grid world + the skill spark ---------- */

export function SimGrid({ x = 122, y = 196, cell = 36, cols = 5, rows = 4 }: { x?: number; y?: number; cell?: number; cols?: number; rows?: number }) {
  let d = "";
  for (let i = 0; i <= cols; i++) d += `M ${x + i * cell} ${y} V ${y + rows * cell} `;
  for (let j = 0; j <= rows; j++) d += `M ${x} ${y + j * cell} H ${x + cols * cell} `;
  return <path d={d} fill="none" stroke={INK3} strokeWidth={1.1} opacity={0.55} />;
}

export function SkillGlyph() {
  return (
    <g className="dw-glow-robotics">
      <rect x={-15} y={-15} width={30} height={30} rx={8} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={2} />
      <path d="M 2 -9 L -5 1 L 0 1 L -2 9 L 6 -2 L 1 -2 Z" fill="var(--net-violet)" />
    </g>
  );
}

/* ---------- shared: a static 2-link arm (real side / motion out) ---------- */

export function MiniArm({ x, y, a1, a2, l1, l2, color }: { x: number; y: number; a1: number; a2: number; l1: number; l2: number; color: string }) {
  const j = { x: x + l1 * Math.cos(rad(a1)), y: y + l1 * Math.sin(rad(a1)) };
  const aa = rad(a1 + a2);
  const w = { x: j.x + l2 * Math.cos(aa), y: j.y + l2 * Math.sin(aa) };
  const px = -Math.sin(aa);
  const py = Math.cos(aa);
  return (
    <g>
      <rect x={x - 22} y={y - 2} width={44} height={10} rx={3} fill="var(--panel)" stroke={INK3} strokeWidth={1.6} />
      <line x1={x} y1={y} x2={j.x} y2={j.y} stroke={color} strokeWidth={8} strokeLinecap="round" />
      <line x1={x} y1={y} x2={j.x} y2={j.y} stroke="var(--card)" strokeWidth={3.5} strokeLinecap="round" />
      <line x1={j.x} y1={j.y} x2={w.x} y2={w.y} stroke={color} strokeWidth={7} strokeLinecap="round" />
      <line x1={j.x} y1={j.y} x2={w.x} y2={w.y} stroke="var(--card)" strokeWidth={3} strokeLinecap="round" />
      <line x1={w.x + px * 7} y1={w.y + py * 7} x2={w.x - px * 7} y2={w.y - py * 7} stroke={INK2} strokeWidth={3.5} strokeLinecap="round" />
      <circle cx={x} cy={y} r={5.5} fill="var(--card)" stroke={INK2} strokeWidth={2} />
      <circle cx={j.x} cy={j.y} r={4.5} fill="var(--card)" stroke={INK2} strokeWidth={1.8} />
    </g>
  );
}

/* ---------- shared: the vision eye + one flowing stream dot ---------- */

export function EyeGlyph({ x, y, color = "var(--net-cyan)" }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -16 0 C -8 -10 8 -10 16 0 C 8 10 -8 10 -16 0 Z" fill="var(--card)" stroke={color} strokeWidth={2} />
      <circle r={4.5} fill={color} />
      <circle cx={1.6} cy={-1.6} r={1.3} fill="var(--card)" />
    </g>
  );
}

export function FlowDot({ delay, from, to, color }: { delay: number; from: [number, number]; to: [number, number]; color: string }) {
  return (
    <motion.g
      initial={{ opacity: 0, x: from[0], y: from[1] }}
      animate={{ opacity: [0, 1, 1, 0], x: [from[0], to[0]], y: [from[1], to[1]] }}
      transition={{
        x: { delay, duration: 0.85, ease: "linear" },
        y: { delay, duration: 0.85, ease: "linear" },
        opacity: { delay, duration: 0.85, times: [0, 0.12, 0.8, 1], ease: "linear" },
      }}
    >
      <circle r={4.5} fill={color} className="dw-glow-robotics" />
    </motion.g>
  );
}
