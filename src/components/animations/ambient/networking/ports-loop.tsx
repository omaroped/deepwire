"use client";

/* ============================================================
   Ports ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): a packet queue — four well-known
   doors (443 HTTPS, 53 DNS, 80 HTTP, 22 SSH) on one device wall;
   packets depart the network node one at a time and each door
   flashes EXACTLY when its packet arrives (causal timing: glow
   start = arrival phase). Every SMIL string and every geometric
   constant is computed in ports-loop-samples.ts (the accepted
   D12/D16-nat pattern) — this file renders by reference.

   SEAM (L4): every glow window is a 0.10-span pulse strictly
   inside (0,1) — the largest arrival 0.87 closes at 0.97 at rest 0
   (the old 0.99-unit fall crossed the wrap and jumped at the seam);
   the wall, node and chips are STATIC; packets ride PhaseDot (the
   kit's own window law). No animateTransform anywhere.

   FILL (L2): the composed scene spans 302 px = 62.9 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 13 u label
   RENDERs ≈ 13 px at 390 — ≥ 12 px (ORDERS 12:05; was 11.5 u ≈ 8 px).

   LANG (Law 1): strings route through PORTS_LOOP_TEXTS[lang]. The
   door tokens (443 · HTTPS…) stay Latin protocol tokens (R6).
   The door labels render through the ambient kit's ALbl (which
   routes rich tspan children through Lbl internally) — the
   cross-barrel import of the guided shared barrel is gone.
   ============================================================ */

import React from "react";
export { PORTS_LOOP_LABELS } from "./ports-loop-texts";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { PORTS_LOOP_LABELS, PORTS_LOOP_TEXTS } from "./ports-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  DOORS, TRAVEL, arrivalOf, PULSE_RISE, PULSE_HOLD, PULSE_FALL,
  NODE_POS, WALL, DOOR, PORT_RANGE, railPath, PACKET_R,
} from "./ports-loop-samples";

const DOOR_COLOR: Record<string, string> = {
  violet: "var(--net-violet)",
  cyan: "var(--net-cyan)",
  green: "var(--net-green)",
  amber: "var(--net-amber)",
};

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: four departures, four causal flashes — inside the
   §6 20–40 s rhythm. */
export const DUR = 24;

export function PortsLoop({ lang }: AmbientSceneProps) {
  const L = PORTS_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8.5 px — scale ×1.42 so it RENDERs ≥ 12 px at
     390 (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  return (
    <Amb title={L.t1}>
      {/* the 16-bit range */}
      <AChip x={88} y={40} label={PORT_RANGE} color="var(--ink-3)" fontSize={fs(13)} />

      {/* the network origin */}
      <circle cx={NODE_POS.x} cy={NODE_POS.y} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <circle cx={NODE_POS.x} cy={NODE_POS.y} r={2.6} fill="var(--ink-2)" />
      <ALbl x={NODE_POS.x} y={NODE_POS.y + 36} size={fs(13)} fill="var(--ink-2)">
        {L.net}
      </ALbl>

      {/* the wall */}
      <rect x={WALL.x} y={WALL.y} width={WALL.w} height={WALL.h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
      <ALbl x={WALL.x + WALL.w / 2} y={34} size={fs(13)} fill="var(--ink-2)" weight={600}>
        {L.wall}
      </ALbl>

      {DOORS.map((d) => {
        const arrival = arrivalOf(d);
        /* glow begins exactly at packet arrival — causal */
        const glow = pulseAnim(arrival, PULSE_RISE, PULSE_HOLD, PULSE_FALL);
        const color = DOOR_COLOR[d.color];
        const path = railPath(d);
        return (
          <g key={d.port}>
            {/* faint rail */}
            <path d={path} fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.22} />
            {/* the door */}
            <rect x={DOOR.x} y={d.cy - DOOR.h / 2} width={DOOR.w} height={DOOR.h} rx={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
            {/* Q3.8 — rich tspan children; ALbl routes element
                children through Lbl verbatim (direction + isolate) */}
            <ALbl x={WALL.x + WALL.w / 2} y={d.cy} size={fs(13)} weight={700}>
              <tspan fill={color}>{d.port}</tspan>
              <tspan fill="var(--ink-2)" fontSize={fs(13)} fontWeight={400}>
                {` ${d.svc}`}
              </tspan>
            </ALbl>
            {/* arrival flash — causal, seam-safe */}
            <rect x={DOOR.x} y={d.cy - DOOR.h / 2} width={DOOR.w} height={DOOR.h} rx={6} fill="none" stroke={color} strokeWidth={2.4}>
              <animate attributeName="opacity" values={glow.values} keyTimes={glow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            {/* the packet */}
            <PhaseDot path={path} start={d.start} travel={TRAVEL} dur={DUR} color={color} r={4} />
          </g>
        );
      })}
    </Amb>
  );
}
