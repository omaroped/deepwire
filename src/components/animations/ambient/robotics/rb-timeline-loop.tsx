"use client";

/* ============================================================
   M49 — rb-timeline ambient loop (480×270, pure SMIL, 12s)
   The timeline sweep: a cursor dot travels the 1961→now axis
   at constant speed; each milestone dot (1961 Unimate, 1978
   SCARA, 1999 AIBO, 2002 Roomba, now humanoids) pulses exactly
   when the cursor reaches it — pulse phases computed from the
   exact x-fraction of each milestone, not eyeballed.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim, cl01 } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;
const X1 = 60;
const X2 = 420;
const Y = 168;

const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const ACC = "var(--mod-robotics)";

const MILESTONES = [
  { x: 74, year: "1961" },
  { x: 156, year: "1978" },
  { x: 238, year: "1999" },
  { x: 306, year: "2002" },
  { x: 406, year: "now" },
];

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  now: string;
  now2: string;
  sixDecadesOne: string;
};

export const RB_TIMELINE_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    now: "اليوم",
    now2: "اليوم",
    sixDecadesOne: "ستة عقود في خط واحد",
  },
  en: {
    now: "now",
    now2: "now",
    sixDecadesOne: "six decades, one line",
  },
};

export function RbTimelineLoop({ lang }: AmbientSceneProps) {
  const L = RB_TIMELINE_LOOP_TEXTS[lang ?? "ar"];
  /* cursor travels [CURSOR_X1, CURSOR_X2] over keyTimes 0→0.94 —
     pulse phase for a milestone at x is the exact keyTime at which
     the cursor reaches it: τ = 0.94 · (x − CURSOR_X1) / span */
  const CURSOR_X1 = X1 - 14;
  const CURSOR_X2 = X2 + 4;
  const SPAN = CURSOR_X2 - CURSOR_X1;
  const arriveAt = (x: number) => cl01(0.94 * ((x - CURSOR_X1) / SPAN));
  return (
    <Amb title="A cursor sweeps sixty years of robot history, lighting each milestone as it passes">
      {/* the axis */}
      <line x1={X1} y1={Y} x2={X2} y2={Y} stroke="var(--ink-3)" strokeWidth={1.8} />
      <path d={`M ${X2 + 10} ${Y} L ${X2 - 2} ${Y - 5} L ${X2 - 2} ${Y + 5} Z`} fill="var(--ink-2)" />
      <ALbl x={54} y={Y + 26} size={12} fill="var(--ink-2)">
        1961
      </ALbl>
      <ALbl x={428} y={Y + 26} size={12} fill="var(--ink-2)">
        {L.now}
      </ALbl>

      {MILESTONES.map((m, i) => {
        const p = pulseAnim(arriveAt(m.x), 0.02, 0.06, 1);
        const big = i === MILESTONES.length - 1;
        return (
          <g key={m.year}>
            {/* milestone tick + year label above */}
            <line x1={m.x} y1={Y - 6} x2={m.x} y2={Y + 6} stroke="var(--ink-3)" strokeWidth={1.6} />
            <ALbl x={m.x} y={Y - 22} size={big ? 11 : 10} fill={big ? GREEN : "var(--ink-2)"}>
              {m.year === "now" ? L.now2 : m.year}
            </ALbl>
            {/* the milestone ring on the axis */}
            <circle cx={m.x} cy={Y} r={big ? 7 : 5.5} fill="none" stroke={big ? GREEN : ACC} strokeWidth={1.6} />
            <circle cx={m.x} cy={Y} r={big ? 4.2 : 3.2} fill={big ? GREEN : ACC}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
            {/* halo ring burst at arrival — values aligned to p.keyTimes */}
            <circle cx={m.x} cy={Y} r={5} fill="none" stroke={big ? GREEN : ACC} strokeWidth={1.2} opacity={0}>
              <animate
                attributeName="r"
                values={p.keyTimes.split(";").map((t) => (Number(t) < arriveAt(m.x) ? 5 : Number(t) < arriveAt(m.x) + 0.02 ? 6 : 16)).join(";")}
                keyTimes={p.keyTimes}
                dur={`${DUR}s`}
                repeatCount="indefinite"
              />
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}

      {/* the sweeping cursor — constant speed, then snap back */}
      <g>
        <circle cx={0} cy={0} r={4} fill={AMBER}>
          <animateMotion
            dur={`${DUR}s`}
            repeatCount="indefinite"
            path={`M ${X1 - 14} ${Y} L ${X2 + 4} ${Y}`}
            keyPoints="0;1;1"
            keyTimes="0;0.94;1"
            calcMode="linear"
          />
        </circle>
        {/* scan line under the cursor */}
        <line x1={0} y1={-14} x2={0} y2={14} stroke={AMBER} strokeWidth={1.2} opacity={0.5}>
          <animateMotion
            dur={`${DUR}s`}
            repeatCount="indefinite"
            path={`M ${X1 - 14} ${Y} L ${X2 + 4} ${Y}`}
            keyPoints="0;1;1"
            keyTimes="0;0.94;1"
            calcMode="linear"
          />
        </line>
      </g>

      {/* era glyphs beneath the axis */}
      <g stroke={ACC} strokeWidth={1.4} fill="none" opacity={0.8}>
        {/* 1961: heavy arm */}
        <g transform="translate(74 214)">
          <rect x={-10} y={6} width={20} height={4} rx={2} />
          <path d="M 0 6 L -7 -6 M -7 -6 L 6 -8" />
          <path d="M 6 -8 L 10 -4" />
        </g>
        {/* 1978: SCARA column */}
        <g transform="translate(156 214)">
          <rect x={-8} y={6} width={16} height={4} rx={2} />
          <line x1={-3} y1={6} x2={-3} y2={-6} />
          <line x1={-3} y1={-5} x2={8} y2={-7} />
          <line x1={8} y1={-7} x2={8} y2={0} />
        </g>
        {/* 1999: the AIBO */}
        <g transform="translate(238 214)">
          <rect x={-9} y={-4} width={14} height={7} rx={3} />
          <rect x={4} y={-9} width={7} height={6} rx={2} />
          <line x1={-9} y1={-2} x2={-14} y2={-7} />
          <line x1={-6} y1={3} x2={-6} y2={8} />
          <line x1={3} y1={3} x2={3} y2={8} />
        </g>
        {/* 2002: the Roomba disc */}
        <g transform="translate(306 210)">
          <circle r={8} />
          <circle r={3.4} />
        </g>
        {/* now: the humanoid */}
        <g transform="translate(406 208)">
          <circle cx={0} cy={-11} r={3.2} />
          <line x1={0} y1={-8} x2={0} y2={2} />
          <line x1={0} y1={-5} x2={-5} y2={0} />
          <line x1={0} y1={-5} x2={5} y2={-2} />
          <line x1={0} y1={2} x2={-4} y2={10} />
          <line x1={0} y1={2} x2={4} y2={10} />
        </g>
      </g>

      <ALbl x={240} y={250} size={12} fill="var(--ink-2)">
        {L.sixDecadesOne}
      </ALbl>
    </Amb>
  );
}

export const RB_TIMELINE_LOOP_LABELS = {
  ar: "مؤشر يجتاح خط ستة عقود فيضيء كل محطة في موعدها: 1961 ثم 1978 ثم 1999 ثم 2002 ثم اليوم",
  en: "A cursor sweeps the six-decade line, lighting each milestone exactly on arrival: 1961, 1978, 1999, 2002, today",
};
