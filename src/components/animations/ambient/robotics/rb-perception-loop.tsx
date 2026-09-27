"use client";

/* ============================================================
   M53 — rb-perception ambient loop (480×270, pure SMIL, 11s)
   The scanning eye: a sensor arc sweeps left-right over a
   scene (a wall, a pillar, a door gap). Wherever the beam
   falls, points light up (phase-locked pulse groups); the
   fused estimate blob at the bottom stays lit and slowly
   tightens — perception converting sweeps into a steady world.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 11;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const ACC = "var(--mod-robotics)";

/* the scene: wall segments + pillar + door gap on a baseline */
const BASE = 208;

/* beam sweep: the eye pivots at (240, 60), beam length 150,
   sweeping angle from -52° to +52° (from vertical) */
const EYE = { x: 240, y: 56 };
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  fusedWorld: string;
  scan: string;
};

export const RB_PERCEPTION_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    fusedWorld: "العالم المدمج",
    scan: "مسح",
  },
  en: {
    fusedWorld: "fused world",
    scan: "scan",
  },
};

export function RbPerceptionLoop({ lang }: AmbientSceneProps) {
  const L = RB_PERCEPTION_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title="A sensor beam sweeping the scene: points light where it lands, and the fused world holds steady">
      {/* baseline + scene furniture */}
      <line x1={40} y1={BASE} x2={440} y2={BASE} stroke="var(--ink-3)" strokeWidth={1.6} />
      {/* wall points on the baseline */}
      {Array.from({ length: 24 }).map((_, i) => (
        <circle key={i} cx={52 + i * 15} cy={BASE - 4} r={1.8} fill="var(--ink-2)" opacity={0.4} />
      ))}
      {/* the pillar */}
      <rect x={196} y={BASE - 52} width={26} height={52} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
      {/* the door gap */}
      <rect x={330} y={BASE - 40} width={40} height={40} rx={4} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" />

      {/* the sensing eye */}
      <g>
        <circle cx={EYE.x} cy={EYE.y} r={11} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <circle cx={EYE.x} cy={EYE.y} r={4} fill={CYAN} />
      </g>

      {/* the sweeping beam — pivot at the eye, sweeping ±52° */}
      <g>
        <line x1={EYE.x} y1={EYE.y} x2={EYE.x} y2={EYE.y + 150} stroke={CYAN} strokeWidth={1.6} strokeLinecap="round" opacity={0.7} />
        <circle cx={EYE.x} cy={EYE.y + 150} r={3} fill={CYAN} opacity={0.9}>
          <animate attributeName="opacity" values="0.9;0.5;0.9" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <animateTransform
          attributeName="transform"
          type="rotate"
          values={`-52 ${EYE.x} ${EYE.y}; 52 ${EYE.x} ${EYE.y}; -52 ${EYE.x} ${EYE.y}`}
          keyTimes="0;0.5;1"
          dur={`${DUR}s`}
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
        />
      </g>

      {/* pulse groups: points light when the beam passes their bearing
          (beam angle sweeps -52→52 over [0,0.5], back over [0.5,1]) */}
      {[70, 130, 209, 290, 350, 400].map((px, i) => {
        /* bearing of point (px, BASE-6) from the eye */
        const dx = px - EYE.x;
        const dy = BASE - 6 - EYE.y;
        const ang = Math.atan2(dx, dy) * (180 / Math.PI);
        const frac = (ang + 52) / 104; /* fraction of the outward sweep */
        /* quantized to 4 decimals — atan2 differs in the final ULP between
           the SSR engine and the browser; raw floats once leaked into
           keyTimes and broke hydration */
        const tHit = Math.round(Math.min(0.46, Math.max(0.04, frac * 0.5)) * 10000) / 10000;
        const p = pulseAnim(tHit, 0.015, 0.06, 1);
        return (
          <g key={px}>
            <circle cx={px} cy={BASE - 6} r={3.4} fill={GREEN} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={px} cy={BASE - 6} r={1.6} fill="var(--ink-2)" opacity={0.45} />
            {i === 2 ? (
              <circle cx={px} cy={BASE - 60} r={3.4} fill={AMBER} opacity={0}>
                <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              </circle>
            ) : null}
          </g>
        );
      })}

      {/* the fused world — a steady, slowly breathing map strip */}
      <g>
        <rect x={130} y={236} width={220} height={20} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={1.4} />
        <line x1={146} y1={246} x2={334} y2={246} stroke={GREEN} strokeWidth={2.4}>
          {/* 5.5s tiles DUR=11 exactly (S294) — was 4s (44s LCM); 2.2s neighbour is legal, left alone */}
          <animate attributeName="opacity" values="0.55;1;0.55" dur="5.5s" repeatCount="indefinite" />
        </line>
        <ALbl x={240} y={262} size={12} fill={GREEN}>
          {L.fusedWorld}
        </ALbl>
      </g>

      <ALbl x={60} y={70} size={12} fill="var(--ink-2)">
        {L.scan}
      </ALbl>
    </Amb>
  );
}

export const RB_PERCEPTION_LOOP_LABELS = {
  ar: "شعاع استشعار يكنس المشهد يمينًا ويسارًا، فتضيء النقاط حيث يمر، بينما يبقى العالم المدمج ثابتًا يتنفس بهدوء",
  en: "A sensing beam sweeps the scene back and forth, lighting points where it lands, while the fused world holds steady below",
};
