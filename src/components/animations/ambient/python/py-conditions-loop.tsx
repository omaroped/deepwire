"use client";

/* ============================================================
   M64 — py-conditions ambient loop (480×270, pure SMIL, 10s)
   The fork dispatcher: a token arrives at the diamond; the
   lamp above it alternates True (even cycles' first half) and
   False (second half) — actually one cycle = one evaluation:
   lamp glows green [0.04–0.28] → token takes the TRUE lane;
   lamp glows red [0.54–0.78] → a second token takes the FALSE
   lane. Causal: the lane only lights after the lamp verdict.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim, sanitizeKeyTimes } from "../shared";
import { Code } from "../../scene-text";
/** discrete hold: fully visible exactly inside [at, until] */
function holdAnim(at: number, until: number): { values: string; keyTimes: string } {
  const a = Math.max(0, at);
  const u = Math.max(a + 0.04, until);
  const kts = sanitizeKeyTimes([0, a, Math.min(a + 0.02, u), Math.max(u - 0.02, a + 0.02), u, 1]);
  const vals = kts.map((t) => (t <= a || t >= u ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

import type { AmbientSceneProps } from "../../registry";

const DUR = 10;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* the diamond center */
const CX = 240;
const CY = 132;
const TRUE_LANE = `M ${CX} ${CY} C ${CX - 10} ${CY + 30} 150 190 110 220`;
const FALSE_LANE = `M ${CX} ${CY} C ${CX + 10} ${CY + 30} 330 190 370 220`;
const IN_LANE = `M 60 ${CY} L ${CX - 34} ${CY}`;

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  token: string;
  trueBlock: string;
  falseBlock: string;
};

export const PY_CONDITIONS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    token: "رمز",
    trueBlock: "كتلة True",
    falseBlock: "كتلة False",
  },
  en: {
    token: "token",
    trueBlock: "True block",
    falseBlock: "False block",
  },
};

export function PyConditionsLoop({ lang }: AmbientSceneProps) {
  const L = PY_CONDITIONS_LOOP_TEXTS[lang ?? "ar"];
  const lampTrue = pulseAnim(0.05, 0.02, 0.2, 1);
  const lampFalse = pulseAnim(0.55, 0.02, 0.2, 1);
  return (
    <Amb title="A token meets the fork: the lamp's verdict decides which lane it takes">
      {/* incoming lane */}
      <line x1={60} y1={CY} x2={CX - 34} y2={CY} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
      <ALbl x={62} y={CY - 14} size={12} fill="var(--ink-2)">
        {L.token}
      </ALbl>

      {/* the diamond */}
      <path d={`M ${CX} ${CY - 30} L ${CX + 40} ${CY} L ${CX} ${CY + 30} L ${CX - 40} ${CY} Z`} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
      {/* Q3.8 — raw <text> → Code primitive: a standalone code keyword
          is ALWAYS ltr + isolated + mono (Q3.5/R7.1 law) */}
      <Code x={CX} y={CY + 1} text="if" align="center" fill={AMBER} />

      {/* the lamp — green then red */}
      <circle cx={CX} cy={CY - 44} r={7} fill={GREEN} opacity={0.15} />
      <circle cx={CX} cy={CY - 44} r={7} fill={GREEN} opacity={0}>
        <animate attributeName="opacity" values={lampTrue.values} keyTimes={lampTrue.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>
      <circle cx={CX} cy={CY - 44} r={7} fill={DANGER} opacity={0}>
        <animate attributeName="opacity" values={lampFalse.values} keyTimes={lampFalse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>
      <circle cx={CX} cy={CY - 44} r={7} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.5} />
      <line x1={CX} y1={CY - 37} x2={CX} y2={CY - 30} stroke="var(--ink-3)" strokeWidth={1.2} />

      {/* the two lanes */}
      <path d={TRUE_LANE} fill="none" stroke={GREEN} strokeWidth={1.4} strokeDasharray="4 5" opacity={0.55} />
      <path d={FALSE_LANE} fill="none" stroke={DANGER} strokeWidth={1.4} strokeDasharray="4 5" opacity={0.55} />

      {/* incoming token (per evaluation) */}
      {[0.0, 0.5].map((base, k) => (
        <circle key={k} r={5} fill={VIOLET}>
          <animate attributeName="opacity" values={`0;0;1;1;0;0`} keyTimes={`0;${base.toFixed(4)};${(base + 0.02).toFixed(4)};${(base + 0.2).toFixed(4)};${(base + 0.24).toFixed(4)};1`} dur={`${DUR}s`} repeatCount="indefinite" />
          <animateMotion
            dur={`${DUR}s`}
            repeatCount="indefinite"
            path={IN_LANE}
            calcMode="linear"
            keyPoints={`0;0;1;1`}
            keyTimes={`0;${base.toFixed(4)};${(base + 0.22).toFixed(4)};1`}
          />
        </circle>
      ))}

      {/* the true-branch token (after the green verdict) */}
      <circle r={5} fill={GREEN}>
        <animate attributeName="opacity" values={`0;0;1;1;0;0`} keyTimes={`0;0.27;0.3;0.5;0.54;1`} dur={`${DUR}s`} repeatCount="indefinite" />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={TRUE_LANE} calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;0.27;0.52;1" />
      </circle>
      {/* the false-branch token (after the red verdict) */}
      <circle r={5} fill={DANGER}>
        <animate attributeName="opacity" values={`0;0;1;1;0;0`} keyTimes={`0;0.77;0.8;0.94;0.98;1`} dur={`${DUR}s`} repeatCount="indefinite" />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={FALSE_LANE} calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;0.77;0.96;1" />
      </circle>

      {/* outcome chips */}
      <ALbl x={110} y={244} size={12} fill={GREEN}>
        {L.trueBlock}
      </ALbl>
      <ALbl x={370} y={244} size={12} fill={DANGER}>
        {L.falseBlock}
      </ALbl>

      {/* score readout alternates — discrete holds, no fading overlap */}
      <g opacity={0}>
        <animate attributeName="opacity" values={holdAnim(0.03, 0.3).values} keyTimes={holdAnim(0.03, 0.3).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={400} y={70} size={12} fill={CYAN}>
          score = 95
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={holdAnim(0.53, 0.8).values} keyTimes={holdAnim(0.53, 0.8).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={400} y={70} size={12} fill={CYAN}>
          score = 42
        </ALbl>
      </g>
    </Amb>
  );
}

export const PY_CONDITIONS_LOOP_LABELS = {
  ar: "رمز يصل إلى المفترق: المصباح يُقيَّم فيضيء أخضر أو أحمر — والرمز يسلك الطريق الذي حكم به",
  en: "A token reaches the fork: the lamp evaluates — green or red — and the token takes the lane the verdict chose",
};
