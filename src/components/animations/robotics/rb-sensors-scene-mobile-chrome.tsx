"use client";

/* split from rb-sensors-scene-mobile.tsx (file-size ratchet) — verbatim move, no behavior change */

import type { ReactNode } from "react";
import type { RbSensorsLabels } from "./rb-sensors-scene-labels";
import { arDigits, fitView, q2, type Bounds, type Segment, type WorldPt } from "./rb-kit";
import { CORRIDOR, START, V, WALL_X, imuAt, lidarAt, noiseSamples, noiseStats, poseAlong } from "@/lib/sensors/sensors";

/* ---------- palette (kit tokens only) ---------- */

export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const INK3 = "var(--ink-3)";

/* ---------- the display boundary (R6 + U+2212) ----------
   Digits Arabic-Indic in AR, Latin in EN, any minus mapped to
   U+2212 (never an ASCII hyphen before a digit). */

const MINUS = "\u2212";
export const numIn = (lang: "ar" | "en", s: string): string => {
  const v = s.replace("-", MINUS);
  return lang === "ar" ? arDigits(v) : v;
};

/* ---------- the one corridor view ---------- */

const STAGE_W = 960;
const STAGE_H = 540;

/* corridor bounds derived from the module's own segments (single source) */
function boundsOf(walls: ReadonlyArray<Segment>): Bounds {
  const xs = walls.flatMap((w) => [w.a.x, w.b.x]);
  const ys = walls.flatMap((w) => [w.a.y, w.b.y]);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}

/* fitted into the left box below the family-chip lane (y ≤ 120);
   the right lane 672..944 is the zoom card — no hand-placed origin */
const BOX = { x: 16, y: 120 };
export const VIEW = fitView(boundsOf(CORRIDOR), 640, 396, 20);

export function MCorridor({ children }: { children: ReactNode }) {
  return <g transform={`translate(${BOX.x} ${BOX.y})`}>{children}</g>;
}

/* ---------- design constants the contract pins but the module
   need not export (reported to w2 at merge) ---------- */

export const LANDMARK: WorldPt = { x: 1.85, y: 0.95 }; /* the camera's landmark */
export const LANDMARK_ID = 1;
export const ULTRA_MAX = 0.6; /* the cone's 0.60 m max reach (metres) */
export const TRIAD_ARM = 0.1; /* the IMU triad arrows (metres) */
export const CAM_FOV_DEG = 60; /* the camera wedge — the glyph's fov option */
export const ULTRA_FOV_DEG = 20; /* the ultrasonic cone */
/* presentational draw-fan for the glyph's rays option (the desktop
   draws 17 rays over 240°; phone scale reads better tight) — the d
   readout is the module's lidarAt, NEVER these */
export const LIDAR_FAN = { count: 11, fov: 70, range: 2.2 };
/* step 4's clock: the approach fills the first 45 % of the step, the
   rover holds the 0.40 m gap while the scatter dots pop (the parts
   module's APPROACH_END — one convention with the desktop) */
export const APPROACH_END = 0.45;

/* ---------- the module's own truth (pure + seeded, once) ---------- */

export const T_STOP_S = q2((WALL_X - 0.4 - START.x) / V); /* the module's T_STOP: 4 s */
const STOP_POSE = poseAlong(T_STOP_S); /* the 0.40 m-gap hold */
export const D_TRUE = q2(WALL_X - STOP_POSE.x); /* the true gap (m) */
export const GAP_M = lidarAt(STOP_POSE);
export const SAMPLES = noiseSamples();
export const STATS = noiseStats(SAMPLES);
/* the wander amplitude (deg), scanned off imuAt over one period —
   the module's own number, never hand-typed */
export const IMU_AMP_DEG = (() => {
  let m = 0;
  for (let k = 0; k <= 40; k++) m = Math.max(m, Math.abs(imuAt(k / 40)));
  return q2((m * 180) / Math.PI);
})();

/* q2 every trig-derived world coordinate before the view (hydration law) */
export const qw = (p: WorldPt): WorldPt => ({ x: q2(p.x), y: q2(p.y) });

/* ---------- mobile chrome (the rb-slam stacked pattern) ----------
   MStage/StageBg/MPanel/MHint/MRow/MSwatch/MPill are the SHARED
   rb-mobile-stage implementations (ORDERS 22:28 item 2: MPanel portals
   the teaching card into the first-view narration card — the accepted
   rb-fsm shape; the local in-flow copies predated the portal and are
   gone, byte-identical except the portal). ---------- */
export { MStage, StageBg, MPanel, MHint, MRow, MSwatch, MPill } from "./rb-mobile-stage";


/** animated steps read the 0–1 step clock; s0 is static */
export interface MStepProps {
  labels: RbSensorsLabels;
  stepT?: number;
}

/** the five-sensor legend strip — the colour→sensor identity of every
 * drawn field (cone, FOV wedge, rays, triad, wheel ticks). FL63
 * (ORDERS 20:28) authored it above the stage svg; ORDERS 22:28 item 2
 * REDESIGNED the phone composition (the svg owns the bounded stage
 * band) and the strip moved verbatim to the caption panel's head —
 * the panel portals into the first-view narration card. The D7 text
 * law keeps sensor NAMES out of the svg. Phone-compact: 12 px cells,
 * one wrapped row at 360 EN. */
export function MLegendStrip({ labels: L }: { labels: RbSensorsLabels }) {
  const dots: Array<[string, string]> = [
    [ACC, L.nameEnc],
    [VIOLET, L.nameImu],
    [CYAN, L.nameLidar],
    [GREEN, L.nameUltra],
    [AMBER, L.nameCam],
  ];
  return (
    <div data-dw-sensors-legend className="flex flex-wrap items-center gap-x-3 gap-y-0.5 px-3 pb-1 pt-0.5">
      {dots.map(([c, label]) => (
        <span key={label} dir="auto" className="inline-flex items-center gap-1 text-[12px] leading-tight text-[var(--ink-2)]">
          <span aria-hidden="true" className="inline-block h-2 w-2 shrink-0 rounded-full" style={{ background: c }} />
          {label}
        </span>
      ))}
    </div>
  );
}

