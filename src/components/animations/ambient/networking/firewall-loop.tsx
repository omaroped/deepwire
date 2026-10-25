"use client";

/* ============================================================
   Firewall ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): an explicit whitelisting policy —
   ALLOW :443, deny by default — judged causally: four packets
   stream in from the internet and the wall rules at each arrival
   (:443 passes to the LAN with a green pulse; :23 and :80 fall
   into the deny bin with a red cross). The chips on screen state
   the policy, so every verdict is internally true. Every SMIL
   string and every geometric constant is computed in
   firewall-loop-samples.ts (the accepted D12/D16-nat pattern) —
   this file renders by reference.

   SEAM (L4): the wall, LAN node, bin and chips are STATIC; packets
   ride PhaseDot (the kit's own window law); the verdict pulses are
   0.10-span windows strictly inside (0,1) — the old 1.04-unit
   spans crossed the wrap and jumped at the seam. No
   animateTransform anywhere.

   FILL (L2): the wire spans 354 px = 73.8 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 12 u label
   RENDERs ≈ 12 px at 390 — ≥ 11 px (the nat/D4l law).

   LANG (Law 1): strings route through FIREWALL_LOOP_TEXTS[lang] —
   the loop showed an AR title and EN chips in BOTH languages. The
   :443 port token stays Latin (R6).
   ============================================================ */

import React from "react";
export { FIREWALL_LOOP_LABELS } from "./firewall-loop-texts";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { FIREWALL_LOOP_LABELS, FIREWALL_LOOP_TEXTS } from "./firewall-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  PKTS, INBOUND, OUTBOUND, PULSE_RISE, PULSE_HOLD, PULSE_FALL,
  WALL_X, LANE_Y, BIN_Y, WALL_RECT, WALL_SLATS, WALL_LABEL_POS,
  LAN_POS, BIN_PATH, CHECK_MARK, LAN_X, NET_X, inboundPath, outboundPath, fallPath,
} from "./firewall-loop-samples";

const PKT_COLOR: Record<string, string> = {
  green: "var(--net-green)",
  danger: "var(--danger)",
};

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: four judged arrivals — inside the §6 20–40 s
   rhythm. */
export const DUR = 24;

export function FirewallLoop({ lang }: AmbientSceneProps) {
  const L = FIREWALL_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8.5 px — scale ×1.42 so it RENDERs ≥ 12 px at
     390 (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  return (
    <Amb title={L.t1}>
      <AChip x={90} y={44} label={L.allow} color="var(--net-green)" fontSize={fs(12)} />
      <AChip x={392} y={44} label={L.deny} color="var(--danger)" fontSize={fs(12)} />

      {/* the wall */}
      <g>
        <rect x={WALL_RECT.x} y={WALL_RECT.y} width={WALL_RECT.w} height={WALL_RECT.h} rx={4} fill="var(--card)" stroke="var(--danger)" strokeWidth={2} />
        {WALL_SLATS.map((y) => (
          <line key={y} x1={WALL_RECT.x} y1={y} x2={WALL_RECT.x + WALL_RECT.w} y2={y} stroke="var(--danger)" strokeWidth={1} opacity={0.5} />
        ))}
        <ALbl x={WALL_LABEL_POS.x} y={WALL_LABEL_POS.y} size={fs(12)} fill="var(--danger)">
          {L.fw}
        </ALbl>
      </g>

      {/* LAN side */}
      <circle cx={LAN_POS.x} cy={LAN_POS.y} r={LAN_POS.r} fill="var(--card)" stroke="var(--net-cyan)" strokeWidth={1.8} />
      <circle cx={LAN_POS.x} cy={LAN_POS.y} r={2.8} fill="var(--net-cyan)" />
      <ALbl x={LAN_POS.x} y={LAN_POS.labelY} size={fs(12)} fill="var(--ink-2)">
        {L.lan}
      </ALbl>

      {/* the wire */}
      <line x1={LAN_X} y1={LANE_Y} x2={NET_X} y2={LANE_Y} stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.4} />

      {/* the deny bin */}
      <path d={BIN_PATH} fill="var(--card)" stroke="var(--danger)" strokeWidth={1.4} strokeDasharray="5 4" />

      {PKTS.map((p, i) => {
        const arrive = p.arrive;
        const verdict = pulseAnim(arrive, PULSE_RISE, PULSE_HOLD, PULSE_FALL);
        const color = PKT_COLOR[p.color];
        return (
          <g key={i}>
            {/* inbound leg: internet → wall */}
            <PhaseDot path={inboundPath()} start={arrive - INBOUND} travel={INBOUND} dur={DUR} color={color} r={4.4} />
            {p.pass ? (
              <g>
                {/* outbound leg: wall → LAN, departs exactly on arrival */}
                <PhaseDot path={outboundPath()} start={arrive} travel={OUTBOUND} dur={DUR} color="var(--net-green)" r={4.4} />
                <circle cx={WALL_X - 22} cy={LANE_Y} r={11} fill="none" stroke="var(--net-green)" strokeWidth={2.2}>
                  <animate attributeName="opacity" values={verdict.values} keyTimes={verdict.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
                </circle>
              </g>
            ) : (
              <g>
                {/* the drop: falls into the bin from the arrival point */}
                <PhaseDot path={fallPath()} start={arrive} travel={OUTBOUND} dur={DUR} color="var(--danger)" r={4} />
                <g>
                  <line x1={CHECK_MARK.x1} y1={CHECK_MARK.y1} x2={CHECK_MARK.x2} y2={CHECK_MARK.y2} stroke="var(--danger)" strokeWidth={2.4} strokeLinecap="round">
                    <animate attributeName="opacity" values={verdict.values} keyTimes={verdict.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
                  </line>
                  <line x1={CHECK_MARK.x2} y1={CHECK_MARK.y1} x2={CHECK_MARK.x1} y2={CHECK_MARK.y2} stroke="var(--danger)" strokeWidth={2.4} strokeLinecap="round">
                    <animate attributeName="opacity" values={verdict.values} keyTimes={verdict.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
                  </line>
                </g>
              </g>
            )}
          </g>
        );
      })}
    </Amb>
  );
}
