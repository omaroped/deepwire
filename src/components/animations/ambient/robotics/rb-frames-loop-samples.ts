/* ============================================================
   Rb-frames loop samples — the ONE clock (the accepted D5
   pattern: rb-kinematics-loop-samples). Pure module (no React,
   bun-test importable): the 24 s cycle's 17 keyTimes, the rover's
   closed-lap pose (metres + radians), the KIT's real SE2 geometry
   mapped to stage px, and the SMIL value strings the loop
   component renders — so a CI test can recompute the exact drawn
   geometry (L5: the truth is asserted from these exports, not
   claimed in a comment).

   The law this module embodies (Director §5 rb-frames): a rover
   drives a CLOSED path inside the room carrying the BASE and
   CAMERA frames (rb-kit AxisTriads); the point P never moves.
   ONE-PLANT (D8): P is NOT re-declared here — this module imports
   and re-exports the guided scene's P_WORLD (rb-frames-poses.ts,
   the single source), so the scene's ball and the loop's star are
   THE SAME point by construction; the CI law asserts the identity.
   ONE constant world-coords chip sits near P; ONE rover-coords
   chip rides the rover — the numbers' contrast IS the lesson:
     screen = (BX + x·PX_PER_M, BY − y·PX_PER_M)   (y-down px)

   CLOSED-LAP LAW (the seam): the lap is the world ellipse
   centre (1.8, 0.92), semi-axes 1.5 × 0.42 m, traversed CCW at
   constant parameter speed. Position AND heading return to
   their t=0 values at t=1: the position seam is exact on the
   2-decimal px grid (X_M[0] == X_M[N-1], Y_M likewise), and the
   heading makes EXACTLY one full +2π turn per lap — published
   UNWRAPPED at 6 decimals (the rb-kinematics q convention) so
   the SMIL rotate never meets a ±180° wrap and the rotation seam
   is exact at the strings' 0.01° precision (ROT[0] == ROT[N-1]
   + 360.00°, the scan-smil rotational-periodicity clause).

   BEAT PLAN (three 8 s beats on the ONE clock, the §6 rhythm):
     beat 1  t 0.00–0.3333  the world chip: P's numbers NEVER move
     beat 2  t 0.3333–0.6667  the riding chip: rover-coords change
     beat 3  t 0.6667–1.0000  the closure: same pose, same numbers
   The riding chip's VALUE takes over once per quarter cycle; each
   shown value is the recomputed expressIn readout AT the takeover
   keyTime (pure SMIL cannot recompute text — the swaps are honest
   keyed truths, never decorations). Captions: one per beat in the
   single centred lane, ≥ 2.5 s at full contrast after Timed's 3 %
   fades (L3).
   ============================================================ */

import { q2, type WorldPt } from "../../robotics/rb-kit/units";
import { P_WORLD } from "../../robotics/rb-frames-poses";

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside rb-frames-loop.tsx (the manifest generator greps the
   tsx; the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- stage geometry: the world origin on stage + px-per-metre ----
   95 px/m: the lap spans 2·1.5·95 = 285 px = 59.4 % of the 480 px
   stage (the fill law ≥ 55 %) while the room 3.6 × 1.9 m spans
   342 × 180.5 px, leaving the 27.5 px top band for the world chip
   + star and the 62 px bottom band (measured 270−208; D8 test agent correction) for the caption lane. */
export const BX = 69;
export const BY = 208;
export const PX_PER_M = 95;

/* the guided scene's room (metres, y-up) — the same world the
   rb-frames scene teaches; every pose below is metres in it */
export const ROOM = { x0: 0, y0: 0, x1: 3.6, y1: 1.9 } as const;

/* the closed lap: a world ellipse, CCW (y-up), constant parameter
   speed — x(t) = cx + a·cos(2πt), y(t) = cy + b·sin(2πt) */
export const LAP = { cx: 1.8, cy: 0.92, a: 1.5, b: 0.42 } as const;

/* the ONE point of the lesson — fixed in the world (that is the
   lesson), IMPORTED and RE-EXPORTED from the guided scene's poses
   module (the single source; there is deliberately NO `const
   P_WORLD` here — the D8 ONE-PLANT law asserts the identity).
   It sits just off the lap's top-right arc, so the rover passes
   within ≈ 0.14 m and the two chips' contrast reads up close. */
export { P_WORLD };

/* the camera mount bolted ON the rover (body-frame metres, the
   rb-frames scene's T_base_camera translation, pan-free here) */
export const CAM_MOUNT: WorldPt = { x: 0.18, y: 0.1 };

/* the riding chip hangs this many px BELOW the rover origin, kept
   level by its counter-rotation (the kinematics badge pattern) */
export const CHIP_DROP_PX = 28;

/* ---- the clock's keyTimes — 17 uniform stops (≥ 9), i/16, all
   exact at SMIL's 4 decimals; first == last value per array (L4) */
export const KT_LIST: number[] = Array.from({ length: 17 }, (_, i) => i / 16);
export const N = KT_LIST.length; /* 17 */
export const KT = KT_LIST.map((t) => t.toFixed(4)).join(";");

const TAU = 2 * Math.PI;
const f6 = (v: number) => +(v.toFixed(6));

/* the CCW tangent heading (rad): velocity (−a·sin, b·cos)·2π */
const tangentAt = (t: number): number =>
  Math.atan2(LAP.b * Math.cos(TAU * t), -LAP.a * Math.sin(TAU * t));

/* ---- the authored pose arrays (the CI surface) ----
   X_M/Y_M: metres, q2 (hydration law — coordinates quantize like
   every poses module). TH_RAD: the tangent heading UNWRAPPED from
   +π/2 and published at 6 decimals (the kinematics q law) — the
   unwrap is exact because consecutive tangent steps never reach
   ±π (max ≈ 48.6° at the ellipse's ends). */
export const X_M: number[] = KT_LIST.map((t) => q2(LAP.cx + LAP.a * Math.cos(TAU * t)));
export const Y_M: number[] = KT_LIST.map((t) => q2(LAP.cy + LAP.b * Math.sin(TAU * t)));
export const TH_RAD: number[] = (() => {
  const raw = KT_LIST.map(tangentAt);
  const out: number[] = [f6(raw[0])];
  for (let i = 1; i < N; i++) {
    let d = raw[i] - raw[i - 1];
    while (d > Math.PI) d -= TAU;
    while (d < -Math.PI) d += TAU;
    out.push(f6(out[i - 1] + d));
  }
  return out;
})();

/* the seam, published: one full +2π turn per lap (rad) */
export const SEAM_TURN = f6(TH_RAD[N - 1] - TH_RAD[0]); /* ≈ 6.283185 */

/* ---- screen truth: the brief's mapping, on the published arrays ----
   screen = (BX + x·PX_PER_M, BY − y·PX_PER_M), 2-dec px */
export const ROVER_PX: Array<{ x: number; y: number }> = X_M.map((x, i) => ({
  x: q2(BX + x * PX_PER_M),
  y: q2(BY - Y_M[i] * PX_PER_M),
}));

/* the camera triad rides at the body mount: local px (mx·S, −my·S)
   inside the rotated group; its screen position composes the SVG
   rotation by −th (the y-flip) exactly as the browser will */
export const CAM_LOCAL = { x: q2(CAM_MOUNT.x * PX_PER_M), y: q2(-CAM_MOUNT.y * PX_PER_M) };
export const CAM_PX: Array<{ x: number; y: number }> = TH_RAD.map((th, i) => {
  const A = -th; /* the screen angle the browser rotates by (rad) */
  const c = Math.cos(A);
  const s = Math.sin(A);
  return {
    x: q2(ROVER_PX[i].x + CAM_LOCAL.x * c - CAM_LOCAL.y * s),
    y: q2(ROVER_PX[i].y + CAM_LOCAL.x * s + CAM_LOCAL.y * c),
  };
});

/* ---- the SMIL strings — one clock, every consumer ----
   POS: the rover's ABSOLUTE stage px (the rover's animated g sits
   directly on the svg — no parent translate), so each value IS the
   brief's screen mapping. ROT: the body's screen rotation −th
   (world CCW renders as rotate(−q), the kit convention), unwrapped
   −90° → −450°. CROT: the riding chip's counter-rotation +th —
   R(−th)·R(+th) = I keeps the chip level while it rides. */
export const POS = ROVER_PX.map((p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(";");
export const ROT = TH_RAD.map((th) => (-th * (180 / Math.PI)).toFixed(2)).join(";");
export const CROT = TH_RAD.map((th) => (th * (180 / Math.PI)).toFixed(2)).join(";");

/* ---- the SE2 inverse read (the rb-frames-poses law mirrored:
   p' = R(th)ᵀ·(p − t)) — what a coordinate chip shows ---- */
export function expressIn(T: { x: number; y: number; th: number }, p: WorldPt): WorldPt {
  const dx = p.x - T.x;
  const dy = p.y - T.y;
  const c = Math.cos(T.th);
  const s = Math.sin(T.th);
  return { x: q2(dx * c + dy * s), y: q2(-dx * s + dy * c) };
}

/* P in the rover's (base) frame at every keyTime — the riding
   chip's truth source; P in the WORLD frame is the SHARED P_WORLD
   re-exported above (constant, ONE-PLANT) */
export const BASE_POSE: Array<{ x: number; y: number; th: number }> = X_M.map((x, i) => ({
  x,
  y: Y_M[i],
  th: TH_RAD[i],
}));
export const P_IN_BASE: WorldPt[] = BASE_POSE.map((T) => expressIn(T, P_WORLD));

/* the riding chip's value takeovers — once per quarter cycle; the
   shown value is the recomputed readout AT the takeover keyTime */
export const CHIP_TAKEOVER: Array<[number, number]> = [
  [0, 0.25],
  [0.25, 0.5],
  [0.5, 0.75],
  [0.75, 1],
];
export const CHIP_KEYS: number[] = [0, 4, 8, 12]; /* indices into KT_LIST */
export const P_IN_BASE_CHIP: WorldPt[] = CHIP_KEYS.map((i) => P_IN_BASE[i]);

/* ---- caption windows — one per beat, the single centred lane;
   each holds ≥ 2.5 s at full contrast after Timed's 3 % fades (L3) */
export const CAPS: Array<[number, number]> = [
  [0.02, 0.31],
  [0.36, 0.65],
  [0.69, 0.98],
];

/* ---- static stage anchors (px, derived — never hand-placed) ---- */

/* P on stage + the world chip parked above-left of it. The chip stays
   clear of the whole lap (the highest curve point under it passes
   ≈ 25 px below the chip's bottom edge); the star itself rides ≈ 13 px
   off the dotted guide — close on purpose: the rover passes within
   0.14 m of P at the lap's t = 0.125 vertex (the beat-1 fly-by). */
export const P_PX: WorldPt = { x: q2(BX + P_WORLD.x * PX_PER_M), y: q2(BY - P_WORLD.y * PX_PER_M) };
export const WORLD_CHIP_PX = { x: 300, y: 32 };

/* the start/finish vertex (t = 0 == t = 1) — the beat-3 closure ring */
export const START_PX = ROVER_PX[0];

/* the lap guide: the exact screen ellipse through the published
   vertices (two half-arcs; the dotted path the rover's chords ride) */
export const LAP_RX = q2(LAP.a * PX_PER_M); /* 142.5 */
export const LAP_RY = q2(LAP.b * PX_PER_M); /* 39.9 */
export const LAP_D = `M ${ROVER_PX[0].x.toFixed(2)} ${ROVER_PX[0].y.toFixed(2)}` +
  ` A ${LAP_RX} ${LAP_RY} 0 0 1 ${ROVER_PX[8].x.toFixed(2)} ${ROVER_PX[8].y.toFixed(2)}` +
  ` A ${LAP_RX} ${LAP_RY} 0 0 1 ${ROVER_PX[0].x.toFixed(2)} ${ROVER_PX[0].y.toFixed(2)}`;

/* the room's screen rect (corner ticks + dotted floor are drawn from
   this — no long walls for a riding label to cross) */
export const ROOM_PX = {
  x: q2(BX + ROOM.x0 * PX_PER_M),
  y: q2(BY - ROOM.y1 * PX_PER_M),
  w: q2((ROOM.x1 - ROOM.x0) * PX_PER_M),
  h: q2((ROOM.y1 - ROOM.y0) * PX_PER_M),
};

/* the fill law's numbers: the lap spans 285 px = 59.4 % of the stage */
export const STAGE_W = 480;
export const PATH_SPAN_PX = q2(2 * LAP.a * PX_PER_M); /* 285 */
