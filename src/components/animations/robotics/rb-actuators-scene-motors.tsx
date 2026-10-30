"use client";

/* ============================================================
   Rb-actuators scene MOTORS (D11 rebuild) — the servo and
   stepper icon family, split out of rb-actuators-scene-parts
   by responsibility: CutawayServo (the sealed box with its
   gears and feedback pot), ServoArm (the output horn on its
   dial), CutawayStepper (toothed stator, polar rotor),
   StepperDial (pulse count → angle) and MagStep (the honest
   ×MAG loupe). Importers: rb-actuators-scene.tsx and
   rb-actuators-scene-mobile.tsx. Angles come from
   src/lib/actuators/signals via the scene's clock math —
   never ad-hoc; coordinates pass pol/q2.

   LAW §8 (ORDERS 06:15 task 2): the DRAWING of all five moved
   verbatim into ../rb-kit/actuator-glyphs.tsx — rb-kit is the
   only robot drawing code. This file keeps the re-export shims
   (call sites unchanged) and ONE composition wrapper: the N/S
   marks are shared-Lbl text riding the kit's rotor group, and
   the kit cannot import ../shared (its own barrel law), so the
   scene positions its own labels and hands them to the kit.
   ============================================================ */

import { Lbl } from "../shared";
import { CutawayStepper as CutawayStepperKit } from "./rb-kit/actuator-glyphs";
import { pol } from "./rb-actuators-scene-math";

/* ---------- CutawayServo / StepperDial / MagStep / ServoArm ----------
   Drawing lives in ../rb-kit/actuator-glyphs.tsx per LAW §8; re-exported
   below, call sites unchanged. */

export { CutawayServo, StepperDial, MagStep } from "./rb-kit/actuator-glyphs";

/* ServoArm MOVED to ../rb-kit/actuator-glyphs.tsx per LAW §8 (rb-kit is the
   only robot drawing code); re-exported below, call sites unchanged. */
export { ServoArm } from "./rb-kit/actuator-glyphs";

/* ---------- CutawayStepper — the one scene-side composition ----------
   Same public signature as before the move ({ cx, cy, deg, nMark, sMark }).
   The kit draws every stroke (stator teeth, arcs, rotor, shaft); this
   wrapper only positions the shared Lbl N/S marks at the pre-move literals
   (pol(cx, cy, 30, 180/0), +0.5 baseline, size 14, weight 800) and hands
   them to the kit, which places them verbatim inside the rotating rotor
   group. No hardware drawing here. */

export function CutawayStepper({ cx, cy, deg, nMark, sMark }: {
  cx: number;
  cy: number;
  deg: number;
  nMark: string;
  sMark: string;
}) {
  const [nx, ny] = pol(cx, cy, 30, 180);
  const [sx, sy] = pol(cx, cy, 30, 0);
  return (
    <CutawayStepperKit
      cx={cx} cy={cy} deg={deg}
      marks={
        <>
          <Lbl x={nx} y={ny + 0.5} size={14} weight={800} fill="var(--ink)">
            {nMark}
          </Lbl>
          <Lbl x={sx} y={sy + 0.5} size={14} weight={800} fill="var(--ink)">
            {sMark}
          </Lbl>
        </>
      }
    />
  );
}
