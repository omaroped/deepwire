"use client";

/* ============================================================
   M55 — rb-cognition ambient loop (480×270, pure SMIL, 14s)
   The A* wavefront: cells of a mini grid light one after another
   in the true expansion order (computed by the same integer A*
   as the guided scene — phases from exact expansion indices),
   a heuristic beacon glows throughout, and when the wavefront
   reaches the goal the final path dots light in sequence.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim, cl01 } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 14;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* mini grid: 6×4, cell 34 — same obstacle spirit, tiny world */
const COLS = 6;
const ROWS = 4;
const CELL = 34;
const GX = 132;
const GY = 58;
const OBST = new Set(["1,1", "1,2", "3,2", "4,0"]);
const START = { c: 0, r: 3 };
const GOAL = { c: 5, r: 0 };

const k = (c: number, r: number) => `${c},${r}`;
const pass = (c: number, r: number) => c >= 0 && c < COLS && r >= 0 && r < ROWS && !OBST.has(k(c, r));
const manh = (c: number, r: number) => Math.abs(c - GOAL.c) + Math.abs(r - GOAL.r);

function miniAStar(): { order: string[]; path: string[] } {
  const g = new Map<string, number>([[k(START.c, START.r), 0]]);
  const from = new Map<string, string>();
  const open: Array<{ key: string; f: number; g: number }> = [{ key: k(START.c, START.r), f: manh(START.c, START.r), g: 0 }];
  const closed = new Set<string>();
  const order: string[] = [];
  while (open.length) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (open[i].f < open[bi].f || (open[i].f === open[bi].f && open[i].g < open[bi].g)) bi = i;
    const cur = open.splice(bi, 1)[0];
    if (closed.has(cur.key)) continue;
    closed.add(cur.key);
    order.push(cur.key);
    if (cur.key === k(GOAL.c, GOAL.r)) break;
    const [cc, cr] = cur.key.split(",").map(Number);
    for (const [dc, dr] of [[1, 0], [0, -1], [0, 1], [-1, 0]] as const) {
      const nc = cc + dc;
      const nr = cr + dr;
      if (!pass(nc, nr)) continue;
      const nk = k(nc, nr);
      const ng = cur.g + 1;
      if (ng < (g.get(nk) ?? Infinity)) {
        g.set(nk, ng);
        from.set(nk, cur.key);
        open.push({ key: nk, f: ng + manh(nc, nr), g: ng });
      }
    }
  }
  const path: string[] = [];
  let cur: string | undefined = k(GOAL.c, GOAL.r);
  while (cur) {
    path.unshift(cur);
    cur = from.get(cur);
  }
  return { order, path };
}

const AS = miniAStar();
const px = (c: number) => GX + c * CELL + CELL / 2;
const py = (r: number) => GY + r * CELL + CELL / 2;

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  thePathLights: string;
};

export const RB_COGNITION_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    thePathLights: "يضيء المسار",
  },
  en: {
    thePathLights: "the path lights up",
  },
};

export function RbCognitionLoop({ lang }: AmbientSceneProps) {
  const L = RB_COGNITION_LOOP_TEXTS[lang ?? "ar"];
  /* expansion window: cells light at [0.06, 0.62] spread by index;
     path dots light at [0.66, 0.9] spread by path index */
  const expFrac = (i: number) => cl01(0.06 + (i / Math.max(1, AS.order.length - 1)) * 0.56);
  const pathFrac = (i: number) => cl01(0.66 + (i / Math.max(1, AS.path.length - 1)) * 0.24);
  return (
    <Amb title="The A* wavefront expanding cell by cell, guided by the heuristic, until the path lights up">
      {/* grid */}
      {Array.from({ length: ROWS }).map((_, r) =>
        Array.from({ length: COLS }).map((_, c) => {
          const kk = k(c, r);
          const obstacle = OBST.has(kk);
          return (
            <g key={kk}>
              <rect x={px(c) - CELL / 2 + 2} y={py(r) - CELL / 2 + 2} width={CELL - 4} height={CELL - 4} rx={6} fill={obstacle ? "var(--panel)" : "var(--card)"} stroke={obstacle ? "var(--ink-3)" : "var(--hairline)"} strokeWidth={obstacle ? 1.4 : 1} />
              {obstacle ? (
                <g opacity={0.45}>
                  <line x1={px(c) - 8} y1={py(r) - 8} x2={px(c) + 8} y2={py(r) + 8} stroke="var(--ink-3)" strokeWidth={1.2} />
                  <line x1={px(c) + 8} y1={py(r) - 8} x2={px(c) - 8} y2={py(r) + 8} stroke="var(--ink-3)" strokeWidth={1.2} />
                </g>
              ) : null}
            </g>
          );
        })
      )}

      {/* the expansion wavefront — one pulse per cell at its exact index phase */}
      {AS.order.map((kk, i) => {
        const [c, r] = kk.split(",").map(Number);
        const p = pulseAnim(expFrac(i), 0.02, 0.04, 0.5);
        return (
          <rect key={`e${kk}`} x={px(c) - CELL / 2 + 2} y={py(r) - CELL / 2 + 2} width={CELL - 4} height={CELL - 4} rx={6} fill={GREEN} opacity={0}>
            <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </rect>
        );
      })}
      {/* the explored region stays softly lit after its pulse — layered echo */}
      {AS.order.map((kk, i) => {
        const [c, r] = kk.split(",").map(Number);
        const arrive = expFrac(i);
        const hold = pulseAnim(arrive, 0.02, Math.max(0.02, 0.62 - arrive), 0.22);
        return (
          <rect key={`h${kk}`} x={px(c) - CELL / 2 + 2} y={py(r) - CELL / 2 + 2} width={CELL - 4} height={CELL - 4} rx={6} fill={GREEN} opacity={0}>
            <animate attributeName="opacity" values={hold.values} keyTimes={hold.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </rect>
        );
      })}

      {/* the heuristic beacon */}
      <line x1={px(START.c)} y1={py(START.r)} x2={px(GOAL.c)} y2={py(GOAL.r)} stroke={AMBER} strokeWidth={1.2} strokeDasharray="4 6" opacity={0.55} />
      <ALbl x={60} y={244} size={12} fill={AMBER}>
        f = g + h
      </ALbl>

      {/* start + goal */}
      <circle cx={px(START.c)} cy={py(START.r)} r={6.5} fill={CYAN} stroke="var(--card)" strokeWidth={1.6} />
      <circle cx={px(GOAL.c)} cy={py(GOAL.r)} r={7} fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="2.5 2.5" />
      <circle cx={px(GOAL.c)} cy={py(GOAL.r)} r={3} fill={GREEN} />

      {/* the final path — dots light in sequence after the wavefront */}
      {AS.path.map((kk, i) => {
        const [c, r] = kk.split(",").map(Number);
        const p = pulseAnim(pathFrac(i), 0.02, Math.max(0.05, 0.92 - pathFrac(i)), 1);
        return (
          <circle key={`p${kk}`} cx={px(c)} cy={py(r)} r={4.6} fill={VIOLET} opacity={0}>
            <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        );
      })}

      <ALbl x={300} y={244} size={12} fill={VIOLET}>
        {L.thePathLights}
      </ALbl>
    </Amb>
  );
}

export const RB_COGNITION_LOOP_LABELS = {
  ar: "جبهة A* تتوسع خلية خلية بتوجيه دالة التقدير، وحين تبلغ الهدف يضيء المسار النهائي قطعة قطعة",
  en: "The A* wavefront expands cell by cell, guided by the heuristic; when it reaches the goal the final path lights up in sequence",
};
