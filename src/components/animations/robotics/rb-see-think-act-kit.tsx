"use client";

/* ============================================================
   Rb-see-think-act glyph kit — the sense→think→act loop parts.
   Node anchors + the three cycle bezier arrows, with mover ride
   routes sampled from the SAME curves (riders track their strokes),
   quantized node glyphs (sensor eye / think box / act motor with
   its command spin) and the corridor rover.
   Imported by rb-see-think-act-scene.tsx exclusively.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";

/* q2 quantizer law — every trig-derived coordinate passes through q2
   (Node/browser trig differ in the last ULP; unquantized coords made
   the server/client geometry strings mismatch) */
const q2 = (v: number) => Math.round(v * 100) / 100;
const rad = (a: number) => (a * Math.PI) / 180;

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export type Pt = [number, number];

/* point at u on a cubic bezier — pure polynomial arithmetic,
   deterministic on every platform */
export function bez(p0: Pt, p1: Pt, p2: Pt, p3: Pt, u: number): Pt {
  const t = clamp01(u);
  const a = (1 - t) * (1 - t) * (1 - t);
  const b = 3 * (1 - t) * (1 - t) * t;
  const c = 3 * (1 - t) * t * t;
  const d = t * t * t;
  return [q2(a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0]), q2(a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1])];
}

/* n-segment polyline sampling of the same curve (mover ride routes) */
export function bezPts(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n: number): Pt[] {
  return Array.from({ length: n + 1 }, (_, k) => bez(p0, p1, p2, p3, k / n));
}

/* the three node anchors — the original triangle, kept */
export const EYE = { x: 480, y: 200 };
export const THINK = { x: 700, y: 380 };
export const ACT = { x: 260, y: 380 };

/* the three cycle arrows (exact original curves) + sampled ride routes */
export const S2T = {
  d: `M ${EYE.x + 62} ${EYE.y + 26} C ${THINK.x - 30} ${THINK.y - 130} ${THINK.x - 20} ${THINK.y - 90} ${THINK.x - 4} ${THINK.y - 52}`,
  head: `M ${THINK.x - 44} ${THINK.y - 44} L ${THINK.x - 2} ${THINK.y - 58} L ${THINK.x - 30} ${THINK.y - 14} Z`,
  route: bezPts([EYE.x + 62, EYE.y + 26], [THINK.x - 30, THINK.y - 130], [THINK.x - 20, THINK.y - 90], [THINK.x - 4, THINK.y - 52], 4),
};

export const T2A = {
  d: `M ${THINK.x - 60} ${THINK.y + 16} C ${THINK.x - 180} ${THINK.y + 60} ${ACT.x + 180} ${THINK.y + 60} ${ACT.x + 62} ${ACT.y + 22}`,
  head: `M ${ACT.x + 52} ${ACT.y + 2} L ${ACT.x + 66} ${ACT.y + 40} L ${ACT.x + 24} ${ACT.y + 22} Z`,
  route: bezPts([THINK.x - 60, THINK.y + 16], [THINK.x - 180, THINK.y + 60], [ACT.x + 180, THINK.y + 60], [ACT.x + 62, ACT.y + 22], 3),
};

export const A2E = {
  d: `M ${ACT.x + 4} ${ACT.y - 52} C ${ACT.x - 20} ${ACT.y - 130} ${EYE.x - 140} ${EYE.y - 60} ${EYE.x - 58} ${EYE.y - 22}`,
  head: `M ${EYE.x - 66} ${EYE.y - 16} L ${EYE.x - 26} ${EYE.y - 30} L ${EYE.x - 44} ${EYE.y + 6} Z`,
};

/* ---------- node glyphs ---------- */

export function EyeGlyph() {
  return (
    <g>
      <circle cx={EYE.x} cy={EYE.y} r={52} fill="var(--card)" stroke="var(--net-cyan)" strokeWidth={2.4} className="dw-glow-networking" />
      <path d={`M ${EYE.x - 30} ${EYE.y} a 30 19 0 1 0 60 0 a 30 19 0 1 0 -60 0`} fill="none" stroke="var(--net-cyan)" strokeWidth={2} />
      <circle cx={EYE.x} cy={EYE.y} r={10} fill="var(--panel)" stroke="var(--net-cyan)" strokeWidth={1.6} />
      <circle cx={EYE.x} cy={EYE.y} r={4} fill="var(--net-cyan)" />
    </g>
  );
}

export function ThinkGlyph() {
  return (
    <g>
      <rect x={THINK.x - 60} y={THINK.y - 40} width={120} height={80} rx={12} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={2.4} />
      <path
        d={`M ${THINK.x - 26} ${THINK.y - 18} L ${THINK.x + 26} ${THINK.y - 18} M ${THINK.x - 26} ${THINK.y} L ${THINK.x + 26} ${THINK.y} M ${THINK.x - 26} ${THINK.y + 18} L ${THINK.x + 8} ${THINK.y + 18}`}
        fill="none" stroke="var(--net-violet)" strokeWidth={1.8}
      />
    </g>
  );
}

/* the act motor — spokes quantized; spinAt fires the command spin
   (a 180° sweep that lands on the motor's own 6-fold symmetry) */
export function ActMotorGlyph({ spinAt = -1 }: { spinAt?: number }) {
  const spokes = [-20, 40, 100, 160, 220, 280].map((a) => ({
    x1: q2(ACT.x + Math.cos(rad(a)) * 16),
    y1: q2(ACT.y + Math.sin(rad(a)) * 16),
    x2: q2(ACT.x + Math.cos(rad(a)) * 34),
    y2: q2(ACT.y + Math.sin(rad(a)) * 34),
  }));
  return (
    <g>
      <circle cx={ACT.x} cy={ACT.y} r={50} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={2.4} />
      <motion.g
        style={{ transformOrigin: `${ACT.x}px ${ACT.y}px` }}
        initial={{ rotate: 0 }}
        animate={spinAt >= 0 ? { rotate: [0, 0, 180] } : { rotate: 0 }}
        transition={spinAt >= 0 ? { delay: spinAt, duration: 0.65, times: [0, 0.3, 1], ease: "linear" } : undefined}
      >
        <g stroke="var(--mod-robotics)" strokeWidth={3.4} strokeLinecap="round">
          {spokes.map((p, i) => (
            <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} />
          ))}
        </g>
      </motion.g>
      <circle cx={ACT.x} cy={ACT.y} r={11} fill="var(--panel)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
    </g>
  );
}

/* the corridor rover (centered at 0,0 — the caller translates it) */
export function RoverGlyph() {
  return (
    <g>
      <rect x={-22} y={-11} width={44} height={22} rx={6} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
      <rect x={-14} y={-7} width={18} height={10} rx={3} fill="var(--mod-robotics)" opacity={0.25} />
      <circle cx={-12} cy={13} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <circle cx={12} cy={13} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <circle cx={15} cy={-3} r={2.4} fill="var(--net-cyan)" />
    </g>
  );
}

/* ---------- step-5 body interiors (the scene owns cards + labels) ---------- */

export function VacuumGlyph() {
  return (
    <g>
      <rect x={270} y={350} width={18} height={80} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
      <circle cx={190} cy={408} r={26} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={2.2} />
      <circle cx={190} cy={408} r={15} fill="var(--panel)" stroke="var(--mod-robotics)" strokeWidth={1.4} />
      <path d="M 216 408 C 234 400 240 396 248 394" fill="none" stroke="var(--net-cyan)" strokeWidth={1.6} strokeDasharray="3 4" />
    </g>
  );
}

export function DroneGlyph() {
  return (
    <g>
      <g stroke="var(--mod-robotics)" strokeWidth={2.2} strokeLinecap="round">
        <line x1={448} y1={382} x2={532} y2={382} />
        <line x1={448} y1={382} x2={448} y2={398} />
        <line x1={532} y1={382} x2={532} y2={398} />
      </g>
      <rect x={478} y={392} width={24} height={16} rx={5} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
      {[448, 532].map((rx) => (
        <g key={rx}>
          <line x1={rx} y1={382} x2={rx - 16} y2={368} stroke="var(--mod-robotics)" strokeWidth={1.8} />
          <line x1={rx} y1={382} x2={rx + 16} y2={368} stroke="var(--mod-robotics)" strokeWidth={1.8} />
          <circle cx={rx - 16} cy={368} r={9} fill="var(--panel)" stroke="var(--mod-robotics)" strokeWidth={1.4} />
          <circle cx={rx + 16} cy={368} r={9} fill="var(--panel)" stroke="var(--mod-robotics)" strokeWidth={1.4} />
        </g>
      ))}
      {/* balance arrows */}
      <path d="M 490 340 L 490 324 M 484 330 L 490 322 L 496 330" fill="none" stroke="var(--net-cyan)" strokeWidth={1.8} />
      <path d="M 490 348 L 490 364 M 484 358 L 490 366 L 496 358" fill="none" stroke="var(--net-cyan)" strokeWidth={1.8} />
    </g>
  );
}

export function CobotGlyph() {
  return (
    <g>
      <line x1={650} y1={430} x2={850} y2={430} stroke="var(--ink-3)" strokeWidth={2} />
      {/* human hand reaching in */}
      <g stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round">
        <path d="M 850 396 L 806 396 L 794 386" fill="none" />
        {[0, 1, 2].map((k) => (
          <line key={k} x1={806} y1={396} x2={796} y2={402 + k * 7} />
        ))}
      </g>
      {/* the arm easing away */}
      <g transform="translate(700 430)">
        <g transform="rotate(-70)">
          <rect x={-6} y={-7} width={84} height={14} rx={7} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
          <g transform="translate(76 0)">
            <g transform="rotate(46)">
              <rect x={-5} y={-5} width={64} height={10} rx={5} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
              <circle cx={58} cy={0} r={8} fill="var(--card)" stroke="var(--net-green)" strokeWidth={1.8} />
              <circle cx={58} cy={0} r={3} fill="var(--net-green)" />
            </g>
          </g>
        </g>
      </g>
      <circle cx={700} cy={430} r={7} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
    </g>
  );
}
