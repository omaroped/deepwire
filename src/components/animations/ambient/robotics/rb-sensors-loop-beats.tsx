"use client";

/* split from rb-sensors-loop.tsx (file-size ratchet) — verbatim move, no behavior change */

import { ALbl, Timed } from "../shared";
import { CAPS, DOTS, DUR, TRUE_LINE } from "./rb-sensors-loop-samples";
import { ACC, GREEN, VIOLET } from "./rb-sensors-loop-rover";
import { RB_SENSORS_LOOP_TEXTS } from "./rb-sensors-loop-texts";

/* one caption colour per beat: approach · read · restart */
export const CAPTION_COLORS = [ACC, VIOLET, GREEN];

export function NoiseTruth() {
  return (
    <>
      {/* the true-distance line (beat 2): the 0.40 m gap the dots
          cluster around — gated 0 at both wrap ends (L4) */}
      <line
        data-motion-map="true-line:noise-scatter"
        x1={TRUE_LINE.x}
        y1={TRUE_LINE.y1}
        x2={TRUE_LINE.x}
        y2={TRUE_LINE.y2}
        stroke={VIOLET}
        strokeWidth={1.6}
        strokeDasharray="3 4"
        opacity={0}
      >
        <animate attributeName="opacity" values={TRUE_LINE.win.values} keyTimes={TRUE_LINE.win.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
      </line>

      {/* the 8 noise dots: each x IS its seeded sample (the honest
          few-pixel σ), popping one by one ≈ 0.3 s apart (L4: every
          window rests at 0 on both wrap ends) */}
      {DOTS.map((d, i) => (
        <circle
          key={`dot${i}`}
          data-motion-map="dot:noise-scatter"
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={VIOLET}
          opacity={0}
        >
          <animate attributeName="opacity" values={d.fade.values} keyTimes={d.fade.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        </circle>
      ))}
    </>
  );
}

export function Captions({ fs, lang }: { fs: (u: number) => number; lang: "ar" | "en" }) {
  /* L6 (Director 14:05): lang is REQUIRED — no silent "ar" fallback. */
  const L = RB_SENSORS_LOOP_TEXTS[lang];
  return (
    <>
      {/* one caption per beat, ONE centred lane (L3: every window
          ≥ 2.5 s full contrast after the 3 % fades; x 240, y 15 —
          the lane the fill-law arithmetic cleared above the
          corridor box) */}
      {CAPS.map(([s, e], i) => (
        <Timed key={`cap${i}`} start={s} end={e} dur={DUR}>
          <ALbl x={240} y={15} size={fs(12)} fill={CAPTION_COLORS[i]}>
            {i === 0 ? L.capApproach : i === 1 ? L.capRead : L.capBack}
          </ALbl>
        </Timed>
      ))}
    </>
  );
}
