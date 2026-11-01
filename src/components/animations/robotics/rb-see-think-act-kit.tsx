"use client";

/* ============================================================
   Rb-see-think-act glyph kit — the sense→think→act loop parts.
   Quantized node glyphs (sensor eye / think box / act motor with
   its command spin) + the D13 derived metre views. EVERY number
   the glyphs and views draw comes from src/lib/sta/sta.ts (the
   ONE pure module: cycle, arrows, worlds) — this kit keeps only
   the React glyphs and the fitView derivations, so the drawn
   geometry and the CI laws cannot disagree. The retired box
   figures are GONE — the kit keeps only non-robot glyphs (D13
   §5 kit rules); every robot is the rb-kit ONE robot (Mobile-
   RobotGlyph) or the rb-kit arm (ArmGlyph) at a module pose
   through a derived view, never hand-placed pixels.
   Imported by rb-see-think-act-scene.tsx exclusively.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { fitView, makeView, q2, type Bounds, type View } from "./rb-kit";
import { ACT, ARM_ENVELOPE, CONVERGE_BOUNDS, CORRIDOR_BOUNDS, EYE, THINK, TRIO_BOUNDS } from "@/lib/sta/sta";

const rad = (a: number) => (a * Math.PI) / 180;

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

/* the act motor moved to rb-kit/actuator-glyphs.tsx as ActMotorIcon per
   LAW §8 / ORDERS 02:20 (drawing verbatim, ACT as a prop — the kit imports
   nothing shared; renamed per the WheelGlyph→NodeWheelIcon precedent).
   Re-exported here so the scene files keep one import surface. */
export { ActMotorIcon } from "./rb-kit";

/* ---------- the derived metre views (D13: fitView, never hand-placed) ----------
   The bounds are the MODULE's metre worlds; the fit is this kit's one job.
   Layout bands follow the accepted D7 pattern (rb-slam-scene-parts): each
   world fits into the teaching area BELOW the header band (title + hint,
   y ≤ 140) and ABOVE the bottom furniture lane (footer chips, 64 px). */

const AREA_Y = 152;
const AREA_H = 540 - AREA_Y - 64; /* 324 */

function fitBand(bounds: Bounds, pad: number): View {
  const f = fitView(bounds, 960, AREA_H, pad);
  return makeView({ x: f.origin.x, y: f.origin.y + AREA_Y }, f.pxPerM);
}

/* step 2 floor (the confident blind): the module's 6.6 × 2.7 m
   corridor — height-bound fit ≈ 102.22 px/m, floor ≈ 675 × 276 px
   centred under the header band (the old card's exact spot). */
export const CORRIDOR_VIEW: View = fitBand(CORRIDOR_BOUNDS, 24);

/* step 3 floor (closing the loop): the module's 5.6 × 2.7 m floor
   + its 0.2 m label margin — height-bound fit gives 89.03 px/m and
   a floor right edge ≈ x 729, clear of the error-bar card at x 740. */
export const CONVERGE_VIEW: View = fitBand(CONVERGE_BOUNDS, 24);

/* step 5 (every robot, one loop): ONE platform view for the two mobile
   bodies — the module's declared 2.76 m height pins the height-bound
   fitView scale at exactly 100 px/m (0.40 m chassis = 40 px), the
   corridor's platform scale; the bodies sit 2.6 m apart under their cards. */
export const TRIO_VIEW: View = fitBand(TRIO_BOUNDS, 24);

/* the cobot arm view: the module's 0.95 m fit envelope fitted into
   the third card's 240 × 270 box at stage (630, 190) so the
   pedestal lands mid-card (the card slot is this kit's screen job) */
export const ARM_VIEW: View = (() => {
  const f = fitView(ARM_ENVELOPE, 240, 270, 24);
  return makeView({ x: 630 + f.origin.x, y: 190 + f.origin.y }, f.pxPerM);
})();
