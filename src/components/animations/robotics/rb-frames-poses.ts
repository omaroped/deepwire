/* ============================================================
   Rb-frames POSES — the authored truth of the guided scene
   (Director §5 rb-frames rebuild + R4/R5). PURE module: zero
   React, zero DOM, zero randomness — the CI laws assert here
   (the rb-kinematics-poses pattern: importable from Node).

   Convention (R4, the rb-kit law): metres, y-up, angles CCW
   from +x, SI. A planar frame pose is an SE2: a translation
   (m) plus a heading (rad). Composition is the 2×2 rotation +
   translation product; EVERY trig-derived number passes
   through q2 (hydration law).

   The ONE story the scene tells: a rover drives A→B inside a
   room carrying the BASE frame; a CAMERA mast rides bolted on
   it; a ball P never moves. The scene renders ONLY what these
   transforms compute — the tree's frames and nothing else
   (the frame-naming law: every frame a rb-frames file names
   must be a node of the tree world→base→camera→ball, D8):

     T_world_ball  = T_world_base · T_base_camera · T_camera_ball
                   (compose — the chaining equation shown on stage;
                   the Latin tokens ARE the tree's node names
                   world→base→camera→ball, D8 — and the product's
                   translation is P itself: the chain closes ON the
                   ball)
     P in camera   = R(th)ᵀ · (P − t)   (expressIn — the live
                   readout chip, updated per stepT tick; it IS the
                   T_camera_ball translation)

   so the drawing and the readouts can never disagree, and CI
   verifies the chaining independently (compose ∘ expressIn
   round-trip, exact anchors, inverse-of-compose law, the ball
   chain closing on P).
   ============================================================ */

import { q2, type WorldPt } from "./rb-kit/units";

/** 180/π — the single deg↔rad boundary of this module */
export const DEG = 180 / Math.PI;

/** degrees → radians, q2-quantized (hydration law starts at the authoring) */
export const rad = (d: number): number => q2(d / DEG);

/* ---------- SE2: the planar transform ---------- */

export interface SE2 {
  /** translation, metres, world frame */
  x: number;
  y: number;
  /** heading, rad, CCW from +x (y-up) */
  th: number;
}

/* the RAW algebra — full precision, no quantization. The CHAIN carries
 *   its composition unrounded internally and q2's ONLY the published
 *   fields: rounding the mid-chain product (worldCam 0.9869 → 0.99)
 *   shifted the rest reading a full hundredth — (0.42, 0.20) instead of
 *   the true (0.4204, 0.2069) → (0.42, 0.21) (ORDERS 08:19). Published
 *   rendered attributes stay q2'd (hydration law); intermediate math is
 *   pure deterministic float, identical on server and client. */
function composeRaw(a: SE2, b: SE2): SE2 {
  const c = Math.cos(a.th);
  const s = Math.sin(a.th);
  return {
    x: a.x + b.x * c - b.y * s,
    y: a.y + b.x * s + b.y * c,
    th: a.th + b.th,
  };
}

function expressInRaw(T: SE2, p: WorldPt): WorldPt {
  const dx = p.x - T.x;
  const dy = p.y - T.y;
  const c = Math.cos(T.th);
  const s = Math.sin(T.th);
  return { x: dx * c + dy * s, y: -dx * s + dy * c };
}

const q2SE2 = (T: SE2): SE2 => ({ x: q2(T.x), y: q2(T.y), th: q2(T.th) });

/** compose(a, b) — carry b (expressed in a's frame) into a's parent:
 *  t = a.t + R(a.th)·b.t and th = a.th + b.th. The 2×2 rotation +
 *  translation product of the chaining equation, q2 on every
 *  component (hydration law). */
export function compose(a: SE2, b: SE2): SE2 {
  return q2SE2(composeRaw(a, b));
}

/** the INVERSE read — a WORLD point expressed IN frame T:
 *  p' = R(th)ᵀ · (p − t). This is what a coordinate readout
 *  chip shows; it is the exact algebraic inverse of apply(T, ·). */
export function expressIn(T: SE2, p: WorldPt): WorldPt {
  const r = expressInRaw(T, p);
  return { x: q2(r.x), y: q2(r.y) };
}

/** the forward carry — a frame-LOCAL point expressed in the world:
 *  p' = t + R(th)·p (what a mount position does to the points on it). */
export function expressW(T: SE2, p: WorldPt): WorldPt {
  const c = Math.cos(T.th);
  const s = Math.sin(T.th);
  return { x: q2(T.x + p.x * c - p.y * s), y: q2(T.y + p.x * s + p.y * c) };
}

/* ---------- the world (metres, y-up) ---------- */

/** the room the lesson lives in — metres */
export const ROOM = { x0: 0, y0: 0, x1: 3.6, y1: 1.9 } as const;

/** the room's four walls, COUNTER-CLOCKWISE in the y-up world (shoelace-positive; interior on the left — D8 test agent correction) (the rb-kit
 *  Room law: hatch ticks land on the RIGHT of a→b, i.e. outside) */
export const ROOM_WALLS: Array<{ a: WorldPt; b: WorldPt }> = [
  { a: { x: ROOM.x0, y: ROOM.y0 }, b: { x: ROOM.x1, y: ROOM.y0 } },
  { a: { x: ROOM.x1, y: ROOM.y0 }, b: { x: ROOM.x1, y: ROOM.y1 } },
  { a: { x: ROOM.x1, y: ROOM.y1 }, b: { x: ROOM.x0, y: ROOM.y1 } },
  { a: { x: ROOM.x0, y: ROOM.y1 }, b: { x: ROOM.x0, y: ROOM.y0 } },
];

/** the ONE point of the lesson — the ball, fixed in the world.
 *  It never moves; only the frames asking about it do. */
export const P_WORLD: WorldPt = { x: 2.9, y: 1.35 };

/** the drive: a slow straight run along the room's south side */
export const PATH_A: WorldPt = { x: 0.85, y: 0.5 };
export const PATH_B: WorldPt = { x: 2.45, y: 0.85 };

/** the rover's heading = the drive line's direction, held constant
 *  (the base TRANSLATES along the line; the rotation story belongs
 *  to the camera pan) */
export const HEADING = q2(Math.atan2(PATH_B.y - PATH_A.y, PATH_B.x - PATH_A.x));

/** the planned drive line — 25 world-metre samples (the trail the
 *  rover's rb-kit glyph draws); mapped through the kit VIEW */
export const DRIVE_PATH: WorldPt[] = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24;
  return {
    x: q2(PATH_A.x + (PATH_B.x - PATH_A.x) * t),
    y: q2(PATH_A.y + (PATH_B.y - PATH_A.y) * t),
  };
});

/** the ONE view's bounds: the room + the drive + P + a label margin
 *  (0.25 m sides, 0.35 m above for the equation band). fitView derives
 *  the stage scale from THIS — no hand-placed origins (D2b). */
export const WORLD_BOUNDS = {
  minX: ROOM.x0 - 0.25,
  minY: ROOM.y0 - 0.25,
  maxX: ROOM.x1 + 0.25,
  maxY: ROOM.y1 + 0.35,
};

/* ---------- the mounts: frame geometry bolted ON the rover ---------- */

/** T_base_camera — the camera mast bolted front-left; its mount
 *  yaw is zero and the live PAN adds to it (step 3 rotates exactly
 *  this yaw, in place) */
export const T_BASE_CAMERA: SE2 = { x: 0.18, y: 0.1, th: 0 };

/** the mast run the scene measures: |t| of T_BASE_CAMERA, metres */
export const MAST_LEN = q2(Math.hypot(T_BASE_CAMERA.x, T_BASE_CAMERA.y));

/* ---------- the clocks (deterministic, pure functions of stepT) ---------- */

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));
const smooth = (t: number): number => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};

/** the camera pan (rad, RELATIVE to the base): a fixed scan angle
 *  while the rover drives (steps 0–2); in the rotate step (3) the
 *  mast sweeps 15°→55° — a 40° turn across P's bearing (the old
 *  scene's beat, now a computed yaw, not a staged number) */
export const PAN_REST = rad(12);
export const PAN_FROM = rad(15);
export const PAN_TO = rad(55);

export const panAt = (step: number, stepT: number): number =>
  step === 3 ? q2(PAN_FROM + (PAN_TO - PAN_FROM) * smooth(stepT)) : PAN_REST;

/** the base pose per step moment: steps 0–1 drive A→B over the step
 *  (smoothstep on stepT); the rotate step parks at B and pans; the
 *  diagram steps (2 tree · 4 everywhere) render no stage and hold B. */
export function baseAt(step: number, stepT: number): SE2 {
  const u = step === 0 || step === 1 ? smooth(stepT) : 1;
  return {
    x: q2(PATH_A.x + (PATH_B.x - PATH_A.x) * u),
    y: q2(PATH_A.y + (PATH_B.y - PATH_A.y) * u),
    th: HEADING,
  };
}

/* ---------- the composed chain (CI verifies the chaining) ---------- */

export interface FrameChain {
  /** T_world_base — the drive pose */
  worldBase: SE2;
  /** T_base_camera — the mount yaw + the live pan */
  baseCamera: SE2;
  /** T_world_camera = T_world_base · T_base_camera (the composed camera
   *  the stage draws; the chain's middle product) */
  worldCam: SE2;
  /** T_camera_ball — the tree's LAST hop: the ball's frame expressed in
   *  the camera. Its translation IS the "P in camera" readout (expressIn
   *  of P_WORLD); its yaw unwinds the composed camera exactly, so the
   *  ball frame stays world-aligned. */
  cameraBall: SE2;
  /** T_world_ball = T_world_base · T_base_camera · T_camera_ball — the
   *  chaining equation's product: its translation is P (the ball never
   *  moves) and its yaw is 0 — the chain closes ON the ball. */
  worldBall: SE2;
}

/** compose the chain from an explicit base pose + pan — the scene's
 *  morph clock tweens exactly this pair, and the whole chain
 *  recomputes from it every frame (nothing is lerped but the base).
 *  The BALL chain folds left along the tree: (world·base)·camera, then
 *  ·ball — cameraBall is expressIn of the RAW composed worldCam (full
 *  precision, published q2) as a translation with
 *  the yaw −worldCam.th, so the product maps P to ITSELF (CI verifies
 *  the closure within the q2 floor). */
export function chainFrom(worldBase: SE2, pan: number): FrameChain {
  const baseCamera: SE2 = {
    x: T_BASE_CAMERA.x,
    y: T_BASE_CAMERA.y,
    th: q2(T_BASE_CAMERA.th + pan),
  };
  /* the composition runs at FULL precision; only the published fields
   *  quantize (the (0.42, 0.21) rest reading, ORDERS 08:19) */
  const worldCamRaw = composeRaw(worldBase, baseCamera);
  const pCam = expressInRaw(worldCamRaw, P_WORLD);
  const cameraBall: SE2 = {
    x: q2(pCam.x),
    y: q2(pCam.y),
    th: q2(-worldCamRaw.th),
  };
  return {
    worldBase,
    baseCamera,
    worldCam: q2SE2(worldCamRaw),
    cameraBall,
    worldBall: q2SE2(composeRaw(worldCamRaw, cameraBall)),
  };
}

/** the chain at any step moment — the CI surface:
 *  chainAt(s, t).worldBall's translation MUST be P (the ball chain
 *  closes on the ball — the D8 law), and every frame the module
 *  names must be a node of the tree world→base→camera→ball (the
 *  frame-naming law, tested in rb-frames.test.mjs). */
export const chainAt = (step: number, stepT: number): FrameChain =>
  chainFrom(baseAt(step, stepT), panAt(step, stepT));

/* ---------- the live readouts (the inverse transform) ---------- */

/** P in the WORLD frame — the fixed truth. Takes the step clock for
 *  surface symmetry with pInCam; it NEVER moves (that is the lesson). */
export const pInWorld = (_step: number, _stepT: number): WorldPt => P_WORLD;

/** P in the CAMERA frame — the T_camera_ball translation of the
 *  COMPOSED chain: the numbers update as the rover drives AND as the
 *  camera pans, while the world readout above stays exactly still. */
export const pInCam = (step: number, stepT: number): WorldPt => {
  const cb = chainAt(step, stepT).cameraBall;
  return { x: cb.x, y: cb.y };
};

/** P in the BASE frame — the chain's middle read (the link the
 *  equation composes through). */
export const pInBase = (step: number, stepT: number): WorldPt =>
  expressIn(chainAt(step, stepT).worldBase, P_WORLD);
