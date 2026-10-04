"use client";

/* ============================================================
   Q7.5 exemplar surface — DEV ONLY (gated + noindexed by the
   route's page.tsx, same pattern as proto/phone).

   Renders the two fully-implemented archetypes (flow, timeline)
   in BOTH locales from one authored graph + bilingual labels
   tree each — the exact artifacts a course package author would
   produce. One shared step/stepT controller drives all four
   stages so each beat screenshots identically.
   ============================================================ */

import React, { useState } from "react";
import { makeFlowScene, makeTimelineScene } from "@/components/animations/archetypes";
import type { Lang } from "@/lib/i18n/dictionaries";
import { FLOW_GRAPH, TIMELINE_GRAPH } from "./exemplar-graphs";
import { FLOW_EXEMPLAR_LABELS, TIMELINE_EXEMPLAR_LABELS } from "./exemplar-labels";

/* factories bound once (pure binds; components stay referentially stable) */
const FlowExemplar = makeFlowScene(FLOW_GRAPH, { dwg: "DWG ARC-FLOW · EXEMPLAR" });
const TimelineExemplar = makeTimelineScene(TIMELINE_GRAPH, {
  accentVar: "var(--mod-python)",
  dwg: "DWG ARC-TIMELINE · EXEMPLAR",
});

const STEPS = [0, 1, 2, 3, 4];
const LOCALES: Lang[] = ["ar", "en"];

function Stage({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--stage-bg)] shadow-sm">
        {children}
      </div>
      <figcaption className="mt-2 text-center text-xs font-medium tracking-wide text-[var(--ink-2)] opacity-70">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function ProtoArchetypesClient() {
  const [step, setStep] = useState(0);
  const [stepT, setStepT] = useState(0.5);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1000px] flex-col gap-6 px-4 py-8">
      <header className="flex flex-col gap-1">
        <p className="m-0 text-xs font-bold uppercase tracking-widest text-[var(--danger)]">
          dev only · not in the student flow · noindex
        </p>
        <h1 className="m-0 text-2xl font-bold">
          Q7.5 scene archetypes — flow + timeline exemplars
        </h1>
        <p className="m-0 text-sm text-[var(--ink-2)]">
          One graph + one bilingual labels tree per archetype; both locales render from the same
          data. Step walks the beats, stepT scrubs the player clock.
        </p>
      </header>

      {/* shared player controls */}
      <section
        aria-label="step and scrub controls"
        className="flex flex-wrap items-center gap-4 rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4"
      >
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide opacity-60">step</span>
          {STEPS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStep(s)}
              aria-pressed={step === s}
              className={`h-9 w-9 rounded-lg border text-sm font-semibold transition-colors ${
                step === s
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--card)]"
                  : "border-[var(--hairline)] bg-transparent hover:border-[var(--accent)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex min-w-52 flex-1 items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wide opacity-60">stepT</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(stepT * 100)}
            onChange={(e) => setStepT(Number(e.target.value) / 100)}
            className="h-9 flex-1 accent-[var(--accent)]"
            aria-label="scrub stepT"
          />
          <code className="w-10 text-right text-xs">{stepT.toFixed(2)}</code>
        </div>
      </section>

      {/* flow × both locales */}
      <section className="flex flex-col gap-3">
        <h2 className="m-0 text-lg font-bold">flow — makeFlowScene(FLOW_GRAPH)</h2>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {LOCALES.map((l) => (
            <Stage key={`flow-${l}`} caption={`flow · ${l} · step ${step}`}>
              <FlowExemplar step={step} stepT={stepT} labels={FLOW_EXEMPLAR_LABELS[l]} />
            </Stage>
          ))}
        </div>
      </section>

      {/* timeline × both locales */}
      <section className="flex flex-col gap-3">
        <h2 className="m-0 text-lg font-bold">timeline — makeTimelineScene(TIMELINE_GRAPH)</h2>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {LOCALES.map((l) => (
            <Stage key={`timeline-${l}`} caption={`timeline · ${l} · step ${step} · stepT ${stepT.toFixed(2)}`}>
              <TimelineExemplar step={step} stepT={stepT} labels={TIMELINE_EXEMPLAR_LABELS[l]} />
            </Stage>
          ))}
        </div>
      </section>
    </main>
  );
}
