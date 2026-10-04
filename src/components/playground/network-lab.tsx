"use client";

/* ============================================================
   Network Playground (مختبر الشبكات)
   The stage is a pure RENDERING of planJourney(): topology,
   wires, packet position, router lookup bubbles, and outcome
   stamps are all derived from (scenario, phase). The logic
   core (net.ts) does the real work — exact 32-bit IPv4 math,
   longest-prefix match, TTL accounting, ARP semantics.

   Live mode: sandbox-store params + a rAF journey clock
   (JOURNEY_MS). Audit mode: the exported NetworkStage alone,
   frozen at (scenario index, phase) — geometry pure of time.

   Q8.2 P6.1 module map (this file = orchestrator + barrel):
   - ./network-lab-engine — topology geometry + pure journey helpers
   - ./network-lab-stage  — NetworkStage (audit-probe SVG surface)
   - ./network-lab-panels — Controls/Header/RouteTable/EventLog cards
   ============================================================ */

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { LabComponentProps } from "@/lib/playground/types";
import { useSandboxStore } from "@/stores/sandbox";
import {
  planJourney,
  SCENARIOS,
  type DeviceId,
  type Journey,
  type Proto,
} from "@/lib/playground/network/net";
import { NETWORK_SPEC } from "./network-lab-texts";
import { NET_LAB_LABELS } from "./network-labels";
import { JOURNEY_MS } from "./network-lab-engine";
import { NetworkStage } from "./network-lab-stage";
import { ControlsCard, HeaderCard, RouteTableCard, EventLogCard } from "./network-lab-panels";

/* barrel stability: the audit probe + registries resolve the stage
   surface from this module (zero importer changes, Q8.2 P6.1) */
export { NetworkStage } from "./network-lab-stage";

/* ============================================================
   NetworkLab — the workbench (live) / audit stage (frozen)
   ============================================================ */

interface RunState {
  journey: Journey;
  phase: number;
  playing: boolean;
  runId: number;
}

export function NetworkLab({ lang, audit }: LabComponentProps) {
  const L = NET_LAB_LABELS[lang];

  /* ---------- audit mode: frozen scenario workbench ---------- */
  const scenario = audit ? SCENARIOS[audit.stateIndex % SCENARIOS.length] : null;
  const auditJourney = useMemo(
    () => (scenario ? planJourney(scenario.src, scenario.dst, scenario.proto) : null),
    [scenario]
  );

  const stored = useSandboxStore((s) => s.params[NETWORK_SPEC.owner]);
  const setValue = useSandboxStore((s) => s.setValue);
  const trigger = useSandboxStore((s) => s.trigger);
  const injectCount = useSandboxStore((s) => s.triggers[NETWORK_SPEC.owner]?.["inject"] ?? 0);

  const values = useMemo(() => {
    const out: Record<string, string> = {};
    for (const p of NETWORK_SPEC.params) {
      const raw = stored?.[p.id];
      if (p.id === "src") out.src = raw === "hostB" || raw === "hostC" ? raw : "hostA";
      else if (p.id === "proto") out.proto = raw === "udp" || raw === "icmp" ? raw : "tcp";
      else out.dst = typeof raw === "string" && raw.length > 0 ? raw.slice(0, 15) : "10.0.0.5";
    }
    return out;
  }, [stored]);

  const [run, setRun] = useState<RunState | null>(null);
  const replayRef = useRef(0);

  /* inject → plan + start the journey clock (reads latest values via ref
     so changing params doesn't re-trigger old journeys) */
  const valuesRef = useRef(values);
  useEffect(() => {
    valuesRef.current = values;
  }, [values]);
  useEffect(() => {
    if (injectCount === 0) return;
    const v = valuesRef.current;
    const journey = planJourney(v.src as DeviceId, v.dst, v.proto as Proto);
    setRun({ journey, phase: 0, playing: true, runId: injectCount });
  }, [injectCount]);

  /* replay the last journey without replanning */
  const onReplay = () => {
    setRun((r) => (r ? { ...r, phase: 0, playing: true, runId: r.runId + 1000 + ++replayRef.current } : r));
  };

  /* rAF journey clock — pure linear phase, events at exact fractions */
  const playing = run?.playing ?? false;
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / JOURNEY_MS;
      last = now;
      setRun((r) => {
        if (!r) return r;
        const phase = Math.min(1, r.phase + dt);
        return { ...r, phase, playing: phase < 1 };
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  /* ---------- audit render: full workbench frozen at (scenario, phase) ---------- */
  if (audit) {
    const frozenValues: Record<string, string> = {
      src: scenario?.src ?? "hostA",
      dst: scenario?.dst ?? "10.0.0.5",
      proto: scenario?.proto ?? "tcp",
    };
    return (
      <div
        className="flex w-full max-w-4xl flex-col gap-4"
        data-lab="network"
        data-lab-state={audit.stateIndex}
        data-lab-phase={audit.phase}
      >
        <div className="pointer-events-none">
          <ControlsCard
            lang={lang}
            values={frozenValues}
            onSetValue={() => undefined}
            onInject={() => undefined}
            onReplay={() => undefined}
            canReplay={false}
          />
        </div>
        <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
          <div className="bg-[var(--panel)] p-2">
            <NetworkStage lang={lang} journey={auditJourney} phase={audit.phase} proto={(scenario ? scenario.proto : "tcp") as Proto} />
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <HeaderCard lang={lang} journey={auditJourney} phase={audit.phase} src={frozenValues.src} dst={frozenValues.dst} proto={frozenValues.proto} />
          <RouteTableCard lang={lang} journey={auditJourney} phase={audit.phase} />
          <EventLogCard lang={lang} journey={auditJourney} phase={audit.phase} />
        </div>
      </div>
    );
  }

  /* ---------- live workbench ---------- */
  const journey = run?.journey ?? null;
  const phase = run?.phase ?? 0;

  return (
    <div className="flex flex-col gap-4" data-lab="network">
      <ControlsCard
        lang={lang}
        values={values}
        onSetValue={(id, v) => setValue(NETWORK_SPEC.owner, id, v)}
        onInject={() => trigger(NETWORK_SPEC.owner, "inject")}
        onReplay={onReplay}
        canReplay={run !== null && !run.playing}
      />

      <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)] shadow-sm">
        <div className="flex items-center gap-3 border-b border-[var(--hairline)] px-4 py-2.5" dir="ltr">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[var(--net-cyan)] opacity-90" />
            <span className="h-3 w-3 rounded-full bg-[var(--net-amber)] opacity-90" />
            <span className="h-3 w-3 rounded-full bg-[var(--net-green)] opacity-90" />
          </div>
          <div className="min-w-0 flex-1 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5">
            <span className="block truncate font-mono text-xs text-[var(--ink-2)]" dir="ltr">
              deepwire://playground/network
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5" dir="rtl">
            <Play className="h-3.5 w-3.5 text-[var(--accent-deep)]" aria-hidden="true" />
            <span className="text-[11px] font-bold text-[var(--accent-deep)]">{L.stageTitle.split("—")[0].trim()}</span>
          </div>
        </div>
        <div className="bg-[var(--panel)] p-2 sm:p-3">
          <NetworkStage lang={lang} journey={journey} phase={phase} proto={values.proto as Proto} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <HeaderCard lang={lang} journey={journey} phase={phase} src={values.src} dst={values.dst} proto={values.proto} />
        <RouteTableCard lang={lang} journey={journey} phase={phase} />
        <EventLogCard lang={lang} journey={journey} phase={phase} />
      </div>
    </div>
  );
}
