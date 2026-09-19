"use client";

/* ============================================================
   M45 — Firewall ambient loop (480×270, pure SMIL, 12s)
   The gate verdicts: four packets stream in from the internet;
   the wall judges each at arrival (causal verdicts):
     :443 → passes (dot continues to the LAN, check pulse)
     :23  → drops  (dot falls into the deny bin, cross pulse)
     :443 → passes
     :80  → drops
   Verdict pulses fire exactly at each packet's arrival phase.
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

const WALL_X = 230;
const LANE_Y = 130;
const BIN_Y = 236;

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const DANGER = "var(--danger)";

/* packet k arrives at the wall at these phases */
const PKTS = [
  { port: ":443", color: GREEN, pass: true, arrive: 0.08 },
  { port: ":23", color: DANGER, pass: false, arrive: 0.33 },
  { port: ":443", color: GREEN, pass: true, arrive: 0.58 },
  { port: ":80", color: DANGER, pass: false, arrive: 0.83 },
];

export function FirewallLoop(_: AmbientSceneProps) {
  return (
    <Amb title="حزم تصل جدار الحماية: المطابق للقائمة البيضاء يعبر والباقي يسقط في سلّة المنع">
      <AChip x={90} y={44} label="ALLOW :443" color={GREEN} fontSize={10} />
      <AChip x={392} y={44} label="deny default" color={DANGER} fontSize={10} />

      {/* the wall */}
      <g>
        <rect x={WALL_X - 10} y={70} width={20} height={130} rx={4} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((r) => (
          <line key={r} x1={WALL_X - 10} y1={70 + r * 26} x2={WALL_X + 10} y2={70 + r * 26} stroke={DANGER} strokeWidth={1} opacity={0.5} />
        ))}
        <ALbl x={WALL_X} y={218} size={10.5} fill={DANGER}>
          FW
        </ALbl>
      </g>

      {/* LAN side */}
      <circle cx={56} cy={LANE_Y} r={9} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
      <circle cx={56} cy={LANE_Y} r={2.8} fill={CYAN} />
      <ALbl x={56} y={158} size={10.5} fill="var(--ink-2)">
        LAN
      </ALbl>

      {/* the wire */}
      <line x1={70} y1={LANE_Y} x2={424} y2={LANE_Y} stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.4} />

      {/* the deny bin */}
      <path d={`M ${WALL_X - 26} ${BIN_Y - 12} L ${WALL_X - 18} ${BIN_Y + 22} L ${WALL_X + 18} ${BIN_Y + 22} L ${WALL_X + 26} ${BIN_Y - 12} Z`} fill="var(--panel)" stroke={DANGER} strokeWidth={1.4} strokeDasharray="5 4" />

      {PKTS.map((p, i) => {
        const arrive = p.arrive;
        const verdict = pulseAnim(arrive, 0.02, 0.07, 0.95);
        return (
          <g key={i}>
            {/* inbound leg: internet → wall */}
            <PhaseDot path={`M 424 ${LANE_Y} L ${WALL_X + 14} ${LANE_Y}`} start={arrive - 0.08} travel={0.08} dur={DUR} color={p.color} r={4.4} />
            {p.pass ? (
              <g>
                {/* outbound leg: wall → LAN, departs exactly on arrival */}
                <PhaseDot path={`M ${WALL_X - 14} ${LANE_Y} L 70 ${LANE_Y}`} start={arrive} travel={0.08} dur={DUR} color={GREEN} r={4.4} />
                <circle cx={WALL_X - 22} cy={LANE_Y} r={11} fill="none" stroke={GREEN} strokeWidth={2.2}>
                  <animate attributeName="opacity" values={verdict.values} keyTimes={verdict.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
                </circle>
              </g>
            ) : (
              <g>
                {/* the drop: falls into the bin from the arrival point */}
                <PhaseDot
                  path={`M ${WALL_X + 14} ${LANE_Y} C ${WALL_X + 26} ${LANE_Y + 40} ${WALL_X + 10} ${BIN_Y - 30} ${WALL_X} ${BIN_Y - 6}`}
                  start={arrive}
                  travel={0.08}
                  dur={DUR}
                  color={DANGER}
                  r={4}
                />
                <g>
                  <line x1={WALL_X + 30} y1={LANE_Y - 8} x2={WALL_X + 44} y2={LANE_Y + 6} stroke={DANGER} strokeWidth={2.4} strokeLinecap="round">
                    <animate attributeName="opacity" values={verdict.values} keyTimes={verdict.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
                  </line>
                  <line x1={WALL_X + 44} y1={LANE_Y - 8} x2={WALL_X + 30} y2={LANE_Y + 6} stroke={DANGER} strokeWidth={2.4} strokeLinecap="round">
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

export const FIREWALL_LOOP_LABELS = {
  ar: "حزم تصل الجدار: مطابق القائمة البيضاء يعبر بشرطة خضراء، والباقي يسقط في سلّة المنع بعلامة حمراء",
  en: "Packets hit the wall: whitelist matches pass with a green ring, the rest fall into the deny bin with a red cross",
};
