"use client";

/* ============================================================
   M71 — py-oop ambient loop (480×270, pure SMIL, 11s)
   The blueprint stamping press — all phases derived from ONE
   set of segment constants (Part 6.1 law: no drifting cycles):
   for card i, seg0 = 0.02 + i·0.326:
     [seg0,      seg0+0.10]  card approaches the press (x 70→160)
     [seg0+0.10, seg0+0.12]  ram descends onto the class frame
     seg0+0.12               IMPACT — spark at contact + card
                             border flashes amber
     [seg0+0.12, seg0+0.15]  ram holds pressed (frame dipped 34)
     seg0+0.155              attributes stamp in (name/battery)
     [seg0+0.15, seg0+0.17]  ram retracts
     seg0+0.17               stamped card departs (x 160→415)
   Causality is exact: the ram is bottomed exactly when each
   card is under the press — verified by phase arithmetic.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim as loopPulse, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 11;
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-python)";

const FRAME = { x: 160, y: 74 };
const BELT_Y = 200;

const SEG0 = [0.02, 0.346, 0.672];
const SEG_LEN = 0.326;
/** path fraction at which the card center sits under the press */
const REACH = ((FRAME.x - 70) / (415 - 70)).toFixed(4);

function holdAnim(at: number, until: number): { values: string; keyTimes: string } {
  const a = Math.max(0, at);
  const u = Math.max(a + 0.04, until);
  const kts = sanitizeKeyTimes([0, a, Math.min(a + 0.02, u), Math.max(u - 0.02, a + 0.02), u, 1]);
  const vals = kts.map((t) => (t <= a || t >= u ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

/** one 0→peak→0 pulse inside the 11s cycle (used for impact flashes) */
function pulseAnim(at: number, peak: number, until: number): { values: string; keyTimes: string } {
  const kts = sanitizeKeyTimes([0, at, at + 0.005, until, 1]);
  return { values: `0;0;${peak};0;0`, keyTimes: kts.join(";") };
}

/** the press timeline — dip [s+0.10, s+0.12], hold, retract [s+0.15, s+0.17] */
function pressKeyTimes(): { keyTimes: string; frameValues: string; ramValues: string } {
  const flat: number[] = [0];
  for (const s of SEG0) flat.push(s + 0.1, s + 0.12, s + 0.15, s + 0.17);
  flat.push(1);
  const kts = sanitizeKeyTimes(flat);
  const frame: string[] = [];
  const ram: string[] = [];
  kts.forEach((t) => {
    const dipping = SEG0.some((s) => t >= s + 0.12 && t <= s + 0.15);
    frame.push(dipping ? "0 34" : "0 0");
    ram.push(dipping ? "0 10" : "0 0");
  });
  return { keyTimes: kts.join(";"), frameValues: frame.join(";"), ramValues: ram.join(";") };
}

const PRESS = pressKeyTimes();

const NAMES = ["r1", "r2", "r3"];

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  oneBlueprintMany: string;
};

export const PY_OOP_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    oneBlueprintMany: "مخطط واحد وكائنات كثيرة",
  },
  en: {
    oneBlueprintMany: "one blueprint, many instances",
  },
};

export function PyOopLoop({ lang }: AmbientSceneProps) {
  const L = PY_OOP_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title="The blueprint stamps: each card stops under the press, is stamped, and rolls out a labeled object">
      {/* the stamping axis — a faint guide rail anchoring press to belt.
          Ends at y=144: fully covered by the dipped frame (bottom 148)
          during impact, so it never merges with the spark glyph. */}
      <line x1={FRAME.x} y1={116} x2={FRAME.x} y2={144} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 3" opacity={0.3} />
      {/* the class frame (the press anvil) — dips 34px on each stamp */}
      <g data-motion-map="press-frame:class-stamp">
        <animateTransform
          attributeName="transform"
          type="translate"
          values={PRESS.frameValues}
          keyTimes={PRESS.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <rect x={FRAME.x - 90} y={FRAME.y - 40} width={180} height={80} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} strokeDasharray="8 4" />
        <ALbl x={FRAME.x} y={FRAME.y - 14} size={12} fill={ACC}>
          class Robot:
        </ALbl>
        <ALbl x={FRAME.x} y={FRAME.y + 10} size={12} fill="var(--ink-2)">
          name · battery · speak()
        </ALbl>
        {/* the press ram — rides the frame dip + 10px of its own stroke */}
        <g data-motion-map="press-ram:class-stamp">
          <animateTransform
            attributeName="transform"
            type="translate"
            values={PRESS.ramValues}
            keyTimes={PRESS.keyTimes}
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
          <rect x={FRAME.x - 22} y={FRAME.y - 66} width={44} height={26} rx={6} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
          <rect x={FRAME.x - 14} y={FRAME.y - 44} width={28} height={8} rx={3} fill={ACC} />
        </g>
      </g>

      {/* the conveyor belt */}
      <rect x={40} y={BELT_Y + 26} width={400} height={12} rx={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
      {/* S294/S295: the 1.5s staggered-begin self-pulse never closed at the 11s wrap
          (seam gate: circle:19 Δ0.2208) — each roller now dips once inside its own
          window of the full loop, resting at its base opacity 0.35 (S294: 11s tiles). */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const dip = loopPulse(0.04 + i * 0.1, 0.05, 0.07, 0.12, 0.35);
        return (
          <circle key={i} data-motion-map="belt-roller:belt-flow" cx={62 + i * 44} cy={BELT_Y + 32} r={2.4} fill="var(--ink-2)" opacity={0.35}>
            <animate attributeName="opacity" values={dip.values} keyTimes={dip.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        );
      })}

      {/* the instance cards — stop under the press, stamp, roll out */}
      {NAMES.map((nm, i) => {
        const seg0 = SEG0[i];
        const seg1 = seg0 + SEG_LEN;
        const visible = holdAnim(seg0 + 0.01, seg1);
        const filled = holdAnim(seg0 + 0.155, seg1);
        const flash = pulseAnim(seg0 + 0.12, 0.95, seg0 + 0.15);
        return (
          <g key={nm} data-motion-map="card-appear:card-birth" opacity={0}>
            <animate attributeName="opacity" values={visible.values} keyTimes={visible.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <g data-motion-map="card-body:card-birth">
              <rect x={-50} y={-40} width={100} height={80} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
              <ALbl x={0} y={-20} size={11} fill={GREEN}>
                {nm}
              </ALbl>
              {/* the attributes stamp in AFTER the impact */}
              <g data-motion-map="card-attributes:attribute-stamp" opacity={0}>
                <animate attributeName="opacity" values={filled.values} keyTimes={filled.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
                <ALbl x={0} y={2} size={12} fill={VIOLET}>
                  name = "r"
                </ALbl>
                <ALbl x={0} y={22} size={12} fill={VIOLET}>
                  battery = 100
                </ALbl>
              </g>
              {/* the amber impact flash on the card border (never crosses text) */}
              <rect data-motion-map="card-flash:impact-flash" x={-50} y={-40} width={100} height={80} rx={12} fill="none" stroke={AMBER} strokeWidth={2.6} opacity={0}>
                <animate attributeName="opacity" values={flash.values} keyTimes={flash.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              </rect>
              <animateMotion
                dur={`${DUR}s`}
                repeatCount="indefinite"
                path={`M 70 ${BELT_Y} L ${FRAME.x} ${BELT_Y} L 415 ${BELT_Y}`}
                calcMode="linear"
                keyPoints={`0;0;${REACH};${REACH};1;1`}
                keyTimes={`0;${seg0.toFixed(4)};${(seg0 + 0.1).toFixed(4)};${(seg0 + 0.17).toFixed(4)};${seg1.toFixed(4)};1`}
              />
            </g>
          </g>
        );
      })}

      {/* the impact spark at the contact point — one pulse per stamp */}
      <g>
        {(() => {
          const kts: number[] = [0];
          const vals: string[] = ["0"];
          for (const s of SEG0) {
            kts.push(s + 0.12, s + 0.125, s + 0.145);
            vals.push("0", "0.9", "0");
          }
          kts.push(1);
          vals.push("0");
          const kt = sanitizeKeyTimes(kts).join(";");
          return (
            <g data-motion-map="impact-spark:impact-flash" opacity={0}>
              <animate attributeName="opacity" values={vals.join(";")} keyTimes={kt} dur={`${DUR}s`} repeatCount="indefinite" />
              <line x1={FRAME.x - 5} y1={154} x2={FRAME.x + 5} y2={154} stroke={AMBER} strokeWidth={1.6} strokeLinecap="round" />
              <line x1={FRAME.x} y1={149} x2={FRAME.x} y2={159} stroke={AMBER} strokeWidth={1.6} strokeLinecap="round" />
              <line x1={FRAME.x - 4} y1={150} x2={FRAME.x - 7} y2={147} stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" />
              <line x1={FRAME.x + 4} y1={150} x2={FRAME.x + 7} y2={147} stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" />
              <line x1={FRAME.x - 4} y1={158} x2={FRAME.x - 7} y2={161} stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" />
              <line x1={FRAME.x + 4} y1={158} x2={FRAME.x + 7} y2={161} stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" />
            </g>
          );
        })()}
      </g>

      <ALbl x={240} y={258} size={12} fill="var(--ink-2)">
        {L.oneBlueprintMany}
      </ALbl>
    </Amb>
  );
}

export const PY_OOP_LOOP_LABELS = {
  ar: "المخطط يختم: بطاقة تقف تحت المكبس فتُختم ثم تخرج كائنًا يحمل الاسم والبطارية — واحدة بعد أخرى",
  en: "The blueprint stamps: a card stops under the press, is stamped, and rolls out an object carrying its name and battery — one after another",
};
