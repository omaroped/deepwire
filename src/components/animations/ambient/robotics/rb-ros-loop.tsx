"use client";

/* ============================================================
   Rb-ros ambient loop (480×270, pure SMIL, ONE clock: 24 s)
   The graph that never sleeps: two named pipes between three node
   chips — image dots convoy /camera → /planner on the cyan pipe
   and command dots race /planner → /driver on the violet pipe.
   D13 (§5 real rates): both convoys run the SAME dot speed (a 6 s
   lap = four laps per period) and the REAL rate ratio — an image
   dot passes every 1.0 s (30 Hz, displayed 30× slower), a command
   dot every 1.5 s (20 Hz) — with the pinned Hz riding each pipe's
   chip. ONE period covers the whole idea, so every sub-rhythm is
   a FRACTION of the one 24 s DUR (law B — no second clock):
     convoys  4 laps per period  (6 s lap, spacing 1.0 s / 1.5 s)
     wheel    2880° per period   (8 revolutions, 120°/s)
     hub glow 8 pulses per period (one per 3 s)
     dashes   1 crawl per period (transport middleware, decorative)
   Endless by tiling: the period repeats, nothing is left unscheduled.
   ============================================================ */

import React from "react";
export { RB_ROS_LOOP_LABELS } from "./rb-ros-loop-texts";
import { Amb, ALbl, AChip, Wire2 } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_ROS_LOOP_TEXTS, RB_ROS_LOOP_LABELS } from "./rb-ros-loop-texts";

const DUR = 24;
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

/* --- the one clock's period fractions ---------------------------------
   LapConvoy: each dot does `laps` full laps per DUR period — motion
   0→1 over the first half, a 1.2 ms seam back to 0 (keyTimes stay
   strictly monotonic, no duplicate), 0→1 over the second half. The
   re-entry is masked by the same per-lap fades the FlowDot convoy
   used (0.48 s in, 0.6 s out). begin lags stagger the convoy; the
   spacing stays the pinned 1.0 s / 1.5 s (DUR / (laps·count)). */
const LAP_MOTION_KT = "0;0.25;0.2501;0.5;0.5001;0.75;0.7501;1";
const LAP_POINTS = "0;1;0;1;0;1;0;1";
const LAP_OPACITY_V = "0;1;1;0;1;1;0;1;1;0;1;1;0";
const LAP_OPACITY_KT = "0;0.02;0.225;0.25;0.27;0.475;0.5;0.52;0.725;0.75;0.77;0.975;1";

function LapConvoy({
  path,
  laps,
  index,
  count,
  color,
  r,
}: {
  path: string;
  laps: number;
  index: number;
  count: number;
  color: string;
  r: number;
}) {
  const begin = -(index * (DUR / (laps * count)));
  return (
    <circle data-motion-map="msg-dot:message-lap" r={r} fill={color} cx={0} cy={0}>
      <animateMotion
        dur={`${DUR}s`}
        repeatCount="indefinite"
        path={path}
        keyPoints={LAP_POINTS}
        keyTimes={LAP_MOTION_KT}
        calcMode="linear"
        begin={`${begin}s`}
      />
      <animate
        attributeName="opacity"
        values={LAP_OPACITY_V}
        keyTimes={LAP_OPACITY_KT}
        dur={`${DUR}s`}
        repeatCount="indefinite"
        begin={`${begin}s`}
      />
    </circle>
  );
}

/* eight pulses per period (one per 3 s) — the hub glow's exact old
   rhythm, restated as keyTimes fractions of DUR (a GlowNode dur={3}
   call would be a second clock). Pulse seams are value-continuous
   (r and opacity restart from the value they just ended on). */
const PULSE_KT = "0;.0625;.125;.1875;.25;.3125;.375;.4375;.5;.5625;.625;.6875;.75;.8125;.875;.9375;1";

/* bidi — the topic token is a code token: LRI…PDI isolates it LTR
   inside the RTL chip label so the leading slash cannot flip to the
   trailing side ("image/ · ٣٠ هرتز", Director 16:30). Zero-width
   in the EN label; the segment order is unchanged in both. */
const LTR_ISLAND = (s: string) => `\u2066${s}\u2069`;

export function RbRosLoop({ lang }: AmbientSceneProps) {
  const L = RB_ROS_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title={L.ariaTitle}>
      {/* the named pipes (same dash speed on both — the convoys carry
          the rate difference, the transport is one middleware) */}
      <Wire2 d={WIRE_IMG} color={CYAN} dur={DUR} opacity={0.85} />
      <Wire2 d={WIRE_CMD} color={VIOLET} dur={DUR} opacity={0.85} />

      {/* the three node chips */}
      {NODES.map((n, i) => (
        <g key={i}>
          <rect x={n.x - NODE_W / 2} y={n.y - NODE_H / 2} width={NODE_W} height={NODE_H} rx={9} fill="var(--card)" stroke={n.color} strokeWidth={1.8} />
          <ALbl x={n.x} y={n.y} size={13} fill={n.color} weight={600}>
            {n.name}
          </ALbl>
        </g>
      ))}

      {/* topic chips on the pipes, each wearing its pinned real rate;
          the cmd chip rides at x=314 (measured: at the 17 u phone floor
          the pill's right edge reaches 391 while the /driver drop line
          stands at x=396 — 3.5 px of touch at 390; at x=314 the gap is
          ~9 u at every width, still centred under the pipe) */}
      <AChip x={162} y={82} label={`${LTR_ISLAND("/image")} · ${L.hzImage}`} color={CYAN} fontSize={12} />
      <AChip x={314} y={160} label={`${LTR_ISLAND("/cmd_vel")} · ${L.hzCmd}`} color={VIOLET} fontSize={12} />

      {/* image convoy: 6 dots spaced 1.0 s, 2 laps per period (30 Hz, 30× slowed) */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <LapConvoy key={i} path={WIRE_IMG} laps={4} index={i} count={6} color={CYAN} r={2.8} />
      ))}
      {/* command convoy: 4 dots spaced 1.5 s, 2 laps per period (20 Hz — 2:3 the image rate) */}
      {[0, 1, 2, 3].map((i) => (
        <LapConvoy key={i} path={WIRE_CMD} laps={4} index={i} count={4} color={VIOLET} r={2.6} />
      ))}

      {/* the driver's wheel — spinning shaft + glowing hub */}
      <line x1={HUB.x} y1={136} x2={HUB.x} y2={178} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="3 4" />
      <g transform={`translate(${HUB.x} ${HUB.y})`}>
        <circle r={16} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="2880 0 0" dur={`${DUR}s`} repeatCount="indefinite" />
          {[0, 90, 180, 270].map((a) => (
            <line key={a} x1={0} y1={-4.5} x2={0} y2={-13} stroke={AMBER} strokeWidth={2.2} strokeLinecap="round" transform={`rotate(${a})`} />
          ))}
        </g>
        <circle data-motion-map="hub-core:hub-beat" cx={0} cy={0} r={4.5} fill={AMBER}>
          <animate attributeName="r" values="4.5;6.525;4.5;6.525;4.5;6.525;4.5;6.525;4.5;6.525;4.5;6.525;4.5;6.525;4.5;6.525;4.5" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;.45;1;.45;1;.45;1;.45;1;.45;1;.45;1;.45;1;.45;1" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
        <circle data-motion-map="hub-halo:hub-beat" cx={0} cy={0} r={10.8} fill="none" stroke={AMBER} strokeWidth={1} opacity={0.25}>
          <animate attributeName="r" values="9;14.4;9;14.4;9;14.4;9;14.4;9;14.4;9;14.4;9;14.4;9;14.4;9" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values=".35;0;.35;0;.35;0;.35;0;.35;0;.35;0;.35;0;.35;0;.35" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
      </g>

      <ALbl x={240} y={252} size={12} fill="var(--ink-2)">
        {L.capDots}
      </ALbl>
    </Amb>
  );
}
