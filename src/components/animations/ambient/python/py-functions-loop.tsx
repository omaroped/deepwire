"use client";

/* ============================================================
   M66 — py-functions ambient loop (480×270, pure SMIL, 9s)
   The call-return cycle: an argument dot dives into the
   machine's funnel, the gear spins while a stack frame glows
   inside, then the result ribbon pops out of the slot — and
   the frame fades as the machine idles. Three exact phases:
   call [0.04–0.3], execute [0.3–0.62], return [0.62–0.92].
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 9;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-python)";

const M = { x: 240, y: 148 }; /* machine center */
const W = 220;
const H = 108;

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
  working: string;
  frame: string;
  call: string;
  execute: string;
  return: string;
};

export const PY_FUNCTIONS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    working: "يعمل",
    frame: "الإطار",
    call: "نداء",
    execute: "تنفيذ",
    return: "إرجاع",
  },
  en: {
    working: "working",
    frame: "frame",
    call: "call",
    execute: "execute",
    return: "return",
  },
};

export function PyFunctionsLoop({ lang }: AmbientSceneProps) {
  const L = PY_FUNCTIONS_LOOP_TEXTS[lang ?? "ar"];
  const frameGlow = holdAnim(0.3, 0.64);
  const gearSpin = pulseAnim(0.3, 0.02, 0.3, 1);
  return (
    <Amb title="The call cycle: argument in, frame glows, result out">
      {/* the machine */}
      <rect x={M.x - W / 2} y={M.y - H / 2} width={W} height={H} rx={16} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      <rect x={M.x - 58} y={M.y - H / 2 - 12} width={116} height={24} rx={8} fill={ACC} />
      <ALbl x={M.x} y={M.y - H / 2 + 1} size={11} fill="var(--card)">
        greet
      </ALbl>
      {/* funnel + slot */}
      <path d={`M ${M.x - W / 2 - 26} ${M.y - 14} L ${M.x - W / 2} ${M.y - 24} L ${M.x - W / 2} ${M.y + 24} L ${M.x - W / 2 - 26} ${M.y + 14} Z`} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} />
      <rect x={M.x + W / 2 - 3} y={M.y - 11} width={10} height={22} rx={3} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />

      {/* the gear — spins during execution (nested: outer translate,
          inner rotation about the local origin so it never flies off) */}
      <g transform={`translate(${M.x - 30} ${M.y})`}>
        <g>
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const q = (v: number) => Math.round(v * 100) / 100;
            const ca = Math.cos((a * Math.PI) / 180);
            const sa = Math.sin((a * Math.PI) / 180);
            return (
              <line
                key={a}
                x1={q(ca * 8)}
                y1={q(sa * 8)}
                x2={q(ca * 14)}
                y2={q(sa * 14)}
                stroke={AMBER}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            );
          })}
          <circle r={7} fill="var(--panel)" stroke={AMBER} strokeWidth={1.4} />
          {/* 1.8s tiles DUR=9 exactly (S294) — was 1.6s; one full revolution inside the execute window */}
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.8s" begin={`${0.3 * DUR}s`} end={`${0.64 * DUR}s`} repeatCount="none" />
        </g>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={gearSpin.values} keyTimes={gearSpin.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={M.x - 30} y={M.y + 40} size={12} fill={AMBER}>
          {L.working}
        </ALbl>
      </g>

      {/* the local frame — glows during execution */}
      <g opacity={0}>
        <animate attributeName="opacity" values={frameGlow.values} keyTimes={frameGlow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <rect x={M.x - 8} y={M.y - 22} width={104} height={44} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} />
        <ALbl x={M.x + 44} y={M.y - 8} size={12} fill="var(--ink-2)">
          {L.frame}
        </ALbl>
        <ALbl x={M.x + 44} y={M.y + 10} size={12} fill={VIOLET}>
          name = "سارة"
        </ALbl>
      </g>

      {/* the argument dives in during the call phase */}
      <g>
        <circle r={6} fill={GREEN}>
          <animate attributeName="opacity" values={`0;0;1;1;0;0`} keyTimes="0;0.04;0.08;0.28;0.32;1" dur={`${DUR}s`} repeatCount="indefinite" />
          <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M 60 ${M.y} L ${M.x - W / 2 - 20} ${M.y}`} calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;0.04;0.3;1" />
        </circle>
        <ALbl x={60} y={M.y - 16} size={12} fill={GREEN}>
          "سارة"
        </ALbl>
      </g>

      {/* the result ribbon pops out during the return phase */}
      <g>
        <rect x={-40} y={-13} width={80} height={26} rx={8} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <ALbl x={0} y={1} size={12} fill={GREEN}>
          "أهلًا سارة"
        </ALbl>
        <animate attributeName="opacity" values={`0;0;1;1;0;0`} keyTimes="0;0.62;0.68;0.88;0.92;1" dur={`${DUR}s`} repeatCount="indefinite" />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${M.x + W / 2 + 8} ${M.y} L ${M.x + W / 2 + 82} ${M.y}`} calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;0.62;0.9;1" />
      </g>

      {/* phase words */}
      <g opacity={0}>
        <animate attributeName="opacity" values={holdAnim(0.05, 0.3).values} keyTimes={holdAnim(0.05, 0.3).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={240} y={252} size={12} fill={CYAN}>
          {L.call}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={holdAnim(0.32, 0.6).values} keyTimes={holdAnim(0.32, 0.6).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={240} y={252} size={12} fill={AMBER}>
          {L.execute}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={holdAnim(0.64, 0.9).values} keyTimes={holdAnim(0.64, 0.9).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={240} y={252} size={12} fill={GREEN}>
          {L.return}
        </ALbl>
      </g>
    </Amb>
  );
}

export const PY_FUNCTIONS_LOOP_LABELS = {
  ar: "دورة النداء الكاملة: الوسيطة تدخل والإطار المحلي يتوهج والتروس تعمل ثم تخرج النتيجة — وتخمد الآلة",
  en: "The full call cycle: the argument enters, the local frame glows, the gears turn, the result exits — and the machine idles",
};
