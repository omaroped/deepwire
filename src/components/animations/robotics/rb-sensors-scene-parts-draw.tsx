"use client";

/* split from rb-sensors-scene-parts.tsx (file-size ratchet) — verbatim move, no behavior change */

import { motion } from "framer-motion";
import { fmtLen, q2, rot, type WorldPt } from "./rb-kit";
import { TICKS } from "@/lib/sensors/sensors";
import {
  ACC,
  AMBER,
  CHART_PAD,
  CYAN,
  GREEN,
  TRIAD_LEN,
  ULTRA_FOV_DEG,
  ULTRA_RANGE,
  VIEW,
  VIOLET,
  num,
  type RobotPose,
} from "./rb-sensors-scene-parts-view";

/* ---------- drawing parts ---------- */

/** one arrowhead at a screen tip, pointing along the screen angle */
function head(x: number, y: number, ang: number, color: string, s = 5.5) {
  const b1 = ang - 2.6;
  const b2 = ang + 2.6;
  return (
    <polygon
      points={`${q2(x)} ${q2(y)} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`}
      fill={color}
    />
  );
}

/** a body/world axis pair in WORLD metres through VIEW: the x arm
 *  points along `th` (amber), the y arm 90° left of it (green).
 *  Body triad: th = the rover's live heading. World triad: th = 0,
 *  faint + dashed, pinned at the start. */
export function Triad({
  x,
  y,
  th,
  len = TRIAD_LEN,
  colorX = AMBER,
  colorY = GREEN,
  opacity = 1,
  dash,
}: {
  x: number;
  y: number;
  th: number;
  len?: number;
  colorX?: string;
  colorY?: string;
  opacity?: number;
  dash?: string;
}) {
  const ax = rot({ x: len, y: 0 }, th);
  const ay = rot({ x: 0, y: len }, th);
  const o = VIEW.toScreen({ x, y });
  const tX = VIEW.toScreen({ x: x + ax.x, y: y + ax.y });
  const tY = VIEW.toScreen({ x: x + ay.x, y: y + ay.y });
  const angX = Math.atan2(tX.y - o.y, tX.x - o.x);
  const angY = Math.atan2(tY.y - o.y, tY.x - o.x);
  return (
    <g opacity={opacity}>
      <line x1={o.x} y1={o.y} x2={tX.x} y2={tX.y} stroke={colorX} strokeWidth={2.4} strokeDasharray={dash} strokeLinecap="round" />
      {head(tX.x, tX.y, angX, colorX)}
      <line x1={o.x} y1={o.y} x2={tY.x} y2={tY.y} stroke={colorY} strokeWidth={2.4} strokeDasharray={dash} strokeLinecap="round" />
      {head(tY.x, tY.y, angY, colorY)}
    </g>
  );
}

/** screen-space legend twin of Triad (side-card rows): the x arm
 *  along screen angle `th`, the y arm a quarter turn above it */
export function MiniTriad({
  cx,
  cy,
  th,
  len = 16,
  colorX = AMBER,
  colorY = GREEN,
}: {
  cx: number;
  cy: number;
  th: number;
  len?: number;
  colorX?: string;
  colorY?: string;
}) {
  const tX = { x: q2(cx + len * Math.cos(th)), y: q2(cy + len * Math.sin(th)) };
  const tY = { x: q2(cx + len * Math.cos(th - Math.PI / 2)), y: q2(cy + len * Math.sin(th - Math.PI / 2)) };
  const angX = Math.atan2(tX.y - cy, tX.x - cx);
  const angY = Math.atan2(tY.y - cy, tY.x - cx);
  return (
    <g>
      <line x1={cx} y1={cy} x2={tX.x} y2={tX.y} stroke={colorX} strokeWidth={2.4} strokeLinecap="round" />
      {head(tX.x, tX.y, angX, colorX, 5)}
      <line x1={cx} y1={cy} x2={tY.x} y2={tY.y} stroke={colorY} strokeWidth={2.4} strokeLinecap="round" />
      {head(tY.x, tY.y, angY, colorY, 5)}
    </g>
  );
}

/** the ultrasonic 20° cone — a polygon between the two cone edges,
 *  drawn to the module's coarse 0.60 m max, filled green @ 0.14 */
export function UltrasoundCone({
  pose,
  fovDeg = ULTRA_FOV_DEG,
  range = ULTRA_RANGE,
  fillOpacity = 0.14,
}: {
  pose: RobotPose;
  fovDeg?: number;
  range?: number;
  fillOpacity?: number;
}) {
  const o = VIEW.toScreen({ x: pose.x, y: pose.y });
  const half = ((fovDeg / 2) * Math.PI) / 180;
  const steps = 8;
  const pts = [`${o.x},${o.y}`];
  for (let i = 0; i <= steps; i++) {
    const a = pose.th - half + ((2 * half) / steps) * i;
    const s = VIEW.toScreen({ x: pose.x + range * Math.cos(a), y: pose.y + range * Math.sin(a) });
    pts.push(`${s.x},${s.y}`);
  }
  return <polygon points={pts.join(" ")} fill={GREEN} fillOpacity={fillOpacity} stroke={GREEN} strokeOpacity={0.5} strokeWidth={1} />;
}

/** the zoom-inset wheel: WHEEL_R at WHEEL_ZOOM× life size, TICKS
 *  ticks rotated by the module's ω·t (rolling forward = clockwise
 *  on the y-down card), the index tick amber */
export function WheelGlyph({ cx, cy, r, angleDeg }: { cx: number; cy: number; r: number; angleDeg: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--panel)" stroke={ACC} strokeWidth={2.4} />
      {Array.from({ length: TICKS }, (_, k) => {
        const a = ((angleDeg + (k * 360) / TICKS) * Math.PI) / 180;
        const ri = r * 0.66;
        return (
          <line
            key={k}
            x1={q2(cx + ri * Math.cos(a))}
            y1={q2(cy + ri * Math.sin(a))}
            x2={q2(cx + r * Math.cos(a))}
            y2={q2(cy + r * Math.sin(a))}
            stroke={k === 0 ? AMBER : ACC}
            strokeWidth={k === 0 ? 3 : 1.8}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={cx} cy={cy} r={q2(r * 0.14)} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
    </g>
  );
}

/** the small tick register under the inset wheel: TICKS cells,
 *  `filled` of them lit (the live count mod TICKS) */
export function WheelRegister({ laneX, y, filled }: { laneX: number; y: number; filled: number }) {
  const s = 15;
  const gap = 3.5;
  const total = TICKS * (s + gap) - gap;
  const x0 = q2(laneX - total / 2);
  return (
    <g>
      {Array.from({ length: TICKS }, (_, i) => {
        const on = i < filled;
        return (
          <rect
            key={i}
            x={q2(x0 + i * (s + gap))}
            y={y}
            width={s}
            height={s}
            rx={3.5}
            fill={on ? ACC : "var(--panel)"}
            stroke={on ? ACC : "var(--ink-3)"}
            strokeWidth={1.2}
            opacity={on ? 0.85 : 0.9}
          />
        );
      })}
    </g>
  );
}

/** the seeded-noise scatter (deterministic, screen-space): axis,
 *  the true-gap line (dashed green), the mean line (amber), and
 *  `visible` of the n sample dots (cyan) */
export function NoiseChart({
  x,
  y,
  w,
  h,
  samples,
  dTrue,
  mean,
  visible,
  lang,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  samples: readonly number[];
  dTrue: number;
  mean: number;
  visible: number;
  lang: "ar" | "en";
}) {
  const n = samples.length;
  const lo = Math.min(dTrue, ...samples) - CHART_PAD;
  const hi = Math.max(dTrue, ...samples) + CHART_PAD;
  const yOf = (v: number): number => q2(y + h - ((v - lo) / (hi - lo)) * h);
  const xOf = (i: number): number => q2(x + (i / (n - 1)) * w);
  const txt = (tx: number, ty: number, s: string, anchor: "start" | "middle" | "end" = "middle") => (
    <text x={tx} y={ty} className="svg-lbl" fontSize={10.5} fill="var(--ink-3)" textAnchor={anchor}>
      {s}
    </text>
  );
  return (
    <g>
      {/* axes */}
      <line x1={x} y1={q2(y + h)} x2={q2(x + w)} y2={q2(y + h)} stroke="var(--ink-3)" strokeWidth={1.4} />
      <line x1={x} y1={y} x2={x} y2={q2(y + h)} stroke="var(--ink-3)" strokeWidth={1.4} />
      {/* the truth + the mean */}
      <line x1={x} y1={yOf(dTrue)} x2={q2(x + w)} y2={yOf(dTrue)} stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 4" opacity={0.9} />
      {visible > 0 ? <line x1={x} y1={yOf(mean)} x2={q2(x + w)} y2={yOf(mean)} stroke={AMBER} strokeWidth={1.6} opacity={0.95} /> : null}
      {/* the sample dots, one per trial */}
      {samples.map((v, i) =>
        i < visible ? <circle key={i} cx={xOf(i)} cy={yOf(v)} r={3} fill={CYAN} stroke="var(--card)" strokeWidth={1} /> : null
      )}
      {/* axis numbers through the formatters (never hand-typed) */}
      {txt(x - 4, q2(yOf(hi) + 4), fmtLen(hi, lang), "end")}
      {txt(x - 4, yOf(lo), fmtLen(lo, lang), "end")}
      {txt(xOf(0), q2(y + h + 13), num("1", lang))}
      {txt(xOf(n - 1), q2(y + h + 13), num(String(n), lang))}
    </g>
  );
}

/** the camera detection box: pulses around the landmark while the
 *  module's camSees holds true (framer loop, first frame static) */
export function LandmarkPulse({ pos, active }: { pos: WorldPt; active: boolean }) {
  const s = VIEW.toScreen(pos);
  if (!active) return null;
  return (
    <motion.rect
      x={q2(s.x - 17)}
      y={q2(s.y - 17)}
      width={34}
      height={34}
      rx={8}
      fill="none"
      stroke={VIOLET}
      strokeWidth={2.2}
      animate={{ opacity: [0.25, 1, 0.25] }}
      transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
