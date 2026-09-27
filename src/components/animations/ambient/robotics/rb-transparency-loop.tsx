"use client";

/* ============================================================
   M58 — rb-transparency ambient loop (480×270, pure SMIL, 10s)
   The veil: two identical call boxes above, one local one
   remote — identical to the eye. Beneath the veil line, the
   remote call's bytes cross a channel: dots hop left→right
   smoothly for the first half of the cycle (the promise
   working), then the channel stutters — dots slow, one drops
   (opacity dies mid-crossing), and a warning light pulses.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 10;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

const VEIL_Y = 140;

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  theSameShape: string;
  theChannel: string;
  fast: string;
  stalling: string;
};

export const RB_TRANSPARENCY_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    theSameShape: "الشكل نفسه",
    theChannel: "القناة",
    fast: "سريع",
    stalling: "يتعثر",
  },
  en: {
    theSameShape: "the same shape",
    theChannel: "the channel",
    fast: "fast",
    stalling: "stalling",
  },
};

export function RbTransparencyLoop({ lang }: AmbientSceneProps) {
  const L = RB_TRANSPARENCY_LOOP_TEXTS[lang ?? "ar"];
  /* healthy window [0.05, 0.45]; stutter window [0.5, 0.85] */
  const okPulse = pulseAnim(0.05, 0.03, 0.37, 1);
  const warnPulse = pulseAnim(0.5, 0.03, 0.33, 1);
  return (
    <Amb title="Two identical calls above the veil; below it, the remote one's bytes cross a channel that stutters">
      {/* the two call boxes — visually identical */}
      {[{ x: 140, c: CYAN }, { x: 340, c: VIOLET }].map((b, i) => (
        <g key={i}>
          <rect x={b.x - 70} y={44} width={140} height={44} rx={10} fill="var(--card)" stroke={b.c} strokeWidth={1.8} />
          <ALbl x={b.x} y={60} size={12} fill="var(--ink-2)">
            {i === 0 ? "local" : "remote?"}
          </ALbl>
          <ALbl x={b.x} y={76} size={11} fill="var(--stage-ink)">
            read("/x")
          </ALbl>
        </g>
      ))}
      <ALbl x={240} y={116} size={12} fill="var(--ink-2)">
        {L.theSameShape}
      </ALbl>

      {/* the veil */}
      <line x1={40} y1={VEIL_Y} x2={440} y2={VEIL_Y} stroke="var(--mod-robotics)" strokeWidth={1.6} strokeDasharray="7 6" opacity={0.7} />

      {/* beneath: only the remote call has a channel */}
      <line x1={270} y1={VEIL_Y} x2={270} y2={180} stroke={VIOLET} strokeWidth={1.4} strokeDasharray="3 4" opacity={0.6} />
      <rect x={110} y={180} width={260} height={40} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
      <ALbl x={240} y={200} size={12} fill="var(--ink-2)">
        {L.theChannel}
      </ALbl>

      {/* healthy byte dots — cross briskly in the OK window */}
      {[0, 1, 2].map((i) => (
        <circle key={`ok${i}`} r={3.4} fill={GREEN} opacity={0}>
          <animate attributeName="opacity" values={okPulse.values} keyTimes={okPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          <animateMotion
            dur={`${DUR}s`}
            repeatCount="indefinite"
            path="M 120 200 L 360 200"
            calcMode="linear"
            keyPoints={`0;0;1;1`}
            keyTimes={`0;${(0.05 + i * 0.11).toFixed(4)};${(0.05 + i * 0.11 + 0.12).toFixed(4)};1`}
          />
        </circle>
      ))}

      {/* stuttering bytes — slow crawl, one dies mid-channel */}
      {[0, 1].map((i) => (
        <circle key={`st${i}`} r={3.4} fill={AMBER} opacity={0}>
          <animate attributeName="opacity" values={`0;0;0.9;0.9;0;0`} keyTimes={`0;${(0.52 + i * 0.16).toFixed(4)};${(0.56 + i * 0.16).toFixed(4)};${(0.66 + i * 0.16).toFixed(4)};${(0.72 + i * 0.16).toFixed(4)};1`} dur={`${DUR}s`} repeatCount="indefinite" />
          <animateMotion
            dur={`${DUR}s`}
            repeatCount="indefinite"
            path="M 120 200 L 360 200"
            calcMode="linear"
            keyPoints={`0;0;${i === 0 ? "0.55" : "0.85"};${i === 0 ? "0.55" : "0.85"}`}
            keyTimes={`0;${(0.52 + i * 0.16).toFixed(4)};${(0.72 + i * 0.16).toFixed(4)};1`}
          />
        </circle>
      ))}

      {/* the warning light */}
      <g>
        <circle cx={408} cy={190} r={7} fill="none" stroke={DANGER} strokeWidth={1.6} opacity={0.25} />
        <circle cx={408} cy={190} r={3.4} fill={DANGER} opacity={0.25}>
          <animate attributeName="opacity" values={warnPulse.values} keyTimes={warnPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
      </g>

      {/* status words */}
      <g opacity={0}>
        <animate attributeName="opacity" values={okPulse.values} keyTimes={okPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={150} y={252} size={12} fill={GREEN}>
          {L.fast}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={warnPulse.values} keyTimes={warnPulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={330} y={252} size={12} fill={DANGER}>
          {L.stalling}
        </ALbl>
      </g>
    </Amb>
  );
}

export const RB_TRANSPARENCY_LOOP_LABELS = {
  ar: "استدعاءان متطابقان فوق الحجاب؛ تحته تعبر بايتاتُ البعيد قناةً تعمل ثم تتعثر — وهنا ينكشف الوعد",
  en: "Two identical calls above the veil; beneath it the remote one's bytes cross a channel that works, then stutters — and the promise shows its limits",
};
