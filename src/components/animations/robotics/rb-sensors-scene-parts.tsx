"use client";

/* ============================================================
   Rb-sensors scene parts — the shared drawing half of the D10
   rebuild (the accepted D7 pattern: ONE derived metre view, kit
   math only). One importer: rb-sensors-scene.tsx. Contents:

   - VIEW: the ONE metre view, derived ONCE with fitView from
     the corridor bounds (the sensors module CORRIDOR segments
     + 0.18 m label margin), fitted into the teaching area
     BELOW the header band (title + hint, y ≤ 140) and ABOVE
     the bottom furniture lane (64 px) — no hand-placed
     origins. MAP_RECT / LANE_L_X / LANE_R_X / FOOTER_Y /
     NOTE_Y are layout lanes read off VIEW (no world↔screen
     math happens anywhere else).
   - the display boundary: num — U+2212 for any minus,
     Arabic-Indic digits in AR, and an LTR isolate
     (U+2066 … U+2069) around every numeric run so a readout
     like "0.40 m" keeps its order inside RTL prose.
     fmtLen / fmtAngle / q2 come straight from rb-kit.
   - module-honest derived quantities: STOP_GAP (the contract's
     0.40 m hold gap), T_STOP (the drive's real seconds at the
     module's V — the module's poseAlong/encoderAt/imuAt take
     SECONDS; the CI test's T_STOP = (1.6 − 0.4)/V pins it),
     STOP (poseAlong(T_STOP) — the 0.40 m-gap stop pose), D_TRUE
     (the true wall gap at the stop), IMU_AMP_DEG (the wander's
     amplitude, scanned off imuAt over the drive — never
     hand-typed), travelled (the driven trail, sampled from
     poseAlong so the drawn path IS the driven path), driveSec
     (the s4 approach→stop→measure phase split).
   - drawing parts: UltrasoundCone (the 20° cone polygon to the
     module's 0.60 m range), Triad (a body/world axis pair in
     world metres through VIEW — x forward amber, y left
     green), MiniTriad (screen-space legend twin), WheelGlyph +
     WheelRegister (the zoom inset: WHEEL_R at WHEEL_ZOOM, 12
     ticks at the module's ω), NoiseChart (the seeded 20-sample
     scatter: dots + true line + mean line, deterministic),
     LandmarkPulse (the camera detection box).
   - the sensors module + rb-kit unit helpers are re-exported
     through HERE: the scene imports its math from this one
     surface (nothing reaches past it into either module).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { clamp01m } from "../shared";
import { arDigits, fitView, fmtAngle, fmtLen, makeView, q2, rot, type View, type WorldPt } from "./rb-kit";
import {
  CORRIDOR,
  START,
  WALL_X,
  V,
  TICKS,
  OMEGA,
  WHEEL_R,
  poseAlong,
  encoderAt,
  imuAt,
  lidarAt,
  ultraAt,
  camSees,
  noiseSamples,
  noiseStats,
} from "@/lib/sensors/sensors";

/* re-exported through here: the scene's single math surface */
export {
  CORRIDOR,
  START,
  poseAlong,
  encoderAt,
  imuAt,
  lidarAt,
  ultraAt,
  camSees,
  noiseSamples,
  noiseStats,
  V,
  TICKS,
  OMEGA,
};
export { fmtLen, fmtAngle, q2 } from "./rb-kit";

/* ---------- shapes ---------- */

export interface RobotPose {
  x: number;
  y: number;
  th: number;
}

/* ---------- palette (kit tokens only) ---------- */

export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const INK3 = "var(--ink-3)";

/* ---------- the derived view (D2b: no hand-placed origins) ----------
   Corridor bounds straight from the module's CORRIDOR segments
   + 0.18 m label margin, fitted into the band between the header
   (y ≤ 140) and the bottom furniture lane (64 px). Height-bound
   fit — the scale falls out of fitView, never a literal. */
const MARGIN = 0.18;
const HEADER_BAND = 140;
const AREA_Y = HEADER_BAND + 12; /* 152 — below title + hint */
const FOOTER_LANE = 64;
const AREA_H = 540 - AREA_Y - FOOTER_LANE;

const RAW = (() => {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const s of CORRIDOR) {
    minX = Math.min(minX, s.a.x, s.b.x);
    minY = Math.min(minY, s.a.y, s.b.y);
    maxX = Math.max(maxX, s.a.x, s.b.x);
    maxY = Math.max(maxY, s.a.y, s.b.y);
  }
  return { minX, minY, maxX, maxY };
})();

const BOUNDS = {
  minX: RAW.minX - MARGIN,
  minY: RAW.minY - MARGIN,
  maxX: RAW.maxX + MARGIN,
  maxY: RAW.maxY + MARGIN,
};
const _fit = fitView(BOUNDS, 960, AREA_H, 24);
export const VIEW: View = makeView({ x: _fit.origin.x, y: _fit.origin.y + AREA_Y }, _fit.pxPerM);

/* the world's screen rect + the label lanes, read off VIEW */
export const MAP_RECT = (() => {
  const tl = VIEW.toScreen({ x: RAW.minX, y: RAW.maxY });
  const br = VIEW.toScreen({ x: RAW.maxX, y: RAW.minY });
  return { x: tl.x, y: tl.y, w: q2(br.x - tl.x), h: q2(br.y - tl.y) };
})();
export const LANE_L_X = q2((24 + MAP_RECT.x) / 2);
export const LANE_R_X = q2((MAP_RECT.x + MAP_RECT.w + 936) / 2);
export const FOOTER_Y = 470; /* footer chips (bottom furniture lane) */
export const NOTE_Y = 504; /* the note line under a footer chip */

/* side cards (the wheel inset + the readout cards) */
export const CARD_W = 256;
export const CARD_X = (laneX: number): number => q2(laneX - CARD_W / 2);

/* ---------- drawing-spec constants (contract §the one design) ---------- */

/** lidar field drawing: the kit glyph's rays option (the READING
 *  law is the module's lidarAt — same rayHits, range 2.2) */
export const RAY_COUNT = 17;
export const RAY_FOV_DEG = 240;
export const LIDAR_RANGE = 2.2;
/** camera FOV wedge (deg) — the kit glyph's fov option; the module's
 *  camSees tests the same half-angle, so drawing and reading agree */
export const CAM_FOV_DEG = 60;
/** ultrasonic cone: 20° wide, 0.60 m max — the coarse one */
export const ULTRA_FOV_DEG = 20;
export const ULTRA_RANGE = 0.6;
/** the wheel zoom inset: the 0.06 m wheel drawn WHEEL_ZOOM× life size */
export const WHEEL_ZOOM = 4;
export const WHEEL_R_PX = q2(WHEEL_R * WHEEL_ZOOM * VIEW.pxPerM);
/** the IMU triad arm length (world metres) */
export const TRIAD_LEN = 0.1;
/** the numbered landmark the camera watches */
export const LANDMARK: WorldPt = { x: 1.85, y: 0.95 };
/** the noise scatter: 20 seeded samples around the true gap */
export const NOISE_N = 20;
export const CHART_PAD = 0.008; /* chart y padding around the data (m) */
/** step 4's clock: the approach fills the first 45 % of the step,
 *  the rover holds the 0.40 m gap while the scatter draws */
export const APPROACH_END = 0.45;
/** the hold gap (m) — the contract's design constant: the rover
 *  stops when the wall is this far ahead */
export const STOP_GAP = 0.4;

/* ---------- module-honest derived quantities ----------
   The module's clock is SECONDS (the CI test pins it:
   T_STOP = (1.6 − 0.4)/V, encoder ticks = floor(V·t/(2πr)·12),
   the poseAlong sweep runs 0..T_STOP). The scene's stepT is a
   0..1 fraction — every mapping to module time goes through
   T_STOP here, so the drawing cannot disagree with the tests. */

/** the drive's real seconds at the module's V: the contract's
 *  start→stop run (wall 2.00 m, hold gap 0.40 m → 1.20 m at
 *  0.30 m/s = 4.0 s) */
export const T_STOP = q2((WALL_X - STOP_GAP - START.x) / V);
/** the stop pose: poseAlong(T_STOP) — the rover's 0.40 m-gap hold */
export const STOP: RobotPose = poseAlong(T_STOP);
/** the true wall gap at the stop (m) — the scatter's truth line */
export const D_TRUE = q2(WALL_X - STOP.x);
/** the wander amplitude (deg), scanned off the module's imuAt over
 *  the whole drive — the module's own number, never hand-typed */
export const IMU_AMP_DEG = (() => {
  let m = 0;
  for (let k = 0; k <= 40; k++) m = Math.max(m, Math.abs(imuAt((T_STOP * k) / 40)));
  return q2((m * 180) / Math.PI);
})();
/** the start pose in screen px (the s0 rover label anchor) */
export const START_S = VIEW.toScreen(START);

/** the drive time (s) a step clock maps to: s1–s3 span the whole
 *  drive; s4 spends APPROACH_END of its step approaching, then
 *  holds the stop while the scatter draws */
export const driveSec = (step: number, stepT: number): number =>
  (step === 4 ? clamp01m(clamp01m(stepT) / APPROACH_END) : clamp01m(stepT)) * T_STOP;

/** the driven trail: poseAlong samples over the drive so far — the
 *  drawn path IS the driven path (the s2 wander's curve comes from
 *  the module). Takes real seconds, clamped to the drive. */
export function travelled(tSec: number): WorldPt[] {
  const t = Math.max(0, Math.min(T_STOP, tSec));
  const n = 24;
  const pts: WorldPt[] = [];
  for (let k = 0; k <= n; k++) {
    const p = poseAlong((t * k) / n);
    pts.push({ x: p.x, y: p.y });
  }
  return pts;
}

/* ---------- the display boundary (U+2212 + arDigits + LTR runs) ---------- */

const MINUS = "\u2212"; /* U+2212 — never an ASCII hyphen before a digit */
const LRI = "\u2066"; /* LTR isolate: keeps a numeric run in order in RTL */
const PDI = "\u2069";

/** a pre-composed numeric/technical run — minus fixed, digits
 *  Arabic-Indic in AR, wrapped in an LTR isolate */
export const num = (s: string, lang: "ar" | "en"): string => {
  const v = s.replace("-", MINUS);
  return lang === "ar" ? `${LRI}${arDigits(v)}${PDI}` : v;
};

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
