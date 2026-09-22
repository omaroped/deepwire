"use client";

/* S303 clean fixture — every motion source claims an idea.
   Imports resolve against the REAL ambient/shared.tsx via the
   gate's repo-fallback (the fixture tree carries no shared file). */
import React from "react";
import { FlowDot } from "../shared";

const DUR = 10;

export function FixALoop() {
  return (
    <svg viewBox="0 0 480 270">
      {/* mapped: the roller pulses with the belt rhythm */}
      <circle data-motion-map="roller:beta" cx={60} cy={200} r={3} opacity={0.4}>
        <animate attributeName="opacity" values="0.4;0.6;0.4" dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>
      {/* mapped: the convoy rides the wire */}
      <FlowDot path="M 40 150 L 440 150" dur={DUR} index={0} count={2} data-motion-map="convoy:alpha" />
    </svg>
  );
}
