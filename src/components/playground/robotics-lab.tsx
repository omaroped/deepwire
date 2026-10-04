"use client";

/* ============================================================
   Robotics Playground (ملعب الروبوتات)
   A draggable-target IK sandbox on the exact analytic solver
   (ik.ts) — proven bit-identical to the numpy oracle on 94
   fixtures (tests/ik-oracle.test.mjs). The stage renders the
   3R chain from the SOLVED angles, never from eyeballed
   geometry; the FK row re-derives the end-effector from the
   angles and shows the round-trip error live (NO FALSE GEOMETRY, verifiable by the learner at any instant).

   Drag: pointer events on the SVG converted to viewBox units;
   the target is stored arm-relative (base at BASE). Reach
   envelopes (r=235 max, r=25 inner hole) drawn as dashed
   truth-circles. Audit mode freezes (target, elbow) pairs.

   Q8.2 P6.1 module map (this file = orchestrator + barrel):
   - ./robotics-lab-engine — stage geometry constants + helpers
   - ./robotics-lab-stage  — RoboticsStage (audit-probe SVG surface)
   - ./robotics-lab-panels — MathPanel (law-of-cosines readout)
   ============================================================ */

import React, { useCallback, useMemo, useRef, useState } from "react";
import { Bot, Crosshair, RotateCcw, ShieldCheck } from "lucide-react";
import { dict } from "@/lib/i18n/dictionaries";
import type { LabComponentProps } from "@/lib/playground/types";
import { useSandboxStore } from "@/stores/sandbox";
import { AUDIT_TARGETS, ORACLE } from "@/lib/playground/robotics/ik";
import { ROBOTICS_LAB_LABELS } from "./robotics-labels";
import { ROBOTICS_SPEC } from "./robotics-lab-texts";
import { BASE, DEFAULT_TARGET, clampToStage } from "./robotics-lab-engine";
import { RoboticsStage } from "./robotics-lab-stage";
import { MathPanel } from "./robotics-lab-panels";

/* barrel stability: the audit probe resolves the stage surface
   from this module (zero importer changes, Q8.2 P6.1) */
export { RoboticsStage } from "./robotics-lab-stage";

/* ============================================================
   RoboticsLab — workbench (drag + controls) / audit (frozen)
   ============================================================ */

export function RoboticsLab({ lang, audit }: LabComponentProps) {
  const L = ROBOTICS_LAB_LABELS[lang];
  const d = dict(lang);

  /* sandbox params (persisted) */
  const stored = useSandboxStore((s) => s.params[ROBOTICS_SPEC.owner]);
  const setValue = useSandboxStore((s) => s.setValue);
  const elbow = stored?.elbow === "down" ? "down" : "up";
  const phiMode = stored?.phiMode === "manual" ? "manual" : "auto";
  const phiDeg = typeof stored?.phiDeg === "number" ? (stored.phiDeg as number) : 0;

  /* draggable target (arm-relative) */
  const [targetRel, setTargetRel] = useState<{ x: number; y: number }>(DEFAULT_TARGET);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  /* audit mode: frozen (target, elbow) pairs */
  const auditTarget = audit ? AUDIT_TARGETS[Math.floor(audit.stateIndex / 2) % AUDIT_TARGETS.length] : null;
  const auditElbowUp = audit ? audit.stateIndex % 2 === 0 : true;
  const effTarget = auditTarget ?? targetRel;
  const effElbowUp = audit ? auditElbowUp : elbow === "up";

  const phi = useMemo(() => {
    if (audit ? false : phiMode === "manual") return (phiDeg * Math.PI) / 180;
    return Math.atan2(effTarget.y, effTarget.x);
  }, [audit, phiMode, phiDeg, effTarget.x, effTarget.y]);

  /* pointer → viewBox conversion + drag handlers (on the wrapper div;
     events bubble up from the Scene's own <svg>) */
  const pointerToRel = useCallback((clientX: number, clientY: number): { x: number; y: number } | null => {
    const svg = wrapRef.current?.querySelector("svg");
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const scale = 960 / rect.width;
    const abs = clampToStage((clientX - rect.left) * scale, (clientY - rect.top) * scale);
    return { x: abs.x - BASE.x, y: abs.y - BASE.y };
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (audit) return;
      draggingRef.current = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
      const rel = pointerToRel(e.clientX, e.clientY);
      if (rel) setTargetRel(rel);
    },
    [audit, pointerToRel]
  );
  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      const rel = pointerToRel(e.clientX, e.clientY);
      if (rel) setTargetRel(rel);
    },
    [pointerToRel]
  );
  const onPointerUp = useCallback(() => {
    draggingRef.current = false;
  }, []);

  return (
    <div className="flex flex-col gap-4" data-lab="robotics" data-lab-state={audit ? audit.stateIndex : -1}>
      {/* controls */}
      <section className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-[var(--ink-3)]">{d.labs.robotics.elbowMode}</span>
          <div className="flex gap-1.5" role="radiogroup" aria-label={d.labs.robotics.elbowMode}>
            {(["up", "down"] as const).map((mode) => (
              <button
                key={mode}
                role="radio"
                aria-checked={elbow === mode}
                disabled={!!audit}
                onClick={() => setValue(ROBOTICS_SPEC.owner, "elbow", mode)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  elbow === mode
                    ? "border-[var(--mod-robotics)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                    : "border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] hover:border-[var(--mod-robotics)]"
                }`}
              >
                {mode === "up" ? d.labs.robotics.elbowUp : d.labs.robotics.elbowDown}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-[var(--ink-3)]">{L.math.phiLabel}</span>
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5" role="radiogroup" aria-label={L.math.phiLabel}>
              {(["auto", "manual"] as const).map((m) => (
                <button
                  key={m}
                  role="radio"
                  aria-checked={phiMode === m}
                  disabled={!!audit}
                  onClick={() => setValue(ROBOTICS_SPEC.owner, "phiMode", m)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                    phiMode === m
                      ? "border-[var(--mod-robotics)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                      : "border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] hover:border-[var(--mod-robotics)]"
                  }`}
                >
                  {m === "auto" ? L.math.phiRadial : L.math.phiManual}
                </button>
              ))}
            </div>
            {phiMode === "manual" && !audit ? (
              <input
                type="range"
                dir="ltr"
                min={-180}
                max={180}
                step={5}
                value={phiDeg}
                onChange={(e) => setValue(ROBOTICS_SPEC.owner, "phiDeg", Number(e.target.value))}
                aria-label={L.math.phiLabel}
                className="dw-range h-1.5 w-32 cursor-pointer appearance-none rounded-full bg-[var(--panel)] accent-[var(--mod-robotics)]"
              />
            ) : null}
          </div>
        </div>

        <div className="ms-auto flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--panel)] px-3 py-1.5 text-[10.5px] font-bold text-[var(--ink-3)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--net-green)]" aria-hidden="true" />
            {L.oracleBadge} · {ORACLE.caseCount}
          </span>
          {!audit ? (
            <button
              onClick={() => setTargetRel(DEFAULT_TARGET)}
              className="flex items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5 text-xs font-bold text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {d.common.reset}
            </button>
          ) : null}
        </div>
      </section>

      {/* stage */}
      <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)] shadow-sm">
        <div className="flex items-center gap-3 border-b border-[var(--hairline)] px-4 py-2.5" dir="ltr">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[var(--mod-robotics)] opacity-90" />
            <span className="h-3 w-3 rounded-full bg-[var(--net-amber)] opacity-90" />
            <span className="h-3 w-3 rounded-full bg-[var(--net-green)] opacity-90" />
          </div>
          <div className="min-w-0 flex-1 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5">
            <span className="block truncate font-mono text-xs text-[var(--ink-2)]" dir="ltr">
              deepwire://playground/robotics
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5" dir="rtl">
            <Bot className="h-3.5 w-3.5 text-[var(--accent-deep)]" aria-hidden="true" />
            <span className="text-[11px] font-bold text-[var(--accent-deep)]">IK · 3R</span>
          </div>
        </div>
        <div className="bg-[var(--panel)] p-2 sm:p-3">
          <div
            ref={wrapRef}
            className="touch-none"
            style={{ cursor: audit ? undefined : "crosshair" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <RoboticsStage lang={lang} targetRel={effTarget} elbowUp={effElbowUp} phi={phi} />
          </div>
        </div>
      </div>

      {/* math + hint */}
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <MathPanel lang={lang} targetRel={effTarget} elbowUp={effElbowUp} phi={phi} />
        <section className="flex flex-col gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
            <Crosshair className="h-4 w-4 text-[var(--mod-robotics)]" aria-hidden="true" />
            {d.labs.robotics.panelTitle}
          </div>
          <p className="text-[11.5px] leading-relaxed text-[var(--ink-2)]">{d.labs.robotics.dragHint}</p>
          <div className="mt-auto grid gap-1.5">
            <div className="flex items-center justify-between rounded-lg bg-[var(--panel)] px-3 py-1.5">
              <span className="text-[11px] font-semibold text-[var(--ink-3)]">{L.link1}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[var(--panel)] px-3 py-1.5">
              <span className="text-[11px] font-semibold text-[var(--ink-3)]">{L.link2}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[var(--panel)] px-3 py-1.5">
              <span className="text-[11px] font-semibold text-[var(--ink-3)]">{L.wrist}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
