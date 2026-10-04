"use client";

/* Drones kit — hardware parts: LiPo battery, brushless motor, antenna,
   RC transmitter and servo.
   Split from kit.tsx (Q8.2); the kit's design laws live in kit.tsx. */

import { motion } from "framer-motion";
import { Lbl, modTextSafe } from "../shared";
import { SCENE_EASE } from "../motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { DR_ACCENT } from "./kit-tokens";

/* ------------------------------------------------------------
   BatteryGlyph — LiPo pack with S cells + rating chips
   ------------------------------------------------------------ */

export function BatteryGlyph({
  x,
  y,
  cells = 6,
  level = 1,
  color = DR_ACCENT,
  label,
}: {
  x: number;
  y: number;
  cells?: number;
  /** 0..1 fill level */
  level?: number;
  color?: string;
  label?: string;
}) {
  const cellW = 20;
  const w = cells * cellW + 8;
  const h = 44;
  const bodyW = Math.max(0, Math.min(1, level)) * (w - 4);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="var(--card)" stroke={color} strokeWidth={2} className="dw-elev" />
      {/* terminal */}
      <rect x={w / 2} y={-6} width={8} height={12} rx={2} fill={color} />
      {/* level fill */}
      <rect x={-w / 2 + 2} y={-h / 2 + 2} width={bodyW} height={h - 4} rx={4} fill={color} opacity={0.28} />
      {/* cell separators (S count) */}
      {Array.from({ length: cells - 1 }, (_, i) => (
        <line key={i} x1={-w / 2 + 4 + (i + 1) * cellW} y1={-h / 2 + 5} x2={-w / 2 + 4 + (i + 1) * cellW} y2={h / 2 - 5} stroke="var(--ink-3)" strokeWidth={1} opacity={0.7} />
      ))}
      {label ? (
        <Lbl x={0} y={h / 2 + 18} size={13.5} weight={700} fill={modTextSafe(color)}>
          {label}
        </Lbl>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------
   MotorGlyph — brushless motor: stator windings + rotor magnets
   ------------------------------------------------------------ */

export function MotorGlyph({
  x,
  y,
  scale = 1,
  spinning = false,
  color = DR_ACCENT,
  label,
}: {
  x: number;
  y: number;
  scale?: number;
  spinning?: boolean;
  color?: string;
  label?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* rotor bell (outer) — spins with its magnets; was SMIL rotate
          0;360 dur=1.1s indefinite, gated on `spinning` — same gating
          and period on the framer loop */}
      <motion.g
        animate={spinning ? { rotate: 360 } : undefined}
        transition={spinning ? { repeat: Infinity, duration: 1.1, ease: "linear" } : undefined}
        style={{ transformOrigin: "0px 0px" }}
      >
        <circle r={34} fill="var(--card)" stroke={color} strokeWidth={2.2} className="dw-elev" />
        {/* magnets: 4 arcs on the bell */}
        {[0, 90, 180, 270].map((a) => (
          <path
            key={a}
            d="M 27 0 A 27 27 0 0 1 19 19"
            fill="none"
            stroke="var(--net-amber)"
            strokeWidth={5}
            opacity={0.75}
            transform={`rotate(${a})`}
          />
        ))}
      </motion.g>
      {/* stator — windings in the core */}
      <circle r={20} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.4} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <line
          key={`w${a}`}
          x1={0}
          y1={0}
          x2={16}
          y2={0}
          stroke="var(--danger)"
          strokeWidth={4}
          strokeLinecap="round"
          opacity={0.6}
          transform={`rotate(${a})`}
        />
      ))}
      {/* shaft */}
      <circle r={5} fill={color} />
      {label ? (
        <Lbl x={0} y={52} size={13.5} weight={700} fill={modTextSafe(color)}>
          {label}
        </Lbl>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------
   AntennaGlyph — radiating antenna with breathing ripples
   ------------------------------------------------------------ */

export function AntennaGlyph({
  x,
  y,
  color = DR_ACCENT,
  radiating = true,
  flip = false,
  label,
}: {
  x: number;
  y: number;
  color?: string;
  radiating?: boolean;
  /** flip for ground antennas pointing up vs air antennas pointing down */
  flip?: boolean;
  label?: string;
}) {
  const dir = flip ? -1 : 1;
  /* Q6.2 — the ripple is an OPACITY loop, which MotionConfig's reduced
     motion deliberately keeps animating (only transforms are skipped).
     An antenna ripple must be fully static under reduce: gate it on the
     live media query and freeze at the mid composed frame (0.5 ≈ mid of
     the 0.8→0.2 pulse). */
  const reduced = usePrefersReducedMotion();
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1={0} y1={0} x2={0} y2={-26 * dir} stroke={color} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={0} cy={-28 * dir} r={3.4} fill={color} />
      {radiating ? (
        <g>
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M -10 ${-26 * dir} a 14 14 0 0 1 20 0`}
              fill="none"
              stroke={color}
              strokeWidth={1.6}
              transform={`translate(0 ${-i * 12 * dir - 6 * dir}) scale(1 ${1 + i * 0.35})`}
              opacity={reduced ? 0.5 : undefined}
              /* was the SMIL opacity pulse 0.8→0.2→0.8 dur={(2.4+i*0.6)s}
                 indefinite — same keyframes/period, linear, seamless;
                 Q6.2: gated off entirely under prefers-reduced-motion */
              animate={reduced ? undefined : { opacity: [0.8, 0.2, 0.8] }}
              transition={reduced ? undefined : { duration: 2.4 + i * 0.6, repeat: Infinity, ease: "linear" }}
            />
          ))}
        </g>
      ) : null}
      {label ? (
        <Lbl x={0} y={16} size={13.5} fill="var(--ink-2)">
          {label}
        </Lbl>
      ) : null}
    </g>
  );
}
/* ------------------------------------------------------------
   RcGlyph — RC transmitter with two sticks
   ------------------------------------------------------------ */

export function RcGlyph({
  x,
  y,
  scale = 1,
  color = DR_ACCENT,
  stickL = { x: 0, y: 0 },
  stickR = { x: 0, y: 0 },
  label,
}: {
  x: number;
  y: number;
  scale?: number;
  color?: string;
  stickL?: { x: number; y: number };
  stickR?: { x: number; y: number };
  label?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-34} y={-24} width={68} height={48} rx={10} fill="var(--card)" stroke={color} strokeWidth={2} className="dw-elev" />
      <rect x={-26} y={-16} width={24} height={32} rx={6} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.2} />
      <rect x={2} y={-16} width={24} height={32} rx={6} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.2} />
      <line x1={-14} y1={0} x2={-14 + stickL.x * 8} y2={0 + stickL.y * 12} stroke={color} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={-14 + stickL.x * 8} cy={stickL.y * 12} r={3.4} fill={color} />
      <line x1={14} y1={0} x2={14 + stickR.x * 8} y2={0 + stickR.y * 12} stroke={color} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={14 + stickR.x * 8} cy={stickR.y * 12} r={3.4} fill={color} />
      {/* antenna */}
      <line x1={30} y1={-20} x2={44} y2={-40} stroke={color} strokeWidth={2} strokeLinecap="round" />
      {label ? (
        <Lbl x={0} y={40} size={13.5} fill="var(--ink-2)">
          {label}
        </Lbl>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------
   ServoGlyph — servo motor moving a control surface
   ------------------------------------------------------------ */

export function ServoGlyph({
  x,
  y,
  angle = 0,
  color = DR_ACCENT,
  label,
}: {
  x: number;
  y: number;
  /** −1..1 deflection of the output arm */
  angle?: number;
  color?: string;
  label?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-18} y={-14} width={36} height={28} rx={4} fill="var(--card)" stroke={color} strokeWidth={1.8} className="dw-elev" />
      <circle cx={0} cy={0} r={5} fill="var(--panel)" stroke={color} strokeWidth={1.4} />
      <motion.g animate={{ rotate: angle * 60 }} transition={SCENE_EASE} style={{ transformOrigin: "0px 0px" }}>
        <rect x={0} y={-2.5} width={26} height={5} rx={2.5} fill="var(--net-amber)" />
      </motion.g>
      {label ? (
        <Lbl x={0} y={30} size={13.5} fill="var(--ink-2)">
          {label}
        </Lbl>
      ) : null}
    </g>
  );
}
