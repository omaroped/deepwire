"use client";

/* ============================================================
   M70 — py-tuples ambient loop (480×270, pure SMIL, 9s)
   The pack-freeze-unpack cycle: three loose values tumble in
   from the left (packing), the parentheses close around them
   and an ice glaze sweeps across (freezing — the lock icon
   pulses), then the values hop out onto three name plates
   (unpacking). Repeat forever.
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

const TY = 150;
const TX = 240;
const CW = 66;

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
  pack: string;
  frozen: string;
  unpack: string;
  packFreezeUnpack: string;
};

export const PY_TUPLES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    pack: "تعبئة",
    frozen: "مجمّد",
    unpack: "تفريغ",
    packFreezeUnpack: "تعبئة · تجميد · تفريغ",
  },
  en: {
    pack: "pack",
    frozen: "frozen",
    unpack: "unpack",
    packFreezeUnpack: "pack → freeze → unpack",
  },
};

export function PyTuplesLoop({ lang }: AmbientSceneProps) {
  const L = PY_TUPLES_LOOP_TEXTS[lang ?? "ar"];
  /* pack [0.04–0.3] · frozen [0.3–0.62] · unpack [0.62–0.92] */
  const packP = holdAnim(0.04, 0.3);
  const frozenP = holdAnim(0.3, 0.62);
  const unpackP = holdAnim(0.62, 0.92);
  return (
    <Amb title="Values pack into the tuple, the tuple freezes, then unpacks onto names — forever">
      {/* the tuple cells (always outlined) */}
      {["10", "20", "30"].map((v, i) => (
        <g key={v}>
          <rect x={TX - CW * 1.5 + i * CW} y={TY - 24} width={CW - 8} height={48} rx={8} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
          <ALbl x={TX - CW * 1.5 + i * CW + (CW - 8) / 2} y={TY + 1} size={13} fill="var(--ink-2)">
            {v}
          </ALbl>
        </g>
      ))}
      {/* the parentheses — close during the frozen phase */}
      <path d={`M ${TX - CW * 1.5 - 10} ${TY - 36} C ${TX - CW * 1.5 - 20} ${TY - 16} ${TX - CW * 1.5 - 20} ${TY + 16} ${TX - CW * 1.5 - 10} ${TY + 36}`} fill="none" stroke={ACC} strokeWidth={3} strokeLinecap="round" opacity={0.25} />
      <path d={`M ${TX + CW * 1.5 + 10} ${TY - 36} C ${TX + CW * 1.5 + 20} ${TY - 16} ${TX + CW * 1.5 + 20} ${TY + 16} ${TX + CW * 1.5 + 10} ${TY + 36}`} fill="none" stroke={ACC} strokeWidth={3} strokeLinecap="round" opacity={0.25} />
      <g opacity={0}>
        <animate attributeName="opacity" values={frozenP.values} keyTimes={frozenP.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <path d={`M ${TX - CW * 1.5 - 10} ${TY - 36} C ${TX - CW * 1.5 - 20} ${TY - 16} ${TX - CW * 1.5 - 20} ${TY + 16} ${TX - CW * 1.5 - 10} ${TY + 36}`} fill="none" stroke={ACC} strokeWidth={3.4} strokeLinecap="round" />
        <path d={`M ${TX + CW * 1.5 + 10} ${TY - 36} C ${TX + CW * 1.5 + 20} ${TY - 16} ${TX + CW * 1.5 + 20} ${TY + 16} ${TX + CW * 1.5 + 10} ${TY + 36}`} fill="none" stroke={ACC} strokeWidth={3.4} strokeLinecap="round" />
        {/* the ice glaze sweep */}
        <rect x={TX - CW * 1.5} y={TY - 30} width={CW * 3 - 8} height={7} rx={3} fill={CYAN} opacity={0.65} />
        {/* the lock */}
        <g transform={`translate(${TX} ${TY - 44})`}>
          <rect x={-8} y={-2} width={16} height={12} rx={3} fill={CYAN} />
          <path d="M -5 -2 v -4 a 5 5 0 0 1 10 0 v 4" fill="none" stroke={CYAN} strokeWidth={2} />
        </g>
      </g>

      {/* the incoming values (packing) — a strict single-file queue:
          non-overlapping windows so no two values ever collide */}
      {["10", "20", "30"].map((v, i) => (
        <g key={`in${v}`} opacity={0}>
          <animate attributeName="opacity" values={`0;0;1;1;0;0`} keyTimes={`0;${(0.03 + i * 0.08).toFixed(4)};${(0.06 + i * 0.08).toFixed(4)};${(0.088 + i * 0.08).toFixed(4)};${(0.096 + i * 0.08).toFixed(4)};1`} dur={`${DUR}s`} repeatCount="indefinite" />
          <circle cx={0} cy={0} r={13} fill="var(--card)" stroke={CYAN} strokeWidth={1.6} />
          <ALbl x={0} y={1} size={12} fill={CYAN}>
            {v}
          </ALbl>
          <animateMotion
            dur={`${DUR}s`}
            repeatCount="indefinite"
            path={`M 46 ${TY - 62} L ${TX - CW * 1.5 + i * CW + (CW - 8) / 2} ${TY}`}
            calcMode="linear"
            keyPoints={`0;0;1;1`}
            keyTimes={`0;${(0.03 + i * 0.08).toFixed(4)};${(0.11 + i * 0.08).toFixed(4)};1`}
          />
        </g>
      ))}

      {/* the outgoing values (unpacking) onto name plates */}
      {["x", "y", "z"].map((nm, i) => {
        const out = holdAnim(0.64 + i * 0.06, 0.9);
        return (
          <g key={`out${nm}`}>
            {/* the name plate */}
            <rect x={TX - CW * 1.5 + i * CW - 6} y={TY + 58} width={CW + 4} height={30} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
            <ALbl x={TX - CW * 1.5 + i * CW + CW / 2 - 4} y={TY + 73} size={12} fill={VIOLET}>
              {nm}
            </ALbl>
            {/* the hopping value */}
            <g opacity={0}>
              <animate attributeName="opacity" values={`0;0;1;1;0;0`} keyTimes={`0;${(0.72 + i * 0.04).toFixed(4)};${(0.76 + i * 0.04).toFixed(4)};${(0.86 + i * 0.02).toFixed(4)};${(0.9 + i * 0.02).toFixed(4)};1`} dur={`${DUR}s`} repeatCount="indefinite" />
              <circle cx={0} cy={0} r={12} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
              <ALbl x={0} y={1} size={12} fill={GREEN}>
                {["10", "20", "30"][i]}
              </ALbl>
              <animateMotion
                dur={`${DUR}s`}
                repeatCount="indefinite"
                path={`M ${TX - CW * 1.5 + i * CW + (CW - 8) / 2} ${TY} C ${TX - CW * 1.5 + i * CW + (CW - 8) / 2} ${TY + 30} ${TX - CW * 1.5 + i * CW + CW / 2 - 4} ${TY + 30} ${TX - CW * 1.5 + i * CW + CW / 2 - 4} ${TY + 58}`}
                calcMode="linear"
                keyPoints={`0;0;1;1`}
                keyTimes={`0;${(0.64 + i * 0.06).toFixed(4)};${(0.84 + i * 0.02).toFixed(4)};1`}
              />
            </g>
          </g>
        );
      })}

      {/* phase captions */}
      <g opacity={0}>
        <animate attributeName="opacity" values={packP.values} keyTimes={packP.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={80} y={70} size={12} fill={CYAN}>
          {L.pack}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={frozenP.values} keyTimes={frozenP.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={240} y={62} size={12} fill={ACC}>
          {L.frozen}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={unpackP.values} keyTimes={unpackP.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={400} y={70} size={12} fill={GREEN}>
          {L.unpack}
        </ALbl>
      </g>

      <ALbl x={240} y={252} size={12} fill={AMBER}>
        {L.packFreezeUnpack}
      </ALbl>
    </Amb>
  );
}

export const PY_TUPLES_LOOP_LABELS = {
  ar: "القيم تُعبَّأ في الصف فيتجمّد بقوسيه وقفلته الجليدية ثم تُفرَّغ على الأسماء — وتدور الدورة",
  en: "Values pack into the tuple, it freezes behind its parentheses and ice lock, then unpacks onto names — round and round",
};
