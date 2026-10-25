/* split from rb-slam-loop-samples.ts (file-size ratchet) — verbatim move, no behavior change */

import { q2, type ScreenPt, type WorldPt } from "../../robotics/rb-kit/units";
import {
  GRID,
  GRAPH_NODES_DRIFTED,
  GRAPH_NODES_RELAXED,
  PATH_LEN_M,
  PATH_LOOP,
  ROOM_H,
  ROOM_W,
  STATION_ARC,
  TRAIL_TRUE,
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
