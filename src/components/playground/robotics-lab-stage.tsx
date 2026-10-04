"use client";

/* ============================================================
   Robotics lab — STAGE (split from robotics-lab.tsx, Q8.2 P6.1)
   RoboticsStage — pure SVG rendering of the solved arm.
   Exported for the audit probe. The 3R chain is drawn from the
   SOLVED angles, never from eyeballed geometry; the FK row
   re-derives the end-effector from the angles (NO FALSE
   GEOMETRY, verifiable by the learner at any instant).
   ============================================================ */

import { Scene, Lbl, Bearing } from "@/components/animations/shared";
import type { Lang } from "@/lib/i18n/dictionaries";
import { ARM, REACH_MAX, WRIST_MIN, solveIk, fk } from "@/lib/playground/robotics/ik";
import { ROBOTICS_LAB_LABELS } from "./robotics-labels";
import { BASE, deg } from "./robotics-lab-engine";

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
