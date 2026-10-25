"use client";

/* ============================================================
   Rb-localization ambient loop (480×270, SMIL, 32 s — §6 L6)
   The REAL particle-filter cycle, forever (§5 rb-localization).
   Every mover reads rb-localization-loop-samples.ts — GENERATED
   from buildLoopRun() (the same pure module the guided scene and
   the CI law run) through the kit's fitView map. Nothing here is
   hand-animated: 65 keyTimes (t = i/64, 0.5 s steps), ONE clock.

   ONE cycle = 8 s: move (0–2.5 s, the cloud scatters with the
   odometry noise) → sense (2.5–5 s, the filter WEIGHS — particles
   rest, the measurement never moves them) → resample (5–7 s, the
   cloud converges) → hold (7–8 s). The 32 s loop = 4 cycles, and
   cycle 4 OPENS with the KIDNAP: the true robot teleports to
   loopStart() and the cloud re-spreads uniformly — masked by a
   400 ms crossfade between two robot groups and two cloud groups
   (KID), then the filter reconverges. L1 cause→effect per cycle;
   the kidnap recurs every 4th cycle (§5).

   Laws (§6): L2 the room spans 294 px of the 480 stage (61 %, the
   §5-prescribed fitView bounds); L3 one centred caption slot, one
   caption per cycle, each ≥ 5.4 s at FULL contrast (≥ 2.5 s law);
   L4 the last frame EQUALS the first — every emitted values string
   has values[0] == values[64] and robot A's wrap pose == the
   post-kidnap robot (== loopStart), asserted at generation; L5 the
   filter is the real seeded buildLoopRun(); L6 period 32 s stated
   here. prefers-reduced-motion is the Amb wrapper's hold — the
   SMIL clock pauses, we do not fight it.

   ONE clock (L5/L1): all 98 animateTransform movers share
   dur="32s" · begin 0 · the same 65-point KT timeline, linear.
   The four opacity masks and the four Timed captions ride the
   same 32 s period with their own [0,1] window keyTimes (the
   OP_* literals below mirror the samples' KID/WRAP windows —
   0.0125 of the loop = 400 ms each — inlined so scan-smil/law0
   verify them; keep in sync with rb-localization-loop-samples.ts).

   The D4 nested-child fix: the robot's heading rotate lives on a
   CHILD <g> inside the translated one — an animateTransform
   REPLACES its target's transform, so the pivot IS the robot's
   centre, not the stage origin.
   ============================================================ */

import React from "react";
export { RB_LOCALIZATION_LOOP_LABELS } from "./rb-localization-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_LOCALIZATION_LOOP_TEXTS } from "./rb-localization-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  DUR, KT, P_VALUES, P_VALUES_KID, R_T, R_ROT,
  WALLS_S, LM_S, ROBOT_B, CH_W, CH_H,
  CAP_MOVE, CAP_SENSE, CAP_RES, CAP_KID,
} from "./rb-localization-loop-samples";

const ACC = "var(--mod-robotics)";
const AMBER = "var(--net-amber)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";

/* the opacity masks ride the same 32 s clock as 5-point [0,1] windows,
   inlined as LITERAL strings (mirroring KID/WRAP + OP_KT/OP_A/OP_B in
   rb-localization-loop-samples.ts — keep in sync) so scan-smil and
   scan-smil-law0 statically verify count, span and monotonicity:
   0.75→0.7625 and 0.9875→1 are each exactly 0.0125 of the loop = the
   law's 400 ms crossfades. OP_A owns the wrap-in, OP_B the kidnap. */

/* the simplified top-down robot glyph (kit style): 0.40 × 0.30 m
   chassis to scale, two dark drive-wheel bars, ONE heading notch at
   the front (+x local). Shapes only — the texts law holds here. */
function RobotGlyph() {
  const hw = CH_W / 2;
  const hh = CH_H / 2;
  return (
    <>
      <rect x={-CH_W * 0.18} y={-hh - 1.4} width={CH_W * 0.36} height={3.2} rx={1.4} fill="var(--ink)" opacity={0.9} />
      <rect x={-CH_W * 0.18} y={hh - 1.8} width={CH_W * 0.36} height={3.2} rx={1.4} fill="var(--ink)" opacity={0.9} />
      <rect x={-hw} y={-hh} width={CH_W} height={CH_H} rx={2} fill={ACC} stroke="var(--ink)" strokeWidth={1.4} opacity={0.95} />
      <polygon points={`${hw + 4.6},0 ${hw - 1.5},-3 ${hw - 1.5},3`} fill="var(--net-green)" stroke="var(--ink)" strokeWidth={0.8} />
    </>
  );
}

export function RbLocalizationLoop({ lang }: AmbientSceneProps) {
  const L = RB_LOCALIZATION_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: at 390 the 480-wide stage renders ≈ 340 px, so 12 u captions
     land near 8 px — under the law. Below 520 px viewport the caption
     sizes scale by 1.42 so they RENDER ≥ 12 px; the centred slot still
     fits (the longest caption ≈ 240 u at the scaled size). */
  const small = useNarrowViewport(520);
  const fs = (u: number) => (small ? u * 1.42 : u);
  return (
    <Amb title={L.ariaTitle}>
      {/* the room — 4 walls (screen-precomputed by the generator) */}
      {WALLS_S.map(([x1, y1, x2, y2], i) => (
        <line key={`w${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--ink-2)" strokeWidth={3} />
      ))}
      {/* 4 numbered beacons (Latin digits, kit style) */}
      {LM_S.map((lm) => (
        <g key={`lm${lm.id}`}>
          <circle cx={lm.x} cy={lm.y} r={5.2} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.3} />
          <ALbl x={lm.x} y={lm.y} size={fs(8.5)} weight={600} fill="var(--ink-2)">
            {`${lm.id}`}
          </ALbl>
        </g>
      ))}

      {/* the KIDNAP cloud (under): the kidnap cycle's uniform re-spread
          → move → sense → resample, landing on the loop's first cloud
          (the seam pin). Invisible until the kidnap, gone at the wrap. */}
      <g data-motion-map="cloud-b:filter-cycle+cloud-morph">
        <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.75;0.7625;0.9875;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        {P_VALUES_KID.map((vals, i) => (
          <g key={`kb${i}`}>
            <animateTransform attributeName="transform" type="translate" values={vals} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
            <circle r={2.2} fill={VIOLET} opacity={0.75} />
          </g>
        ))}
      </g>

      {/* the belief cloud (over): `first` → 3 move-sense-resample cycles
          → (after the kidnap steals the stage) an invisible return to
          `first` so the wrap lands on the frame it started from. */}
      <g data-motion-map="cloud-a:filter-cycle+cloud-morph">
        <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.75;0.7625;0.9875;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        {P_VALUES.map((vals, i) => (
          <g key={`ka${i}`}>
            <animateTransform attributeName="transform" type="translate" values={vals} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
            <circle r={2.2} fill={VIOLET} opacity={0.75} />
          </g>
        ))}
      </g>

      {/* the post-kidnap robot — parks at loopStart (kidnapped robots
          relocalize while stationary; its pose IS the L4 wrap pose).
          Crossfades in over 400 ms at the kidnap, hands back before it. */}
      <g data-motion-map="robot-b:filter-cycle">
        <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.75;0.7625;0.9875;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <g transform={`translate(${ROBOT_B.x} ${ROBOT_B.y}) rotate(${ROBOT_B.rot})`}>
          <RobotGlyph />
        </g>
      </g>

      {/* the true robot (cycles 1–3) — translate (outer g) > rotate
          (child g, the D4 nested-child pivot fix) > glyph. Fades out
          under the kidnap, fades back in on the coincident wrap pose. */}
      <g data-motion-map="robot-a:filter-cycle">
        <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.75;0.7625;0.9875;1" dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <g data-motion-map="robot-a:filter-cycle">
          <animateTransform attributeName="transform" type="translate" values={R_T} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
          <g data-motion-map="robot-a-heading:filter-cycle">
            <animateTransform attributeName="transform" type="rotate" values={R_ROT} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
            <RobotGlyph />
          </g>
        </g>
      </g>

      {/* one caption at a time, ONE centred slot (L3: each window holds
          ≥ 5.4 s at full contrast after Timed's 3 % fades). Safe area
          (D4l): centred at x = 240, y = 256 — below the room's south
          wall (y ≈ 245.3), above the stage floor, clear of the floating
          buttons that cover the bottom corners. */}
      <Timed start={CAP_MOVE[0]} end={CAP_MOVE[1]} dur={DUR}>
        <ALbl x={240} y={256} size={fs(12)} fill={AMBER}>
          {L.capMove}
        </ALbl>
      </Timed>
      <Timed start={CAP_SENSE[0]} end={CAP_SENSE[1]} dur={DUR}>
        <ALbl x={240} y={256} size={fs(12)} fill={GREEN}>
          {L.capSense}
        </ALbl>
      </Timed>
      <Timed start={CAP_RES[0]} end={CAP_RES[1]} dur={DUR}>
        <ALbl x={240} y={256} size={fs(12)} fill={VIOLET}>
          {L.capRes}
        </ALbl>
      </Timed>
      <Timed start={CAP_KID[0]} end={CAP_KID[1]} dur={DUR}>
        <ALbl x={240} y={256} size={fs(12)} fill="var(--danger)">
          {L.capKid}
        </ALbl>
      </Timed>
    </Amb>
  );
}
