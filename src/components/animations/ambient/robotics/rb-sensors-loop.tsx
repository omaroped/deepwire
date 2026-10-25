"use client";

/* ============================================================
   Rb-sensors ambient loop (480×270, pure SMIL, 28 s — §6 L6)
   The sensors breath over the REAL corridor approach
   (src/lib/sensors/sensors.ts — L5): every SMIL string the loop
   renders is computed in rb-sensors-loop-samples.ts (the
   accepted D4/D5/D7 pattern — the ONE clock every mover reads;
   the module's drive clock is SECONDS, so the samples map each
   master key to module time and BISECT the stop so the rover
   halts at the design 0.40 m gap under either honest module
   reading), through ONE fixed view derived from the corridor
   box (190 px/m, origin (50, 258); corridor 50,30→430,258 =
   79.2 % width fill ≥ 55 %, L2 — the fill-law arithmetic lives
   in the samples header). 28 s, 3 beats:

     beat 1  APPROACH    0.00–0.40  the rover drives the
             corridor toward the wall (poseAlong at constant
             ground speed, the module's gentle heading wander
             folded in — the whole sensor fan sweeps with it).
             Lidar: 5 body-fixed fan rays whose endpoints are
             the TRUE rayHits hits against the corridor per key
             (the fan closes in as the wall nears); the cyan
             gap bracket is the ANALOG countdown (1.60 m →
             0.40 m) and the small readout under the bracket
             is its DIGITAL voice — the module's own lidarAt at
             7 drive keys, sample-and-hold, metres 2 decimals,
             counting DOWN to 0.40 m (that step holds through
             the stop); the ultrasonic 20° cone breathes at the
             live ultraAt reading (echo dot pops when the wall
             enters cone range), the camera's 60° wedge glides
             and the landmark's detection box is ON exactly
             while camSees (a discrete swap — it pops OFF as
             the landmark leaves the FOV).
     beat 2  STOP+READ   0.40–0.68  the rover holds at the
             0.40 m gap; the violet true-distance line fades
             in and 8 of the 20 seeded noise samples pop one
             by one (≈ 0.3 s stagger) around it — each dot's x
             IS its sample, so the few-pixel cluster IS the
             honest σ. One reading is never the truth.
     beat 3  BACK+RESTART 0.68–1.00  the rover reverses to the
             start pose (a diff drive backing up holds its
             heading — the reverse leg is the straight line
             home), the scatter + line fade 0.70–0.76, the
             rover settles at START and re-orients onto the
             start heading — and only the empty corridor, the
             dotted drive guide and the start-value sensors
             remain: the t=0 frame (L4 seam).

   WIRING LAWS (the samples header's L4 list): the true line,
   the 8 dots and the 7 readout steps are opacity-gated windows
   resting at 0 on both wrap ends; the rover and every sensor
   field NEVER fade — their 24-value translate/rotate/geometry
   strings are first == last (key 0 and key 23 evaluate the
   same start pose), so the readings land on their start values
   exactly. Nested-rotate law: the rover's translate lives on
   the parent <g>, its rotate on a bare child <g>. Captions:
   one per beat, ONE centred lane — x 240, y 15, the lane the
   fill law cleared (the corridor owns y 30..258), each ≥ 2.5 s
   at full contrast after Timed's 3 % fades (L3; windows = the
   samples' CAPS). prefers-reduced-motion: the shared Amb
   engine pauses this SVG's clock (the rb-kinematics pattern —
   no per-loop handling).

   Motion-map claims (idea ids w2 declares in content.yaml):
   approach-drive (rover translate + rotate) · lidar-sweep
   (rays + hit dots) · lidar-countdown (bracket + its tick) ·
   ultra-breathe (cone edges, fill, echo) · cam-glide (wedge) ·
   cam-lock (detection box) · noise-scatter (true line + dots).
   The readout steps carry NO claim (no direct SMIL child of
   their own — the countdown idea is claimed on the bracket).
   ============================================================ */

import React from "react";
export { RB_SENSORS_LOOP_LABELS } from "./rb-sensors-loop-texts";
import { Amb } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_SENSORS_LOOP_TEXTS } from "./rb-sensors-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { CORRIDOR_LINES, CORRIDOR_RECT, TRAIL_PTS } from "./rb-sensors-loop-samples";
import { ACC, INK } from "./rb-sensors-loop-rover";
import { Bracket, CamLock, CamWedge, LidarFan, Readout, UltraCone } from "./rb-sensors-loop-fields";
import { Captions, NoiseTruth } from "./rb-sensors-loop-beats";
import { RoverRig } from "./rb-sensors-loop-rover";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps
   THIS file for the duration declaration — keep it here, in
   lockstep with the samples module (whose DUR the CI test
   reads). Twenty-eight seconds: three beats on ONE clock,
   inside the §6 rhythm window. */
export const DUR = 28;

export function RbSensorsLoop({ lang }: AmbientSceneProps) {
  /* L6 (Director 14:05): AmbientSceneProps.lang is now REQUIRED — no silent
     "ar" fallback; every mount threads the page locale. */
  const L = RB_SENSORS_LOOP_TEXTS[lang];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     captions land near 8 px — scale ×1.42 so they RENDER ≥ 12 px
     (the rb-ik / rb-kinematics / rb-slam law). */
  const small = useNarrowViewport(520);
  const fs = (u: number) => (small ? u * 1.42 : u);

  return (
    <Amb title={L.ariaTitle}>
      {/* the corridor floor: panel sheet under the wall box — part
          of the static substrate (never animates) */}
      <rect
        x={CORRIDOR_RECT.x}
        y={CORRIDOR_RECT.y}
        width={CORRIDOR_RECT.w}
        height={CORRIDOR_RECT.h}
        fill="var(--panel)"
      />

      {/* the drive guide: the module's forward path, dotted — the
          lane the rover drives in beat 1 and backs off in beat 3;
          static substrate (the t=0 frame keeps it) */}
      <polyline
        points={TRAIL_PTS}
        fill="none"
        stroke={ACC}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeDasharray="2 5"
        opacity={0.35}
      />

      {/* the corridor walls (the module's segments, static ink) */}
      {CORRIDOR_LINES.map(([x1, y1, x2, y2], i) => (
        <line
          key={`wall${i}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={INK}
          strokeWidth={2}
          strokeLinecap="round"
          opacity={0.9}
        />
      ))}
      <Bracket />
      <Readout fs={fs} lang={lang} />
      <LidarFan />
      <UltraCone />
      <CamWedge />
      <CamLock />
      <NoiseTruth />
      <RoverRig />
      <Captions fs={fs} lang={lang} />
    </Amb>
  );
}
