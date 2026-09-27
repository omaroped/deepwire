"use client";

/* ============================================================
   M73 — py-files ambient loop (480×270, pure SMIL, 10s)
   The cursor reader: a file's three lines sit on a tape; a
   read head slides across them top-to-bottom, the current
   line highlighted, and what it has consumed so far appears
   in the output panel below (one line per line read). At the
   end the tape scrolls (seek(0)) and the reading restarts.
   ============================================================ */

import React from "react";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 10;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const ACC = "var(--mod-python)";

const LINES = ["السطر الأول", "السطر الثاني", "السطر الثالث"];
const TY = 120;
const LH = 30;

function holdAnim(at: number, until: number): { values: string; keyTimes: string } {
  const a = Math.max(0, at);
  const u = Math.max(a + 0.04, until);
  const kts = sanitizeKeyTimes([0, a, Math.min(a + 0.02, u), Math.max(u - 0.02, a + 0.02), u, 1]);
  const vals = kts.map((t) => (t <= a || t >= u ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  out: string;
};

export const PY_FILES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    out: "الخرج:",
  },
  en: {
    out: "out:",
  },
};

export function PyFilesLoop({ lang }: AmbientSceneProps) {
  const L = PY_FILES_LOOP_TEXTS[lang ?? "ar"];
  /* each line i is read during its third: [0.08+i*0.28, 0.34+i*0.28] */
  return (
    <Amb title="The read head sliding line by line, the consumed text appearing below, then the tape rewinds">
      {/* the file tape */}
      <rect x={70} y={TY - 26} width={340} height={LINES.length * LH + 20} rx={12} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
      <ALbl x={100} y={TY - 12} size={12} fill="var(--ink-2)">
        data.txt
      </ALbl>
      {LINES.map((ln, i) => {
        const active = holdAnim(0.08 + i * 0.28, 0.34 + i * 0.28);
        return (
          <g key={ln}>
            {/* the line slot */}
            <rect x={86} y={TY + i * LH} width={308} height={LH - 6} rx={6} fill="var(--panel)" />
            <ALbl x={240} y={TY + i * LH + 12} size={12} fill="var(--ink-2)">
              {ln}
            </ALbl>
            {/* active highlight */}
            <g opacity={0}>
              <animate attributeName="opacity" values={active.values} keyTimes={active.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <rect x={86} y={TY + i * LH} width={308} height={LH - 6} rx={6} fill={AMBER} opacity={0.18} />
            </g>
          </g>
        );
      })}

      {/* the read head — slides down line by line */}
      <g>
        <rect x={-12} y={-13} width={24} height={26} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        {/* the head's eye */}
        <circle cx={0} cy={0} r={4} fill={ACC} />
        <animateMotion
          dur={`${DUR}s`}
          repeatCount="indefinite"
          path={`M 60 ${TY + 12} L 60 ${TY + LINES.length * LH - 8}`}
          calcMode="linear"
          keyPoints={`0;0;0.33;0.33;0.66;0.66;1`}
          keyTimes={`0;0.08;0.34;0.42;0.68;0.9;1`}
        />
      </g>

      {/* the output console — lines accumulate as consumed */}
      <rect x={70} y={228} width={340} height={34} rx={8} fill="none" stroke="var(--hairline)" strokeWidth={1.2} />
      <ALbl x={90} y={246} size={12} fill="var(--ink-2)">
        {L.out}
      </ALbl>
      {LINES.map((_, i) => {
        const h = holdAnim(0.34 + i * 0.28, 1);
        return (
          <g key={`o${i}`} opacity={0}>
            <animate attributeName="opacity" values={h.values} keyTimes={h.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <ALbl x={170 + i * 84} y={246} size={12} fill={GREEN}>
              {`line ${i + 1} ✓`}
            </ALbl>
          </g>
        );
      })}

      {/* the rewind flash at cycle end */}
      <g opacity={0}>
        <animate attributeName="opacity" values={holdAnim(0.96, 1).values} keyTimes={holdAnim(0.96, 1).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={240} y={216} size={12} fill={CYAN}>
          f.seek(0) — rewind
        </ALbl>
      </g>
    </Amb>
  );
}

export const PY_FILES_LOOP_LABELS = {
  ar: "رأس القراءة ينزلق سطرًا سطرًا والنص المستهلك يظهر في الأسفل — وفي نهاية الشريط يرجع إلى البداية",
  en: "The read head slides line by line, consumed text appearing below — and at the tape's end it rewinds to the start",
};
