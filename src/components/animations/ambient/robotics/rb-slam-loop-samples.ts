/* ============================================================
   Rb-slam loop samples — the ONE clock (the accepted D4/D5
   pattern: rb-ik-loop-samples / rb-kinematics-loop-samples).
   PURE module — no React, bun-test importable: every SMIL
   string the loop renders is computed here from the real SLAM
   module (src/lib/slam/slam.ts — L5: the drawn geometry and
   the CI laws cannot disagree), through ONE fixed view. A CI
   test re-derives all of it from the slam module and compares.

   THE 24 s CYCLE — 4 beats on ONE clock (24 s = the ONE dur;
   every fade/tween below rides the master clock or a window
   that tiles 24 s exactly; gate-period LCM = 24):

     beat 1  EXPLORE   t 0.00–0.42  (0.00–10.08 s)
       the rover drives the 10-station patrol (poseAlongPath,
       arc-uniform speed) out through door A, east along BR,
       north through gap B, west into TR, and retraces the same
       corridor back to S0. Waypoint stops: at each interior
       vertex it turns in place (a real differential-drive
       behaviour) for TURN = 0.012 of the cycle; the drive spans
       the remaining DRIVE_SPAN proportionally to segment
       length, so the LINEAR speed is constant on every segment.
       Six map layers (GRID_STAGES after stations 0,2,4,5,7,9 —
       the delta against the previous shown snapshot) fade in as
       the rover reaches each scan station and STAY: the map
       visibly fills while it drives. The TRUE trail (faint)
       dash-reveals behind the rover in lockstep (same keys).
     beat 2  DRIFT     t 0.42–0.62  (10.08–14.88 s)
       the believed (odometry) geometry draws in beside the
       truth: the 9 believed chord segments (S_k→S_{k+1} as the
       odometry frame reports them = the pose graph's odom
       edges, drawn from GRAPH_NODES_DRIFTED) draw in staggered;
       the ghost walls (DRIFTED_GRID occupied cells — the map
       as the drifting odometry built it) fade in offset from
       the true cells; the true room outline fades in faint as
       the reference.
     beat 3  CLOSURE   t 0.62–0.82  (14.88–19.68 s)
       the graph appears: 10 nodes pop on the believed trail
       and the AMBER DASHED loop edge S9→S0 closes the chain —
       the edge whose scan-match measurement (the TRUE delta)
       contradicts the bent odom chain by LOOP_ERROR ≈ 0.32 m.
       Then the pull-tight: over SNAP_START..SNAP_END
       (0.675–0.725 = 0.05 · 24 s = the 1.2 s snap) the nodes
       and the believed chords tween drifted → relaxed
       (GRAPH_NODES_RELAXED, the Gauss–Seidel solution) through
       PRECOMPUTED eased keyframes (EASE = smoothstep, 10 steps
       — SMIL just plays the strings), and the ghost walls
       crossfade into the true map's own cells (post-closure the
       map is REBUILT from the relaxed poses — a re-render, not
       a rigid tween; the graph itself tweens exactly).
     beat 4  CLEAR     t 0.82–1.00  (19.68–24.00 s)
       everything fades to the empty unknown grid, the true
       trail un-draws (dash retract 0.94→0.98) and the parked
       rover turns in place (0.94→1.00) from its arrival heading
       (west) back to east — the next patrol's start pose.

   L4 SEAM PROOF (t=1 frame == t=0 frame):
     - rover translate: first value == last value (P0); rover
       rotate: first "0.00" == last "0.00" (it re-orients during
       beat 4); the rover never fades — same pose both ends;
     - true-trail dash: first "0.00 1000.00" == last (retract);
     - every opacity-gated group (6 map layers, room outline,
       ghost walls, nodes, loop edge) carries 0 at t=0 AND t=1
       (the snap tweens hold their end states under opacity 0 —
       the wrap jump is invisible by construction);
     - captions: the last window ends 0.995, the first starts
       0.02 — opacity 0 at both wrap ends.
     The snap strings themselves are NOT first==last (drifted ≠
     relaxed) — they are hidden at the wrap by the opacity law
     above, which is what the L4 FRAME law demands.

   VIEW / FILL LAW (L2, checked numerically): PX_PER_M = 70 is
   the LARGEST scale that keeps the top caption lane clear of
   the tallest wall AND the room off the bottom safe line:
     room 5.2×3.2 m → 364×224 px at origin (58, 254) — box
     x 58..422, y 30..254; fill 364/480 = 75.8 % ≥ 55 %.
     (The ≈81 px/m reading of the brief — 421 px wide — leaves a
     270−259.2 = 10.8 px total vertical margin: smaller than any
     readable caption lane, so it cannot host the L3 lane the
     same brief requires; 70 px/m is the maximal lawful scale.)
     Top caption lane: captions centred (240, 15) at 12 u
     (17 u below the 520 px viewport) — glyph box bottom ≤ 25.2;
     the tallest wall's top edge = 30 − 2.5/2 = 28.75 → ≥ 3.5 px
     clear: NO caption pixel ever crosses the room drawing.
     Bottom edge 254 + 1.25 = 255.25 ≤ 260 (the accepted loops'
     bottom safe line).
     Believed geometry stays inside the room: TRAIL_DRIFTED
     through this view spans x 80.4..382.1, y 76.2..225.3 ⊂ room
     box (recomputable — see the believed-trail exports).

   SMIL strings are SCREEN-space: the stage is y-down, so a
   world-CCW heading th renders as rotate(−th·180/π) — the same
   negation rb-ik/rb-kinematics use. Every float is q2 or a
   2-decimal string (the hydration law).
   ============================================================ */

import { q2, type ScreenPt, type WorldPt } from "../../robotics/rb-kit/units";
import {
  DRIFTED_GRID,
  GRID,
  GRID_STAGES,
  GRAPH_NODES_DRIFTED,
  GRAPH_NODES_RELAXED,
  PATH_LEN_M,
  PATH_LOOP,
  ROOM_H,
  ROOM_W,
  STATION_ARC,
  TRAIL_TRUE,
  WALLS,
  type Cell,
} from "../../../../lib/slam/slam";

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside rb-slam-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the view: ONE world→screen conversion for the whole loop ----
   70 px/m: the largest scale whose top caption lane (y ≤ 25.2)
   clears the tallest wall (top edge 28.75) and whose bottom edge
   (255.25) stays ≤ 260 — see the header's fill-law arithmetic. */
export const PX_PER_M = 70;
export const ORIGIN: ScreenPt = { x: 58, y: 254 }; /* screen of world (0,0) */
export const toScreen = (p: WorldPt): ScreenPt => ({
  x: q2(ORIGIN.x + p.x * PX_PER_M),
  y: q2(ORIGIN.y - p.y * PX_PER_M),
});
/* the room rect on stage (derived from the module's ROOM_W/H) */
export const ROOM_RECT = {
  x: ORIGIN.x,
  y: q2(ORIGIN.y - ROOM_H * PX_PER_M),
  w: q2(ROOM_W * PX_PER_M),
  h: q2(ROOM_H * PX_PER_M),
}; /* 58, 30, 364, 224 — fill 364/480 = 75.8 % ≥ 55 % (L2) */
/* cell size on stage: res 0.1 m · 70 px/m (integer by design) */
export const CELL = q2(GRID.res * PX_PER_M); /* 7 */

/* ---- the four beats (cycle fractions) ---- */
export const BEAT1_END = 0.42; /* explore */
export const BEAT2_END = 0.62; /* drift */
export const BEAT3_END = 0.82; /* closure */
/* clear runs BEAT3_END..1 */

/* ---- the patrol schedule: constant LINEAR speed + in-place
   waypoint turns (differential drive). Each interior vertex
   costs TURN of the cycle; the driving spreads DRIVE_SPAN
   proportionally to segment length, so every segment is driven
   at the same m/s and the LAST short segment (S9→S0, 0.4 m)
   keeps a lawful 0.2 s window instead of rocketing. ---- */
export const TURN = 0.012; /* 0.288 s per in-place turn */
export const DRIVE_SPAN = BEAT1_END - 9 * TURN; /* 0.312 */
/** arrival time at station k (k = 1..9), cycle fraction */
export const arriveAt = (k: number): number =>
  DRIVE_SPAN * (STATION_ARC[k] / PATH_LEN_M) + (k - 1) * TURN;

/* ---- master keys: 20 motion keys (0..0.42) + the parked/turn
   keys (0.42, 0.94, 1). The rover translate and rotate share
   THIS list verbatim (one clock, linear calcMode — the path is
   piecewise linear, so linear keys reproduce it exactly). ---- */
export const KT_LIST: number[] = (() => {
  const ks: number[] = [0];
  for (let k = 1; k <= 9; k++) ks.push(arriveAt(k), arriveAt(k) + TURN);
  ks.push(BEAT1_END, 0.94, 1);
  return ks;
})();
export const KT = KT_LIST.map((t) => t.toFixed(4)).join(";");

/* ---- the rover's SMIL strings ---- */
const f2 = (n: number) => n.toFixed(2);
const fmtPt = (p: ScreenPt) => `${f2(p.x)} ${f2(p.y)}`;

/* station screen positions along the patrol (PATH_LOOP has 11
   vertices — the last is the return to S0) */
export const STATION_PX: ScreenPt[] = PATH_LOOP.map(toScreen);
/* heading LEAVING vertex k, screen degrees — derived EXACTLY as
   poseAlongPath derives th (q2 on the radians first, the module's
   own rounding chain), then the y-down negation. SEG_DEG[0] =
   0.00 (due east) — the start pose; SEG_DEG[9] = −179.91 (due
   west, q2(π)·180/π) — the arrival heading the beat-4 turn
   unwinds back to 0.00 (the L4 rotate seam). */
export const SEG_DEG: number[] = PATH_LOOP.slice(0, 10).map((a, k) => {
  const b = PATH_LOOP[k + 1];
  const th = q2(Math.atan2(b.y - a.y, b.x - a.x)); /* poseAlongPath's th */
  return q2((-th * 180) / Math.PI);
});
/* the UNWRAPPED continuous chain: SMIL interpolates rotate values
   NUMERICALLY (no mod-360 shortest-path), so a raw −179.91 after
   a 91.67 would spin the rover 271° the long way at the S6→S7
   corner. Each next heading takes the representative within
   ±180° of its predecessor — every in-place waypoint turn sweeps
   the SHORT way a real differential drive would turn. The S5
   U-turn is exactly 180° (either way), and the beat-4 reset turn
   runs 180.09 → 0.00 (a 180.09° U-turn through south) so the
   last string is "0.00" — the L4 rotate seam. */
export const CONT_DEG: number[] = (() => {
  const out: number[] = [];
  let prev = 0;
  for (let k = 0; k < 10; k++) {
    let a = SEG_DEG[k];
    while (a - prev > 180) a -= 360;
    while (a - prev < -180) a += 360;
    out.push(q2(a));
    prev = a;
  }
  return out;
})();

export const ROVER_T = (() => {
  const v: string[] = [fmtPt(STATION_PX[0])];
  for (let k = 1; k <= 9; k++) v.push(fmtPt(STATION_PX[k]), fmtPt(STATION_PX[k]));
  v.push(fmtPt(STATION_PX[0]), fmtPt(STATION_PX[0]), fmtPt(STATION_PX[0]));
  return v.join(";"); /* 22 values — parked at S0 from 0.42 on */
})();

export const ROVER_R = (() => {
  const v: string[] = [f2(CONT_DEG[0])];
  for (let k = 1; k <= 9; k++) v.push(f2(CONT_DEG[k - 1]), f2(CONT_DEG[k]));
  v.push(f2(CONT_DEG[9]), f2(CONT_DEG[9]), "0.00");
  return v.join(";"); /* 22 values — first == last ("0.00") */
})();

/* per-key rover state (the CI's re-derivation target) */
export type Sample = {
  t: number;
  /** rover centre on stage (px, y-down, q2) */
  px: number;
  py: number;
  /** screen rotation degrees fed to SMIL */
  deg: number;
  /** patrol fraction at this key (1 = the loop is closed) */
  patrol: number;
  /** true while the rover holds a waypoint turn */
  turning: boolean;
};
export const SAMPLES: Sample[] = KT_LIST.map((t, i) => {
  /* key anatomy: 0 = start · odd i = arrival at station (i+1)/2 ·
     even i = its depart (turn done) · 19..20 parked at S0 · 21 =
     the re-oriented start pose (the L4 seam) */
  let k = 0;
  let deg = CONT_DEG[0];
  let turning = false;
  if (i >= 1 && i <= 18) {
    k = Math.ceil(i / 2); /* 1..9 */
    const isArrival = i % 2 === 1;
    deg = isArrival ? CONT_DEG[k - 1] : CONT_DEG[k];
    turning = !isArrival;
  } else if (i >= 19 && i <= 20) {
    deg = CONT_DEG[9]; /* the arrival heading (west) holds while parked */
  } else if (i === 21) {
    deg = 0; /* the beat-4 turn lands exactly on the start heading */
  }
  return {
    t,
    px: STATION_PX[k].x,
    py: STATION_PX[k].y,
    deg,
    patrol: t >= BEAT1_END ? 1 : STATION_ARC[k] / PATH_LEN_M,
    turning,
  };
});

/* ---- the rover glyph: the SAME 0.40 × 0.30 m top-down chassis
   as rb-kit MobileRobotGlyph (read from its construction), drawn
   as static local-frame markup — a pure SMIL loop cannot mount
   the React glyph, so the loop draws this equivalent polygon
   from these derived constants (all ·PX_PER_M). ---- */
export const ROVER = {
  L: q2(0.4 * PX_PER_M), /* chassis length (forward axis) = 28 */
  W: q2(0.3 * PX_PER_M), /* chassis width = 21 */
  rx: q2(0.06 * PX_PER_M), /* corner radius = 4.2 */
  wheelX: q2(-0.4 * PX_PER_M * 0.18), /* −5.04 */
  wheelW: q2(0.4 * PX_PER_M * 0.3), /* 8.4 */
  wheelH: 5, /* glyph's px constant */
  wheelOverhang: 5, /* bars straddle the chassis edge like the glyph */
  casterX: q2(-0.4 * PX_PER_M * 0.32), /* −8.96 */
  casterR: 2.5,
  notchTip: q2(0.4 * PX_PER_M * 0.5 + 7), /* 21 */
  notchBase: q2(0.4 * PX_PER_M * 0.5 - 2), /* 12 */
  notchHalf: 5,
  puckX: 2,
  puckR: 4,
  puckTick: 9,
};

/* ---- the TRUE trail: dash-reveal in lockstep with the rover ----
   The polyline is TRAIL_TRUE through the view; pathLength=1000
   normalizes the dash, so dash = arc/PATH_LEN·1000 is affine in
   the patrol fraction — keyed at the SAME motion keys as the
   rover (its leading edge IS the rover), held full through the
   parked phase, retracted 0.94→0.98 (beat 4). First == last
   value ("0.00 1000.00") — the dash seam is exact. */
export const TRAIL_TRUE_PTS = TRAIL_TRUE.map((p) => {
  const s = toScreen(p);
  return `${s.x},${s.y}`;
}).join(" ");

export const TRAIL_DASH_KT: string = (() => {
  const ks = KT_LIST.slice(0, 20); /* the 20 motion keys (0..0.42) */
  ks.push(0.94, 0.98, 1);
  return ks.map((t) => t.toFixed(4)).join(";");
})();
export const TRAIL_DASH = (() => {
  const v: string[] = ["0.00 1000.00"];
  for (let k = 1; k <= 9; k++) {
    const d = f2(q2((STATION_ARC[k] / PATH_LEN_M) * 1000));
    v.push(`${d} 1000.00`, `${d} 1000.00`);
  }
  v.push("1000.00 1000.00", "1000.00 1000.00", "0.00 1000.00", "0.00 1000.00");
  return v.join(";"); /* 23 values, first == last */
})();

/* ---- the SNAP: nodes + believed chords tween drifted → relaxed
   over 0.675–0.725 (0.05 · 24 s = the 1.2 s pull-tight) through
   PRECOMPUTED eased keyframes — SMIL just plays the strings and
   the CI replays them against the slam module. ---- */
export const SNAP_START = 0.675;
export const SNAP_END = 0.725;
export const SNAP_STEPS = 10;
/** the ease-in-out living inside the precomputed values:
 *  smoothstep EASE(u) = u²(3−2u), q2-quantized — trivially
 *  recomputable by a CI test (no bezier solver needed). */
export const EASE = (u: number): number => q2(u * u * (3 - 2 * u));

export const SNAP_KT: string = (() => {
  const ks: number[] = [0];
  for (let i = 0; i <= SNAP_STEPS; i++) {
    /* NO q2 here — keyTimes need 4 decimals (0.675 rounds away
       under q2); the +toFixed(4) round-trip keeps them exact */
    ks.push(+(SNAP_START + ((SNAP_END - SNAP_START) * i) / SNAP_STEPS).toFixed(4));
  }
  ks.push(1);
  return ks.map((t) => t.toFixed(4)).join(";");
})(); /* 13 keys: hold · 11 eased-window keys · hold */

export const SNAP_FRACS: number[] = Array.from({ length: SNAP_STEPS + 1 }, (_, i) => EASE(i / SNAP_STEPS));

/* the graph's 10 nodes — believed (drifted) and relaxed screen
   positions, plus the 13-value translate string per node */
export const NODES: Array<{
  k: number;
  drift: ScreenPt;
  relaxed: ScreenPt;
  moves: boolean;
  /** 13 "x y" pairs for animateTransform (drifted → relaxed) */
  snap: string;
}> = GRAPH_NODES_DRIFTED.map((d, k) => {
  const r = GRAPH_NODES_RELAXED[k];
  const a = toScreen(d);
  const b = toScreen(r);
  const pairAt = (i: number) => {
    const e = EASE(i / SNAP_STEPS);
    return `${f2(q2(a.x + (b.x - a.x) * e))} ${f2(q2(a.y + (b.y - a.y) * e))}`;
  };
  /* 13 values for the 13 SNAP_KT keys: drifted held before the
     window, the 11 eased keyframes inside, relaxed held after */
  const v: string[] = [pairAt(0), pairAt(0)];
  for (let i = 1; i <= SNAP_STEPS - 1; i++) v.push(pairAt(i));
  v.push(pairAt(SNAP_STEPS), pairAt(SNAP_STEPS));
  return {
    k,
    drift: a,
    relaxed: b,
    moves: a.x !== b.x || a.y !== b.y,
    snap: v.join(";"),
  };
});
/* node 0 is the SLAM gauge (pinned): drift == relaxed, moves=false */

/* the 9 believed chords = the odom edges: straight segments
   between the believed stations (GRAPH_NODES_DRIFTED — the same
   endpoints the module's odom deltas encode), snapping to the
   relaxed chain. Chosen over the 151-sample TRAIL_DRIFTED so
   the snap is exact per endpoint with the SAME tween as the
   nodes (the mid-segment drift sag, ≤ 5 px, is the price of an
   exactly-recomputable chain — documented, not hidden). */
export const CHORD_SNAP: Array<{ x1: string; y1: string; x2: string; y2: string }> =
  NODES.slice(0, 9).map((n, k) => {
    const nxt = NODES[k + 1];
    const parts = (s: string) => s.split(";");
    const nx = parts(n.snap);
    const mx = parts(nxt.snap);
    return {
      x1: nx.map((p) => p.split(" ")[0]).join(";"),
      y1: nx.map((p) => p.split(" ")[1]).join(";"),
      x2: mx.map((p) => p.split(" ")[0]).join(";"),
      y2: mx.map((p) => p.split(" ")[1]).join(";"),
    };
  });

/* the amber dashed loop edge S9→S0: tail (node 9) tweens with the
   snap, head (node 0, the gauge) is pinned — the scan-match
   measurement this edge carries is the TRUE delta, and the snap
   is the graph agreeing to it. */
export const LOOP_EDGE = {
  from: NODES[9].drift,
  to: NODES[0].drift,
  /* the TAIL is node 9 → its tween lives in chord 8's END (x2/y2),
     not its start (x1/y1 = node 8) */
  x1: CHORD_SNAP[8].x2,
  y1: CHORD_SNAP[8].y2,
  x2: f2(NODES[0].drift.x),
  y2: f2(NODES[0].drift.y),
};

/* the believed chords DRAW IN staggered across the drift beat
   (0.44→0.58, chord k takes its ninth), retract during the clear
   (0.86→0.94). pathLength=1 normalizes: "1 0" = drawn, "0 1" =
   empty; first == last ("0 1") per chord. */
export const CHORD_DRAW: Array<{ keyTimes: string; values: string }> = Array.from(
  { length: 9 },
  (_, k) => ({
    keyTimes: [0, q2(0.44 + (0.14 * k) / 9), q2(0.44 + (0.14 * (k + 1)) / 9), 0.86, 0.94, 1]
      .map((t) => t.toFixed(4))
      .join(";"),
    values: "0 1;0 1;1 0;1 0;0 1;0 1",
  }),
);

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
