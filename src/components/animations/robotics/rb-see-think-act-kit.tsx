"use client";

/* ============================================================
   Rb-see-think-act glyph kit — the sense→think→act loop parts.
   Node anchors + the three cycle bezier arrows, with mover ride
   routes sampled from the SAME curves (riders track their strokes),
   quantized node glyphs (sensor eye / think box / act motor with
   its command spin) — plus the D13 derived metre views: every
   robot in this concept is the rb-kit ONE robot (MobileRobotGlyph)
   or the rb-kit arm (ArmGlyph) placed through a fitView-derived
   view at metre poses, never hand-placed pixels. The retired box
   figures (RoverGlyph / VacuumGlyph / CobotGlyph) are GONE — the
   kit keeps only non-robot glyphs (D13 §5 kit rules).
   Imported by rb-see-think-act-scene.tsx exclusively.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { fitView, makeView, type Bounds, type View } from "./rb-kit";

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

/* ---------- node glyphs (the diagram's own icons — not robots) ---------- */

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

/* ---------- the derived metre views (D13: fitView, never hand-placed) ----------
   Layout bands follow the accepted D7 pattern (rb-slam-scene-parts): each
   world fits into the teaching area BELOW the header band (title + hint,
   y ≤ 140) and ABOVE the bottom furniture lane (footer chips, 64 px). The
   three worlds are the metre equivalents of this scene's retired
   fixed-pixel floors, authored at 100 px/m so the old choreography ports
   one-to-one; the scale itself always falls out of fitView. */

const AREA_Y = 152;
const AREA_H = 540 - AREA_Y - 64; /* 324 */

function fitBand(bounds: Bounds, pad: number): View {
  const f = fitView(bounds, 960, AREA_H, pad);
  return makeView({ x: f.origin.x, y: f.origin.y + AREA_Y }, f.pxPerM);
}

/* step 2 floor (the confident blind): a 6.6 × 2.7 m corridor — the
   height-bound fit gives 102.22 px/m, floor ≈ 675 × 276 px centred
   under the header band (the old card's exact spot). */
export const CORRIDOR = { w: 6.6, h: 2.7 };
export const CORRIDOR_VIEW: View = fitBand({ minX: 0, minY: 0, maxX: CORRIDOR.w, maxY: CORRIDOR.h }, 24);

/* the blind drive, in metres: lane offset, chassis-centre x at drive
   start / at impact, the recoil, the box on the lane, the pose the
   glyph holds while the keyframed screen offset replays the drive */
export const DRIVE_Y = 0.5;
export const DRIVE = { from: 2.25, hit: 3.05, recoil: 0.07 };
export const OBSTACLE = { x0: 3.7, x1: 4.2, y0: 0.4, y1: 0.75 };
export const BLIND_POSE = { x: DRIVE.hit, y: DRIVE_Y, th: 0 };

/* step 3 floor (closing the loop): a 5.6 × 2.7 m floor + 0.2 m label
   margin — height-bound fit gives 89.03 px/m and a floor right edge
   ≈ x 729, clear of the error-bar card at x 740. */
export const CONVERGE = { w: 5.6, h: 2.7 };
const CONVERGE_MARGIN = 0.2;
export const CONVERGE_VIEW: View = fitBand(
  { minX: -CONVERGE_MARGIN, minY: -CONVERGE_MARGIN, maxX: CONVERGE.w + CONVERGE_MARGIN, maxY: CONVERGE.h + CONVERGE_MARGIN },
  24,
);

/* the desired path in metres + the error sag (the old 26 px inset
   reads as 0.29 m at this scale); the actual path's controls sag by
   live error × sag along the same 1.4/2.6 · 0.8/1.8 shape as before */
export const CONVERGE_PATH = {
  from: [0.4, 0.5] as Pt,
  c1: [1.6, 1.05] as Pt,
  c2: [3.1, 1.5] as Pt,
  to: [5.1, 1.9] as Pt,
  sag: 0.29,
};

/* step 5 (every robot, one loop): ONE platform view for the two mobile
   bodies — the declared 2.76 m height pins the height-bound fitView
   scale at exactly 100 px/m (0.40 m chassis = 40 px), the corridor's
   platform scale; the bodies sit 2.6 m apart under their cards. */
export const TRIO_VIEW: View = fitBand({ minX: 0, minY: 0, maxX: 5.2, maxY: 2.76 }, 24);
export const TRIO_POSES = {
  vacuum: { x: 0.1, y: 0.92, th: 0 },
  rover: { x: 2.7, y: 0.92, th: 0 },
};

/* the cobot is the rb-kit arm: its 0.95 m fit envelope (links
   [0.5, 0.4] reach 0.9 m) fitted into the third card's 240 × 270 box
   at stage (630, 190) so the pedestal lands mid-card */
export const ARM_VIEW: View = (() => {
  const f = fitView({ minX: -0.25, minY: -0.1, maxX: 0.7, maxY: 0.85 }, 240, 270, 24);
  return makeView({ x: 630 + f.origin.x, y: 190 + f.origin.y }, f.pxPerM);
})();
export const ARM_Q = [0.9, 0.7];
export const ARM_LINKS = [0.5, 0.4];
