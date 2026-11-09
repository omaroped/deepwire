"use client";

/* ============================================================
   Rb-planning scene parts (D9 rebuild) — the world⇄screen view,
   the persistent stage (kit OccupancyGrid + A/B markers), the
   cell-tint / path-polyline renderers and the label-template
   helpers. One importer: rb-planning-scene.tsx.

   The world is the SCENARIO's real grid (src/lib/planning,
   CI-pinned): 12 × 8 cells of 0.5 m → 6 × 4 m, row r = 0 is the
   TOP row (cellToWorld is y-up, R4). The kit's OccupancyGrid
   counts rows from the BOTTOM, so KIT_CELLS flips rows once,
   at module level. Every screen coordinate passes through the
   one VIEW (q2 hydration law); all strings arrive via props —
   zero literals here.
   ============================================================ */

import { Lbl } from "../shared";
import { OccupancyGrid, fitView, q2, arDigits, type View, type WorldPt } from "./rb-kit";
import { COLS, ROWS, RES, PLANNING_GRID, START, GOAL, cellToWorld } from "@/lib/planning/scenario";
import type { RbPlanningLabels } from "./rb-planning-scene-labels";

/* ---------- palette (the kit's dark tokens) ---------- */
export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const DANGER = "var(--danger)";
export const INK3 = "var(--ink-3)";

/* ---------- the ONE world→screen map (R4) ----------
   The 6 × 4 m grid plus a 0.4 m margin fitted into 960×540 with
   a 24 px pad — the height binds (102.5 px/m), the side columns
   stay free: the right column hosts the step panel, the left
   the start/goal margin names. */
export const VIEW: View = fitView({ minX: -0.4, minY: -0.4, maxX: 6.4, maxY: 4.4 }, 960, 540, 24);

/** cell edge in screen px (the kit grid draws the hairline seams) */
export const CELL_PX = q2(RES * VIEW.pxPerM);

/* ---------- pure player-clock math (deterministic — no clock reads) ---------- */
export const clamp01 = (t: number): number => Math.max(0, Math.min(1, t));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
/** smoothstep — the guided glide (the sibling scenes' `smooth`) */
export const smooth = (t: number): number => {
  const u = clamp01(t);
  return u * u * (3 - 2 * u);
};

/* ---------- the known map for the kit grid ----------
   Planning sees a FULL map (the D9 contrast with SLAM): every
   free cell renders 1 (white) and every blocked cell 2 (dark).
   The scenario's row 0 is the TOP row; the kit's index 0 is the
   BOTTOM row — flip once here, at module level. */

/** kit-grid index for scenario cell (c, r) — rows flipped */
const kitIdx = (c: number, r: number): number => (ROWS - 1 - r) * COLS + c;

/* the flipped row-major cells the kit OccupancyGrid expects */
export const GRID_CELLS: ReadonlyArray<0 | 1 | 2> = (() => {
  const out: Array<0 | 1 | 2> = new Array(COLS * ROWS).fill(1);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      out[kitIdx(c, r)] = PLANNING_GRID.blocked[r * COLS + c] ? 2 : 1;
    }
  }
  return out;
})();

/* ---------- CellRect — one cell's tint, recomputed per render ---------- */

export function CellRect({ c, r, fill, opacity = 1, inset = 3, stroke, strokeWidth, kind }: {
  c: number;
  r: number;
  fill: string;
  opacity?: number;
  inset?: number;
  stroke?: string;
  strokeWidth?: number;
  kind?: string;
}) {
  /* scenario cell (c, r) spans world x [c·res, (c+1)·res], y [(rows−r−1)·res, (rows−r)·res] */
  const tl = VIEW.toScreen({ x: c * RES, y: (ROWS - r) * RES });
  return (
    <rect
      data-kind={kind}
      data-col={c}
      data-row={r}
      x={q2(tl.x + inset)}
      y={q2(tl.y + inset)}
      width={q2(CELL_PX - 2 * inset)}
      height={q2(CELL_PX - 2 * inset)}
      rx={7}
      fill={fill}
      opacity={opacity}
      stroke={stroke}
      strokeWidth={strokeWidth}
    />
  );
}

/* ---------- WorldPath — a polyline through world metres (the
   path's own answer, mapped through the one VIEW) ---------- */

export function WorldPath({ pts, color, width, opacity = 1, dash, kind }: {
  pts: ReadonlyArray<WorldPt>;
  color: string;
  width: number;
  opacity?: number;
  dash?: string;
  kind?: string;
}) {
  const d = pts
    .map((w) => {
      const s = VIEW.toScreen(w);
      return `${s.x},${s.y}`;
    })
    .join(" ");
  return (
    <polyline
      data-kind={kind}
      points={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeDasharray={dash}
      opacity={opacity}
    />
  );
}

/** The point where the greedy straight line from START_W to GOAL_W hits the
 *  outer boundary of Wall B (col 3 west face at x = 1.50 m, y ≈ 1.05 m).
 *  The line stops HERE so it touches the wall surface without penetrating
 *  into the wall rect. */
export const WALL_HIT_W: WorldPt = {
  x: 1.50,
  y: q2(0.25 + ((1.50 - 0.25) / 5.5) * 3.5),
};
export const WALL_HIT_SCREEN = VIEW.toScreen(WALL_HIT_W);

/* ---------- StageGrid — the persistent board every step shares:
   the kit occupancy grid (KNOWN map: free white, blocked dark),
   the frame, the A/B cell rings + badges, and the margin names
   in the side lanes (labels ≥ 14, outside the cell field). ---------- */

export function StageGrid({ labels: L }: { labels: RbPlanningLabels }) {
  const tl = VIEW.toScreen({ x: 0, y: ROWS * RES });
  /* sa/ga anchor the margin names' lanes (the badges live in StageBadges) */
  const sa = VIEW.toScreen(cellToWorld(START.c, START.r));
  const ga = VIEW.toScreen(cellToWorld(GOAL.c, GOAL.r));
  return (
    <g>
      <OccupancyGrid cells={GRID_CELLS} cols={COLS} rows={ROWS} res={RES} origin={{ x: 0, y: 0 }} view={VIEW} />
      <rect
        x={tl.x}
        y={tl.y}
        width={q2(COLS * RES * VIEW.pxPerM)}
        height={q2(ROWS * RES * VIEW.pxPerM)}
        fill="none"
        stroke={INK3}
        strokeWidth={1.4}
        opacity={0.8}
      />
      {/* start / goal cell rings */}
      <CellRect c={START.c} r={START.r} fill="none" stroke={GREEN} strokeWidth={2} inset={2.5} />
      <CellRect c={GOAL.c} r={GOAL.r} fill="none" stroke={VIOLET} strokeWidth={2} inset={2.5} />
      {/* the A/B badges ride StageBadges — rendered AFTER the step's ink
          (the ghost line, the route, the robot glyph) by every step
          composition, so paint-order occlusion keeps their letters
          stroke-free (the LABELX s1 ghost / s4 robot classes) */}
      {/* the margin names — lanes outside the cell field, ≥ 14 u */}
      <Lbl x={q2(tl.x / 2)} y={sa.y} size={14} weight={700} fill="var(--ink-2)">{L.startCell}</Lbl>
      <Lbl x={q2((960 + tl.x + COLS * RES * VIEW.pxPerM) / 2)} y={ga.y} size={14} weight={700} fill="var(--ink-2)">{L.goalCell}</Lbl>
    </g>
  );
}

/* ---------- StageBadges — the A/B markers, rendered LAST ----------
   LABELX fix (the probe's first real measurements): the bare letters
   were painted UNDER the step ink — s1's ghost route ended in the «A»
   box and s4's robot (parked on the start cell) drew its axle across
   it. Each badge now carries an OPAQUE CARD DISC (a 24x24 rx-12 rect —
   the probe's occluder class) and the whole group renders AFTER every
   stroke, so paint-order occlusion keeps the disc's interior
   stroke-free while the amber/violet ring keeps the marker identity.
   The disc replaces the old 0.22 tint's map-show-through with the card
   fill (the tint rides ON the disc). */
export function StageBadges({ labels: L }: { labels: RbPlanningLabels }) {
  const sa = VIEW.toScreen(cellToWorld(START.c, START.r));
  const ga = VIEW.toScreen(cellToWorld(GOAL.c, GOAL.r));
  return (
    <g>
      {[{ c: sa, col: GREEN, mark: L.startMark }, { c: ga, col: VIOLET, mark: L.goalMark }].map((b, i) => (
        <g key={`b${i}`}>
          <rect x={b.c.x - 12} y={b.c.y - 12} width={24} height={24} rx={12} fill="var(--card)" />
          <circle cx={b.c.x} cy={b.c.y} r={12} fill={b.col} opacity={0.22} />
          <circle cx={b.c.x} cy={b.c.y} r={12} fill="none" stroke={b.col} strokeWidth={2} />
          <Lbl x={b.c.x} y={q2(b.c.y + 0.5)} size={14} weight={800} fill="var(--ink)">{b.mark}</Lbl>
        </g>
      ))}
    </g>
  );
}

/* ---------- label-template helpers (no literals live here) ---------- */

/** fill a labels-tree template: "{x}" placeholders ← scenario numbers */
export function fillTpl(tpl: string, pairs: Record<string, string>): string {
  let out = tpl;
  for (const k of Object.keys(pairs)) out = out.split(`{${k}}`).join(pairs[k]);
  return out;
}

/** a bare count in the label language (R6 — never mix digit systems) */
export const fmtCount = (n: number, lang: "ar" | "en"): string =>
  lang === "ar" ? arDigits(String(n)) : String(n);
