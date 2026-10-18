"use client";

/* ============================================================
   Rb-localization glyph kit — player-clock easings, hand-authored
   scatter tables, robot glyphs, satellite, landmark ping, corridor
   furniture, flow geometry. Pure geometry only (no prose — labels
   live in rb-localization-labels.ts); imported by
   rb-localization-scene.tsx exclusively.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK3 = "var(--ink-3)";

/* ---------- player-clock helpers (deterministic) ---------- */

/** smoothstep — ease-out glide for the travel beat */
export const smooth = (t: number) => t * t * (3 - 2 * t);
/** fract with negative-safe wrap (flow dots ride stepT around the clock) */
export const frac = (x: number) => x - Math.floor(x);
/** q2 quantizer — EVERY trig-derived coordinate passes through here
 *  (Node/browser ULP hydration law) */
export const q2 = (v: number) => Math.round(v * 100) / 100;

const easeOutCubic = (u: number) => 1 - Math.pow(1 - u, 3);
const easeInOutCubic = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);

/* ---------- the particle-cloud clock (§6 polish brief) ----------
   beat A (0→0.35)  motion SCATTERS — the cloud swells to full spread
   beat B (0.35→1)  sensing WEIGHS — it collapses onto the belief pose */
const CLOUD_SPLIT = 0.35;
export function cloudSpread(stepT: number): number {
  if (stepT < CLOUD_SPLIT) return 0.55 + 0.45 * easeOutCubic(stepT / CLOUD_SPLIT);
  return 1 - 0.9 * easeInOutCubic((stepT - CLOUD_SPLIT) / (1 - CLOUD_SPLIT));
}

/* ---------- HAND-AUTHORED scatter table (no hash, no PRNG):
   26 pose hypotheses [dx, dy, weak] around the belief pose — spread
   stays inside the corridor walls (|dy| ≤ 112 up, ≤ 84 down); weak
   hypotheses (cyan) fade away as sensing weighs the cloud ---------- */
export const SCATTER: Array<[number, number, 0 | 1]> = [
  [-178, -40, 0], [96, -74, 0], [34, -96, 1], [130, -18, 0], [-64, -84, 0],
  [-96, 18, 1], [122, 44, 0], [58, 84, 0], [-158, -8, 0], [-34, 84, 1],
  [88, -46, 0], [-96, 52, 0], [12, 78, 0], [142, 12, 1], [-150, -70, 0],
  [66, 68, 0], [-44, -108, 1], [108, 74, 0], [-128, 68, 1], [26, -112, 0],
  [-136, 78, 0], [148, -44, 0], [-16, 84, 1], [74, -104, 0], [-58, -30, 0],
  [44, 36, 0],
];

/* hand-authored lidar-return jitter for the scan card (16 dots) */
export const SCAN_JITTER: Array<[number, number]> = [
  [0.8, -1.1], [-1.4, 0.7], [1.1, 1.3], [-0.7, -1.4],
  [1.3, 0.4], [-1.0, 1.0], [0.5, -0.8], [-1.2, -0.5],
  [1.0, 1.2], [-0.6, 1.3], [1.4, -0.9], [-0.9, -1.2],
  [0.3, 1.4], [-1.3, 0.2], [0.9, -1.3], [-0.4, -1.0],
];

/* ---------- the AMCL flow curves (map in, scan in, pose out) ---------- */
export const FLOW_IN_MAP = {
  p0: [320, 230] as [number, number],
  c1: [360, 240] as [number, number],
  c2: [370, 260] as [number, number],
  p3: [388, 280] as [number, number],
};
export const FLOW_IN_SCAN = {
  p0: [320, 380] as [number, number],
  c1: [360, 370] as [number, number],
  c2: [370, 350] as [number, number],
  p3: [388, 330] as [number, number],
};
export const FLOW_OUT: Array<[number, number]> = [
  [570, 310],
  [660, 310],
];

/* cubic bezier point at parameter b (flow dots on the AMCL curves) */
export function cubicAt(
  p0: [number, number], c1: [number, number], c2: [number, number], p3: [number, number], b: number
): [number, number] {
  const u = 1 - b;
  const w0 = u * u * u, w1 = 3 * u * u * b, w2 = 3 * u * b * b, w3 = b * b * b;
  return [
    w0 * p0[0] + w1 * c1[0] + w2 * c2[0] + w3 * p3[0],
    w0 * p0[1] + w1 * c1[1] + w2 * c2[1] + w3 * p3[1],
  ];
}

/* ---------- the odometry robot — wheels spin with the clock ---------- */
export function OdoRobot({ x, y, stepT }: { x: number; y: number; stepT: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-17} y={-11} width={34} height={22} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      {[-8, 8].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={15} r={6} fill="var(--card)" stroke={INK3} strokeWidth={1.5} />
          {[0, 1, 2].map((k) => {
            const a = k * 2.1 + stepT * 12.6;
            return (
              <line
                key={k}
                x1={q2(wx + Math.cos(a) * 4)}
                y1={q2(15 + Math.sin(a) * 4)}
                x2={q2(wx + Math.cos(a) * 6.5)}
                y2={q2(15 + Math.sin(a) * 6.5)}
                stroke={AMBER}
                strokeWidth={1.4}
              />
            );
          })}
        </g>
      ))}
    </g>
  );
}

/* ---------- the rover chassis (centered; big = the true-pose robot) ---------- */
export function Chassis({ cx, cy, big = false, eyes = false, dot }: {
  cx: number; cy: number; big?: boolean; eyes?: boolean; dot?: string;
}) {
  const w = big ? 40 : 36;
  const h = big ? 26 : 24;
  const wy = big ? 17 : 16;
  return (
    <g>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <circle cx={cx - 8} cy={cy + wy} r={6} fill="var(--card)" stroke={INK3} strokeWidth={1.5} />
      <circle cx={cx + 8} cy={cy + wy} r={6} fill="var(--card)" stroke={INK3} strokeWidth={1.5} />
      {eyes ? (
        <g fill={CYAN}>
          <circle cx={cx - 6} cy={cy} r={2.4} />
          <circle cx={cx + 6} cy={cy} r={2.4} />
        </g>
      ) : null}
      {dot ? <circle cx={cx} cy={cy - 6} r={3.2} fill={dot} /> : null}
    </g>
  );
}

/* ---------- satellite — panels + a signal line that DRAWS itself ---------- */
export function Satellite({ sx, sy, fx, fy, delay = 0 }: {
  sx: number; sy: number; fx: number; fy: number; delay?: number;
}) {
  return (
    <g>
      <rect x={sx - 10} y={sy - 7} width={20} height={14} rx={2} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
      <line x1={sx - 14} y1={sy - 4} x2={sx - 10} y2={sy - 4} stroke={GREEN} strokeWidth={1.4} />
      <line x1={sx + 10} y1={sy - 4} x2={sx + 14} y2={sy - 4} stroke={GREEN} strokeWidth={1.4} />
      <motion.line
        x1={sx} y1={sy + 7} x2={fx} y2={fy}
        stroke={GREEN} strokeWidth={1} strokeDasharray="3 4"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ delay, duration: 0.8, ease: "linear" }}
      />
    </g>
  );
}

/* ---------- landmark ping — expanding ring at a fixed delay
   (framer r/opacity keyframes, NOT SMIL) ---------- */
export function Ping({ x, y, color = GREEN, delay = 0, rMax = 20 }: {
  x: number; y: number; color?: string; delay?: number; rMax?: number;
}) {
  return (
    <motion.circle
      cx={x} cy={y} fill="none" stroke={color} strokeWidth={1.8}
      initial={{ r: 5, opacity: 0 }}
      animate={{ r: [5, rMax], opacity: [0.8, 0] }}
      transition={{ delay, duration: 1.2, times: [0, 1], ease: "linear", repeat: Infinity, repeatDelay: 1.0 }}
    />
  );
}

/* ---------- corridor furniture: walls + landmark notches (step 4) ---------- */
export function CorridorWalls() {
  return (
    <g>
      <g stroke={INK3} strokeWidth={2} fill="none" opacity={0.4}>
        <path d="M 180 200 L 780 200 M 180 420 L 780 420" />
      </g>
      <g stroke={INK3} strokeWidth={2} opacity={0.55}>
        <line x1={300} y1={200} x2={300} y2={190} />
        <line x1={680} y1={200} x2={680} y2={190} />
        <line x1={300} y1={420} x2={300} y2={430} />
        <line x1={680} y1={420} x2={680} y2={430} />
      </g>
    </g>
  );
}

/* ---------- flow-stream dots riding the player clock ---------- */
export function Stream({ dots, color }: { dots: Array<[number, number]>; color: string }) {
  return (
    <g>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} fill={color} opacity={0.9} />
      ))}
    </g>
  );
}

/* ---------- the linking-question medallion (step 1) ---------- */
export function QuestionMedallion() {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, ...EASE }} style={{ transformOrigin: "480px 320px" }}>
      <line x1={480} y1={300} x2={480} y2={305} stroke={ACC} strokeWidth={2} strokeDasharray="4 6" />
      <line x1={480} y1={335} x2={480} y2={340} stroke={ACC} strokeWidth={2} strokeDasharray="4 6" />
      <circle cx={480} cy={320} r={14} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
      {/* the "?" bobs on a keyframe beat — the question never rests */}
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ delay: 1.8, duration: 1.2, times: [0, 0.5, 1], repeat: Infinity, repeatDelay: 1.4 }}>
        <Lbl x={480} y={321} size={16} weight={800} fill={ACC}>?</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- AMCL input cards (step 5): the map + the lidar scan ---------- */
export function AmclInputs({ mapTitle, scanTitle }: { mapTitle: string; scanTitle: string }) {
  return (
    <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
      <rect x={120} y={170} width={200} height={120} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
      <g stroke={INK3} strokeWidth={1.8} fill="none" opacity={0.55}>
        <path d="M 150 220 L 260 220 M 150 260 L 260 260 M 210 220 L 210 260" />
      </g>
      <Lbl x={220} y={200} size={14} fill={VIOLET}>{mapTitle}</Lbl>
      <rect x={120} y={320} width={200} height={120} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
      {SCAN_JITTER.map(([jx, jy], i) => (
        <circle key={i} cx={150 + (i % 8) * 18 + jx * 3} cy={356 + Math.floor(i / 8) * 46 + jy * 3} r={2.4} fill={GREEN} />
      ))}
      <Lbl x={220} y={424} size={14} fill={GREEN}>{scanTitle}</Lbl>
    </motion.g>
  );
}

/* ---------- AMCL output consumer (step 5): mini map + the live pose ---------- */
export function AmclConsumer({ poseTitle }: { poseTitle: string }) {
  return (
    <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, ...EASE }}>
      <rect x={680} y={250} width={180} height={120} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
      <g stroke={INK3} strokeWidth={1.6} fill="none" opacity={0.5}>
        <path d="M 704 284 L 836 284 M 704 336 L 836 336 M 770 284 L 770 336" />
      </g>
      <Ping x={740} y={310} color={CYAN} delay={2.1} rMax={16} />
      <circle cx={740} cy={310} r={5.5} fill={CYAN} />
      <line x1={740} y1={310} x2={758} y2={302} stroke={CYAN} strokeWidth={1.8} />
      <Lbl x={770} y={356} size={14} fill={CYAN}>{poseTitle}</Lbl>
    </motion.g>
  );
}
