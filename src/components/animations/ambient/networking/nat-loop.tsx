"use client";

/* ============================================================
   NAT ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE translation story — the table row lookup IS
   the idea (§6 L1): a private packet leaves the host, the
   translation row lights and the src field rewrites at the
   gate, the rewritten packet crosses out to the server, and
   the reply returns through the SAME row's inverse lookup.
   Every SMIL string is computed in nat-loop-samples.ts (the
   accepted D12 pattern) — this file renders by reference.

     t 0.000–0.050   calm: the table holds its row (a NAT entry
                     lives as long as the conversation does)
     t 0.050–0.200   BEAT 1: the packet leaves the private host
                     (cyan, src 192.168.1.10:51034) and rides
                     the out lane to the gate
     t 0.200–0.235   BEAT 2: the row lights (pulse 1) and the
                     src field rewrites — the before chip hands
                     over to the after chip while the amber
                     packet materializes at the gate
     t 0.200–0.350   BEAT 3a: the rewritten packet (amber,
                     203.0.113.7:40001) crosses out to the server
     t 0.350–0.450   the server thinks; the row stays
     t 0.450–0.600   BEAT 3b: the reply rides back to the gate,
                     addressed to the row's OUTSIDE half
     t 0.600–0.750   BEAT 3c: pulse 2 — the INVERSE lookup lights
                     the same row (203.0.113.7:40001 →
                     192.168.1.10:51034) and the packet, cyan
                     again, is delivered to the host
     t 0.750–1.000   calm: the row holds, the cycle breathes

   SEAM (L4): every animated window rests at its rest state on
   BOTH cycle ends — the legs' opacity ramps live strictly
   inside (0,1), the chips and captions open/close inside (0,1),
   the row pulses ripple from rest 0 back to rest 0 — so first
   frame == last frame and the wrap is invisible by
   construction. The one continuous element (the row's base
   glow) is STATIC. No animateTransform anywhere: the packets
   move by animateMotion on bare child <g> elements (the D4
   law's composition-safe form — motion never clobbers a
   transform), everything else is opacity on static geometry.

   FILL (L2): the journey spans 376 px = 78.3 % of the stage
   width; the composed scene 404 px = 84.2 % (samples module).
   Captions: three slots on ONE centred lane, each ≥ 2.5 s at
   full contrast, ×1.42 in the small mode so they RENDER
   ≥ 12 px at 390. The table cells keep fixed-size code tokens
   (see the string law in the samples module).
   ============================================================ */

import React from "react";
export { NAT_LOOP_LABELS } from "./nat-loop-texts";
import { Amb, ALbl, AChip, Timed, Ripple, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { NAT_LOOP_TEXTS } from "./nat-loop-texts";
import type { Leg } from "./nat-loop-samples";
import {
  LEGS,
  GATE_X,
  GATE_HALF_W,
  GATE_TOP,
  GATE_BOT,
  LANE_OUT_Y,
  LANE_BACK_Y,
  LANE_X0,
  LANE_X1,
  HOST_POS,
  SRV_POS,
  TABLE,
  TABLE_MID_X,
  ROW_CODE_U,
  CAPTION_Y,
  CHIP_BEFORE_POS,
  CHIP_AFTER_POS,
  CHIP_BEFORE_WINDOW,
  CHIP_AFTER_WINDOW,
  CAPS,
  PULSES,
  PULSE_RISE,
  PULSE_FALL,
  PULSE_PEAK,
  HDR_BEFORE,
  HDR_AFTER,
  ROW_INSIDE,
  ROW_OUTSIDE,
  RIPPLES,
  RIPPLE_R,
} from "./nat-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: the calm, the three beats and the inverse return —
   inside the §6 20–40 s rhythm. */
export const DUR = 24;

/* the ONE colour code: private identity (cyan), public identity
   (amber), the gateway (the module accent) */
const CYAN = "var(--net-cyan)";
const AMBER = "var(--net-amber)";
const ACC = "var(--mod-networking)";
const ACC_TEXT = "var(--mod-networking-text)";

/* a static direction arrow (the rewrite glyph inside the gate) */
function Arrow({ from, to, y, color }: { from: number; to: number; y: number; color: string }) {
  const dir = to > from ? 1 : -1;
  const hx = to - dir * 5;
  return (
    <g>
      <line x1={from} y1={y} x2={hx} y2={y} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      <path
        d={`M ${hx + dir * 1.5} ${y - 3.4} L ${to} ${y} L ${hx + dir * 1.5} ${y + 3.4}`}
        fill="none"
        stroke={color}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/* the packet — animateMotion on a bare child <g> (the D4 law);
   every SMIL string comes from the samples module */
function Packet({ leg }: { leg: Leg }) {
  const fill = leg.color === "cyan" ? CYAN : AMBER;
  return (
    <g data-motion-map="packet-drive:nat-translate">
      <animateMotion
        dur={`${DUR}s`}
        repeatCount="indefinite"
        path={leg.path}
        keyPoints={leg.keyPoints}
        keyTimes={leg.keyTimes}
        calcMode="spline"
        keySplines={leg.keySplines}
      />
      <animate attributeName="opacity" values={leg.opValues} keyTimes={leg.opKeyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      <rect x={-7} y={-4.5} width={14} height={9} rx={2.5} fill={fill} stroke="var(--card)" strokeWidth={1} />
      <line x1={-3} y1={0} x2={3} y2={0} stroke="var(--card)" strokeWidth={1.1} opacity={0.85} />
    </g>
  );
}

export function NatLoop({ lang }: AmbientSceneProps) {
  const L = NAT_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8 px — scale ×1.42 so it RENDERs ≥ 12 px (the
     accepted rb-ik/rb-kinematics law). The row's code tokens stay
     fixed at ROW_CODE_U (17 u — the one size that clears the shared
     shell floor AND fits its 200 u cell; samples string law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);
  const caps = [L.capBeat1, L.capBeat2, L.capBeat3];

  return (
    <Amb title={L.ariaTitle}>
      {/* the two lanes through the gate */}
      <line x1={LANE_X0} y1={LANE_OUT_Y} x2={LANE_X1} y2={LANE_OUT_Y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.3} />
      <line x1={LANE_X0} y1={LANE_BACK_Y} x2={LANE_X1} y2={LANE_BACK_Y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.3} />

      {/* the private host (left) + the server (right), stubs to both lanes */}
      <g>
        <line x1={HOST_POS.x + 13} y1={HOST_POS.y - 7} x2={LANE_X0} y2={LANE_OUT_Y} stroke="var(--ink-3)" strokeWidth={1} opacity={0.5} />
        <line x1={HOST_POS.x + 13} y1={HOST_POS.y + 7} x2={LANE_X0} y2={LANE_BACK_Y} stroke="var(--ink-3)" strokeWidth={1} opacity={0.5} />
        <rect x={HOST_POS.x - 13} y={HOST_POS.y - 14} width={26} height={28} rx={6} fill="var(--card)" stroke={CYAN} strokeWidth={1.6} />
        <line x1={HOST_POS.x - 6} y1={HOST_POS.y - 6} x2={HOST_POS.x + 6} y2={HOST_POS.y - 6} stroke={CYAN} strokeWidth={1.2} opacity={0.8} />
        <line x1={HOST_POS.x - 6} y1={HOST_POS.y} x2={HOST_POS.x + 6} y2={HOST_POS.y} stroke={CYAN} strokeWidth={1.2} opacity={0.8} />
      </g>
      <g>
        <line x1={SRV_POS.x - 13} y1={SRV_POS.y - 7} x2={LANE_X1} y2={LANE_OUT_Y} stroke="var(--ink-3)" strokeWidth={1} opacity={0.5} />
        <line x1={SRV_POS.x - 13} y1={SRV_POS.y + 7} x2={LANE_X1} y2={LANE_BACK_Y} stroke="var(--ink-3)" strokeWidth={1} opacity={0.5} />
        <rect x={SRV_POS.x - 13} y={SRV_POS.y - 14} width={26} height={28} rx={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={SRV_POS.x - 6} y1={SRV_POS.y - 6} x2={SRV_POS.x + 6} y2={SRV_POS.y - 6} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.8} />
        <line x1={SRV_POS.x - 6} y1={SRV_POS.y} x2={SRV_POS.x + 6} y2={SRV_POS.y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.8} />
      </g>
      <ALbl x={HOST_POS.x} y={HOST_POS.y + 33} size={fs(12)} fill="var(--ink-2)">
        {L.hostName}
      </ALbl>
      <ALbl x={SRV_POS.x} y={SRV_POS.y + 33} size={fs(12)} fill="var(--ink-2)">
        {L.srvName}
      </ALbl>

      {/* the gate — the rewrite happens inside the box */}
      <rect
        x={GATE_X - GATE_HALF_W}
        y={GATE_TOP}
        width={GATE_HALF_W * 2}
        height={GATE_BOT - GATE_TOP}
        rx={9}
        fill="var(--card)"
        stroke={ACC}
        strokeWidth={1.8}
      />
      <ALbl x={GATE_X} y={106} size={fs(12)} weight={700} fill={ACC_TEXT}>
        NAT
      </ALbl>
      {/* the static rewrite glyph: private in, public out — and back */}
      <Arrow from={219} to={233} y={LANE_OUT_Y} color={CYAN} />
      <Arrow from={247} to={261} y={LANE_OUT_Y} color={AMBER} />
      <Arrow from={261} to={247} y={LANE_BACK_Y} color={AMBER} />
      <Arrow from={233} to={219} y={LANE_BACK_Y} color={CYAN} />

      {/* the translation table — ONE row, two cells; the row's base
          glow is STATIC (the entry persists — the calm's truth) */}
      <rect x={TABLE.x} y={TABLE.y} width={TABLE.w} height={TABLE.h} rx={9} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
      <ALbl x={TABLE.x + TABLE.w / 4} y={213} size={fs(12)} fill="var(--ink-2)">
        {L.colInside}
      </ALbl>
      <ALbl x={TABLE.x + (3 * TABLE.w) / 4} y={213} size={fs(12)} fill="var(--ink-2)">
        {L.colOutside}
      </ALbl>
      <line x1={TABLE_MID_X} y1={TABLE.y + 6} x2={TABLE_MID_X} y2={TABLE.y + TABLE.h - 4} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="2 3" opacity={0.5} />
      <rect x={TABLE.x + 6} y={221} width={TABLE.w - 12} height={16} rx={5} fill="none" stroke={ACC} strokeWidth={1} opacity={0.35} />
      <ALbl x={TABLE.x + TABLE.w / 4} y={230} size={ROW_CODE_U} weight={600} fill={CYAN}>
        {ROW_INSIDE}
      </ALbl>
      <ALbl x={TABLE.x + (3 * TABLE.w) / 4} y={230} size={ROW_CODE_U} weight={600} fill={AMBER}>
        {ROW_OUTSIDE}
      </ALbl>
      {/* pulse 1 = the row is WRITTEN; pulse 2 = the row is READ
          backwards — the same rect lighting twice (the idea) */}
      {PULSES.map((p, i) => {
        const a = pulseAnim(p, PULSE_RISE, PULSE_FALL, PULSE_PEAK);
        return (
          <rect
            key={i}
            x={TABLE.x + 6}
            y={221}
            width={TABLE.w - 12}
            height={16}
            rx={5}
            fill="none"
            stroke={ACC}
            strokeWidth={2.2}
            data-motion-map="row-pulse:nat-translate"
          >
            <animate attributeName="opacity" values={a.values} keyTimes={a.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </rect>
        );
      })}

      {/* the src field before/after — stacked above the gate so the
          small-mode widths can never collide; the crossfade AT the
          rewrite instant IS the field rewrite */}
      <Timed start={CHIP_BEFORE_WINDOW[0]} end={CHIP_BEFORE_WINDOW[1]} dur={DUR} motionMap="chip-swap:nat-translate+chip-swap">
        <AChip x={CHIP_BEFORE_POS.x} y={CHIP_BEFORE_POS.y} label={HDR_BEFORE} color={CYAN} fontSize={fs(12)} />
      </Timed>
      <Timed start={CHIP_AFTER_WINDOW[0]} end={CHIP_AFTER_WINDOW[1]} dur={DUR} motionMap="chip-swap:nat-translate+chip-swap">
        <AChip x={CHIP_AFTER_POS.x} y={CHIP_AFTER_POS.y} label={HDR_AFTER} color={AMBER} fontSize={fs(12)} />
      </Timed>

      {/* the four legs — cyan out, amber out, amber back, cyan back;
          the colour swap at the gate IS the translation */}
      {LEGS.map((leg) => (
        <Packet key={leg.id} leg={leg} />
      ))}

      {/* the rewrite / inverse-lookup flashes at the gate */}
      {RIPPLES.map((r, i) => (
        <Ripple key={i} x={r.x} y={r.y} start={r.start} dur={DUR} color={r.at === "out" ? AMBER : CYAN} maxR={RIPPLE_R} motionMap="gateway-pulse:nat-translate+gateway-pulse" />
      ))}

      {/* one caption per beat, ONE centred lane (L3: ≥ 2.5 s at full
          contrast after Timed's 3 % fades; y = 252 stays inside the
          270 stage, clear of the table at 240) */}
      <Timed start={CAPS[0][0]} end={CAPS[0][1]} dur={DUR} motionMap="caption-1:nat-translate+caption-beats">
        <ALbl x={240} y={CAPTION_Y} size={fs(12)} fill="var(--ink-2)">
          {caps[0]}
        </ALbl>
      </Timed>
      <Timed start={CAPS[1][0]} end={CAPS[1][1]} dur={DUR} motionMap="caption-2:nat-translate+caption-beats">
        <ALbl x={240} y={CAPTION_Y} size={fs(12)} fill="var(--ink-2)">
          {caps[1]}
        </ALbl>
      </Timed>
      <Timed start={CAPS[2][0]} end={CAPS[2][1]} dur={DUR} motionMap="caption-3:nat-translate+caption-beats">
        <ALbl x={240} y={CAPTION_Y} size={fs(12)} fill="var(--ink-2)">
          {caps[2]}
        </ALbl>
      </Timed>
    </Amb>
  );
}
