/* ============================================================
   Ambient shared — GlowNode (split from shared.tsx, W6-P6.1
   file-size ratchet; D8 lead). Pure SMIL pulsing node with an
   optional motion-map claim (S300).
   ============================================================ */

"use client";

import React from "react";

export function GlowNode({
  x,
  y,
  r = 6,
  color = "var(--net-cyan)",
  dur = 9,
  motionMap,
}: {
  x: number;
  y: number;
  r?: number;
  color?: string;
  dur?: number;
  /** motion-map claim "elementId:ideaId" (S300 law) — emitted as
   *  data-motion-map on the root so the gate sees the claim. */
  motionMap?: string;
}) {
  return (
    <g {...(motionMap ? { "data-motion-map": motionMap } : {})}>
      <circle cx={x} cy={y} r={r} fill={color}>
        <animate attributeName="r" values={`${r};${r * 1.45};${r}`} dur={`${dur}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;.45;1" dur={`${dur}s`} repeatCount="indefinite" />
      </circle>
      <circle cx={x} cy={y} r={r * 2.4} fill="none" stroke={color} strokeWidth={1} opacity={0.25}>
        <animate attributeName="r" values={`${r * 2};${r * 3.2};${r * 2}`} dur={`${dur}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.35;0;0.35" dur={`${dur}s`} repeatCount="indefinite" />
      </circle>
    </g>
  );
}
