"use client";

/* ============================================================
   M61 — py-variables ambient loop (480×270, pure SMIL, 10s)
   Named boxes whose values are created, swapped and replaced:
   x=5 → x=7 (old value drifts away) → a=b binding arrows.

   M15 audit law: no two visible texts may ever share space —
   the value swap is DISCRETE (5 fully gone before 7 appears;
   7 fully gone before 5 returns at cycle restart) and the old
   value drifts diagonally up-right, clearing the "x" name tag
   column before it crosses the label band.
   ============================================================ */

import React from "react";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 10;

export function PyVariablesLoop(_: AmbientSceneProps) {
  return (
    <Amb title="قيم تُنشأ وتُستبدل داخل صناديق متغيرات مسماة">
      {/* box x */}
      <g>
        <rect x={90} y={92} width={110} height={64} rx={12} fill="var(--card)" stroke="var(--mod-python)" strokeWidth={1.8} />
        <ALbl x={145} y={78} size={15} fill="var(--mod-python-text)" weight={700}>
          x
        </ALbl>
        {/* value phases: 5 → 7 (discrete swap, never co-visible) */}
        <ALbl x={145} y={126} size={20} fill="var(--net-amber)" weight={700}>
          5
          <animate attributeName="opacity" values="1;1;0;0;1;1" keyTimes="0;0.42;0.43;0.90;0.92;1" dur={`${DUR}s`} repeatCount="indefinite" />
        </ALbl>
        <ALbl x={145} y={126} size={20} fill="var(--net-green)" weight={700}>
          7
          <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.50;0.52;0.88;0.90;1" dur={`${DUR}s`} repeatCount="indefinite" />
        </ALbl>
      </g>
      {/* the replaced value drifting diagonally away (clears the x label band) */}
      <ALbl x={145} y={126} size={20} fill="var(--ink-2)">
        5
        <animate
          attributeName="x"
          values="145;145;200;200"
          keyTimes="0;0.43;0.58;1"
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <animate
          attributeName="y"
          values="126;126;60;60"
          keyTimes="0;0.43;0.58;1"
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0;0;0.8;0.8;0;0"
          keyTimes="0;0.43;0.46;0.54;0.62;1"
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
      </ALbl>

      {/* assignment arrow */}
      <Timed start={0.05} end={0.4} dur={DUR}>
        <path d="M 60 180 L 130 160" stroke="var(--mod-python)" strokeWidth={1.6} strokeDasharray="4 4" />
        <ALbl x={64} y={196} size={13} fill="var(--mod-python-text)">
          x = 5
        </ALbl>
      </Timed>
      <Timed start={0.4} end={0.78} dur={DUR}>
        <ALbl x={230} y={196} size={13} fill="var(--net-green)">
          x = 7
        </ALbl>
      </Timed>

      {/* box y (phase 2: binding) */}
      <Timed start={0.55} end={1} dur={DUR}>
        <rect x={300} y={92} width={110} height={64} rx={12} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.8} />
        <ALbl x={355} y={78} size={15} fill="var(--net-violet)" weight={700}>
          y
        </ALbl>
        <ALbl x={355} y={126} size={20} fill="var(--net-amber)" weight={700}>
          7
        </ALbl>
        {/* binding arrow: y = x */}
        <path d="M 200 124 C 240 124 260 124 300 124" stroke="var(--net-violet)" strokeWidth={1.6} strokeDasharray="4 4">
          <animate attributeName="stroke-dashoffset" values="0;-16" dur={`${DUR}s`} repeatCount="indefinite" />
        </path>
        <ALbl x={250} y={108} size={13} fill="var(--net-violet)">
          y = x
        </ALbl>
      </Timed>
    </Amb>
  );
}

export const PY_VARIABLES_LOOP_LABELS = {
  ar: "قيمة تُسند إلى الصندوق x ثم تُستبدل، ثم يرتبط الاسم y بالقيمة نفسها",
  en: "A value assigned to box x, replaced, then the name y bound to the same value",
};
