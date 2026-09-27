"use client";

/* ============================================================
   M63 — py-operators ambient loop (480×270, pure SMIL, 12s)
   The operator machine: two operand discs roll in from the
   left, the gate's gear turns, and the result chip pops out
   right. Three rounds cycle: +, *, and // — each with its
   exact operands and results (7+2=9, 7*2=14, 7//2=3). The
   gear rotates continuously while a round is active.
   ============================================================ */

import React from "react";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
/** discrete hold: fully visible exactly inside [at, until] */
function holdAnim(at: number, until: number): { values: string; keyTimes: string } {
  const a = Math.max(0, at);
  const u = Math.max(a + 0.04, until);
  const kts = sanitizeKeyTimes([0, a, Math.min(a + 0.02, u), Math.max(u - 0.02, a + 0.02), u, 1]);
  const vals = kts.map((t) => (t <= a || t >= u ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

import type { AmbientSceneProps } from "../../registry";

const DUR = 12;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

const ROUNDS = [
  { op: "+", a: "7", b: "2", res: "9", c: GREEN },
  { op: "*", a: "7", b: "2", res: "14", c: VIOLET },
  { op: "//", a: "7", b: "2", res: "3", c: AMBER },
];

const GATE = { x: 240, y: 140 };

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  theMachine: string;
  operands: string;
  results: string;
};

export const PY_OPERATORS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    theMachine: "الآلة",
    operands: "المعاملات",
    results: "النتائج",
  },
  en: {
    theMachine: "the machine",
    operands: "operands",
    results: "results",
  },
};

export function PyOperatorsLoop({ lang }: AmbientSceneProps) {
  const L = PY_OPERATORS_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title="The operator machine: operands roll in, the gear turns, results pop out">
      {/* the machine body */}
      <path
        d={`M ${GATE.x - 96} ${GATE.y - 40} L ${GATE.x - 46} ${GATE.y - 40} Q ${GATE.x + 38} ${GATE.y - 40} ${GATE.x + 38} ${GATE.y} Q ${GATE.x + 38} ${GATE.y + 40} ${GATE.x - 46} ${GATE.y + 40} L ${GATE.x - 96} ${GATE.y + 40} Z`}
        fill="var(--card)"
        stroke="var(--ink-3)"
        strokeWidth={1.8}
      />
      {/* the rotating gear inside */}
      <g>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line
            key={a}
            x1={GATE.x - 26 + Math.cos((a * Math.PI) / 180) * 12}
            y1={GATE.y + Math.sin((a * Math.PI) / 180) * 12}
            x2={GATE.x - 26 + Math.cos((a * Math.PI) / 180) * 20}
            y2={GATE.y + Math.sin((a * Math.PI) / 180) * 20}
            stroke="var(--ink-3)"
            strokeWidth={2}
            strokeLinecap="round"
          />
        ))}
        <circle cx={GATE.x - 26} cy={GATE.y} r={11} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <animateTransform attributeName="transform" type="rotate" from={`0 ${GATE.x - 26} ${GATE.y}`} to={`360 ${GATE.x - 26} ${GATE.y}`} dur="2.4s" repeatCount="indefinite" />
      </g>
      <ALbl x={GATE.x + 12} y={GATE.y + 60} size={12} fill="var(--ink-2)">
        {L.theMachine}
      </ALbl>

      {ROUNDS.map((r, i) => {
        /* each round occupies its third: operands in, result out */
        const t0 = 0.05 + i * 0.32;
        const t1 = t0 + 0.28;
        const vis = holdAnim(t0, t1);
        return (
          <g key={r.op}>
            {/* the operator badge on the gate — flashes during its round */}
            <g opacity={0}>
              <animate attributeName="opacity" values={vis.values} keyTimes={vis.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <rect x={GATE.x - 12} y={GATE.y - 14} width={44} height={28} rx={8} fill={r.c} />
              <ALbl x={GATE.x + 10} y={GATE.y + 1} size={14} fill="var(--card)">
                {r.op}
              </ALbl>
            </g>

            {/* operand A rolls in */}
            <g opacity={0}>
              <animate attributeName="opacity" values={vis.values} keyTimes={vis.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <circle cx={0} cy={0} r={13} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
              <ALbl x={0} y={1} size={12} fill={CYAN}>
                {r.a}
              </ALbl>
              <animateMotion
                dur={`${DUR}s`}
                repeatCount="indefinite"
                path={`M 60 ${GATE.y - 22} L ${GATE.x - 100} ${GATE.y - 22}`}
                calcMode="linear"
                keyPoints={`0;0;1;1`}
                keyTimes={`0;${t0.toFixed(4)};${(t0 + 0.1).toFixed(4)};1`}
              />
            </g>
            {/* operand B rolls in */}
            <g opacity={0}>
              <animate attributeName="opacity" values={vis.values} keyTimes={vis.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <circle cx={0} cy={0} r={13} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
              <ALbl x={0} y={1} size={12} fill={CYAN}>
                {r.b}
              </ALbl>
              <animateMotion
                dur={`${DUR}s`}
                repeatCount="indefinite"
                path={`M 60 ${GATE.y + 22} L ${GATE.x - 100} ${GATE.y + 22}`}
                calcMode="linear"
                keyPoints={`0;0;1;1`}
                keyTimes={`0;${(t0 + 0.02).toFixed(4)};${(t0 + 0.12).toFixed(4)};1`}
              />
            </g>

            {/* the result chip pops out */}
            <g opacity={0}>
              <animate attributeName="opacity" values={vis.values} keyTimes={vis.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <rect x={-26} y={-16} width={52} height={32} rx={9} fill="var(--card)" stroke={r.c} strokeWidth={2} />
              <ALbl x={0} y={1} size={14} fill={r.c}>
                {r.res}
              </ALbl>
              <animateMotion
                dur={`${DUR}s`}
                repeatCount="indefinite"
                path={`M ${GATE.x + 44} ${GATE.y} L 430 ${GATE.y}`}
                calcMode="linear"
                keyPoints={`0;0;1;1`}
                keyTimes={`0;${(t0 + 0.14).toFixed(4)};${(t0 + 0.26).toFixed(4)};1`}
              />
            </g>
          </g>
        );
      })}

      <ALbl x={90} y={70} size={12} fill="var(--ink-2)">
        {L.operands}
      </ALbl>
      <ALbl x={410} y={100} size={12} fill="var(--ink-2)">
        {L.results}
      </ALbl>
      <ALbl x={240} y={244} size={12} fill="var(--ink-2)">
        7 + 2 = 9 · 7 * 2 = 14 · 7 // 2 = 3
      </ALbl>
    </Amb>
  );
}

export const PY_OPERATORS_LOOP_LABELS = {
  ar: "آلة العمليات: معاملان يتدحرجان إليها والتروس تدور فتُقذف النتيجة — جمع فضرب فضلقة صحيحة",
  en: "The operator machine: two operands roll in, the gear turns, the result pops out — plus, times, floor-divide",
};
