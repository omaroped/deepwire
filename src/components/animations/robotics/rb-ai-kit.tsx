"use client";

/* ============================================================
   Rb-ai glyph kit — the scripted arm rep (nested rotate chain),
   pick boxes, reward cookies, the goal flag, the sim grid, the
   skill spark and the flowing stream dot. Abstract scene props
   only: every ROBOT draws from ../rb-kit (D13 swap).
   Pure geometry + one deterministic keyframe rep; imported by
   rb-ai-scene.tsx and rb-ai-scene-mobile.tsx.
   ============================================================ */

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { simCondAt } from "./rb-ai-clock";

const ACC = "var(--mod-robotics)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ---------- the s2 attempt clock (ONE state for trails + counter) ----------

   ORDERS 12:24 law: at the s2 shot time the counter equals the count
   of attempts drawn and is > 0. The trails and the counter render the
   SAME `drawn` state — they can never disagree (the retired design
   raced framer delays against the paused stepT clock — two clocks).
   SSR/first paint: 0 attempts, counter 0 (an honest paused state).
   The schedule lives in rb-ai-clock (ATTEMPT_DELAYS ≤ 1.7 s, so every
   attempt is fully drawn before the evidence-shot settle). */
export function useDrawnAttempts(delays: readonly number[]): number {
  const [drawn, setDrawn] = useState(0);
  useEffect(() => {
    const timers = delays.map((d, i) =>
      setTimeout(() => setDrawn(i + 1), Math.round(d * 1000)));
    return () => timers.forEach((t) => clearTimeout(t));
  }, [delays]);
  return drawn;
}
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

/* the sim grid draws the module's domain-randomisation field
   (simCondAt): light, shadow and friction vary across the cells —
   an empty table would contradict the s3 caption (ORDERS 12:24) */
export function SimGrid({ x = 122, y = 196, cell = 36, cols = 5, rows = 4 }: { x?: number; y?: number; cell?: number; cols?: number; rows?: number }) {
  let d = "";
  for (let i = 0; i <= cols; i++) d += `M ${x + i * cell} ${y} V ${y + rows * cell} `;
  for (let j = 0; j <= rows; j++) d += `M ${x} ${y + j * cell} H ${x + cols * cell} `;
  /* q2: Node/browser trig differ in the last ULP (hydration law) */
  const q2 = (v: number) => Math.round(v * 100) / 100;
  const cells: React.ReactNode[] = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const k = j * cols + i;
      const cond = simCondAt(k);
      const cx = x + i * cell;
      const cy = y + j * cell;
      const bx = cx + 2, by = cy + 2, bw = cell - 4;
      const mid = cell / 2;
      if (cond === "light") {
        /* brighter cell + a small sun (disc with four rays) */
        const rays = [0, 90, 180, 270].map((a) => {
          const r = (a * Math.PI) / 180;
          return <line key={a}
            x1={q2(cx + mid + Math.cos(r) * cell * 0.17)} y1={q2(cy + mid + Math.sin(r) * cell * 0.17)}
            x2={q2(cx + mid + Math.cos(r) * cell * 0.32)} y2={q2(cy + mid + Math.sin(r) * cell * 0.32)}
            stroke={AMBER} strokeWidth={1.3} strokeLinecap="round" />;
        });
        cells.push(
          <g key={k}>
            <rect x={bx} y={by} width={bw} height={bw} rx={3} fill={AMBER} opacity={0.14} />
            <circle cx={cx + mid} cy={cy + mid} r={cell * 0.12} fill="none" stroke={AMBER} strokeWidth={1.3} />
            {rays}
          </g>,
        );
      } else if (cond === "shadow") {
        /* darkened cell + two shadow blobs */
        cells.push(
          <g key={k}>
            <rect x={bx} y={by} width={bw} height={bw} rx={3} fill={INK2} opacity={0.13} />
            <circle cx={q2(cx + cell * 0.6)} cy={q2(cy + cell * 0.38)} r={q2(cell * 0.16)} fill={INK2} opacity={0.4} />
            <circle cx={q2(cx + cell * 0.38)} cy={q2(cy + cell * 0.62)} r={q2(cell * 0.11)} fill={INK2} opacity={0.28} />
          </g>,
        );
      } else if (cond === "friction") {
        /* violet-tinted cell + a grip hatch */
        const hatch = [-0.22, 0, 0.22].map((t) => (
          <line key={t}
            x1={q2(bx + bw * (0.12 + t))} y1={q2(by + bw * 0.88)}
            x2={q2(bx + bw * (0.12 + t) + bw * 0.62)} y2={q2(by + bw * 0.26)}
            stroke="var(--net-violet)" strokeWidth={1.3} strokeLinecap="round" opacity={0.6} />
        ));
        cells.push(
          <g key={k}>
            <rect x={bx} y={by} width={bw} height={bw} rx={3} fill="var(--net-violet)" opacity={0.08} />
            {hatch}
          </g>,
        );
      } else {
        /* calm — the spawn cell stays plain */
        cells.push(
          <rect key={k} x={bx} y={by} width={bw} height={bw} rx={3}
            fill="none" stroke={INK3} strokeWidth={0.6} opacity={0.35} />,
        );
      }
    }
  }
  return (
    <g>
      {cells}
      <path d={d} fill="none" stroke={INK3} strokeWidth={1.1} opacity={0.55} />
    </g>
  );
}

export function SkillGlyph() {
  return (
    <g className="dw-glow-robotics">
      <rect x={-15} y={-15} width={30} height={30} rx={8} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={2} />
      <path d="M 2 -9 L -5 1 L 0 1 L -2 9 L 6 -2 L 1 -2 Z" fill="var(--net-violet)" />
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
