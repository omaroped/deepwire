/* ============================================================
   Rb-sensors loop samples — the ONE clock (the accepted D4/D5/D7
   pattern: rb-slam-loop-samples / rb-ik-loop-samples). PURE
   module — no React, CI-importable: every SMIL string the loop
   renders is computed here from the REAL sensors module
   (src/lib/sensors/sensors.ts — L5: the drawn geometry and the
   CI laws cannot disagree) through ONE fixed view. A CI test
   re-derives all of it from the sensors module and compares.

   THE 28 s CYCLE — 3 beats on ONE clock (28 s = the ONE dur;
   every motion string below rides the master 24-key clock or a
   window that tiles 28 s exactly; gate-period LCM = 28):

     beat 1  APPROACH    t 0.00–0.40  (0.00–11.20 s)
       the rover drives the corridor from START (0.40, 0.60)
       toward the wall at x = 2.00 m. The module's drive clock is
       SECONDS (the CI pins the stop at T = (1.60−0.40)/V = 4 s),
       so each master key k/12 maps to module time u·T_DRIVE —
       u linear in the clock, constant ground speed. Its sensor
       fields ride with it, all real module/kit geometry:
       · lidar: 5 body-fixed fan rays (±24°) drawn WORLD-space,
         each endpoint the TRUE rayHits hit against CORRIDOR per
         key (no return → drawn to the 2.2 m range, clamped to
         the corridor box — the kit's own no-return rule); the
         hit dots mark real hits. As the rover nears the wall
         the fan closes in and every tip slides down the wall.
       · the gap bracket (cyan, under the drive lane) shrinks
         with the true gap — the ANALOG countdown 1.60 m → 0.40 m.
       · the lidar READOUT — the countdown's DIGITAL voice: the
         module's own lidarAt at 7 drive keys (every 2nd master
         key, a ~1.9 s sample-and-hold cadence), metres 2
         decimals through the kit's digit/unit rules (arDigits +
         RB_KIT_UNITS — no literals here; metres pinned, since
         fmtLen's cm branch would flip units mid-countdown). The
         final step (0.40 m at the stop) holds through beat 2.
       · ultrasonic: the 20° cone edges stand at the 0.60 m max;
         the green fill breathes at the LIVE ultraAt reading
         (null → full 0.60 m no-echo state; the echo dot pops
         when the wall enters cone range) — the coarse sensor's
         story in one shape.
       · camera: the 60° FOV wedge (the kit glyph's r = 0.55 m)
         glides with the rover; the landmark at (1.85, 0.95)
         carries a detection box that is ON exactly while
         camSees(pose) is true (discrete swap — a detection is
         binary), so it pops OFF as the landmark leaves the FOV.
     beat 2  STOP+READ   t 0.40–0.68  (11.20–19.04 s)
       the rover HOLDS at the 0.40 m gap; the true-distance line
       (the 0.40 m gap, violet) fades in and 8 of the 20 seeded
       noise samples pop one by one around it — dot k's x IS its
       sample (x = WALL_X − sample, so the σ ≈ 6 mm scatter is
       the honest few-pixel cluster), stacked on 8 rows above
       the drive lane; pops staggered ≈ 0.3 s (0.3/28 = 0.0107
       of the cycle). One reading is never the truth — the
       cluster is.
     beat 3  BACK+RESTART t 0.68–1.00  (19.04–28.00 s)
       the rover reverses to the start pose (0.68–0.86): a
       differential drive backing up holds its heading, so the
       reverse leg is the STRAIGHT line stop → START at the stop
       heading (the forward path's gentle wander curve stays
       visible as the dotted guide). The scatter + true line
       fade 0.70–0.76; the rover settles at START (0.86–0.94)
       and re-orients stop-heading → start-heading (0.94–1.00 —
       a no-op when the wander ends at 0, exact either way).
       Every animated string lands on its t=0 value: the L4 seam.

   THE STOP TIME — derived, not assumed (the module is authored
   in parallel; the contract allows both honest readings — a
   straight x(t) = START.x + V·t OR the integrated-wander curve,
   and the CI test explicitly stays agnostic to the curve shape).
   T_DRIVE is BISECTED on x(t) − STOP_X = 0 over [0, 3·T_DESIGN]
   (x is monotone on a forward drive): the rover stops with the
   design 0.40 m gap EXACTLY under either reading. Guards: a
   non-finite or never-reaching poseAlong falls back to
   T_DESIGN. Deterministic + pure — a CI test can replay it.

   L4 SEAM PROOF (t=1 frame == t=0 frame):
     - rover translate: key 0 == key 23 (the START pose); rover
       rotate: key 0 == key 23 (the start heading — the beat-3
       re-orientation lands on it exactly). The rover never
       fades.
     - EVERY sensor values string (5 rays × 4 attrs, cone edge
       x2/y2, cone fill d + opacity, echo dot cx/cy/opacity,
       wedge d, bracket x1, det-box opacity — all 24 values)
       has first == last: key 0 and key 23 evaluate the SAME
       start pose through the same pure helpers. The sensor
       fields never fade either.
     - opacity-gated groups (true line, 8 dots, 7 readout
       steps) rest at 0 on BOTH wrap ends (6-key windows).
     - captions: the last window ends 0.925, the first starts
       0.015 — no caption at either wrap end.
     - static substrate (floor rect, corridor walls, dotted
       drive guide, landmark dot) never animates.

   VIEW / FILL LAW (L2, derived — not hand-typed): the view is
   computed from CORRIDOR's bounding box: PXM = the largest
   multiple of 5 with the box inside y 28..260 (28 = the top
   caption lane floor — caption glyph boxes bottom ≤ 25.2; 260 =
   the accepted loops' bottom safe line) and 448 px wide (16 px
   side margins). For the contract corridor (bbox 2.0 × 1.2 m):
     PXM = 190 → box 380 × 228 px at origin (50, 258) —
     screen x 50..430, y 30..258; fill 380/480 = 79.2 % ≥ 55 %.
     Caption lane: centred (240, 15) at 12 u — glyph box bottom
     ≤ 25.2, corridor top edge 30 (−1.6 stroke → 29.2): ≥ 4 px
     clear. Bottom edge 258 ≤ 260. Scatter rows y_world
     0.790..1.112 stay inside the box; the landmark (1.85, 0.95)
     and its detection box clear the dots (47 px) and the wall
     (≥ 15 px).
     The READOUT display sits at world (STOP_X + 0.14, 0.09) —
     the wedge-proof band below the drive lane: the wedge
     (r 0.55, ±30° + the 8° wander) never reaches 0.60 − 0.36 =
     0.24 world, the bracket tick bottoms at 0.168, the glyph
     box (11 u, ±0.035 world) spans 0.055..0.125 — clear of the
     tick by ≥ 8 px and of the floor by ≥ 10 px. The ±24° lidar
     ray grazes that band only for x_r ∈ [0.50, 0.62] (a 1 px,
     0.5-opacity line under 0.9-opacity ink — legible).

   SMIL strings are SCREEN-space: the stage is y-down, so a
   world-CCW heading th renders as rotate(−th·180/π) — the same
   negation rb-slam/rb-ik use. Every float is q2 or a 2-decimal
   string (the hydration law); keyTimes carry 4 decimals. No
   prose literals at all — the readout strings are built from
   the kit's own digit/unit tables (rb-kit-texts).
   ============================================================ */

import { arDigits, q2, type ScreenPt, type WorldPt } from "../../robotics/rb-kit/units";
import { rayHits } from "../../robotics/rb-kit/geometry";
import { RB_KIT_UNITS } from "../../robotics/rb-kit/rb-kit-texts";
/* the D10 pure module (written in parallel per the contract's
   export list; TS2307 "cannot find module" is EXPECTED until it
   lands — every consumer of these bindings is defensive-typed
   through the local Pose/poseOf shims below) */
import {
  CORRIDOR,
  START,
  V,
  WALL_X,
  camSees,
  lidarAt,
  noiseSamples,
  poseAlong,
  ultraAt,
} from "@/lib/sensors/sensors";

/* ---- local pose shim (the module's pose shape, contract §Module) ---- */
interface Pose {
  x: number;
  y: number;
  th: number;
}
const poseOf = (p: { x: number; y: number; th?: number }): Pose => ({
  x: q2(p.x),
  y: q2(p.y),
  th: q2(p.th ?? 0),
});

/* ---- the clock — keep in lockstep with `export const DUR = 28`
   inside rb-sensors-loop.tsx (the manifest generator greps the
   tsx; the CI test reads THIS module) ---- */
export const DUR = 28;

/* ---- the design stops (the contract's corridor drive) ----
   GAP_TRUE is the contract's stop gap (0.40 m) — the same TRUE
   gap the module's seeded noise scatters around (the CI pins
   |mean − 0.40| ≤ 0.02). The bisection below lands the stop
   pose ON it. */
export const GAP_TRUE = 0.4;
const STOP_X = q2(WALL_X - GAP_TRUE); /* 1.60 — the design stop x */
export const START_POSE = poseOf(poseAlong(0));

/* ---- the drive time: bisect x(t) = STOP_X on the module's own
   SECONDS clock (see the header block) ---- */
const T_DESIGN = (STOP_X - START_POSE.x) / V; /* 4 s for the contract drive */
const T_MAX = V > 1e-9 ? T_DESIGN * 3 : 12;
export const T_DRIVE = +((): number => {
  const xAt = (t: number): number => poseOf(poseAlong(t)).x;
  const hiX = xAt(T_MAX);
  if (!Number.isFinite(hiX) || hiX < STOP_X) return T_DESIGN; /* unreachable → design fallback */
  let lo = 0;
  let hi = T_MAX;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    const x = xAt(mid);
    if (!Number.isFinite(x) || x < STOP_X) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
})();

export const STOP_POSE = poseOf(poseAlong(T_DRIVE));
const START_TH = START_POSE.th;
const STOP_TH = STOP_POSE.th;
/** the TRUE stop gap the whole beat-2 story hangs on (0.40 m —
 *  the bisection targets STOP_X = WALL_X − GAP_TRUE exactly) */
export const GAP_AT_STOP = q2(WALL_X - STOP_POSE.x);

/** the landmark — the contract's fixed design constant (1.85, 0.95);
 *  the module's camSees tests exactly this point against the wedge */
export const LANDMARK: WorldPt = { x: 1.85, y: 0.95 };

/* ---- the view: ONE world→screen conversion for the whole loop ----
   derived from CORRIDOR's bbox — see the header's fill-law
   arithmetic (for the contract corridor: 190 px/m, origin
   (50, 258), box x 50..430, y 30..258, fill 79.2 % ≥ 55 %). */
const TOP_SAFE = 28; /* caption glyph boxes bottom ≤ 25.2 */
const BOT_SAFE = 260; /* the accepted loops' bottom safe line */
export const CORRIDOR_BOX = (() => {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const s of CORRIDOR as ReadonlyArray<{ a: WorldPt; b: WorldPt }>) {
    minX = Math.min(minX, s.a.x, s.b.x);
    minY = Math.min(minY, s.a.y, s.b.y);
    maxX = Math.max(maxX, s.a.x, s.b.x);
    maxY = Math.max(maxY, s.a.y, s.b.y);
  }
  return { minX: q2(minX), minY: q2(minY), maxX: q2(maxX), maxY: q2(maxY) };
})();
const BOX_W = CORRIDOR_BOX.maxX - CORRIDOR_BOX.minX;
const BOX_H = CORRIDOR_BOX.maxY - CORRIDOR_BOX.minY;
export const PXM = Math.min(
  Math.floor((BOT_SAFE - TOP_SAFE) / BOX_H / 5) * 5,
  Math.floor(448 / BOX_W / 5) * 5,
);
export const ORIGIN: ScreenPt = {
  x: q2((480 - BOX_W * PXM) / 2 - CORRIDOR_BOX.minX * PXM),
  y: q2(BOT_SAFE - 2),
};
export const toScreen = (p: WorldPt): ScreenPt => ({
  x: q2(ORIGIN.x + p.x * PXM),
  y: q2(ORIGIN.y - p.y * PXM),
});
/* the corridor floor rect on stage (the bbox interior) */
export const CORRIDOR_RECT = {
  x: q2(ORIGIN.x + CORRIDOR_BOX.minX * PXM),
  y: q2(ORIGIN.y - CORRIDOR_BOX.maxY * PXM),
  w: q2(BOX_W * PXM),
  h: q2(BOX_H * PXM),
}; /* 50, 30, 380, 228 — fill 380/480 = 79.2 % ≥ 55 % (L2) */
/* the corridor walls as screen lines (static ink) */
export const CORRIDOR_LINES: Array<[number, number, number, number]> = (
  CORRIDOR as ReadonlyArray<{ a: WorldPt; b: WorldPt }>
).map((s) => {
  const a = toScreen(s.a);
  const b = toScreen(s.b);
  return [a.x, a.y, b.x, b.y];
});

/* ---- the beat fractions ---- */
export const DRIVE_END = 0.4; /* beat 1 APPROACH */
export const HOLD_END = 0.68; /* beat 2 STOP+READ */
export const REVERSE_END = 0.86; /* beat 3 BACK (drive home) */
export const SETTLE_END = 0.94; /* beat 3 RESTART (re-orient) */

/* ---- master keys: 24 motion keys on the ONE clock ----
   13 drive keys (u = k/12 — constant ground speed) + the beat-2
   hold key + 8 reverse keys (constant reverse speed) + the settle
   key + the seam key. The rover translate/rotate AND every sensor
   values string share THIS list verbatim (linear calcMode — the
   drawn geometry is piecewise-linear in the clock, so linear keys
   reproduce it exactly). */
export const KT_LIST: number[] = (() => {
  const ks: number[] = [];
  for (let k = 0; k <= 12; k++) ks.push(+((DRIVE_END * k) / 12).toFixed(4));
  ks.push(HOLD_END);
  for (let k = 1; k <= 8; k++) ks.push(+(HOLD_END + ((REVERSE_END - HOLD_END) * k) / 8).toFixed(4));
  ks.push(SETTLE_END, 1);
  return ks;
})();
export const KT = KT_LIST.map((t) => t.toFixed(4)).join(";");

/* ---- the pose at each key ----
   drive: poseAlong(u·T_DRIVE) (the module's own wander folded in,
   u = the cycle fraction of the drive); hold: the stop pose;
   reverse: the STRAIGHT line back to START at the stop heading (a
   diff drive backing up holds heading); settle: START at the stop
   heading; seam: START at the START heading — key 23 == key 0 by
   construction (L4). */
const keyPose = (t: number): Pose => {
  if (t <= DRIVE_END) return poseOf(poseAlong((t / DRIVE_END) * T_DRIVE));
  if (t <= HOLD_END) return STOP_POSE;
  if (t <= REVERSE_END) {
    const r = (t - HOLD_END) / (REVERSE_END - HOLD_END);
    return {
      x: q2(STOP_POSE.x + (START_POSE.x - STOP_POSE.x) * r),
      y: q2(STOP_POSE.y + (START_POSE.y - STOP_POSE.y) * r),
      th: STOP_TH,
    };
  }
  if (t <= SETTLE_END) return { x: START_POSE.x, y: START_POSE.y, th: STOP_TH };
  return { x: START_POSE.x, y: START_POSE.y, th: START_TH };
};
export const KEY_POSES: Pose[] = KT_LIST.map(keyPose);

/* ---- the rover's SMIL strings (24 values; first == last) ---- */
const f2 = (n: number) => n.toFixed(2);
const fmtPt = (p: ScreenPt) => `${f2(p.x)} ${f2(p.y)}`;
const KEY_PTS: ScreenPt[] = KEY_POSES.map((p) => toScreen({ x: p.x, y: p.y }));

export const ROVER_T = KEY_PTS.map(fmtPt).join(";");
export const ROVER_R = KEY_POSES.map((p) => f2(q2((-p.th * 180) / Math.PI))).join(";");
/* the rover centre's x/y separately (the cone edge lines start
   there — the fan rays carry their own copy in RAYS[].x1/y1) */
export const ROVER_X = KEY_PTS.map((s) => f2(s.x)).join(";");
export const ROVER_Y = KEY_PTS.map((s) => f2(s.y)).join(";");

/* ---- the rover glyph: the SAME 0.40 × 0.30 m top-down chassis
   as rb-kit MobileRobotGlyph (the kit's construction read off
   MobileRobotGlyph.tsx), drawn as static local-frame markup —
   a pure SMIL loop cannot mount the React glyph, so the loop
   draws this equivalent from these derived constants
   (all ·PXM; the kit's max() constants preserved). ---- */
export const ROVER = {
  L: q2(0.4 * PXM), /* chassis length (forward axis) = 76 */
  W: q2(0.3 * PXM), /* chassis width = 57 */
  rx: q2(0.06 * PXM), /* corner radius = 11.4 */
  wheelX: q2(-0.4 * PXM * 0.18), /* −13.68 */
  wheelW: q2(0.4 * PXM * 0.3), /* 22.8 */
  wheelH: 5, /* glyph's px constant */
  casterX: q2(-0.4 * PXM * 0.32), /* −24.32 */
  casterR: 2.5,
  notchTip: q2(0.4 * PXM * 0.5 + 7), /* 45 */
  notchBase: q2(0.4 * PXM * 0.5 - 2), /* 36 */
  notchHalf: 5,
  puckX: 2,
  puckR: Math.max(4, q2(0.4 * PXM * 0.09)), /* kit: max(4, L·0.09) */
  puckTickPad: 3, /* kit: tick tip = puckX + puckR + 3 */
};

/* ---- the lidar fan (beat 1's sweep) ----
   5 body-fixed rays at ±24°/±12°/0° — WORLD-space lines whose
   four attributes animate through the 24 keys: x1/y1 = the rover
   centre, x2/y2 = the TRUE rayHits hit against CORRIDOR for that
   ray's world angle (no return → drawn to the 2.2 m lidar range,
   clamped INTO the corridor box — the drawing's measured area;
   the kit glyph's own no-return rule). The hit dot rides the
   same endpoint, visible exactly when the ray returned. */
export const RAY_OFFSETS_DEG = [-24, -12, 0, 12, 24] as const;
const LIDAR_RANGE = 2.2; /* the contract's lidar range */
const RAD = Math.PI / 180;

/** no-return ray end: max range, clamped into the corridor box */
const noReturnEnd = (o: WorldPt, a: number): WorldPt => {
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  let t = LIDAR_RANGE;
  if (dx > 1e-9) t = Math.min(t, (CORRIDOR_BOX.maxX - o.x) / dx);
  if (dx < -1e-9) t = Math.min(t, (CORRIDOR_BOX.minX - o.x) / dx);
  if (dy > 1e-9) t = Math.min(t, (CORRIDOR_BOX.maxY - o.y) / dy);
  if (dy < -1e-9) t = Math.min(t, (CORRIDOR_BOX.minY - o.y) / dy);
  t = Math.max(t, 0.05);
  return { x: q2(o.x + t * dx), y: q2(o.y + t * dy) };
};

export interface RayStrings {
  x1: string;
  y1: string;
  x2: string;
  y2: string;
  /** per-key dot opacity: 0.85 on a real hit, 0 on no-return */
  dotO: string;
}

export const RAYS: RayStrings[] = RAY_OFFSETS_DEG.map((offDeg) => {
  const off = offDeg * RAD;
  const x1: string[] = [];
  const y1: string[] = [];
  const x2: string[] = [];
  const y2: string[] = [];
  const dotO: string[] = [];
  for (let i = 0; i < KEY_POSES.length; i++) {
    const p = KEY_POSES[i];
    const o: WorldPt = { x: p.x, y: p.y };
    const a = p.th + off;
    const hit = rayHits(o, a, CORRIDOR);
    const end = hit && hit.t <= LIDAR_RANGE ? hit.p : noReturnEnd(o, a);
    const s0 = toScreen(o);
    const s1 = toScreen(end);
    x1.push(f2(s0.x));
    y1.push(f2(s0.y));
    x2.push(f2(s1.x));
    y2.push(f2(s1.y));
    dotO.push(hit && hit.t <= LIDAR_RANGE ? "0.85" : "0");
  }
  return { x1: x1.join(";"), y1: y1.join(";"), x2: x2.join(";"), y2: y2.join(";"), dotO: dotO.join(";") };
});

/* ---- the ultrasonic cone (beat 1's breath) ----
   20° cone, 0.60 m max: the two edge LINES always stand at the
   max extent; the green FILL quad (rover → left echo → centre
   echo → right echo) breathes at the LIVE ultraAt reading —
   null (no echo within 0.60 m) holds the full-extent no-echo
   state at fainter opacity; the echo dot pops on the wall when
   the reading returns. All strings ride the 24 keys. */
export const ULTRA_HALF_DEG = 10; /* the 20° cone */
export const ULTRA_RANGE = 0.6; /* the contract's cone max */

const dirPt = (o: WorldPt, a: number, r: number): WorldPt => ({
  x: q2(o.x + r * Math.cos(a)),
  y: q2(o.y + r * Math.sin(a)),
});

/** cone edge end: the true hit pulled inside the 0.60 m max */
const edgeEnd = (o: WorldPt, a: number): WorldPt => {
  const hit = rayHits(o, a, CORRIDOR);
  const r = hit && hit.t <= ULTRA_RANGE ? hit.t : ULTRA_RANGE;
  return dirPt(o, a, r);
};

export const CONE_EDGE_L = (() => {
  const x2: string[] = [];
  const y2: string[] = [];
  for (const p of KEY_POSES) {
    const o: WorldPt = { x: p.x, y: p.y };
    const s = toScreen(dirPt(o, p.th - ULTRA_HALF_DEG * RAD, ULTRA_RANGE));
    x2.push(f2(s.x));
    y2.push(f2(s.y));
  }
  return { x2: x2.join(";"), y2: y2.join(";") };
})();

export const CONE_EDGE_R = (() => {
  const x2: string[] = [];
  const y2: string[] = [];
  for (const p of KEY_POSES) {
    const o: WorldPt = { x: p.x, y: p.y };
    const s = toScreen(dirPt(o, p.th + ULTRA_HALF_DEG * RAD, ULTRA_RANGE));
    x2.push(f2(s.x));
    y2.push(f2(s.y));
  }
  return { x2: x2.join(";"), y2: y2.join(";") };
})();

export const CONE_FILL = (() => {
  const d: string[] = [];
  const o: string[] = [];
  for (const p of KEY_POSES) {
    const pos: WorldPt = { x: p.x, y: p.y };
    const s0 = toScreen(pos);
    const sl = toScreen(edgeEnd(pos, p.th - ULTRA_HALF_DEG * RAD));
    const sr = toScreen(edgeEnd(pos, p.th + ULTRA_HALF_DEG * RAD));
    const reading = ultraAt(p);
    const r = reading != null && reading <= ULTRA_RANGE ? reading : ULTRA_RANGE;
    const sc = toScreen(dirPt(pos, p.th, r));
    d.push(`M${f2(s0.x)} ${f2(s0.y)}L${f2(sl.x)} ${f2(sl.y)}L${f2(sc.x)} ${f2(sc.y)}L${f2(sr.x)} ${f2(sr.y)}Z`);
    o.push(reading != null && reading <= ULTRA_RANGE ? "0.14" : "0.07");
  }
  return { d: d.join(";"), o: o.join(";") };
})();

export const CONE_ECHO = (() => {
  const cx: string[] = [];
  const cy: string[] = [];
  const o: string[] = [];
  for (const p of KEY_POSES) {
    const pos: WorldPt = { x: p.x, y: p.y };
    const reading = ultraAt(p);
    const r = reading != null && reading <= ULTRA_RANGE ? reading : ULTRA_RANGE;
    const s = toScreen(dirPt(pos, p.th, r));
    cx.push(f2(s.x));
    cy.push(f2(s.y));
    o.push(reading != null && reading <= ULTRA_RANGE ? "0.9" : "0");
  }
  return { cx: cx.join(";"), cy: cy.join(";"), o: o.join(";") };
})();

/* ---- the camera wedge (beat 1's glide) ----
   the kit glyph's FOV wedge: 60°, r = 0.55 m, 15-point arc —
   ONE path whose d animates through the 24 keys (constant
   M + 15 L + Z structure — SMIL interpolates it exactly). */
export const CAM_FOV_DEG = 60;
export const CAM_RANGE = 0.55; /* the kit glyph's fov radius */
const ARC_STEPS = 14;

export const WEDGE_D = (() => {
  const d: string[] = [];
  for (const p of KEY_POSES) {
    const pos: WorldPt = { x: p.x, y: p.y };
    const s0 = toScreen(pos);
    const half = ((CAM_FOV_DEG / 2) * Math.PI) / 180;
    const parts: string[] = [`M${f2(s0.x)} ${f2(s0.y)}`];
    for (let i = 0; i <= ARC_STEPS; i++) {
      const a = p.th - half + ((2 * half * i) / ARC_STEPS);
      const s = toScreen(dirPt(pos, a, CAM_RANGE));
      parts.push(`L${f2(s.x)} ${f2(s.y)}`);
    }
    parts.push("Z");
    d.push(parts.join(""));
  }
  return d.join(";");
})();

/* ---- the detection box (the camera's answer) ----
   ON exactly while camSees(pose) — a detection is binary, so the
   opacity swaps DISCRETELY on the master keys (never co-visible,
   never a mushy mid fade). The box is static (the landmark never
   moves); only its opacity rides the clock. */
export const LM = toScreen(LANDMARK);
export const DET_BOX = {
  x: q2(LM.x - 13),
  y: q2(LM.y - 13),
  w: 26,
  h: 26,
  o: KEY_POSES.map((p) => (camSees(p) === true ? "1" : "0")).join(";"),
};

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
