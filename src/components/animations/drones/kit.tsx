"use client";

/* ============================================================
   DRONES KIT — the flight-test sheet drawing system
   (كورس الطائرات المسيرة)

   New visual identity, distinct from the networking blueprint,
   the robotics factory and the python terminal:

   1. ORTHOGRAPHIC VIEWS — every sheet declares its projection
      (TOP / SIDE / FRONT) like a real aircraft drawing set:
      quad dynamics are drawn from above, forces from the side.
   2. THE SHEET LIVES IN THE AIR — a horizon line with an
      altitude ruler (SIDE views get ground hatching instead
      of a schematic floor).
   3. A LIVE TELEMETRY STRIP — every sheet carries flight
      readouts (RPM · ALT · BAT …) whose values update with the
      current step: the course's soul is measurable numbers
      (KV, mAh, C, S, A, minutes).
   4. ROTORS THAT TRULY SPIN — framer-motion rotation with an
      explicit CW/CCW direction, the module's signature motion
      (P03-B1: the kit is SMIL-free; guided motion is framer
      everywhere, ambient loops keep the SMIL engine).

   Laws inherited from the platform:
   - colors via CSS variables through style/className only
   - labels horizontal, ≥12px, .svg-lbl per-glyph chain
   - one beat's DOM at a time (exclusive steps)
   - framer-motion for ALL guided motion (kit included);
     SMIL stays inside the ambient loops only
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, SCENE_W, modTextSafe } from "../shared";
import type { GuidedSceneProps } from "../registry";
import { SCENE_EASE } from "../motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/* Q6.1 — the drone-scene tokens ARE the house tokens: kit re-exports
   motion.ts under the historical DR_* names so dr- scenes keep their
   imports untouched (P08 law: scene files swap const defs only). */
export { INTRO as DR_INTRO, VISIBLE as DR_VISIBLE, SCENE_EASE as DR_EASE } from "../motion";

/** Violet module accent as a var() string */
export const DR_ACCENT = "var(--mod-drones)";

/* ------------------------------------------------------------
   Sheet — Scene + view badge + horizon + telemetry strip
   ------------------------------------------------------------ */

export type DrView = "TOP" | "SIDE" | "FRONT" | "SYSTEM";

export interface TelemetryItem {
  label: string;
  value: string;
  color?: string;
}

export function Sheet({
  title,
  dwg,
  view = "TOP",
  horizon = false,
  ruler = true,
  ground = false,
  telemetry,
  children,
}: {
  title?: string;
  /** short sheet name, e.g. "QUAD DYNAMICS" */
  dwg: string;
  view?: DrView;
  /** SIDE views: horizon line (+ altitude ruler unless ruler=false) */
  horizon?: boolean;
  /** Q4.7a — false = horizon line alone; sheets whose left column
      carries a prose note pass false so EN wrap rows never meet the
      tick labels (dr-four-forces) */
  ruler?: boolean;
  /** ground hatching at the sheet bottom (SIDE takeoff/landing beats) */
  ground?: boolean;
  telemetry?: TelemetryItem[];
  children?: React.ReactNode;
}) {
  const dwgCode = `DWG ${dwg} · VIEW: ${view}`;
  const stripW = telemetry?.length ? telemetry.length * 120 + 56 : 0;
  return (
    <Scene title={title} dwg={dwgCode} accentVar="var(--mod-drones)">
      {title ? (
        <Lbl x={SCENE_W / 2} y={54} size={20} weight={700}>
          {title}
        </Lbl>
      ) : null}

      {/* view badge — the orthographic projection stamp.
          Q4.7a: text floor 13.5 — with the camera at k=2.6 (390) the
          effective size stays ≥ 12.3 px; at 1440 it is ≥ 13.4 px. */}
      <g opacity={0.92}>
        <rect x={SCENE_W - 164} y={42} width={136} height={26} rx={6} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.2} />
        <Lbl x={SCENE_W - 96} y={55} size={13.5} weight={700} fill="var(--mod-drones-text)">
          {`VIEW · ${view}`}
        </Lbl>
      </g>

      {/* telemetry strip — the sheet's live readouts (y=76 row,
          120px per item, values kept compact by the call sites).
          Q4.7a: label/value floor 13.5 (12px-law headroom under the
          phone camera cap; ≥13.4 px effective at 1440). */}
      {telemetry?.length ? (
        <g>
          <rect x={28} y={74} width={stripW} height={30} rx={6} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1} />
          {telemetry.map((t, i) => (
            <g key={i}>
              <Lbl x={44 + i * 120} y={89} size={13.5} fill="var(--ink-3)" anchor="start">
                {t.label}
              </Lbl>
              <Lbl x={44 + i * 120 + 58} y={89} size={13.5} weight={700} fill={modTextSafe(t.color ?? "var(--mod-drones)")} anchor="start">
                {t.value}
              </Lbl>
            </g>
          ))}
        </g>
      ) : null}

      {/* altitude ruler (horizon sheets) — Q4.7a: `ruler={false}`
          keeps the horizon line alone for sheets whose left column
          carries a prose note that would meet the tick labels */}
      {horizon ? <AltitudeRuler ruler={ruler} /> : null}
      {ground ? <GroundHatch /> : null}

      {children}
    </Scene>
  );
}

/* ------------------------------------------------------------
   AltitudeRuler — horizon line + meter ticks on the left edge
   ------------------------------------------------------------ */

export function AltitudeRuler({
  y = 330,
  ticks = 5,
  step = 20,
  ruler = true,
}: {
  y?: number;
  ticks?: number;
  step?: number;
  /** Q4.7a — false renders the horizon line alone (no tick labels) */
  ruler?: boolean;
}) {
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      <line x1={40} y1={y} x2={SCENE_W - 40} y2={y} stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.55} strokeDasharray="2 6" />
      {/* ticks — Q4.7a: value labels sit LEFT of the tick marks so the
          13.5 px floor can never reach into a left-column note card */}
      {ruler
        ? Array.from({ length: ticks + 1 }, (_, i) => (
            <g key={i}>
              <line x1={40} y1={y - i * step} x2={52} y2={y - i * step} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.7} />
              <Lbl x={34} y={y - i * step} size={13.5} fill="var(--ink-3)" anchor="end">
                {i * 20}
              </Lbl>
            </g>
          ))
        : null}
      {ruler ? (
        <Lbl x={70} y={y + 18} size={13.5} fill="var(--ink-3)" anchor="start">
          ALT · m
        </Lbl>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------
   GroundHatch — takeoff/landing strip at the sheet bottom
   ------------------------------------------------------------ */

export function GroundHatch({ y = 452, x1 = 60, x2 = SCENE_W - 60 }: { y?: number; x1?: number; x2?: number }) {
  const seg = 14;
  const n = Math.floor((x2 - x1) / seg);
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke="var(--ink-2)" strokeWidth={1.6} opacity={0.8} />
      {Array.from({ length: n }, (_, i) => (
        <line
          key={i}
          x1={x1 + i * seg}
          y1={y}
          x2={x1 + i * seg - 8}
          y2={y + 8}
          stroke="var(--ink-3)"
          strokeWidth={1}
          opacity={0.5}
        />
      ))}
    </g>
  );
}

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

/* ------------------------------------------------------------
   ForceArrow — aerodynamic force vector
   ------------------------------------------------------------ */

export function ForceArrow({
  x,
  y,
  dx,
  dy,
  label,
  color = DR_ACCENT,
  dashed = false,
  width = 3,
  shaftClass,
}: {
  x: number;
  y: number;
  dx: number;
  dy: number;
  label?: string;
  color?: string;
  dashed?: boolean;
  width?: number;
  /** S086: stable class on the shaft line — lets teaching contracts measure vector length */
  shaftClass?: string;
}) {
  const len = Math.hypot(dx, dy);
  if (len < 4) return null;
  const ux = dx / len;
  const uy = dy / len;
  const head = 10;
  const bx = x + dx - ux * head;
  const by = y + dy - uy * head;
  /* label placed at the arrow's midpoint, offset perpendicular */
  const lx = x + dx / 2 - uy * 16;
  const ly = y + dy / 2 + ux * 16;
  return (
    <g>
      <line
        x1={x}
        y1={y}
        x2={x + dx}
        y2={y + dy}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? "6 5" : undefined}
        className={shaftClass}
      />
      <path d={`M ${x + dx} ${y + dy} L ${bx - uy * head * 0.6} ${by + ux * head * 0.6} L ${bx + uy * head * 0.6} ${by - ux * head * 0.6} Z`} fill={color} />
      {label ? (
        <Lbl x={lx} y={ly} size={13.5} weight={700} fill={modTextSafe(color)}>
          {label}
        </Lbl>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------
   PwmTrace — pulse-width-modulation square wave
   ------------------------------------------------------------ */

function pwmPath(x: number, y: number, w: number, h: number, cycles: number, duty: number): string {
  const period = w / cycles;
  const dHigh = period * duty;
  let d = `M ${x} ${y}`;
  for (let i = 0; i < cycles; i++) {
    const px = x + i * period;
    d += ` L ${px} ${y} L ${px} ${y - h} L ${px + dHigh} ${y - h} L ${px + dHigh} ${y}`;
  }
  d += ` L ${x + w} ${y}`;
  return d;
}

export function PwmTrace({
  x,
  y,
  w = 300,
  h = 56,
  cycles = 4,
  duty = 0.5,
  color = "var(--net-amber)",
  activeDuty,
  traceClass,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  cycles?: number;
  /** 0..1 — fraction of each period that is HIGH */
  duty?: number;
  color?: string;
  /** when set, draws a second ghost trace at the previous duty */
  activeDuty?: number;
  /** additive (S089): stable class on the active trace path for the contracts */
  traceClass?: string;
}) {
  return (
    <g>
      {activeDuty !== undefined ? (
        <path d={pwmPath(x, y, w, h, cycles, activeDuty)} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" opacity={0.7} />
      ) : null}
      <path d={pwmPath(x, y, w, h, cycles, duty)} fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="miter" className={traceClass ? `dw-glow-amber ${traceClass}` : "dw-glow-amber"} />
      {/* baseline */}
      <line x1={x - 8} y1={y} x2={x + w + 8} y2={y} stroke="var(--ink-3)" strokeWidth={1} opacity={0.6} />
    </g>
  );
}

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
   Cross — the "struck-out" mark (e.g. the absent pilot)
   Two rounded strokes crossing at (x, y), sheet-ink color.
   ------------------------------------------------------------ */

export function Cross({
  x,
  y,
  size = 26,
  color = "var(--ink-2)",
  width = 3,
  opacity = 0.9,
}: {
  x: number;
  y: number;
  /** half-diagonal of each stroke */
  size?: number;
  color?: string;
  width?: number;
  opacity?: number;
}) {
  const s = size * 0.5;
  return (
    <g stroke={color} strokeWidth={width} strokeLinecap="round" opacity={opacity} fill="none" aria-hidden="true">
      <line x1={x - s} y1={y - s} x2={x + s} y2={y + s} />
      <line x1={x - s} y1={y + s} x2={x + s} y2={y - s} />
    </g>
  );
}

/* ------------------------------------------------------------
   ModeButton — interactive SVG pill (guided step 5 pattern)
   Same a11y contract as BitCell: role=button + keyboard.
   ------------------------------------------------------------ */

export function ModeButton({
  x,
  y,
  label,
  active,
  onSelect,
  color = DR_ACCENT,
  w = 120,
  h = 34,
  index,
}: {
  x: number;
  y: number;
  label: string;
  active: boolean;
  onSelect?: () => void;
  color?: string;
  w?: number;
  h?: number;
  index: number;
}) {
  return (
    <g
      style={{ cursor: onSelect ? "pointer" : "default" }}
      onClick={onSelect}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect();
              }
            }
          : undefined
      }
      aria-label={onSelect ? `mode ${index}: ${label}` : undefined}
      aria-pressed={onSelect ? active : undefined}
    >
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={active ? color : "var(--card)"} stroke={color} strokeWidth={1.8} className={active ? "dw-elev" : undefined} />
      <Lbl x={x + w / 2} y={y + h / 2 + 0.5} size={14} weight={700} fill={active ? "var(--card)" : modTextSafe(color)}>
        {label}
      </Lbl>
    </g>
  );
}

/* ------------------------------------------------------------
   Readout — mono flight value chip (used in telemetry sandboxes)
   ------------------------------------------------------------ */

export function Readout({
  x,
  y,
  label,
  value,
  color = DR_ACCENT,
  w = 132,
}: {
  x: number;
  y: number;
  label: string;
  value: string;
  color?: string;
  w?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={54} rx={8} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.2} className="dw-elev" />
      <rect x={x} y={y} width={3.5} height={54} rx={2} fill={color} />
      {/* Q3.7d: label/value rows spaced for Arabic line boxes (Plex Sans
         Arabic bboxes are ~1.6em tall — 18px row gap made label×value
         bboxes intersect; 24px clears them) */}
      <Lbl x={x + 14} y={y + 14} size={11} fill="var(--ink-3)" anchor="start">
        {label}
      </Lbl>
      <Lbl x={x + 14} y={y + 38} size={16} weight={700} fill={modTextSafe(color)} anchor="start">
        {value}
      </Lbl>
    </g>
  );
}

/* ------------------------------------------------------------
   SliderRail — interactive horizontal slider (SVG, keyboard-safe)
   Used by the PWM duty and flight-time calculator sandboxes.
   ------------------------------------------------------------ */

export function SliderRail({
  x,
  y,
  w = 260,
  value,
  min,
  max,
  step,
  onInput,
  color = DR_ACCENT,
  ariaLabel,
}: {
  x: number;
  y: number;
  w?: number;
  value: number;
  min: number;
  max: number;
  step: number;
  onInput: (v: number) => void;
  color?: string;
  ariaLabel: string;
}) {
  const clamp = (v: number) => Math.max(min, Math.min(max, v));
  const t = (clamp(value) - min) / (max - min);
  const px = x + t * w;
  const bump = (delta: number) => {
    const next = clamp(Math.round((value + delta) / step) * step);
    onInput(Number(next.toFixed(2)));
  };
  return (
    <g
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuenow={Number(clamp(value).toFixed(2))}
      aria-valuemin={min}
      aria-valuemax={max}
      style={{ cursor: "ew-resize", outline: "none" }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          bump(step);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          bump(-step);
        } else if (e.key === "PageUp") {
          e.preventDefault();
          bump(step * 10);
        } else if (e.key === "PageDown") {
          e.preventDefault();
          bump(-step * 10);
        }
      }}
      onClick={(e) => {
        const target = e.currentTarget as SVGGElement;
        const rect = target.ownerSVGElement?.getBoundingClientRect();
        if (!rect) return;
        /* map click X into local coordinates: rail geometry is static
           and the svg spans the full stage width */
        const localX = ((e.clientX - rect.left) / rect.width) * SCENE_W;
        const frac = Math.max(0, Math.min(1, (localX - x) / w));
        const next = clamp(min + frac * (max - min));
        onInput(Number((Math.round(next / step) * step).toFixed(2)));
      }}
    >
      <rect x={x - 10} y={y - 16} width={w + 20} height={32} rx={10} fill="transparent" stroke="var(--hairline)" strokeWidth={1} opacity={0.6} />
      <line x1={x} y1={y} x2={x + w} y2={y} stroke="var(--ink-3)" strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      <line x1={x} y1={y} x2={px} y2={y} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <circle cx={px} cy={y} r={10} fill="var(--card)" stroke={color} strokeWidth={2.4} className="dw-elev" />
      <circle cx={px} cy={y} r={4} fill={color} />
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

/* ------------------------------------------------------------
   Chip re-export for drones scenes (token pills)
   ------------------------------------------------------------ */

export { Chip as DrChip };

/* ------------------------------------------------------------
   GuidedSceneProps re-export (scene files import from here)
   ------------------------------------------------------------ */

export type { GuidedSceneProps };
