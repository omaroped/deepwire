"use client";

/* ============================================================
   M51 — rb-questions ambient loop (480×270, pure SMIL, 12s)
   The question ring: three stations around a mini map — the
   pin (where am I?), the radar (what is around me?), the path
   (what should I do?). A robot dot travels the ring clockwise
   from the top, HOLDing at each station (windowed keyPoints
   built from exact ring fractions); each station's question
   badge fades in exactly while the dot is parked there.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim, cl01 } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;
const CX = 240;
const CY = 148;
const R = 78;
const HOLD = 0.04; /* park duration as cycle fraction */

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-robotics)";

const D2R = Math.PI / 180;

/* stations: angle from top (clockwise), ring fraction = ang/360.
   Labels localize at render time (scene vocabulary: q1/q2/q3). */
const STATIONS = [
  { ang: 0, ar: "أين أنا؟", en: "where?", color: CYAN, kind: "pin" },
  { ang: 120, ar: "ماذا أفعل؟", en: "what next?", color: VIOLET, kind: "path" },
  { ang: 240, ar: "ماذا حولي؟", en: "around?", color: GREEN, kind: "radar" },
];

const posFromTop = (ang: number) => {
  const a = (ang - 90) * D2R;
  return { x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R };
};

/* ring path — full circle starting at the top, clockwise */
const RING = `M ${CX} ${CY - R} A ${R} ${R} 0 1 1 ${CX - 0.01} ${CY - R}`;

/* windowed motion: hold at fraction f means [f−HOLD, f] shares kp=f */
const fracs = STATIONS.map((s) => cl01(s.ang / 360));
const KT = [0, 0 + HOLD];
const KP = [0, 0];
for (const f of [fracs[1], fracs[2]]) {
  KT.push(f - HOLD, f);
  KP.push(f, f);
}
KT.push(1);
KP.push(1);

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  oneCycleThree: string;
};

export const RB_QUESTIONS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    oneCycleThree: "دورة واحدة وثلاثة أسئلة",
  },
  en: {
    oneCycleThree: "one cycle, three questions",
  },
};

export function RbQuestionsLoop({ lang }: AmbientSceneProps) {
  const L = RB_QUESTIONS_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title="One robot, three questions spinning in a circle: where am I, what is around me, what next">
      {/* the mini map backdrop */}
      <g stroke="var(--ink-3)" strokeWidth={1.2} fill="none" opacity={0.35}>
        <path d={`M ${CX - 46} ${CY - 26} L ${CX + 34} ${CY - 26} M ${CX - 46} ${CY + 20} L ${CX + 10} ${CY + 20} M ${CX + 26} ${CY - 26} L ${CX + 26} ${CY + 40}`} />
        <rect x={CX - 20} y={CY - 2} width={22} height={16} rx={2} />
      </g>

      {/* the ring */}
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="4 7" opacity={0.55} />

      {STATIONS.map((s, i) => {
        const p = posFromTop(s.ang);
        /* the dot is parked at [f−HOLD, f] (station 0: also the wrap at cycle start) */
        const f = cl01(s.ang / 360);
        const pulseStart = i === 0 ? 0 : f - HOLD;
        const q = pulseAnim(pulseStart, 0.008, HOLD + 0.012, 1);
        return (
          <g key={s.en}>
            <circle cx={p.x} cy={p.y} r={13} fill="var(--card)" stroke={s.color} strokeWidth={1.6} />
            {s.kind === "pin" ? (
              <g stroke={s.color} strokeWidth={1.4} fill="none">
                <circle cx={p.x} cy={p.y - 2} r={4} />
                <line x1={p.x} y1={p.y + 2} x2={p.x} y2={p.y + 6} />
              </g>
            ) : null}
            {s.kind === "radar" ? (
              <g stroke={s.color} strokeWidth={1.2} fill="none">
                <path d={`M ${p.x - 6} ${p.y + 4} A 7 7 0 0 1 ${p.x + 6} ${p.y + 4}`} />
                <path d={`M ${p.x - 3} ${p.y + 4} A 3.5 3.5 0 0 1 ${p.x + 3} ${p.y + 4}`} />
                <line x1={p.x} y1={p.y + 4} x2={p.x + 4} y2={p.y - 4} />
              </g>
            ) : null}
            {s.kind === "path" ? (
              <path d={`M ${p.x - 6} ${p.y + 5} C ${p.x - 1} ${p.y + 5} ${p.x - 3} ${p.y - 5} ${p.x + 2} ${p.y - 5} C ${p.x + 5} ${p.y - 5} ${p.x + 5} ${p.y + 1} ${p.x + 7} ${p.y + 1}`} fill="none" stroke={s.color} strokeWidth={1.4} />
            ) : null}
            {/* question badge while parked */}
            <g opacity={0}>
              <animate attributeName="opacity" values={q.values} keyTimes={q.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <ALbl x={p.x} y={p.y < CY ? p.y - 25 : p.y + 27} size={12} fill={s.color}>
                {lang === "ar" ? s.ar : s.en}
              </ALbl>
            </g>
          </g>
        );
      })}

      {/* the robot dot — windowed holds at each station */}
      <g>
        <rect x={-8} y={-6} width={16} height={12} rx={4} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
        <circle cx={-2.5} cy={0} r={1.5} fill={CYAN} />
        <circle cx={2.5} cy={0} r={1.5} fill={CYAN} />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={RING} calcMode="linear" keyPoints={KP.map((v) => v.toFixed(4)).join(";")} keyTimes={KT.map((v) => v.toFixed(4)).join(";")} />
      </g>

      <ALbl x={CX} y={252} size={12} fill="var(--ink-2)">
        {L.oneCycleThree}
      </ALbl>
    </Amb>
  );
}

export const RB_QUESTIONS_LOOP_LABELS = {
  ar: "روبوت يدور على حلقة الأسئلة الثلاثة: أين أنا؟ ثم ماذا حولي؟ ثم ماذا أفعل؟ — ثم تعيد الدورة نفسها",
  en: "A robot rides the ring of three questions — where am I? what is around me? what next? — then the cycle begins again",
};
