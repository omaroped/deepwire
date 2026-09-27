"use client";

/* ============================================================
   M56 — rb-middleware ambient loop (480×270, pure SMIL, 12s)
   The topic bus: a named channel runs across the middle; a
   publisher node above emits message dots that ride the bus
   (windowed animateMotion), and two subscribers below receive
   them — each dot "arrives" (subscriber dot pulse) exactly when
   the message reaches its drop point on the wire. Causal,
   exact, endlessly repeating.
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-robotics)";

const BUS_Y = 140;
const BUS_X1 = 120;
const BUS_X2 = 400;

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  publisher: string;
  subA: string;
  subB: string;
  oneTopicEvery: string;
};

export const RB_MIDDLEWARE_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    publisher: "ناشر",
    subA: "مشترك أ",
    subB: "مشترك ب",
    oneTopicEvery: "موضوع واحد يصل كل المشتركين",
  },
  en: {
    publisher: "publisher",
    subA: "sub A",
    subB: "sub B",
    oneTopicEvery: "one topic, every subscriber",
  },
};

export function RbMiddlewareLoop({ lang }: AmbientSceneProps) {
  const L = RB_MIDDLEWARE_LOOP_TEXTS[lang ?? "ar"];
  /* three messages leave the publisher at 0.08 / 0.42 / 0.76,
     each riding to the bus end over 0.2 of the cycle */
  const msgs = [
    { start: 0.08, color: CYAN },
    { start: 0.42, color: GREEN },
    { start: 0.76, color: VIOLET },
  ];
  /* subscriber pulses fire when each message crosses their tap x */
  const tapA = 250; /* subscriber A tap point */
  const tapB = 360; /* subscriber B tap point */
  const crossA = (start: number) => start + 0.2 * ((tapA - 90) / (BUS_X2 - 90));
  const crossB = (start: number) => start + 0.2 * ((tapB - 90) / (BUS_X2 - 90));
  return (
    <Amb title="A ROS topic bus: the publisher's messages ride the wire and tap into every subscriber as they pass">
      {/* the publisher node */}
      <g>
        <rect x={30} y={44} width={120} height={44} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <ALbl x={90} y={66} size={12} fill={ACC}>
          {L.publisher}
        </ALbl>
        <line x1={90} y1={88} x2={90} y2={BUS_Y - 12} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="3 4" />
      </g>

      {/* the bus */}
      <line x1={BUS_X1} y1={BUS_Y} x2={BUS_X2} y2={BUS_Y} stroke="var(--ink-3)" strokeWidth={2} />
      <AChip x={180} y={106} label="/topic" color={ACC} fontSize={12} />
      {/* message drop points */}
      {[tapA, tapB].map((x) => (
        <circle key={x} cx={x} cy={BUS_Y} r={3.4} fill="var(--ink-2)" />
      ))}

      {/* subscribers below the taps */}
      {[
        { x: tapA, label: L.subA, c: GREEN },
        { x: tapB, label: L.subB, c: VIOLET },
      ].map((s) => (
        <g key={s.label}>
          <line x1={s.x} y1={BUS_Y} x2={s.x} y2={196} stroke={s.c} strokeWidth={1.4} strokeDasharray="3 4" opacity={0.7} />
          <rect x={s.x - 42} y={196} width={84} height={36} rx={9} fill="var(--card)" stroke={s.c} strokeWidth={1.8} />
          <ALbl x={s.x} y={214} size={12} fill={s.c}>
            {s.label}
          </ALbl>
        </g>
      ))}

      {/* the messages riding the bus (windowed) */}
      {msgs.map((m, i) => (
        <g key={i}>
          <rect x={-17} y={-9} width={34} height={18} rx={5} fill="var(--card)" stroke={m.color} strokeWidth={1.6} />
          <rect x={-10} y={-4} width={20} height={8} rx={2} fill={m.color} opacity={0.35} />
          <animateMotion
            dur={`${DUR}s`}
            repeatCount="indefinite"
            path={`M 90 ${BUS_Y - 14} L 90 ${BUS_Y} L ${BUS_X2} ${BUS_Y}`}
            calcMode="linear"
            keyPoints={`0;0;1;1`}
            keyTimes={`0;${m.start.toFixed(4)};${(m.start + 0.2).toFixed(4)};1`}
          />
          <animate
            attributeName="opacity"
            values={`0;0;1;1;0;0`}
            keyTimes={`0;${m.start.toFixed(4)};${(m.start + 0.02).toFixed(4)};${(m.start + 0.18).toFixed(4)};${(m.start + 0.2).toFixed(4)};1`}
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
        </g>
      ))}

      {/* subscriber arrival pulses — exactly when each message crosses the tap */}
      {msgs.map((m, i) =>
        [
          { x: tapA, at: crossA(m.start) },
          { x: tapB, at: crossB(m.start) },
        ].map((t, j) => {
          const p = pulseAnim(t.at, 0.015, 0.05, 1);
          return (
            <circle key={`${i}-${j}`} cx={t.x} cy={BUS_Y} r={4.5} fill="none" stroke={m.color} strokeWidth={1.6} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              {/* Step 8 — r derived from p.values: count always matches */}
              <animate
                attributeName="r"
                values={p.values.split(";").map((v) => (Number(v) > 0.5 ? 9 : 3)).join(";")}
                keyTimes={p.keyTimes}
                dur={`${DUR}s`}
                repeatCount="indefinite"
              />
            </circle>
          );
        })
      )}

      <ALbl x={240} y={256} size={12} fill="var(--ink-2)">
        {L.oneTopicEvery}
      </ALbl>
    </Amb>
  );
}

export const RB_MIDDLEWARE_LOOP_LABELS = {
  ar: "رسائل الناشر تركب ناقل الموضوع وتمسّ كل مشترك لحظة مرورها به — دون أن يعرف الناشر من هناك",
  en: "The publisher's messages ride the topic bus, tapping every subscriber as they pass — the publisher never knows who is there",
};
