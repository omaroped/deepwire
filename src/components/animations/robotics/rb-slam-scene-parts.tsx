"use client";

/* ============================================================
   Rb-slam scene parts — the shared drawing half of the D7
   rebuild (the accepted D5 pattern: ONE derived metre view,
   kit math only). One importer: rb-slam-scene.tsx. Contents:

   - VIEW: the ONE metre view, derived ONCE with fitView from
     the apartment bounds (slam module ROOM_W/ROOM_H + 0.18 m
     label margin), fitted into the teaching area BELOW the
     header band (title + hint, y ≤ 140) and ABOVE the bottom
     furniture lane (footer chips + the s4 table, 64 px) — no
     hand-placed origins. The persistent grid, the persistent
     robot and every step share it. MAP_RECT / LANE_L_X /
     LANE_R_X / FOOTER_Y / NOTE_Y are layout lanes read off
     VIEW (no world↔screen math happens anywhere else).
   - the display boundary: num / pct — U+2212 for any minus,
     Arabic-Indic digits in AR, and an LTR isolate
     (U+2066 … U+2069) around every numeric run so an equation
     like 52 × 32 = 1664 keeps its order inside RTL prose.
     fmtLen / q2 come straight from rb-kit.
   - drawing parts: WallLines (faint / ghost wall outlines),
     ScanFan (the slam module's REAL scanHits fan), NodeDot
     (pose-graph node), pathOf (world polyline → screen path),
     travelled (the s1 trail — stations passed by true arc),
     driftMag (the accumulated odometry error at patrol
     fraction t), GHOST_SHIFT (the end-of-patrol drift offset
     in screen px — the ghost room's snap travel).
   - the slam module + rb-kit unit helpers are re-exported
     through HERE: the scene imports its math from this one
     surface (nothing reaches past it into either module).
   ============================================================ */

import React from "react";
import { clamp01m } from "../shared";
import { arDigits, fitView, fmtLen, makeView, q2, type View, type WorldPt } from "./rb-kit";
import {
  DRIFTED_GRID,
  DRIFTED_STATIONS,
  GRAPH_EDGES,
  GRID,
  GRID_CELLS,
  GRID_STAGES,
  LOOP_ERROR_M,
  PATH_LEN_M,
  ROOM_H,
  ROOM_W,
  RAYS_PER_SCAN,
  RANGE_M,
  SCAN_FOV_DEG,
  STATION_ARC,
  STATIONS,
  TRAIL_DRIFTED,
  TRAIL_TRUE,
  WALLS,
  driftAt,
  graphPoseAt,
  mapCoverage,
  poseAlongPath,
  relaxError,
  scanHits,
  type Cell,
  type Pose3,
} from "@/lib/slam/slam";

/* re-exported through here: the scene's single math surface */
export {
  DRIFTED_GRID,
  DRIFTED_STATIONS,
  GRAPH_EDGES,
  GRID,
  GRID_CELLS,
  GRID_STAGES,
  LOOP_ERROR_M,
  PATH_LEN_M,
  RAYS_PER_SCAN,
  RANGE_M,
  SCAN_FOV_DEG,
  STATION_ARC,
  STATIONS,
  TRAIL_DRIFTED,
  TRAIL_TRUE,
  WALLS,
  graphPoseAt,
  mapCoverage,
  poseAlongPath,
  relaxError,
};
export { fmtLen, q2 } from "./rb-kit";
export type { Cell, Pose3 } from "@/lib/slam/slam";
export type { WorldPt } from "./rb-kit";

/* ---------- palette (kit tokens only) ---------- */

export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const INK3 = "var(--ink-3)";

/* ---------- the derived view (D2b: no hand-placed origins) ----------
   Apartment bounds 0..5.2 × 0..3.2 m + 0.18 m label margin, fitted
   into the band between the header (y ≤ 140) and the bottom furniture
   lane (64 px: footer chips + the s4 mini table). Height-bound fit —
   the scale falls out of fitView, never a literal. */
const MARGIN = 0.18;
const HEADER_BAND = 140;
const AREA_Y = HEADER_BAND + 12; /* 152 — below title + hint */
const FOOTER_LANE = 64;
const AREA_H = 540 - AREA_Y - FOOTER_LANE;
const BOUNDS = {
  minX: -MARGIN,
  minY: -MARGIN,
  maxX: ROOM_W + MARGIN,
  maxY: ROOM_H + MARGIN,
};
const _fit = fitView(BOUNDS, 960, AREA_H, 24);
export const VIEW: View = makeView({ x: _fit.origin.x, y: _fit.origin.y + AREA_Y }, _fit.pxPerM);

/* the map's screen rect + the label lanes, read off VIEW */
export const MAP_RECT = (() => {
  const tl = VIEW.toScreen({ x: 0, y: ROOM_H });
  const br = VIEW.toScreen({ x: ROOM_W, y: 0 });
  return { x: tl.x, y: tl.y, w: q2(br.x - tl.x), h: q2(br.y - tl.y) };
})();
export const LANE_L_X = q2((24 + MAP_RECT.x) / 2);
export const LANE_R_X = q2((MAP_RECT.x + MAP_RECT.w + 936) / 2);
export const FOOTER_Y = 470; /* footer chips (bottom furniture lane) */
export const NOTE_Y = 504; /* the grid-spec note line under a footer chip */

/* ---------- the display boundary (U+2212 + arDigits + LTR runs) ---------- */

const MINUS = "\u2212"; /* U+2212 — never an ASCII hyphen before a digit */
const LRI = "\u2066"; /* LTR isolate: keeps 52 × 32 = 1664 in order in RTL */
const PDI = "\u2069";

/** a pre-composed numeric/technical run — minus fixed, digits
 *  Arabic-Indic in AR, wrapped in an LTR isolate */
export const num = (s: string, lang: "ar" | "en"): string => {
  const v = s.replace("-", MINUS);
  return lang === "ar" ? `${LRI}${arDigits(v)}${PDI}` : v;
};

/** a percentage readout (coverage) — same digit law as num */
export const pct = (v: number, lang: "ar" | "en"): string => num(`${Math.round(v * 100)}%`, lang);

/* ---------- module-honest derived quantities ---------- */

/** the accumulated odometry error (m) at patrol fraction t — the
 *  module's own drift envelope magnitude, 0 → DRIFT_MAX (0.34 m) */
export const driftMag = (t: number): number => {
  const d = driftAt(clamp01m(t) * PATH_LEN_M);
  return q2(Math.hypot(d.dx, d.dy));
};

/** the end-of-patrol drift offset in SCREEN px — where the odometry
 *  frame believes the room's start corner sits. The s3 ghost room
 *  starts here and snaps onto the true Room across the pull. */
export const GHOST_SHIFT: WorldPt = (() => {
  const d = driftAt(PATH_LEN_M);
  return { x: q2(d.dx * VIEW.pxPerM), y: q2(-d.dy * VIEW.pxPerM) };
})();

/** the s1 footprint trail: stations passed by TRUE arc + the live pose */
export function travelled(t: number): WorldPt[] {
  const s = clamp01m(t) * PATH_LEN_M;
  const pts: WorldPt[] = [];
  for (let k = 0; k < STATIONS.length && STATION_ARC[k] <= s; k++) {
    pts.push({ x: STATIONS[k].x, y: STATIONS[k].y });
  }
  const p = poseAlongPath(clamp01m(t));
  pts.push({ x: p.x, y: p.y });
  return pts;
}

/* ---------- drawing parts ---------- */

/** world polyline → SVG path through VIEW (q2'd — hydration law) */
export const pathOf = (pts: readonly WorldPt[]): string =>
  pts
    .map((p, i) => {
      const s = VIEW.toScreen(p);
      return `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`;
    })
    .join(" ");

/** plain wall outline (no hatches) — the faint true room (s2) and the
 *  snapping ghost room (s3); the full hatched Room comes from rb-kit */
export function WallLines({
  walls,
  color,
  width,
  opacity = 1,
  dash,
}: {
  walls: ReadonlyArray<{ a: WorldPt; b: WorldPt }>;
  color: string;
  width: number;
  opacity?: number;
  dash?: string;
}) {
  return (
    <g opacity={opacity}>
      {walls.map((w, i) => {
        const a = VIEW.toScreen(w.a);
        const b = VIEW.toScreen(w.b);
        return (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={color}
            strokeWidth={width}
            strokeDasharray={dash}
            strokeLinecap="square"
          />
        );
      })}
    </g>
  );
}

/** one REAL lidar fan — the slam module's scanHits (same rays the
 *  grid stamping uses, so the drawing cannot disagree with the map) */
export function ScanFan({ pose, color, opacity }: { pose: Pose3; color: string; opacity: number }) {
  const o = VIEW.toScreen({ x: pose.x, y: pose.y });
  return (
    <g opacity={opacity}>
      {scanHits(pose).map((h, i) => {
        if (!h) return null;
        const s = VIEW.toScreen(h);
        return (
          <g key={i}>
            <line x1={o.x} y1={o.y} x2={s.x} y2={s.y} stroke={color} strokeWidth={1.3} opacity={0.7} />
            <circle cx={s.x} cy={s.y} r={2.3} fill={color} opacity={0.9} />
          </g>
        );
      })}
    </g>
  );
}

/** a pose-graph node (small disc; `ring` marks the anchored start) */
export function NodeDot({ p, color, r = 6, ring = false }: { p: Pose3; color: string; r?: number; ring?: boolean }) {
  const s = VIEW.toScreen(p);
  return (
    <g>
      {ring ? <circle cx={s.x} cy={s.y} r={r + 4} fill="none" stroke={color} strokeWidth={1.2} opacity={0.5} /> : null}
      <circle cx={s.x} cy={s.y} r={r} fill="var(--card)" stroke={color} strokeWidth={2.2} />
    </g>
  );
}
