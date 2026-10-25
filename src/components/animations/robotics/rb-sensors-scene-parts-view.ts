"use client";

/* split from rb-sensors-scene-parts.tsx (file-size ratchet) — verbatim move, no behavior change */

import { clamp01m } from "../shared";
import { arDigits, fitView, makeView, q2, type View, type WorldPt } from "./rb-kit";
import { CORRIDOR, START, V, WHEEL_R, WALL_X, imuAt, poseAlong } from "@/lib/sensors/sensors";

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
