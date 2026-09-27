"use client";

/* ============================================================
   M46 — rb-origins ambient loop (480×270, pure SMIL, 12s)
   A timeline ribbon where the milestone dots light in sequence:
   1920 (the word) → 1942 (the laws) → 1956 (AI) → 1961 (Unimate).
   ============================================================ */

import React from "react";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

const MILESTONES = [
  { x: 90, year: "1920" },
  { x: 210, year: "1942" },
  { x: 330, year: "1956" },
  { x: 420, year: "1961" },
];

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  today: string;
};

export const RB_ORIGINS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    today: "اليوم",
  },
  en: {
    today: "today",
  },
};

export function RbOriginsLoop({ lang }: AmbientSceneProps) {
  const L = RB_ORIGINS_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title="خط زمني يضيء محطات تاريخ الروبوتات">
      {/* the ribbon */}
      <line x1={60} y1={170} x2={450} y2={170} stroke="var(--ink-3)" strokeWidth={1.8} />
      {/* milestones light up in sequence */}
      {MILESTONES.map((m, i) => (
        <g key={m.year}>
          <circle cx={m.x} cy={170} r={7} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={2}>
            <animate
              attributeName="fill"
              values={`var(--card);var(--card);var(--mod-robotics);var(--card);var(--card)`}
              keyTimes={`0;${i * 0.22};${i * 0.22 + 0.08};${i * 0.22 + 0.18};1`}
              dur={`${DUR}s`}
              repeatCount="indefinite"
            />
          </circle>
          <ALbl x={m.x} y={140} size={14} fill="var(--ink-2)">
            {m.year}
          </ALbl>
          {/* pulse ring on the active milestone */}
          <circle cx={m.x} cy={170} r={7} fill="none" stroke="var(--mod-robotics)" strokeWidth={1.4}>
            <animate
              attributeName="r"
              values={`7;7;22;7;7`}
              keyTimes={`0;${i * 0.22};${i * 0.22 + 0.1};${i * 0.22 + 0.18};1`}
              dur={`${DUR}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values={`0;0;0.7;0;0`}
              keyTimes={`0;${i * 0.22};${i * 0.22 + 0.06};${i * 0.22 + 0.18};1`}
              dur={`${DUR}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}
      {/* the traveling "present" marker */}
      <circle cx={60} cy={170} r={4.5} fill="var(--accent)">
        <animate attributeName="cx" values="60;450;450;60" keyTimes="0;0.86;0.9;1" dur={`${DUR}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.86;0.9;0.98;1" dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>
      {/* today marker */}
      <Timed start={0.88} end={0.97} dur={DUR}>
        <ALbl x={436} y={112} size={13} fill="var(--accent)">
          {L.today}
        </ALbl>
      </Timed>
    </Amb>
  );
}

export const RB_ORIGINS_LOOP_LABELS = {
  ar: "شريط زمني يضيء محطات 1920 و 1942 و 1956 و 1961 تباعًا حتى اليوم",
  en: "A timeline lighting the 1920, 1942, 1956 and 1961 milestones in sequence",
};
