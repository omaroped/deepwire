"use client";

/* ============================================================
   M74 — py-exceptions ambient loop (480×270, pure SMIL, 10s)
   The acrobat and the net: an error ball drops from the try
   trapeze, bounces once on the except net (the net flexes —
   a scale dip on the net group), the recovered green dot
   rolls out right, and the cycle repeats. On the final fifth
   of the cycle the finally gate swings shut — always.
   ============================================================ */

import React from "react";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 10;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";

function holdAnim(at: number, until: number): { values: string; keyTimes: string } {
  const a = Math.max(0, at);
  const u = Math.max(a + 0.04, until);
  const kts = sanitizeKeyTimes([0, a, Math.min(a + 0.02, u), Math.max(u - 0.02, a + 0.02), u, 1]);
  const vals = kts.map((t) => (t <= a || t >= u ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

const BAR = { x: 150, y: 56 };
const NET = { x: 190, y: 210 };

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  exceptCaught: string;
  theAcrobatNever: string;
};

export const PY_EXCEPTIONS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    exceptCaught: "except: أُلتقط",
    theAcrobatNever: "البهلوان لا يلامس الأرض أبدًا",
  },
  en: {
    exceptCaught: "except: caught",
    theAcrobatNever: "the acrobat never hits the floor",
  },
};

export function PyExceptionsLoop({ lang }: AmbientSceneProps) {
  const L = PY_EXCEPTIONS_LOOP_TEXTS[lang ?? "ar"];
  const fall = holdAnim(0.08, 0.4);
  const caught = holdAnim(0.4, 0.62);
  const roll = holdAnim(0.62, 0.86);
  const finallyP = holdAnim(0.9, 1);
  return (
    <Amb title="The error ball drops from the try bar, the except net flexes to catch it, the recovered dot rolls on">
      {/* the try trapeze bar */}
      <line x1={BAR.x - 60} y1={BAR.y} x2={BAR.x + 60} y2={BAR.y} stroke="var(--ink-3)" strokeWidth={3} strokeLinecap="round" />
      <ALbl x={BAR.x} y={BAR.y - 16} size={12} fill={AMBER}>
        try:
      </ALbl>
      <line x1={BAR.x} y1={BAR.y} x2={BAR.x} y2={BAR.y + 16} stroke="var(--ink-3)" strokeWidth={1.4} />

      {/* the falling error ball */}
      <g opacity={0}>
        <animate attributeName="opacity" values={fall.values} keyTimes={fall.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <circle r={10} fill={DANGER} />
        <ALbl x={0} y={0.5} size={12} fill="var(--card)">
          Err
        </ALbl>
        <animateMotion
          dur={`${DUR}s`}
          repeatCount="indefinite"
          path={`M ${BAR.x} ${BAR.y + 16} L ${NET.x} ${NET.y - 12}`}
          calcMode="linear"
          keyPoints="0;1;1"
          keyTimes={`0;0.4;1`}
        />
      </g>

      {/* the net — flexes on catch */}
      <g>
        <path d={`M ${NET.x - 58} ${NET.y + 8} C ${NET.x - 20} ${NET.y - 4} ${NET.x + 20} ${NET.y - 4} ${NET.x + 58} ${NET.y + 8}`} fill="none" stroke={GREEN} strokeWidth={2.6} />
        {[-40, -20, 0, 20, 40].map((dx) => (
          <line key={dx} x1={NET.x + dx} y1={NET.y + 5} x2={NET.x + dx * 0.75} y2={NET.y - 6} stroke={GREEN} strokeWidth={1} opacity={0.6} />
        ))}
        <animateTransform
          attributeName="transform"
          type="translate"
          values={`0 0; 0 0; 0 6; 0 0; 0 0`}
          keyTimes="0;0.38;0.44;0.52;1"
          dur={`${DUR}s`}
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1"
        />
        <ALbl x={NET.x} y={NET.y + 26} size={12} fill={GREEN}>
          {L.exceptCaught}
        </ALbl>
      </g>

      {/* the caught flash */}
      <g opacity={0}>
        <animate attributeName="opacity" values={caught.values} keyTimes={caught.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <circle cx={NET.x} cy={NET.y - 4} r={16} fill="none" stroke={GREEN} strokeWidth={1.6} />
      </g>

      {/* the recovered green dot rolls right */}
      <g opacity={0}>
        <animate attributeName="opacity" values={roll.values} keyTimes={roll.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <circle r={7} fill={GREEN} />
        <animateMotion
          dur={`${DUR}s`}
          repeatCount="indefinite"
          path={`M ${NET.x + 20} ${NET.y} C 280 200 330 170 420 150`}
          calcMode="linear"
          keyPoints="0;0;1;1"
          keyTimes="0;0.62;0.86;1"
        />
      </g>
      <ALbl x={392} y={132} size={12} fill={GREEN}>
        n = 0 — continue
      </ALbl>

      {/* the finally gate — swings shut at cycle end */}
      <g opacity={0}>
        <animate attributeName="opacity" values={finallyP.values} keyTimes={finallyP.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <line x1={340} y1={96} x2={400} y2={96} stroke={CYAN} strokeWidth={2.4} strokeLinecap="round" />
        <ALbl x={370} y={84} size={12} fill={CYAN}>
          finally: close()
        </ALbl>
      </g>

      <ALbl x={120} y={258} size={12} fill="var(--ink-2)">
        {L.theAcrobatNever}
      </ALbl>
    </Amb>
  );
}

export const PY_EXCEPTIONS_LOOP_LABELS = {
  ar: "كرة الخطأ تسقط من عارضة try فتتمدد شبكة except لالتقاطها ثم تتدحرج النتيجة الآمنة — و finally يغلق دائمًا",
  en: "The error ball drops from the try bar, the except net flexes to catch it, the safe result rolls on — and finally always closes",
};
