"use client";

/* Drones kit — airframe glyphs: the fixed-wing side profile and the
   airfoil cross-section.
   Split from kit.tsx (Q8.2); the kit's design laws live in kit.tsx. */

import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { SCENE_EASE } from "../motion";
import { DR_ACCENT } from "./kit-tokens";

/* ------------------------------------------------------------
   PlaneSide — fixed-wing profile with V-tail and elevons
   ------------------------------------------------------------ */

export function PlaneSide({
  x,
  y,
  scale = 1,
  elevon = 0,
  color = DR_ACCENT,
  label,
  spinning = true,
}: {
  x: number;
  y: number;
  scale?: number;
  /** −1..1 — elevon deflection (negative = trailing edge down) */
  elevon?: number;
  color?: string;
  label?: string;
  /** Q6.3 motion review opt-out: quiet the propeller loop when the
      step's focal movement is elsewhere (parked/loading aircraft) —
      same pattern as Rotor/QuadTop's `spin` and the rotor bell's
      `spinning` gate below. Default true preserves every call site. */
  spinning?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* fuselage */}
      <path
        d="M -96 0 C -86 -12 -60 -16 -20 -16 L 64 -14 C 84 -12 96 -6 100 0 C 96 6 84 12 64 14 L -20 16 C -60 16 -86 12 -96 0 Z"
        fill="var(--card)"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
        className="dw-elev"
      />
      {/* main wing (side view: a horizontal slab through the fuselage) */}
      <path d="M -34 -4 L 30 -4 L 34 6 L -30 6 Z" fill={color} opacity={0.2} stroke={color} strokeWidth={1.4} />
      {/* V-tail — two fins forming the V (course: V-tail / MQ-9) */}
      <path d="M -78 -10 L -96 -34 L -84 -36 L -62 -12 Z" fill="var(--card)" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M -78 10 L -96 34 L -84 36 L -62 12 Z" fill="var(--card)" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
      {/* elevon — the moving control surface on the wing trailing edge */}
      <motion.g animate={{ rotate: elevon * 22 }} transition={SCENE_EASE} style={{ transformOrigin: "30px 1px" }}>
        <path d="M 30 -3 L 48 -3 L 52 4 L 32 4 Z" fill="var(--net-amber)" opacity={0.85} stroke="var(--net-amber)" strokeWidth={1.2} />
      </motion.g>
      {/* propeller nose (electric tractor) — was SMIL rotate 0;360
          dur=0.5s indefinite; framer loop, same period */}
      <g transform="translate(104 0)">
        <line x1={-4} y1={0} x2={4} y2={0} stroke={color} strokeWidth={2} />
        <motion.g animate={spinning ? { rotate: 360 } : undefined} transition={spinning ? { repeat: Infinity, duration: 0.5, ease: "linear" } : undefined} style={{ transformOrigin: "0px 0px" }}>
          <line x1={0} y1={-14} x2={0} y2={14} stroke={color} strokeWidth={2.4} strokeLinecap="round" opacity={0.75} />
        </motion.g>
      </g>
      {label ? (
        <Lbl x={0} y={44} size={13.5} fill="var(--ink-2)">
          {label}
        </Lbl>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------
   WingSection — airfoil cross-section for lift scenes
   ------------------------------------------------------------ */

export function WingSection({
  x,
  y,
  w = 220,
  color = DR_ACCENT,
  chordLabel,
}: {
  x: number;
  y: number;
  w?: number;
  color?: string;
  chordLabel?: string;
}) {
  const h = w * 0.17;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* airfoil — flat underside, cambered top (the lift shape) */}
      <path
        d={`M ${-w / 2} ${h * 0.35} C ${-w * 0.28} ${-h} ${w * 0.3} ${-h} ${w / 2} ${h * 0.35} L ${-w / 2} ${h * 0.35} Z`}
        fill="var(--card)"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
        className="dw-elev"
      />
      {/* chord line */}
      <line x1={-w / 2} y1={h * 0.35} x2={w / 2} y2={h * 0.35} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="4 5" />
      {chordLabel ? (
        <Lbl x={0} y={h * 0.35 + 20} size={13.5} fill="var(--ink-3)">
          {chordLabel}
        </Lbl>
      ) : null}
    </g>
  );
}
