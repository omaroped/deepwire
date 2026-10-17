"use client";

/* ============================================================
   Rb-fsm ambient loop (480×270, pure SMIL, 12s)
   The state map turning: an active glow occupies exactly one
   pill per fifth of the clock — idle → patrol → obstacle →
   avoid → resume — and a named event chip rides each arrow
   just before the glow hops (the event carries the jump). The
   fifth chip, mission done, returns to idle so the cycle
   closes on the 12s seam: five hops × 2.4s, tiled edge to edge.
   ============================================================ */

import React from "react";
export { RB_FSM_LOOP_LABELS } from "./rb-fsm-loop-texts";
import { Amb, ALbl, AChip, Timed, windowKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_FSM_LOOP_TEXTS, RB_FSM_LOOP_LABELS } from "./rb-fsm-loop-texts";

const DUR = 12;
const ACC = "var(--mod-robotics)";
const GREEN = "var(--net-green)";
const CYAN = "var(--net-cyan)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK3 = "var(--ink-3)";
const PILL_H = 26;

/* the five states — active window i = [i·0.2, (i+1)·0.2] of the clock */
const PILLS = [
  { x: 80, y: 126, w: 72, color: ACC, t0: 0 },
  { x: 240, y: 54, w: 72, color: GREEN, t0: 0.2 },
  { x: 404, y: 112, w: 84, color: AMBER, t0: 0.4 },
  { x: 322, y: 202, w: 72, color: VIOLET, t0: 0.6 },
  { x: 142, y: 202, w: 72, color: CYAN, t0: 0.8 },
];

/* transition arrows: start → ctrl → end (the event chips ride these) */
type Arrow = { sx: number; sy: number; cx: number; cy: number; ex: number; ey: number };
const ARROWS: Arrow[] = [
  { sx: 118, sy: 110, cx: 146, cy: 80, ex: 204, ey: 64 },
  { sx: 280, sy: 60, cx: 326, cy: 68, ex: 362, ey: 100 },
  { sx: 398, sy: 127, cx: 388, cy: 164, ex: 332, ey: 186 },
  /* 4th/5th chips park clear of the destination pill labels (audit
     text-overlap fix): they land short-and-above / below-right of
     the pill instead of on its label bbox */
  { sx: 282, sy: 202, cx: 240, cy: 178, ex: 214, ey: 182 },
  { sx: 126, sy: 186, cx: 100, cy: 176, ex: 102, ey: 154 },
];

const arrowD = (a: Arrow) => `M ${a.sx} ${a.sy} Q ${a.cx} ${a.cy} ${a.ex} ${a.ey}`;

/* arrowhead triangle from the end tangent (deterministic geometry) */
function headD(a: Arrow): string {
  const dx = a.ex - a.cx;
  const dy = a.ey - a.cy;
  const n = Math.hypot(dx, dy);
  const ux = dx / n;
  const uy = dy / n;
  const px = -uy;
  const py = ux;
  const bx = a.ex - ux * 3;
  const by = a.ey - uy * 3;
  const pt = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return `M ${pt(a.ex + ux * 5, a.ey + uy * 5)} L ${pt(bx - px * 4, by - py * 4)} L ${pt(bx + px * 4, by + py * 4)} Z`;
}

/* hop k fires at k·0.2 — its chip departs 0.05 earlier and lands as the
   glow arrives (the last hop is compressed to 0.89 so it lands before
   the seam and the map closes back on idle at exactly 12s) */
const HOPS = [0.15, 0.35, 0.55, 0.75, 0.89];

export function RbFsmLoop({ lang }: AmbientSceneProps) {
  const L = RB_FSM_LOOP_TEXTS[lang ?? "ar"];
  const names = [L.pillIdle, L.pillPatrol, L.pillObstacle, L.pillAvoid, L.pillResume];
  const events = [L.evStart, L.evObstacle, L.evAvoid, L.evClear, L.evDone];
  const colors = [GREEN, AMBER, VIOLET, CYAN, ACC];
  return (
    <Amb title={L.ariaTitle}>
      {/* the transition arrows */}
      {ARROWS.map((a, i) => (
        <g key={i}>
          <path d={arrowD(a)} fill="none" stroke={INK3} strokeWidth={1.3} opacity={0.55} />
          <path d={headD(a)} fill={INK3} opacity={0.7} />
        </g>
      ))}

      {/* the five state pills — exactly one glowing per fifth of the clock */}
      {PILLS.map((p, i) => (
        <g key={i}>
          <rect x={p.x - p.w / 2} y={p.y - PILL_H / 2} width={p.w} height={PILL_H} rx={PILL_H / 2} fill="var(--card)" stroke={INK3} strokeWidth={1.3} />
          <Timed start={p.t0} end={p.t0 + 0.2} dur={DUR}>
            <g>
              <rect x={p.x - p.w / 2} y={p.y - PILL_H / 2} width={p.w} height={PILL_H} rx={PILL_H / 2} fill={p.color} opacity={0.12} />
              <rect x={p.x - p.w / 2} y={p.y - PILL_H / 2} width={p.w} height={PILL_H} rx={PILL_H / 2} fill="none" stroke={p.color} strokeWidth={2.2} />
            </g>
          </Timed>
          <ALbl x={p.x} y={p.y} size={12} fill="var(--ink-2)">
            {names[i]}
          </ALbl>
        </g>
      ))}

      {/* the event chips riding the arrows — one per hop, never two at once */}
      {HOPS.map((depart, i) => {
        const ride = windowKeyTimes(depart, 0.055);
        return (
          <Timed key={i} start={depart - 0.01} end={depart + 0.1} dur={DUR}>
            <g>
              <animateMotion
                dur={`${DUR}s`}
                repeatCount="indefinite"
                path={arrowD(ARROWS[i])}
                calcMode="linear"
                keyPoints={ride.keyPoints}
                keyTimes={ride.keyTimes}
              />
              <AChip x={0} y={0} label={events[i]} color={colors[i]} fontSize={12} />
            </g>
          </Timed>
        );
      })}
    </Amb>
  );
}
