"use client";

/* ============================================================
   Rb-ros ambient loop (480×270, pure SMIL, 12s)
   The graph that never sleeps: two named pipes between three node
   chips — image dots convoy /camera → /planner on the cyan pipe
   and command dots race /planner → /driver on the violet pipe.
   D13 (§5 real rates): both convoys run the SAME dot speed (6 s
   laps) and the REAL rate ratio — an image dot passes every 1.0 s
   (30 Hz, displayed 30× slower), a command dot every 1.5 s (20 Hz)
   — with the pinned Hz riding each pipe's chip. Every period tiles
   the 12s clock: endless.
   ============================================================ */

import React from "react";
export { RB_ROS_LOOP_LABELS } from "./rb-ros-loop-texts";
import { Amb, ALbl, AChip, Wire2, FlowDot, GlowNode } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_ROS_LOOP_TEXTS, RB_ROS_LOOP_LABELS } from "./rb-ros-loop-texts";

const DUR = 12;
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const AMBER = "var(--net-amber)";

/* three node chips on one bus line */
const NODES = [
  { x: 84, y: 120, color: CYAN, name: "/camera" },
  { x: 240, y: 120, color: VIOLET, name: "/planner" },
  { x: 396, y: 120, color: AMBER, name: "/driver" },
];
const NODE_W = 96;
const NODE_H = 32;

/* the two named pipes — images flow high, commands flow low */
const WIRE_IMG = "M 132 114 Q 162 98 192 114";
const WIRE_CMD = "M 288 126 Q 318 142 348 126";
const HUB = { x: 396, y: 196 };

export function RbRosLoop({ lang }: AmbientSceneProps) {
  const L = RB_ROS_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title={L.ariaTitle}>
      {/* the named pipes (same dash speed on both — the convoys carry
          the rate difference, the transport is one middleware) */}
      <Wire2 d={WIRE_IMG} color={CYAN} dur={6} opacity={0.85} />
      <Wire2 d={WIRE_CMD} color={VIOLET} dur={6} opacity={0.85} />

      {/* the three node chips */}
      {NODES.map((n, i) => (
        <g key={i}>
          <rect x={n.x - NODE_W / 2} y={n.y - NODE_H / 2} width={NODE_W} height={NODE_H} rx={9} fill="var(--card)" stroke={n.color} strokeWidth={1.8} />
          <ALbl x={n.x} y={n.y} size={13} fill={n.color} weight={600}>
            {n.name}
          </ALbl>
        </g>
      ))}

      {/* topic chips on the pipes, each wearing its pinned real rate */}
      <AChip x={162} y={82} label={`/image · ${L.hzImage}`} color={CYAN} fontSize={12} />
      <AChip x={318} y={160} label={`/cmd_vel · ${L.hzCmd}`} color={VIOLET} fontSize={12} />

      {/* image convoy: 6 dots spaced 1.0s on a 6s lap (30 Hz, 30× slowed) */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <FlowDot key={i} path={WIRE_IMG} dur={6} index={i} count={6} color={CYAN} r={2.8} trail={false} />
      ))}
      {/* command convoy: 4 dots spaced 1.5s on the same 6s lap (20 Hz — 2:3 the image rate) */}
      {[0, 1, 2, 3].map((i) => (
        <FlowDot key={i} path={WIRE_CMD} dur={6} index={i} count={4} color={VIOLET} r={2.6} trail={false} />
      ))}

      {/* the driver's wheel — spinning shaft + glowing hub */}
      <line x1={HUB.x} y1={136} x2={HUB.x} y2={178} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="3 4" />
      <g transform={`translate(${HUB.x} ${HUB.y})`}>
        <circle r={16} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="1440 0 0" dur="12s" repeatCount="indefinite" />
          {[0, 90, 180, 270].map((a) => (
            <line key={a} x1={0} y1={-4.5} x2={0} y2={-13} stroke={AMBER} strokeWidth={2.2} strokeLinecap="round" transform={`rotate(${a})`} />
          ))}
        </g>
        <GlowNode x={0} y={0} r={4.5} color={AMBER} dur={3} />
      </g>

      <ALbl x={240} y={252} size={12} fill="var(--ink-2)">
        {L.capDots}
      </ALbl>
    </Amb>
  );
}
