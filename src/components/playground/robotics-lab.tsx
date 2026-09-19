"use client";

/* ============================================================
   M80 — Robotics Playground (ملعب الروبوتات)
   A draggable-target IK sandbox on the exact analytic solver
   (ik.ts) — proven bit-identical to the numpy oracle on 94
   fixtures (tests/ik-oracle.test.mjs). The stage renders the
   3R chain from the SOLVED angles, never from eyeballed
   geometry; the FK row re-derives the end-effector from the
   angles and shows the round-trip error live (NO FALSE
   GEOMETRY, verifiable by the learner at any instant).

   Drag: pointer events on the SVG converted to viewBox units;
   the target is stored arm-relative (base at BASE). Reach
   envelopes (r=235 max, r=25 inner hole) drawn as dashed
   truth-circles. Audit mode freezes (target, elbow) pairs.
   ============================================================ */

import React, { useCallback, useMemo, useRef, useState } from "react";
import { Bot, Crosshair, RotateCcw, ShieldCheck, TriangleAlert } from "lucide-react";
import { Scene, Lbl, Bearing } from "@/components/animations/shared";
import { dict } from "@/lib/i18n/dictionaries";
import type { Lang } from "@/lib/i18n/dictionaries";
import type { LabComponentProps } from "@/lib/playground/types";
import type { SandboxSpec } from "@/lib/sandbox/types";
import { useSandboxStore } from "@/stores/sandbox";
import {
  ARM,
  REACH_MAX,
  WRIST_MIN,
  solveIk,
  fk,
  AUDIT_TARGETS,
  ORACLE,
} from "@/lib/playground/robotics/ik";
import { ROBOTICS_LAB_LABELS } from "./robotics-labels";

const BASE = { x: 480, y: 300 };
const STAGE_MARGIN = 34;

const ROBOTICS_SPEC: SandboxSpec = {
  owner: "robotics-lab",
  params: [
    {
      id: "elbow",
      kind: "select",
      label: { ar: "وضع المرفق", en: "Elbow mode" },
      default: "up",
      options: [
        { value: "up", label: { ar: "مرفق أعلى", en: "Elbow up" } },
        { value: "down", label: { ar: "مرفق أسفل", en: "Elbow down" } },
      ],
    },
    {
      id: "phiMode",
      kind: "select",
      label: { ar: "زاوية القابض φ", en: "Gripper angle φ" },
      default: "auto",
      options: [
        { value: "auto", label: { ar: "تلقائية (شعاعية)", en: "Auto (radial)" } },
        { value: "manual", label: { ar: "يدوية", en: "Manual" } },
      ],
    },
    {
      id: "phiDeg",
      kind: "range",
      label: { ar: "φ (يدوية)", en: "φ (manual)" },
      default: 0,
      min: -180,
      max: 180,
      step: 5,
      unit: "°",
    },
  ],
};

/* ---------- geometry helpers ---------- */

const deg = (rad: number): string => {
  const d = (rad * 180) / Math.PI;
  const norm = ((d + 180) % 360) - 180;
  return norm.toFixed(1);
};

function clampToStage(x: number, y: number): { x: number; y: number } {
  return {
    x: Math.max(STAGE_MARGIN, Math.min(960 - STAGE_MARGIN, x)),
    y: Math.max(STAGE_MARGIN, Math.min(540 - STAGE_MARGIN, y)),
  };
}

/* ============================================================
   RoboticsStage — pure SVG rendering of the solved arm.
   Exported for the audit probe.
   ============================================================ */

export function RoboticsStage({
  lang,
  targetRel,
  elbowUp,
  phi,
}: {
  lang: Lang;
  targetRel: { x: number; y: number };
  elbowUp: boolean;
  phi: number;
}) {
  const L = ROBOTICS_LAB_LABELS[lang];
  const sol = solveIk(targetRel.x, targetRel.y, phi, elbowUp);
  const angles = sol.angles ?? sol.stretchedAngles;
  const [th1, th2, th3] = angles;

  /* FK from the RENDERED angles — the live no-false-geometry check */
  const ee = fk(angles);
  const targetAbs = { x: BASE.x + targetRel.x, y: BASE.y + targetRel.y };

  /* joint positions (all derived from solved angles) */
  const j1 = { x: BASE.x + ARM.l1 * Math.cos(th1), y: BASE.y + ARM.l1 * Math.sin(th1) };
  const j2 = { x: j1.x + ARM.l2 * Math.cos(th1 + th2), y: j1.y + ARM.l2 * Math.sin(th1 + th2) };
  const ee2 = { x: j2.x + ARM.l3 * Math.cos(th1 + th2 + th3), y: j2.y + ARM.l3 * Math.sin(th1 + th2 + th3) };
  void ee;

  /* gripper prongs perpendicular to the EE direction */
  const eeDir = th1 + th2 + th3;
  const px = Math.cos(eeDir + Math.PI / 2);
  const py = Math.sin(eeDir + Math.PI / 2);
  const tip = { x: ee2.x + 10 * Math.cos(eeDir), y: ee2.y + 10 * Math.sin(eeDir) };

  /* verdict badge: clamped inside the stage (free drags can push the
     target to the edges) + label-yield boxes for the reach labels */
  const badgePos = {
    x: Math.max(54, Math.min(906, targetAbs.x)),
    y: targetAbs.y < 160 ? targetAbs.y + 84 : targetAbs.y - 62,
  };
  const badgeBox = { x: badgePos.x - 48, y: badgePos.y - 16, w: 96, h: 32 };
  const hits = (b: { x: number; y: number; w: number; h: number }) =>
    Math.min(badgeBox.x + badgeBox.w, b.x + b.w) - Math.max(badgeBox.x, b.x) > 0 &&
    Math.min(badgeBox.y + badgeBox.h, b.y + b.h) - Math.max(badgeBox.y, b.y) > 0;
  const badgeHitsReachMax = hits({ x: BASE.x - 58, y: BASE.y - REACH_MAX - 22, w: 116, h: 18 });
  const badgeHitsReachMin = hits({ x: BASE.x - 52, y: BASE.y - WRIST_MIN - 23, w: 104, h: 16 });

  return (
    <Scene dwg="RB-LAB-01" accentVar="var(--mod-robotics)" title={L.stageTitle}>
      {/* reach envelopes — geometric truth circles (labels yield while
          the verdict badge crosses their zone: label-yield law) */}
      <circle cx={BASE.x} cy={BASE.y} r={REACH_MAX} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="5 7" opacity={0.7} />
      <circle cx={BASE.x} cy={BASE.y} r={WRIST_MIN} fill="none" stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="2 5" opacity={0.7} />
      <Lbl x={BASE.x} y={BASE.y - REACH_MAX - 14} size={10.5} fill="var(--ink-3)" weight={500} opacity={badgeHitsReachMax ? 0 : 1}>
        {L.reachMax}
      </Lbl>
      <Lbl x={BASE.x} y={BASE.y - WRIST_MIN - 16} size={10} fill="var(--ink-3)" weight={500} opacity={badgeHitsReachMin ? 0 : 1}>
        {L.reachMin}
      </Lbl>

      {/* base pedestal */}
      <path
        d={`M ${BASE.x - 34} ${BASE.y + 12} L ${BASE.x - 22} ${BASE.y - 6} L ${BASE.x + 22} ${BASE.y - 6} L ${BASE.x + 34} ${BASE.y + 12} Z`}
        fill="var(--panel)"
        stroke="var(--ink-2)"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <line x1={BASE.x - 44} y1={BASE.y + 12} x2={BASE.x + 44} y2={BASE.y + 12} stroke="var(--ink-2)" strokeWidth={2.4} strokeLinecap="round" />

      {/* desired vector: base → target */}
      <line
        x1={BASE.x}
        y1={BASE.y}
        x2={targetAbs.x}
        y2={targetAbs.y}
        stroke={sol.reachable ? "var(--mod-robotics)" : "var(--danger)"}
        strokeWidth={1.4}
        strokeDasharray="4 6"
        opacity={0.8}
      />

      {/* the 3R chain — drawn from solved angles only */}
      <g strokeLinecap="round">
        {/* L1 */}
        <line x1={BASE.x} y1={BASE.y} x2={j1.x} y2={j1.y} stroke="var(--mod-robotics)" strokeWidth={10} opacity={0.92} />
        <line x1={BASE.x} y1={BASE.y} x2={j1.x} y2={j1.y} stroke="var(--card)" strokeWidth={3} opacity={0.85} />
        {/* L2 */}
        <line x1={j1.x} y1={j1.y} x2={j2.x} y2={j2.y} stroke="var(--mod-robotics)" strokeWidth={8} opacity={0.92} />
        <line x1={j1.x} y1={j1.y} x2={j2.x} y2={j2.y} stroke="var(--card)" strokeWidth={2.5} opacity={0.85} />
        {/* L3 wrist */}
        <line x1={j2.x} y1={j2.y} x2={ee2.x} y2={ee2.y} stroke="var(--ink-2)" strokeWidth={5} />
      </g>

      {/* gripper prongs */}
      <g stroke="var(--ink)" strokeWidth={2.6} strokeLinecap="round">
        <line x1={ee2.x + px * 7} y1={ee2.y + py * 7} x2={tip.x + px * 12} y2={tip.y + py * 12} />
        <line x1={ee2.x - px * 7} y1={ee2.y - py * 7} x2={tip.x - px * 12} y2={tip.y - py * 12} />
      </g>

      {/* joints — unnumbered bearings: numbered chips floated near moving
          joints and collided with the verdict badge (audit-caught); the
          fixed angles readout panel owns the θ1/θ2/θ3 mapping */}
      <Bearing x={BASE.x} y={BASE.y} r={9} />
      <Bearing x={j1.x} y={j1.y} r={8} />
      <Bearing x={j2.x} y={j2.y} r={7} />

      {/* target crosshair */}
      <g>
        <circle cx={targetAbs.x} cy={targetAbs.y} r={15} fill="none" stroke={sol.reachable ? "var(--net-green)" : "var(--danger)"} strokeWidth={2.2} />
        <circle cx={targetAbs.x} cy={targetAbs.y} r={3} fill={sol.reachable ? "var(--net-green)" : "var(--danger)"} />
        <line x1={targetAbs.x - 22} y1={targetAbs.y} x2={targetAbs.x - 8} y2={targetAbs.y} stroke={sol.reachable ? "var(--net-green)" : "var(--danger)"} strokeWidth={1.6} />
        <line x1={targetAbs.x + 8} y1={targetAbs.y} x2={targetAbs.x + 22} y2={targetAbs.y} stroke={sol.reachable ? "var(--net-green)" : "var(--danger)"} strokeWidth={1.6} />
        <line x1={targetAbs.x} y1={targetAbs.y - 22} x2={targetAbs.x} y2={targetAbs.y - 8} stroke={sol.reachable ? "var(--net-green)" : "var(--danger)"} strokeWidth={1.6} />
        <line x1={targetAbs.x} y1={targetAbs.y + 8} x2={targetAbs.x} y2={targetAbs.y + 22} stroke={sol.reachable ? "var(--net-green)" : "var(--danger)"} strokeWidth={1.6} />
      </g>

      {/* verdict badge at the target (clamped to the stage; labels yield) */}
      <g>
        <rect
          x={badgePos.x - 46}
          y={badgePos.y - 15}
          width={92}
          height={22}
          rx={11}
          fill="var(--card)"
          stroke={sol.reachable ? "var(--net-green)" : "var(--danger)"}
          strokeWidth={1.6}
        />
        <Lbl x={badgePos.x} y={badgePos.y - 4} size={10.5} fill={sol.reachable ? "var(--net-green)" : "var(--danger)"} weight={700}>
          {sol.reachable ? `✓ ${L.deliveredStamp}` : `✗ ${L.outOfReachStamp}`}
        </Lbl>
      </g>

      {/* angles readout — fixed panel, zero collision risk */}
      <g>
        <rect x={716} y={58} width={222} height={92} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
        <Lbl x={728} y={78} size={11.5} fill="var(--ink-2)" weight={700} anchor="start">
          {`${L.angleAt.th1} = ${deg(th1)}°`}
        </Lbl>
        <Lbl x={728} y={104} size={11.5} fill="var(--ink-2)" weight={700} anchor="start">
          {`${L.angleAt.th2} = ${deg(th2)}°`}
        </Lbl>
        <Lbl x={728} y={130} size={11.5} fill="var(--ink-2)" weight={700} anchor="start">
          {`${L.angleAt.th3} = ${deg(th3)}°`}
        </Lbl>
      </g>

      {/* stage title + hint (hint sits below the reach-label band — the
          EN hint is wide enough to run under the circle label otherwise) */}
      <Lbl x={24} y={28} size={13} fill="var(--stage-ink)" weight={700} anchor="start">
        {L.stageTitle}
      </Lbl>
      <Lbl x={24} y={68} size={10.5} fill="var(--ink-3)" weight={400} anchor="start">
        {L.stageHint}
      </Lbl>
    </Scene>
  );
}

/* ============================================================
   Math panel — the law-of-cosines chain, live
   ============================================================ */

function MathPanel({ lang, targetRel, elbowUp, phi }: { lang: Lang; targetRel: { x: number; y: number }; elbowUp: boolean; phi: number }) {
  const L = ROBOTICS_LAB_LABELS[lang];
  const d = dict(lang);
  const sol = solveIk(targetRel.x, targetRel.y, phi, elbowUp);
  const angles = sol.angles ?? sol.stretchedAngles;
  const ee = fk(angles as [number, number, number]);
  const err = Math.hypot(ee.x - targetRel.x, ee.y - targetRel.y);
  const r = Math.hypot(sol.wrist.x, sol.wrist.y);

  const rows: { label: string; value: string; tone?: "ok" | "error" }[] = [
    { label: L.math.target, value: `(${targetRel.x.toFixed(1)}, ${targetRel.y.toFixed(1)})` },
    { label: L.math.wristFormula, value: `(${sol.wrist.x.toFixed(1)}, ${sol.wrist.y.toFixed(1)})` },
    { label: `r = |W|`, value: r.toFixed(1) },
    { label: L.math.cosinesFormula, value: sol.reachable ? sol.c2.toFixed(4) : sol.c2.toFixed(4) },
    { label: `${L.math.theta2} ${elbowUp ? "(+)" : "(−)"}`, value: `${deg(angles[1])}°` },
    { label: L.math.theta1, value: `${deg(angles[0])}°` },
    { label: L.math.theta3, value: `${deg(angles[2])}°` },
    {
      label: L.math.fkCheck,
      value: `(${ee.x.toFixed(2)}, ${ee.y.toFixed(2)}) · ${d.labs.robotics.fkCheck} Δ = ${err.toFixed(3)}`,
      tone: sol.reachable ? "ok" : "error",
    },
  ];

  return (
    <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
      <h3 className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
        <span className="h-2 w-2 rounded-full bg-[var(--mod-robotics)]" aria-hidden="true" />
        {d.labs.robotics.mathTitle}
      </h3>
      <dl className="grid gap-1.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 rounded-lg bg-[var(--panel)] px-3 py-1.5">
            <dt dir="ltr" className="lat-token truncate font-mono text-[11px] font-semibold text-[var(--ink-3)]">
              {row.label}
            </dt>
            <dd
              dir="ltr"
              className={`lat-token shrink-0 font-mono text-[11.5px] font-bold ${
                row.tone === "ok" ? "text-[var(--net-green)]" : row.tone === "error" ? "text-[var(--danger)]" : "text-[var(--ink)]"
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      <p
        className={`mt-3 flex items-center gap-1.5 rounded-lg px-3 py-2 text-[11.5px] font-bold ${
          sol.reachable ? "bg-[var(--accent-tint)] text-[var(--accent-deep)]" : "bg-[var(--danger)]/10 text-[var(--danger)]"
        }`}
      >
        {sol.reachable ? <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" /> : <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />}
        {sol.reachable ? L.math.reachable : L.math.unreachable}
      </p>
    </section>
  );
}

/* ============================================================
   RoboticsLab — workbench (drag + controls) / audit (frozen)
   ============================================================ */

const DEFAULT_TARGET = { x: 200, y: 90 };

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
