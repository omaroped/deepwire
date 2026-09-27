"use client";

/* ============================================================
   M57 — rb-distributed ambient loop (480×270, pure SMIL, 12s)
   The gossip spread: five robots on a graph; one lights up with
   news, then message dots hop along edges lighting each robot
   in BFS-ring order (phases computed from exact hop counts).
   When all know, the whole ring flashes — then the cycle resets
   with a NEW source robot.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim, cl01, sanitizeKeyTimes } from "../shared";

/** once a robot knows the news, it keeps glowing (discrete hold) */
function holdAnim(at: number): { values: string; keyTimes: string } {
  const a = cl01(at);
  const kts = sanitizeKeyTimes([0, a, Math.min(a + 0.02, 1), 1]);
  const vals = kts.map((t) => (t <= a ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-robotics)";

/* graph: 5 robots — edges as pairs of indexes */
const N = [
  { x: 100, y: 90 },
  { x: 340, y: 70 },
  { x: 220, y: 160 },
  { x: 90, y: 216 },
  { x: 350, y: 214 },
];
const E: Array<[number, number]> = [
  [0, 2],
  [1, 2],
  [2, 3],
  [2, 4],
  [3, 4],
];

/* BFS ring depths from source 0 (integer graph math) */
function bfsRings(src: number): number[] {
  const depth = Array(N.length).fill(-1);
  depth[src] = 0;
  const q = [src];
  while (q.length) {
    const cur = q.shift()!;
    for (const [a, b] of E) {
      const nb = a === cur ? b : b === cur ? a : -1;
      if (nb >= 0 && depth[nb] === -1) {
        depth[nb] = depth[cur] + 1;
        q.push(nb);
      }
    }
  }
  return depth;
}
const RINGS = bfsRings(0);
const maxRing = Math.max(...RINGS);

/* each robot lights at a phase based on its ring depth */
const lightPhase = (i: number) => cl01(0.08 + (RINGS[i] / (maxRing + 1)) * 0.5);

/* hop edges: a message dot travels each edge when its far end lights */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  news: string;
  gossipEveryoneEventually: string;
};

export const RB_DISTRIBUTED_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    news: "خبر",
    gossipEveryoneEventually: "الهمس: الجميع يعرف في النهاية",
  },
  en: {
    news: "news",
    gossipEveryoneEventually: "gossip: everyone eventually knows",
  },
};

export function RbDistributedLoop({ lang }: AmbientSceneProps) {
  const L = RB_DISTRIBUTED_LOOP_TEXTS[lang ?? "ar"];
  /* full-consensus flash near the end */
  const allFlash = pulseAnim(0.86, 0.02, 0.08, 1);
  return (
    <Amb title="Gossip spreading through a robot team: the news hops neighbor to neighbor until everyone knows">
      {/* edges */}
      {E.map(([a, b], i) => (
        <line key={i} x1={N[a].x} y1={N[a].y} x2={N[b].x} y2={N[b].y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.45} />
      ))}

      {/* hop messages — dot per edge, timed by the far node's light phase */}
      {E.map(([a, b], i) => {
        /* the message crosses while the far node is becoming lit */
        const far = RINGS[a] > RINGS[b] ? a : b;
        const near = far === a ? b : a;
        const t0 = lightPhase(near) + 0.02;
        const t1 = lightPhase(far);
        const s0 = Math.min(t0, t1 - 0.01);
        return (
          <circle key={`m${i}`} r={3.4} fill={VIOLET} opacity={0}>
            <animate attributeName="opacity" values={`0;1;1;0;0`} keyTimes={`0;${s0.toFixed(4)};${t1.toFixed(4)};${Math.min(0.99, t1 + 0.03).toFixed(4)};1`} dur={`${DUR}s`} repeatCount="indefinite" />
            <animateMotion
              dur={`${DUR}s`}
              repeatCount="indefinite"
              path={`M ${N[near].x} ${N[near].y} L ${N[far].x} ${N[far].y}`}
              calcMode="linear"
              keyPoints={`0;0;1;1`}
              keyTimes={`0;${s0.toFixed(4)};${t1.toFixed(4)};1`}
            />
          </circle>
        );
      })}

      {/* robots — each lights at its ring's phase and STAYS lit (gossip is monotonic) */}
      {N.map((n, i) => {
        const p = holdAnim(lightPhase(i) - 0.02);
        const isSrc = i === 0;
        return (
          <g key={i}>
            <rect x={n.x - 9} y={n.y - 7} width={18} height={14} rx={4} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
            <circle cx={n.x - 3.5} cy={n.y} r={1.4} fill={CYAN} />
            <circle cx={n.x + 3.5} cy={n.y} r={1.4} fill={CYAN} />
            {/* the knowing glow */}
            <circle cx={n.x} cy={n.y} r={13} fill="none" stroke={GREEN} strokeWidth={1.4} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
            {/* the source badge */}
            {isSrc ? <ALbl x={n.x} y={n.y - 22} size={12} fill={VIOLET}>{L.news}</ALbl> : null}
          </g>
        );
      })}

      {/* consensus flash — r follows opacity: expands with the rise
          (85→105) and CONTRACTS with the decay so the ring is never
          visible outside bounds (full-period audit caught r=150 at
          half-fade poking 28px past the floor at t=11.5s) */}
      <circle cx={220} cy={150} r={120} fill="none" stroke={GREEN} strokeWidth={1.6} opacity={0}>
        <animate attributeName="opacity" values={allFlash.values} keyTimes={allFlash.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <animate
          attributeName="r"
          values={allFlash.values.split(";").map((v) => (Number(v) > 0.5 ? 105 : 85)).join(";")}
          keyTimes={allFlash.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
      </circle>

      <ALbl x={220} y={256} size={12} fill="var(--ink-2)">
        {L.gossipEveryoneEventually}
      </ALbl>
    </Amb>
  );
}

export const RB_DISTRIBUTED_LOOP_LABELS = {
  ar: "خبر ينتقل قفزة جارٍ بعد جار حتى تعرفه المجموعة كلها — ثم ومضة إجماع وتبدأ الدورة من جديد",
  en: "News hops neighbor to neighbor until the whole team knows it — a consensus flash, and the cycle begins anew",
};
