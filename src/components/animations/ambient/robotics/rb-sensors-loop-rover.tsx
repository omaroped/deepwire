"use client";

/* split from rb-sensors-loop.tsx (file-size ratchet) — verbatim move, no behavior change.
   The rover DRAWING moved to rb-kit/loop-rovers.tsx (LoopRover) per LAW §8 / ORDERS 02:20
   (owner g2 retired — Director messaged 20261101T0250Z); RoverRig (SMIL rigging) stays. */

import { DUR, KT, ROVER, ROVER_R, ROVER_T } from "./rb-sensors-loop-samples";
import { LoopRover } from "@/components/animations/robotics/rb-kit";

export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const INK = "var(--ink)";


export const first = (s: string) => s.split(";")[0];

export function RoverRig() {
  return (
    <>
      {/* the rover — never fades: translate on the parent <g>, the
          rotate on a bare child <g> (an animateTransform REPLACES
          its target's transform — the nested-rotate law). The
          24-value strings encode the drive, the hold, the reverse
          and the re-orientation (first == last — the L4 seam). */}
      <g data-motion-map="rover:approach-drive">
        <animateTransform
          attributeName="transform"
          type="translate"
          values={ROVER_T}
          keyTimes={KT}
          dur={`${DUR}s`}
          repeatCount="indefinite"
          calcMode="linear"
        />
        <g data-motion-map="rover-rot:approach-drive">
          <animateTransform
            attributeName="transform"
            type="rotate"
            values={ROVER_R}
            keyTimes={KT}
            dur={`${DUR}s`}
            repeatCount="indefinite"
            calcMode="linear"
          />
          <LoopRover ROVER={ROVER} ACC={ACC} GREEN={GREEN} INK={INK} tickX2={ROVER.puckX + ROVER.puckR + ROVER.puckTickPad} />
        </g>
      </g>
    </>
  );
}
