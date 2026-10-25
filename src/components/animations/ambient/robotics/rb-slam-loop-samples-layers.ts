/* split from rb-slam-loop-samples.ts (file-size ratchet) — verbatim move, no behavior change */

import { q2, type ScreenPt } from "../../robotics/rb-kit/units";
import {
  DRIFTED_GRID,
  GRID,
  GRID_STAGES,
  WALLS,
  type Cell,
} from "../../../../lib/slam/slam";
import { BEAT1_END, BEAT2_END, BEAT3_END, CELL, ORIGIN, arriveAt, toScreen } from "./rb-slam-loop-samples-clock";

/* ---- the occupancy map layers (beat 1) ----
   6 snapshots = GRID_STAGES after stations 0,2,4,5,7,9, each
   drawn as the DELTA against the previous SHOWN snapshot (the
   stages are monotone, so the union of deltas IS stage 10 — the
   full map). Cells are merged into maximal rects (greedy
   vertical extension of equal horizontal runs — the documented,
   recomputable reduction; 550 raw runs → 456 rects) and emitted
   as ONE path per cell value per layer: "M x y h w v h h −w z"
   subpaths, integer screen coords (cell 7 px). Free = card,
   occupied = ink at 0.82 (the OccupancyGrid convention). */
export interface MergedRect {
  c0: number;
  r0: number;
  w: number;
  h: number;
  v: Cell;
}

export function mergeRuns(cells: ReadonlyArray<Cell>): MergedRect[] {
  interface Open {
    c0: number;
    c1: number;
    v: Cell;
    r0: number;
    h: number;
  }
  const out: MergedRect[] = [];
  let open: Open[] = [];
  for (let r = 0; r < GRID.rows; r++) {
    const runs: Array<{ c0: number; c1: number; v: Cell }> = [];
    let c = 0;
    while (c < GRID.cols) {
      const v = cells[r * GRID.cols + c];
      let c2 = c;
      while (c2 < GRID.cols && cells[r * GRID.cols + c2] === v) c2++;
      if (v !== 0) runs.push({ c0: c, c1: c2 - 1, v });
      c = c2;
    }
    const next: Open[] = [];
    for (const run of runs) {
      const m = open.find((o) => o.c0 === run.c0 && o.c1 === run.c1 && o.v === run.v);
      if (m) {
        m.h += 1;
        next.push(m);
      } else {
        next.push({ c0: run.c0, c1: run.c1, v: run.v, r0: r, h: 1 });
      }
    }
    for (const o of open) if (!next.includes(o)) out.push({ c0: o.c0, r0: o.r0, w: o.c1 - o.c0 + 1, h: o.h, v: o.v });
    open = next;
  }
  for (const o of open) out.push({ c0: o.c0, r0: o.r0, w: o.c1 - o.c0 + 1, h: o.h, v: o.v });
  return out;
}

const subpaths = (rects: MergedRect[]): string =>
  rects
    .map((r) => {
      const x = q2(ORIGIN.x + r.c0 * CELL);
      const y = q2(ORIGIN.y - (r.r0 + r.h) * CELL);
      const w = q2(r.w * CELL);
      const h = q2(r.h * CELL);
      return `M${x} ${y}h${w}v${h}h-${w}z`;
    })
    .join("");

/** opacity keyframes for a group that rises a→b, holds, falls
 *  c→d, and rests at 0 on both wrap ends (the L4 seam law for
 *  every opacity-gated group). 6 keys, 6 values. */
export function fadeWin(a: number, b: number, c: number, d: number): { values: string; keyTimes: string } {
  return {
    values: "0;0;1;1;0;0",
    keyTimes: [0, a, b, c, d, 1].map((t) => t.toFixed(4)).join(";"),
  };
}

/** the station whose scan completes each layer, and when the
 *  rover ARRIVES there (the layer's beat time; S0's scan lands
 *  just after the seam) */
export const GRID_STATION_STEPS = [0, 2, 4, 5, 7, 9] as const;
export const FIRST_AT = 0.015;

export const GRID_LAYERS: Array<{
  station: number;
  /** fade-in start (cycle fraction) = arrival at that station */
  at: number;
  /** free-cell path data (merged rect subpaths) */
  freeD: string;
  /** occupied-cell path data */
  occupiedD: string;
  /** rise/fade opacity keyframes (holds 1 until the beat-4 clear) */
  fade: { values: string; keyTimes: string };
}> = GRID_STATION_STEPS.map((s, j) => {
  const cur = GRID_STAGES[s + 1];
  const prevShown = j === 0 ? GRID_STAGES[0] : GRID_STAGES[GRID_STATION_STEPS[j - 1] + 1];
  const delta: Cell[] = cur.map((v, i) => (v !== 0 && prevShown[i] === 0 ? v : 0));
  const rects = mergeRuns(delta);
  const at = s === 0 ? FIRST_AT : arriveAt(s);
  return {
    station: s,
    at,
    freeD: subpaths(rects.filter((r) => r.v === 1)),
    occupiedD: subpaths(rects.filter((r) => r.v === 2)),
    fade: fadeWin(at, q2(at + 0.015), 0.86, 0.96),
  };
});

/* ---- the ghost walls (beat 2): the map as the DRIFTING
   odometry built it — DRIFTED_GRID's occupied cells, one amber
   path; fades in 0.46–0.52, out 0.685–0.715 (the closure
   crossfade: post-closure the map is rebuilt from the relaxed
   poses, and the true cells are already on stage beneath). ---- */
export const GHOST_D = subpaths(mergeRuns(DRIFTED_GRID.map((v) => (v === 2 ? 2 : 0) as Cell)));
export const GHOST_WIN = fadeWin(0.46, 0.52, 0.685, 0.715);

/* ---- the true room outline (beat 2 reference): the module's 6
   WALLS through the view, faint; in 0.44–0.50, out 0.84–0.90 ---- */
export const WALL_LINES: Array<{ a: ScreenPt; b: ScreenPt }> = WALLS.map((w) => ({
  a: toScreen(w.a),
  b: toScreen(w.b),
}));
export const OUTLINE_WIN = fadeWin(0.44, 0.5, 0.84, 0.9);

/* ---- graph group windows ---- */
export const NODES_WIN = fadeWin(0.62, 0.655, 0.84, 0.94);
export const EDGE_WIN = fadeWin(0.63, 0.665, 0.84, 0.94);
/* the 6 map layers clear 0.86–0.96; the true trail retracts
   0.94–0.98 (already keyed in TRAIL_DASH_KT) */

/* ---- captions: one per beat, ONE centred lane at the top
   (x 240, y 15) — the lane the fill-law arithmetic cleared.
   Each window ≥ 2.5 s at FULL contrast after Timed's 3 % fades
   (L3): spans·24 − 0.06·24 = 7.68 / 2.88 / 2.88 / 2.64 s.
   No two windows overlap; the last ends 0.995 so the wrap shows
   no caption (t=0 shows none either — the L4 caption seam). ---- */
export const CAPS: Array<[number, number]> = [
  [0.02, 0.4],
  [0.435, 0.615],
  [0.63, 0.81],
  [0.825, 0.995],
];

/* ---- the beat table (fractions; ·24 s for seconds) ---- */
export const BEATS: Array<{ id: "explore" | "drift" | "closure" | "clear"; from: number; to: number }> = [
  { id: "explore", from: 0, to: BEAT1_END },
  { id: "drift", from: BEAT1_END, to: BEAT2_END },
  { id: "closure", from: BEAT2_END, to: BEAT3_END },
  { id: "clear", from: BEAT3_END, to: 1 },
];
