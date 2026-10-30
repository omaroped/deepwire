"use client";

/* ============================================================
   Rb-fsm ambient loop (480×270, pure SMIL, 12s)
   The state map turning: an active glow occupies exactly one
   pill per fifth of the clock — idle → patrol → obstacle →
   avoid → resume — and a named event chip rides each arrow
   just before the glow hops (the event carries the jump). The
   fifth chip, mission done, returns to idle so the cycle
   closes on the 12s seam: five hops × 2.4s, tiled edge to edge.
   P1 (16:16Z, ORDERS 15:55 "fixes after the table"): the pills
   and chips rendered 8.5 px at 390 (12 u on the measured 0.708
   shell scale). Pills grow to hold 18 u text (PILL_H 32, widths
   per the widest lang string + 14 u padding), every ALbl and
   AChip is 18 u = 12.7 px rendered, and the arrows re-derive
   from the new pill edges — the ring topology, the one-glow-per-
   fifth clock and the 12s seam are unchanged.
   D18 (360 shell): the loop svg fills the same camera stage, so
   it renders ~340 px at 390 but ~310 px at 360×740 (scale ≈
   0.646), where 18 u = 11.6 px — UNDER the 12 px floor. Pills
   and chips grow to 21 u (≥ 13.5 px rendered at 360, ≥ 14.9 px
   at 390) and the obstacle pill widens 92 → 106 u to hold
   «حاجز مرصود» at 21 u; every arrow anchor re-checked ≥ 3 u
   clear of the grown text boxes — topology, clock and seam are
   untouched.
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
const PILL_H = 32;

/* the five states — active window i = [i·0.2, (i+1)·0.2] of the clock.
   Widths hold the widest lang string at 21 u (D18: 18 u dipped under
   the 12 px floor at 360) + padding; obstacle grew 92 → 106 u for
   «حاجز مرصود» (98.8 u measured at 21 u). */
const PILLS = [
  { x: 80, y: 126, w: 58, color: ACC, t0: 0 },
  { x: 240, y: 54, w: 70, color: GREEN, t0: 0.2 },
  { x: 404, y: 112, w: 106, color: AMBER, t0: 0.4 },
  { x: 322, y: 202, w: 66, color: VIOLET, t0: 0.6 },
  { x: 142, y: 202, w: 76, color: CYAN, t0: 0.8 },
];

/* transition arrows: start → ctrl → end (the event chips ride these).
   Anchors re-derived for the 21 u chips (D18; P1 derived them for 18 u
   90×24 u boxes): each start and end sits ≥ 3 u clear of every pill's
   TEXT bbox (measured ≈ at 21 u: idle text 58..102 × 119..133, patrol
   219..261 × 47..61, obstacle 355..453 × 105..119, avoid 298..346 ×
   195..209, resume 108..176 × 195..209), so a chip spawning or landing
   on the path never covers a label — the arrowheads point at the pills
   from just outside. */
type Arrow = { sx: number; sy: number; cx: number; cy: number; ex: number; ey: number };
const ARROWS: Arrow[] = [
  { sx: 118, sy: 98, cx: 150, cy: 62, ex: 196, ey: 84 },
  { sx: 283, sy: 30, cx: 348, cy: 60, ex: 340, ey: 140 },
  { sx: 402, sy: 146, cx: 394, cy: 168, ex: 366, ey: 172 },
  /* 4th/5th chips ride the gap between the bottom pills and park
     clear of the destination pill labels (audit text-overlap fix) */
  { sx: 287, sy: 230, cx: 236, cy: 238, ex: 192, ey: 176 },
  { sx: 118, sy: 172, cx: 96, cy: 158, ex: 98, ey: 146 },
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
          <ALbl x={p.x} y={p.y} size={21} fill="var(--ink-2)">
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
              <AChip x={0} y={0} label={events[i]} color={colors[i]} fontSize={21} />
            </g>
          </Timed>
        );
      })}
    </Amb>
  );
}
