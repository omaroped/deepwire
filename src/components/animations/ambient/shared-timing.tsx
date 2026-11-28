/* ============================================================
   Ambient shared — Timed + Ripple (split from shared.tsx, W6-P6.1
   file-size ratchet). Re-exported from ./shared (barrel).
   ============================================================ */

"use client";

import React from "react";
import { cl01, sanitizeKeyTimes } from "./shared";

/* ---------- Timed: phase group with 3% fade (rule 3) ---------- */

export function Timed({
  start,
  end,
  dur = 12,
  children,
  motionMap,
}: {
  /** window [start, end] as cycle fractions */
  start: number;
  end: number;
  dur?: number;
  children: React.ReactNode;
  /** motion-map claim "elementId:ideaId" (S300) — emitted as data-motion-map. */
  motionMap?: string;
}) {
  const s = cl01(start);
  const e = cl01(end);
  const fade = 0.03;
  // fade in at s over 3%, hold, fade out across the last 3% before e
  const tIn = Math.min(1, s + fade);
  const tOutStart = Math.max(0, e - fade);
  const kts = sanitizeKeyTimes([0, s, tIn, tOutStart, e, 1]);
  const ovs = kts.map((t) => (t <= s ? 0 : t < tIn ? 1 : t <= tOutStart ? 1 : t < e ? 0 : 0));
  return (
    <g {...(motionMap ? { "data-motion-map": motionMap } : {})}>
      <animate
        attributeName="opacity"
        values={ovs.join(";")}
        keyTimes={kts.join(";")}
        dur={`${dur}s`}
        repeatCount="indefinite"
      />
      {children}
    </g>
  );
}

/* ---------- Ripple: broadcast moment ---------- */

export function Ripple({
  x,
  y,
  start,
  dur = 12,
  color = "var(--net-cyan)",
  maxR = 60,
  motionMap,
}: {
  x: number;
  y: number;
  start: number;
  dur?: number;
  color?: string;
  maxR?: number;
  /** motion-map claim "elementId:ideaId" (S300) — emitted as data-motion-map. */
  motionMap?: string;
}) {
  /* Step 8 — REAL BUG FIX: the r animation previously carried 2
     values against 4 keyTimes; per SMIL, a mismatched keyTimes
     list is IGNORED — the radius grew linearly across the WHOLE
     cycle while opacity gated the window, so every ripple
     appeared mid-growth instead of expanding from center.
     Values and keyTimes now match count-for-count: r rests at 0
     until `start`, expands 0→maxR across the window, and the
     stroke fades linearly while expanding (classic sonar). */
  const s = cl01(start);
  const e = Math.min(1, s + 0.25);
  const kts = sanitizeKeyTimes([0, s, e]);
  const ovs = kts.map((t) => (t <= s ? 0 : t < e ? 0.85 : 0));
  const rvs = kts.map((t) => (t <= s ? 0 : t < e ? maxR : maxR));
  return (
    <g {...(motionMap ? { "data-motion-map": motionMap } : {})}>
    <circle cx={x} cy={y} r={0} fill="none" stroke={color} strokeWidth={1.6}>
      <animate attributeName="r" values={rvs.join(";")} keyTimes={kts.join(";")} dur={`${dur}s`} repeatCount="indefinite" />
      <animate attributeName="opacity" values={ovs.join(";")} keyTimes={kts.join(";")} dur={`${dur}s`} repeatCount="indefinite" />
    </circle>
    </g>
  );
}
