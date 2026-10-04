"use client";

/* Drones kit — rotor primitives: the signature spinning Rotor, the
   top-down quadcopter and the per-motor throttle arc ring.
   Split from kit.tsx (Q8.2); the kit's design laws live in kit.tsx. */

import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { SCENE_EASE } from "../motion";
import { DR_ACCENT } from "./kit-tokens";

/* ------------------------------------------------------------
   Rotor — continuous spin with an explicit direction (CW / CCW)
   The module's signature primitive: `dir` is the course law —
   adjacent motors counter-rotate, diagonals match.
   ------------------------------------------------------------ */

export function Rotor({
  x,
  y,
  r = 26,
  dir = 1,
  dur = 2.6,
  spin = true,
  color = DR_ACCENT,
  label,
  glow = false,
  "data-motion-map": motionMap,
}: {
  x: number;
  y: number;
  r?: number;
  /** +1 clockwise, −1 counter-clockwise */
  dir?: 1 | -1;
  /** seconds per revolution (rotor speed: smaller = faster) */
  dur?: number;
  spin?: boolean;
  color?: string;
  /** motor number, drawn as the course's numbered motors */
  label?: number;
  glow?: boolean;
  /** P03-B1: the motion-map claim now reaches the DOM — it used to
      be accepted by JSX data-* typing and silently dropped */
  "data-motion-map"?: string;
}) {
  const blades = r * 0.82;
  return (
    <g transform={`translate(${x} ${y})`} data-motion-map={motionMap}>
      {glow ? <circle r={r * 1.25} fill="none" stroke={color} strokeWidth={1} opacity={0.35} /> : null}
      <circle r={r} fill="var(--card)" stroke={color} strokeWidth={1.6} className={glow ? "dw-glow-drones" : undefined} />
      {/* was the SMIL spin element (values `0;${dir * 360}` dur={dur}s
          indefinite) — same period and CW/CCW law, linear easing, and
          the 0≡360 wrap makes the repeat seamless */}
      <motion.g
        animate={spin ? { rotate: dir * 360 } : undefined}
        transition={spin ? { repeat: Infinity, duration: dur, ease: "linear" } : undefined}
        style={{ transformOrigin: "0px 0px" }}
      >
        <line x1={-blades} y1={0} x2={blades} y2={0} stroke={color} strokeWidth={2.6} strokeLinecap="round" opacity={0.85} />
        <line x1={0} y1={-blades} x2={0} y2={blades} stroke={color} strokeWidth={2.6} strokeLinecap="round" opacity={0.55} />
      </motion.g>
      <circle r={r * 0.18} fill={color} opacity={0.9} />
      {/* direction glyph: arc arrow hinting CW or CCW */}
      <path
        d={dir === 1 ? `M ${r + 4} -6 a ${r + 6} ${r + 6} 0 0 1 6 10` : `M ${-r - 4} 6 a ${r + 6} ${r + 6} 0 0 1 -6 -10`}
        fill="none"
        stroke="var(--net-amber)"
        strokeWidth={1.6}
        opacity={0.85}
      />
      {label !== undefined ? (
        <g>
          <circle cx={-r - 8} cy={-r - 8} r={11} fill={color} />
          <Lbl x={-r - 8} y={-r - 7} size={13.5} weight={700} fill="var(--card)">
            {label}
          </Lbl>
        </g>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------
   QuadTop — top-down quadcopter, the course's numbered motors
   motorSpeeds: 0..1 per rotor → drawn as throttle arcs.
   ------------------------------------------------------------ */

/** CW/CCW layout — course law: adjacent opposite, diagonal same.
 *  Numbering follows the lesson board: motors 1..4. */
const QUAD_DIRS: Array<1 | -1> = [-1, 1, -1, 1];

export function QuadTop({
  x,
  y,
  arm = 88,
  motorSpeeds = [0.55, 0.55, 0.55, 0.55],
  spin = true,
  color = DR_ACCENT,
  tilt,
  labels = false,
  bodyLabel,
}: {
  x: number;
  y: number;
  /** overall size (distance center→motor) */
  arm?: number;
  /** [front-left, front-right, rear-right, rear-left] 0..1 */
  motorSpeeds?: [number, number, number, number];
  spin?: boolean;
  color?: string;
  tilt?: { x?: number; y?: number };
  labels?: boolean;
  bodyLabel?: string;
}) {
  const motors: Array<[number, number]> = [
    [x - arm, y - arm],
    [x + arm, y - arm],
    [x + arm, y + arm],
    [x - arm, y + arm],
  ];
  const body = arm * 0.3;
  return (
    <motion.g animate={tilt ? { x: tilt.x ?? 0, y: tilt.y ?? 0 } : undefined} transition={SCENE_EASE}>
      {/* arms */}
      {motors.map(([mx, my], i) => (
        <line key={`a${i}`} x1={x} y1={y} x2={mx} y2={my} stroke={color} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
      ))}
      {/* body */}
      <rect x={x - body} y={y - body} width={body * 2} height={body * 2} rx={body * 0.35} fill="var(--card)" stroke={color} strokeWidth={2} className="dw-elev" />
      {bodyLabel ? (
        <Lbl x={x} y={y + body + 16} size={13.5} fill="var(--ink-2)">
          {bodyLabel}
        </Lbl>
      ) : null}
      {/* nose marker (front of the aircraft) */}
      <path d={`M ${x} ${y - body - 10} l 6 8 h -12 Z`} fill={color} opacity={0.85} />
      {/* rotors with throttle arcs */}
      {motors.map(([mx, my], i) => (
        <g key={`m${i}`}>
          <MotorThrottle cx={mx} cy={my} speed={motorSpeeds[i]} r={26} color={color} />
          <Rotor x={mx} y={my} r={22} dir={QUAD_DIRS[i]} dur={2.8 - motorSpeeds[i] * 1.6} spin={spin} color={color} label={labels ? i + 1 : undefined} glow={motorSpeeds[i] > 0.7} />
        </g>
      ))}
    </motion.g>
  );
}

/** throttle arc ring — speed 0..1 as a filled arc around a motor */
export function MotorThrottle({ cx, cy, speed, r = 26, color = DR_ACCENT }: { cx: number; cy: number; speed: number; r?: number; color?: string }) {
  const safe = Math.max(0, Math.min(1, speed));
  const circ = 2 * Math.PI * r;
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--hairline)" strokeWidth={3} opacity={0.9} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={`${circ * safe * 0.999} ${circ}`}
        transform={`rotate(-90 ${cx} ${cy})`}
        opacity={0.9}
      />
    </g>
  );
}
