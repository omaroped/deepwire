"use client";

/* ============================================================
   M62 — py-types ambient loop (480×270, pure SMIL, 10s)
   The badge conveyor: values ride a conveyor belt, each
   wearing its own type badge (int / float / str). At the
   transfer station a value hands its badge to the NEXT value
   arriving — no: the badge stays with its own value forever,
   even as values swap in and out. Badges never transfer —
   the whole point of the loop. New values enter left, worn
   badges shining, old values exit right.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 10;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* three value kinds cycling on the belt */
const VALUES = [
  { v: "5", b: "int", c: CYAN },
  { v: "0.1", b: "float", c: AMBER },
  { v: '"hi"', b: "str", c: GREEN },
];

const BELT_Y = 150;

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  values: string;
  onward: string;
  theNameOwns: string;
  theBadgeRides: string;
};

export const PY_TYPES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    values: "قيم",
    onward: "نمضي",
    theNameOwns: "الاسم لا يحمل شارة",
    theBadgeRides: "الشارة ترافق القيمة",
  },
  en: {
    values: "values",
    onward: "onward",
    theNameOwns: "the name owns no badge",
    theBadgeRides: "the badge rides the value",
  },
};

export function PyTypesLoop({ lang }: AmbientSceneProps) {
  const L = PY_TYPES_LOOP_TEXTS[lang ?? "ar"];
  /* each value rides the belt during its own third of the cycle */
  return (
    <Amb title="Values riding the belt, each wearing its own type badge — the badge never transfers">
      {/* the conveyor belt */}
      <rect x={40} y={BELT_Y + 26} width={400} height={14} rx={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        /* the shimmer sweeps the belt ONCE per loop: dot i dips inside its
         * own window of the full 10s cycle (S294 period-truth: dur tiles
         * DUR; S295 seam law: values return to base, no begin phase —
         * replaces the 1.4s self-pulse that never closed at t=10s) */
        const dip = pulseAnim(0.06 + i * 0.088, 0.05, 0.07, 0.15, 0.4);
        return (
          <circle key={i} cx={62 + i * 38} cy={BELT_Y + 33} r={2.6} fill="var(--ink-2)" opacity={0.4}>
            <animate attributeName="opacity" values={dip.values} keyTimes={dip.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        );
      })}
      <ALbl x={90} y={BELT_Y + 62} size={12} fill="var(--ink-2)">
        {L.values}
      </ALbl>
      <ALbl x={390} y={BELT_Y + 62} size={12} fill="var(--ink-2)">
        {L.onward}
      </ALbl>

      {/* the name tag — fixed above the station, badge-less */}
      <rect x={206} y={44} width={68} height={28} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
      <ALbl x={240} y={58} size={13} fill={VIOLET}>
        x
      </ALbl>
      <line x1={240} y1={72} x2={240} y2={100} stroke={VIOLET} strokeWidth={1.2} strokeDasharray="3 4" />
      {/* Q4.8: caption parked right of the name tag — at 12px nominal the
        * EN line spans ~143 units, which reaches the "x" glyph if centered
        * on x=310 (left edge ≈ 239 vs glyph right edge ≈ 243). x=395 keeps
        * ≥50 units clearance at both viewports. */}
      <ALbl x={395} y={58} size={12} fill="var(--ink-2)">
        {L.theNameOwns}
      </ALbl>

      {VALUES.map((val, i) => {
        /* window: value crosses the station during its third */
        const w0 = 0.04 + i * 0.32;
        const w1 = w0 + 0.3;
        const visible = pulseAnim(w0, 0.03, w1 - w0 - 0.03, 1);
        return (
          <g key={val.v}>
            {/* the value box + its badge, traveling the belt */}
            <g opacity={0}>
              <animate attributeName="opacity" values={visible.values} keyTimes={visible.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <rect x={-30} y={-22} width={60} height={44} rx={9} fill="var(--card)" stroke={val.c} strokeWidth={1.8} />
              <ALbl x={0} y={2} size={14} fill="var(--stage-ink)">
                {val.v}
              </ALbl>
              {/* the badge welded to the value */}
              <rect x={-32} y={-34} width={40} height={17} rx={6} fill={val.c} />
              <ALbl x={-12} y={-25.5} size={12} fill="var(--card)">
                {val.b}
              </ALbl>
              <animateMotion
                dur={`${DUR}s`}
                repeatCount="indefinite"
                path={`M 30 ${BELT_Y} L 450 ${BELT_Y}`}
                calcMode="linear"
                keyPoints={`0;0;1;1`}
                keyTimes={`0;${w0.toFixed(4)};${w1.toFixed(4)};1`}
              />
            </g>
            {/* arrival flash at the name station (x=240) */}
            {(() => {
              const arrive = w0 + (w1 - w0) * (210 / 420);
              const p = pulseAnim(arrive, 0.02, 0.08, 1);
              return (
                <circle cx={240} cy={BELT_Y} r={5} fill="none" stroke={val.c} strokeWidth={1.6} opacity={0}>
                  <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
                  {/* Step 8 — r values DERIVED from p.values so the count
                      always matches p.keyTimes (mismatched counts make SMIL
                      silently ignore keyTimes — the Ripple-class bug) */}
                  <animate
                    attributeName="r"
                    values={p.values.split(";").map((v) => (Number(v) > 0.5 ? 18 : 5)).join(";")}
                    keyTimes={p.keyTimes}
                    dur={`${DUR}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              );
            })()}
          </g>
        );
      })}

      <ALbl x={240} y={236} size={12} fill="var(--ink-2)">
        {L.theBadgeRides}
      </ALbl>
    </Amb>
  );
}

export const PY_TYPES_LOOP_LABELS = {
  ar: "قيم تركب الحزام وكل منها يحمل شارته: النوع صفة القيمة، والاسم لا يلبس شارة أبدًا",
  en: "Values ride the belt each wearing its own badge — type belongs to the value; the name never wears one",
};
