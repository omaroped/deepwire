/* split from rb-sensors-loop-samples.ts (file-size ratchet) — verbatim move, no behavior change */

import { q2, type ScreenPt, type WorldPt } from "../../robotics/rb-kit/units";
import { CORRIDOR, START, V, WALL_X, poseAlong } from "@/lib/sensors/sensors";

/* ---- local pose shim (the module's pose shape, contract §Module) ---- */
interface Pose {
  x: number;
  y: number;
  th: number;
}
export const poseOf = (p: { x: number; y: number; th?: number }): Pose => ({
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
export const STOP_X = q2(WALL_X - GAP_TRUE); /* 1.60 — the design stop x */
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
export const f2 = (n: number) => n.toFixed(2);
const fmtPt = (p: ScreenPt) => `${f2(p.x)} ${f2(p.y)}`;
export const KEY_PTS: ScreenPt[] = KEY_POSES.map((p) => toScreen({ x: p.x, y: p.y }));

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
