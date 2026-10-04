"use client";

/* ============================================================
   Rb-timeline guided scene (960×540)
   Six decades in five scenes:
   1. 1961 — the hydraulic Unimate lifting a glowing casting
   2. 1970s — Stanford Arm (1969) + SCARA (1978): electric finesse
   3. 1990s — AIBO wags its tail in the living room, Furbys on shelves
   4. 2002 — the Roomba zigzags the floor and docks
   5. now — Baxter beside a worker, Atlas leaping, Optimus striding
   ============================================================ */

import { Scene, Lbl } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbTimelineLabels } from "./rb-timeline-labels";
import { ACC } from "./rb-timeline-tokens";
import { Step1961, Step1970s } from "./rb-timeline-parts-early";
import { Step1990s, Step2002, StepNow } from "./rb-timeline-parts-late";

export function RbTimelineScene({ step, labels }: GuidedSceneProps<RbTimelineLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-04 · SIX DECADES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <Step1961 labels={L} /> : null}
      {step === 1 ? <Step1970s labels={L} /> : null}
      {step === 2 ? <Step1990s labels={L} /> : null}
      {step === 3 ? <Step2002 labels={L} /> : null}
      {step === 4 ? <StepNow labels={L} /> : null}
    </Scene>
  );
}
