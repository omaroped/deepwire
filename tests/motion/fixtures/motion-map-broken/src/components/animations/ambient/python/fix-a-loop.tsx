"use client";

/* S303 BROKEN fixture — three defects planted:
   1. the spark is a DECORATIVE MOVER: an <animate> whose parent
      carries no data-motion-map (the step's acceptance defect)
   2. gamma is declared but never claimed (dead-idea, in content)
   3. nothing else — roller and convoy are honestly mapped */
import React from "react";
import { FlowDot } from "../shared";

const DUR = 10;

export function FixALoop() {
  return (
    <svg viewBox="0 0 480 270">
      <circle data-motion-map="roller:beta" cx={60} cy={200} r={3} opacity={0.4}>
        <animate attributeName="opacity" values="0.4;0.6;0.4" dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>
      <FlowDot path="M 40 150 L 440 150" dur={DUR} index={0} count={2} data-motion-map="convoy:alpha" />
      {/* the decorative mover — unmapped, the gate must fail here */}
      <circle cx={240} cy={60} r={4} fill="var(--accent)">
        <animate attributeName="cy" values="60;80;60" dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
