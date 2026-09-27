"use client";

/* ============================================================
   M60 — rb-architectures ambient loop (480×270, pure SMIL, 11s)
   The alternating architecture: first the client-server
   handshake (a request dot crosses to the server, the service
   board pulses, the reply returns), then the subsumption stack
   (three layers pulse bottom-up, the suppression arrows flash
   as the higher layer overrides). Two eras, one cycle.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 11;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  client: string;
  server: string;
  clientServer: string;
  subsumption: string;
};

export const RB_ARCHITECTURES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    client: "عميل",
    server: "خادم",
    clientServer: "عميل وخادم",
    subsumption: "طبقات الإخضع",
  },
  en: {
    client: "client",
    server: "server",
    clientServer: "client & server",
    subsumption: "subsumption",
  },
};

export function RbArchitecturesLoop({ lang }: AmbientSceneProps) {
  const L = RB_ARCHITECTURES_LOOP_TEXTS[lang ?? "ar"];
  /* era 1: handshake [0.04, 0.5]; era 2: subsumption [0.54, 0.96] */
  const req = pulseAnim(0.06, 0.02, 0.1, 1);
  const board = pulseAnim(0.2, 0.02, 0.14, 1);
  const rep = pulseAnim(0.38, 0.02, 0.1, 1);
  const l1 = pulseAnim(0.56, 0.03, 0.08, 1);
  const l2 = pulseAnim(0.68, 0.03, 0.08, 1);
  const l3 = pulseAnim(0.8, 0.03, 0.08, 1);
  return (
    <Amb title="Client and server shaking hands, then the subsumption stack pulsing bottom-up">
      {/* ---------- era 1: client & server (left half) ---------- */}
      {/* client */}
      <g>
        <rect x={30} y={150} width={90} height={50} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        {/* the client label — clears the inner panel border below */}
        <ALbl x={75} y={164} size={12} fill={CYAN}>
          {L.client}
        </ALbl>
        <rect x={52} y={172} width={46} height={20} rx={4} fill="var(--panel)" stroke={CYAN} strokeWidth={1.2} />
      </g>
      {/* server robot */}
      <g>
        <rect x={200} y={138} width={110} height={74} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
        <rect x={226} y={158} width={40} height={26} rx={7} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <circle cx={238} cy={188} r={5.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
        <circle cx={254} cy={188} r={5.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
        {/* the server label sits below the service-board lines
            (never on top of them — text-on-line collision fix) */}
        <ALbl x={288} y={204} size={12} fill={VIOLET}>
          {L.server}
        </ALbl>
        {/* the service board lines */}
        {[0, 1, 2].map((i) => (
          <line key={i} x1={272} y1={156 + i * 12} x2={298} y2={156 + i * 12} stroke={VIOLET} strokeWidth={1.4} opacity={0.6} />
        ))}
        {/* board pulse */}
        <g opacity={0}>
          <animate attributeName="opacity" values={board.values} keyTimes={board.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          {[0, 1, 2].map((i) => (
            <line key={`b${i}`} x1={272} y1={156 + i * 12} x2={298} y2={156 + i * 12} stroke={GREEN} strokeWidth={1.8} />
          ))}
        </g>
      </g>
      {/* the request + reply dots */}
      <circle r={4} fill={CYAN}>
        <animate attributeName="opacity" values={req.values} keyTimes={req.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path="M 120 168 L 200 168" calcMode="linear" keyPoints={`0;0;1;1`} keyTimes={`0;0.06;0.16;1`} />
      </circle>
      <circle r={4} fill={GREEN}>
        <animate attributeName="opacity" values={rep.values} keyTimes={rep.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path="M 200 200 L 120 200" calcMode="linear" keyPoints={`0;0;1;1`} keyTimes={`0;0.38;0.48;1`} />
      </circle>

      {/* ---------- era 2: subsumption stack (right) ---------- */}
      {[
        { y: 216, c: DANGER, ar: "تجنّب", en: "avoid" },
        { y: 168, c: AMBER, ar: "تجوال", en: "wander" },
        { y: 120, c: GREEN, ar: "استكشاف", en: "explore" },
      ].map((ly, i) => {
        const p = [l1, l2, l3][i];
        return (
          <g key={ly.en}>
            <rect x={352} y={ly.y - 16} width={104} height={32} rx={8} fill="var(--card)" stroke={ly.c} strokeWidth={1.6} />
            <ALbl x={404} y={ly.y + 1} size={12} fill={ly.c}>
              {lang === "ar" ? ly.ar : ly.en}
            </ALbl>
            {/* the pulse fill */}
            <rect x={352} y={ly.y - 16} width={104} height={32} rx={8} fill={ly.c} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            {/* suppression arrows down the right edge */}
            {i > 0 ? (
              <g opacity={0}>
                <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
                <path d={`M 466 ${ly.y} L 478 ${ly.y} L 478 ${ly.y + 34} L 468 ${ly.y + 34}`} fill="none" stroke={ly.c} strokeWidth={1.6} />
                <path d={`M 468 ${ly.y + 34} l 8 -4 l 0 8 z`} fill={ly.c} />
              </g>
            ) : null}
          </g>
        );
      })}

      {/* era captions */}
      <g opacity={0}>
        <animate attributeName="opacity" values={pulseAnim(0.08, 0.02, 0.3, 1).values} keyTimes={pulseAnim(0.08, 0.02, 0.3, 1).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={160} y={252} size={12} fill={CYAN}>
          {L.clientServer}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={pulseAnim(0.58, 0.02, 0.32, 1).values} keyTimes={pulseAnim(0.58, 0.02, 0.32, 1).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={404} y={252} size={12} fill={GREEN}>
          {L.subsumption}
        </ALbl>
      </g>

      {/* era divider */}
      <line x1={330} y1={40} x2={330} y2={250} stroke="var(--hairline)" strokeWidth={1.2} strokeDasharray="2 6" opacity={0.6} />
    </Amb>
  );
}

export const RB_ARCHITECTURES_LOOP_LABELS = {
  ar: "نمطان يتناوبان: عميل يتصافح مع خادم الروبوت وخدماته، ثم طبقات الإخضع تنبض من القاع إلى الأعلى",
  en: "Two patterns alternate: a client shaking hands with the robot's service board, then the subsumption layers pulsing bottom-up",
};
