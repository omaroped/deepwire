/* ============================================================
   Rb-ai poses — the PURE metre-pose truth (ORDERS 09:37: "ai:
   poses are in metres from the module" — ORDERS 11:13 lane v3
   gives rb-ai to w5 with the rb-ros bar).

   The kit arms' joint angles live HERE, not in the scene: the
   scene's two static arms (step 3 METAL waiting pose, step 4
   motion-out pose) render through the rb-kit ArmGlyph with the
   poses + links READ from this module through ONE fitView-derived
   metre view each — the drawn joints ARE the module's fk.

   Laws this module enables (tests/ci/rb-ai.test.mjs):
   - every q1 sits inside the kit's joint-1 mount limit [0, π]
     (D2b — a floor-mounted arm cannot go below ground);
   - the fk tip of each pose lands inside its panel's world bounds
     (no clipped gripper);
   - the two poses are distinct (waiting ≠ motion-out);
   - the scripted rep's two dwell poses place the gripper on the
     pick spot and in the bin (the pick-place through fk2Points).

   Pure TS: no React, no framer — imported by the scene, the
   phone composition and the law test.
   ============================================================ */

import { fk, Q1_LIMIT } from "./rb-kit";

export const ARM_LINKS = [0.3, 0.26];

/* step 3 METAL: the waiting pose (the retired 68°/34° authored pose,
   world angles, rad) */
export const METAL_Q = [
  Math.round((68 * Math.PI) / 180 * 100) / 100,
  Math.round((34 * Math.PI) / 180 * 100) / 100,
];

/* step 4 motion-out: the VLA stream pose (the retired 64°/38° pose) */
export const VLA_Q = [
  Math.round((64 * Math.PI) / 180 * 100) / 100,
  Math.round((38 * Math.PI) / 180 * 100) / 100,
];

/* step 1 — the scripted pick-place rep, degrees on the kit
   ScriptArm's nested chain (SVG screen angles, clockwise from +x —
   a DIFFERENT convention from the kit fk's CCW y-up world angles,
   which is exactly why the pose tables stay separate): pick
   (a1 118°, a2 46°) grips the box, place (a1 62°, a2 −46°) releases
   above the bin */
export const REP_PICK_DEG = [118, 46] as const;
export const REP_PLACE_DEG = [62, -46] as const;

/* the scripted chain's screen constants (the kit's authored draw):
   base (480, 218), link 1 = 100 px, link 2 = 88 px, the elbow's
   absolute SVG angle = a1 + a2 */
const SCRIPT_BASE = { x: 480, y: 218 };
const SCRIPT_L1 = 100;
const SCRIPT_L2 = 88;

const q2 = (v: number) => Math.round(v * 100) / 100;
const rad = (a: number) => (a * Math.PI) / 180;

/* the drawn gripper's screen point at scripted degrees a1/a2 — the
   truth the pick/place laws check (the box sits where the chain
   actually lands) */
export function scriptTipDeg(a1: number, a2: number): { x: number; y: number } {
  const t1 = rad(a1);
  const t2 = rad(a1 + a2);
  return {
    x: q2(SCRIPT_BASE.x + SCRIPT_L1 * Math.cos(t1) + SCRIPT_L2 * Math.cos(t2)),
    y: q2(SCRIPT_BASE.y + SCRIPT_L1 * Math.sin(t1) + SCRIPT_L2 * Math.sin(t2)),
  };
}

/* the drawn pick/place landings (screen px) */
export const PICK_AT = scriptTipDeg(...REP_PICK_DEG);
export const PLACE_AT = scriptTipDeg(...REP_PLACE_DEG);

/* the fk tip of a pose (metres, from the kit's fk — the ONE arm model) */
export function tipOf(q: readonly number[]): { x: number; y: number } {
  const sol = fk(q, ARM_LINKS);
  return sol.joints[sol.joints.length - 1];
}

/* the reach envelope the panels must fit (both poses' tips + links) */
export const REACH_M = ARM_LINKS[0] + ARM_LINKS[1];
