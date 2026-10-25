/* split from rb-sensors-loop-samples.ts (file-size ratchet) — verbatim move, no behavior change */

import { arDigits, q2 } from "../../robotics/rb-kit/units";
import { RB_KIT_UNITS } from "../../robotics/rb-kit/rb-kit-texts";
import { WALL_X, camSees, lidarAt, noiseSamples, poseAlong, ultraAt } from "@/lib/sensors/sensors";
import {
  DUR,
  DRIVE_END,
  HOLD_END,
  KEY_PTS,
  KEY_POSES,
  KT_LIST,
  STOP_POSE,
  STOP_X,
  T_DRIVE,
  f2,
  poseOf,
  toScreen,
} from "./rb-sensors-loop-samples-a";

/* ---- the gap bracket (the lidar countdown, analog voice) ----
   a cyan dashed bracket under the drive lane, from the rover's
   centre x to the wall — its length IS the lidar reading: it
   counts DOWN 1.60 m → 0.40 m through the approach and back UP
   through the reverse. Only x1 animates. */
export const BRACKET_Y_WORLD = 0.2;
export const BRACKET = (() => {
  const y = toScreen({ x: 0, y: BRACKET_Y_WORLD }).y;
  const xWall = toScreen({ x: WALL_X, y: 0 }).x;
  const x1: string[] = KEY_PTS.map((s) => f2(s.x));
  return { y, xWall, x1: x1.join(";"), tick: 6 };
})();

/* ---- the lidar READOUT (the countdown's digital voice) ----
   the module's own lidarAt at 7 drive keys (every 2nd master
   key — a ~1.9 s sample-and-hold cadence, like a real sensor
   feed), formatted metres 2 decimals through the kit's digit
   rules (arDigits + RB_KIT_UNITS — metres PINNED: fmtLen's
   cm branch would flip units mid-countdown, and the contract's
   lidar reading is metres 2 decimals). A non-finite reading
   falls back to the TRUE gap WALL_X − pose.x (still real
   geometry, never hand-typed). Each step shows its value from
   its key to the next step's key (fixed 0.006 rises — SHORT
   fades: Timed's 3 % fades would swamp a 1.87 s window); the
   FINAL step (0.40 m at the stop) holds through beat 2. Every
   window rests at 0 on both wrap ends (L4). The display spot
   (STOP_X + 0.14, 0.09 world) and its clearances are proven in
   the header's fill-law block. */
const READOUT_KEYS = [0, 2, 4, 6, 8, 10, 12] as const;
const READOUT_FADE = 0.006;
const READOUT_SPOT = toScreen({ x: q2(STOP_X + 0.14), y: 0.09 });
const fmtMetres = (m: number, lang: "ar" | "en"): string =>
  lang === "ar"
    ? `${arDigits(m.toFixed(2))} ${RB_KIT_UNITS.m.ar}`
    : `${m.toFixed(2)} ${RB_KIT_UNITS.m.en}`;

export const READOUT: Array<{
  x: number;
  y: number;
  text: Record<"ar" | "en", string>;
  /** 6-key opacity window, resting 0 on both wrap ends */
  fade: { values: string; keyTimes: string };
}> = READOUT_KEYS.map((ki, j) => {
  const p = KEY_POSES[ki];
  const reading = lidarAt(p);
  const d = typeof reading === "number" && Number.isFinite(reading) ? reading : q2(WALL_X - p.x);
  const from = ki === 0 ? 0.0005 : KT_LIST[ki];
  const to = j < READOUT_KEYS.length - 1 ? KT_LIST[READOUT_KEYS[j + 1]] : HOLD_END;
  return {
    x: READOUT_SPOT.x,
    y: READOUT_SPOT.y,
    text: { ar: fmtMetres(d, "ar"), en: fmtMetres(d, "en") },
    fade: {
      values: "0;0;1;1;0;0",
      keyTimes: [0, from, +(from + READOUT_FADE).toFixed(4), +(to - READOUT_FADE).toFixed(4), to, 1]
        .map((t) => t.toFixed(4))
        .join(";"),
    },
  };
});

/* ---- the noise scatter (beat 2) ----
   the SAME distance measured repeatedly: 8 of the 20 seeded
   samples (noiseSamples(20), deterministic — the scene shows all
   20). Dot k's x IS its sample: x = WALL_X − sample (world m →
   screen), so the σ ≈ 6 mm truth is the honest few-pixel
   cluster around the true-distance line; the 8 rows stack
   0.790..1.112 m above the drive lane. Pops staggered ≈ 0.3 s
   (0.3/28 = 0.0107 of the cycle), rise 0.015, hold, fade with
   the beat-3 wipe 0.70–0.76; every window rests at 0 on both
   wrap ends (L4). */
export const SAMPLES8 = (noiseSamples(20) as number[]).slice(0, 8);
const SCATTER_Y0 = 0.79;
const SCATTER_STEP = 0.046;
const DOT_FADE = 0.7; /* the beat-3 wipe start */
const DOT_GONE = 0.76;

export const DOTS: Array<{ x: number; y: number; r: number; fade: { values: string; keyTimes: string } }> =
  SAMPLES8.map((d, i) => {
    const s = toScreen({ x: q2(WALL_X - d), y: q2(SCATTER_Y0 + i * SCATTER_STEP) });
    const pop = +(0.42 + (0.3 / DUR) * i).toFixed(4);
    return {
      x: s.x,
      y: s.y,
      r: 2.8,
      fade: {
        values: "0;0;1;1;0;0",
        keyTimes: [0, pop, +(pop + 0.015).toFixed(4), DOT_FADE, DOT_GONE, 1]
          .map((t) => t.toFixed(4))
          .join(";"),
      },
    };
  });

/* ---- the true-distance line (beat 2's reference) ----
   the vertical line at the TRUE stop gap (x = WALL_X − GAP_TRUE
   = the stop pose's x): what the 8 dots cluster around. In
   0.405–0.435, out with the dots 0.70–0.76; 0 at both wrap ends. */
export const TRUE_LINE = (() => {
  const x = toScreen({ x: STOP_POSE.x, y: 0 }).x;
  const y1 = toScreen({ x: 0, y: 1.16 }).y;
  const y2 = toScreen({ x: 0, y: 0.74 }).y;
  return {
    x,
    y1,
    y2,
    win: {
      values: "0;0;1;1;0;0",
      keyTimes: [0, 0.405, 0.435, DOT_FADE, DOT_GONE, 1].map((t) => t.toFixed(4)).join(";"),
    },
  };
})();

/* ---- the drive guide (static substrate) ----
   the forward path sampled from the module (31 pts over the
   REAL drive time): the dotted lane the rover drives IN beat 1
   and backs OFF in beat 3. It never animates — part of the
   t=0 frame the loop returns to. */
export const TRAIL_PTS = Array.from({ length: 31 }, (_, i) => {
  const p = poseOf(poseAlong((i / 30) * T_DRIVE));
  const s = toScreen({ x: p.x, y: p.y });
  return `${f2(s.x)},${f2(s.y)}`;
}).join(" ");

/* ---- captions: one per beat, ONE centred lane at the top
   (x 240, y 15) — the lane the fill-law arithmetic cleared.
   Each window ≥ 2.5 s at FULL contrast after Timed's 3 % fades
   (L3): spans·28 − 0.06·28 = 8.68 / 5.04 / 4.90 s. No two
   windows overlap; the last ends 0.925 so the wrap shows no
   caption (t=0 shows none either — the L4 caption seam). ---- */
export const CAPS: Array<[number, number]> = [
  [0.015, 0.385],
  [0.425, 0.665],
  [0.69, 0.925],
];

/* ---- the beat table (fractions; ·28 s for seconds) ---- */
export const BEATS: Array<{ id: "approach" | "stop-read" | "back-restart"; from: number; to: number }> = [
  { id: "approach", from: 0, to: DRIVE_END },
  { id: "stop-read", from: DRIVE_END, to: HOLD_END },
  { id: "back-restart", from: HOLD_END, to: 1 },
];

/* ---- per-key state (the CI's re-derivation target) ---- */
export interface KeyState {
  t: number;
  /** rover centre on stage (px, y-down, q2) */
  px: number;
  py: number;
  /** screen rotation degrees fed to SMIL */
  deg: number;
  /** the module's own readings at this key */
  lidar: number | null;
  ultra: number | null;
  sees: boolean;
}
export const KEY_STATES: KeyState[] = KEY_POSES.map((p, i) => ({
  t: KT_LIST[i],
  px: KEY_PTS[i].x,
  py: KEY_PTS[i].y,
  deg: q2((-p.th * 180) / Math.PI),
  lidar: (lidarAt(p) as number | null) ?? null,
  ultra: (ultraAt(p) as number | null) ?? null,
  sees: camSees(p) === true,
}));
