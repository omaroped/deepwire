"use client";

/* ============================================================
   Module storyboard scenes — honest blueprint chapter cards
   rendered for concepts whose bespoke animation ships in a
   later milestone. Each shows the concept identity, the current
   step, and a module-themed semantic motif.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl } from "./shared";
import { FlowDot, GlowNode } from "./ambient/shared";
import type { GuidedSceneProps } from "./registry";

const INTRO = { opacity: 0, y: 12 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

function StoryboardFrame({
  step,
  stepTitle,
  conceptTitle,
  tagline,
  moduleId,
  accent,
  motif,
  storyboardNote,
}: {
  step: number;
  stepTitle?: string;
  conceptTitle: string;
  tagline: string;
  moduleId: string;
  accent: string;
  motif: React.ReactNode;
  storyboardNote: string;
}) {
  return (
    <Scene title={conceptTitle} dwg={`DWG ${moduleId.toUpperCase()} · STORYBOARD`} accentVar={accent}>
      {/* concept identity */}
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <text
          x={480}
          y={130}
          className="svg-lbl"
          fontSize={34}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="var(--stage-ink)"
        >
          {conceptTitle}
        </text>
        <Lbl x={480} y={178} size={17} fill="var(--ink-2)">
          {tagline}
        </Lbl>
      </motion.g>

      {/* module motif */}
      {motif}

      {/* current step card */}
      <motion.g
        key={step}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={EASE}
      >
        <rect x={170} y={330} width={620} height={120} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
        <rect x={170} y={330} width={4} height={120} rx={2} fill={accent} />
        <circle cx={216} cy={368} r={17} fill={accent} opacity={0.15} />
        <text x={216} y={369} className="svg-lbl" fontSize={17} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={accent}>
          {step + 1}
        </text>
        <text
          x={246}
          y={369}
          className="svg-lbl"
          fontSize={19}
          fontWeight={700}
          dominantBaseline="middle"
          fill="var(--stage-ink)"
        >
          {stepTitle ?? ""}
        </text>
      </motion.g>

      {/* step dots */}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={416 + i * 32}
          cy={486}
          r={i === step ? 6.5 : 4}
          fill={i === step ? accent : "var(--ink-3)"}
          opacity={i === step ? 1 : 0.45}
        />
      ))}

      {/* honest storyboard note */}
      <Lbl x={480} y={514} size={12.5} fill="var(--ink-3)">
        {storyboardNote}
      </Lbl>
    </Scene>
  );
}

/* ---------- Networking motif: nodes + packet dots ---------- */

function NetMotif() {
  const path = "M 190 260 C 280 220 340 220 430 260 S 580 300 670 260 S 800 220 770 260";
  return (
    <g>
      <path d={path} fill="none" stroke="var(--mod-networking)" strokeWidth={1.6} opacity={0.35} />
      <FlowDot path={path} dur={9} index={0} count={4} color="var(--mod-networking)" r={4} />
      <FlowDot path={path} dur={9} index={1} count={4} color="var(--mod-networking)" r={4} />
      <FlowDot path={path} dur={9} index={2} count={4} color="var(--mod-networking)" r={4} />
      <FlowDot path={path} dur={9} index={3} count={4} color="var(--mod-networking)" r={4} />
      <GlowNode x={190} y={260} r={5} color="var(--mod-networking)" dur={9} />
      <GlowNode x={430} y={260} r={5} color="var(--mod-networking)" dur={9} />
      <GlowNode x={670} y={260} r={5} color="var(--mod-networking)" dur={9} />
    </g>
  );
}

/* ---------- Robotics motif: FK joint chain ---------- */

function RobotMotif() {
  return (
    <g transform="translate(480 268)">
      {/* base */}
      <rect x={-26} y={40} width={52} height={12} rx={4} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
      {/* joint 1 group: rotates */}
      <g transform="translate(0 40)">
        <animateTransform
          attributeName="transform"
          type="rotate"
          additive="sum"
          values="0;-24;-24;10;10;0"
          dur="10s"
          repeatCount="indefinite"
        />
        <rect x={-5} y={-62} width={10} height={62} rx={5} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
        {/* joint 2 (elbow) at tip — nested rotate composes as FK */}
        <g transform="translate(0 -62)">
          <animateTransform
            attributeName="transform"
            type="rotate"
            additive="sum"
            values="0;58;58;24;24;0"
            dur="10s"
            repeatCount="indefinite"
          />
          <rect x={-4} y={-48} width={8} height={48} rx={4} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
          <circle cx={0} cy={-48} r={6} fill="var(--mod-robotics)" opacity={0.85} />
        </g>
      </g>
    </g>
  );
}

/* ---------- Python motif: evaluating code lines ---------- */

function PyMotif() {
  const lines = [
    { y: 214, w: 210, tone: "var(--mod-python)", lit: 0 },
    { y: 240, w: 160, tone: "var(--net-violet)", lit: 1 },
    { y: 266, w: 240, tone: "var(--mod-python)", lit: 2 },
    { y: 292, w: 130, tone: "var(--net-amber)", lit: 3 },
  ];
  return (
    <g>
      {lines.map((l, i) => {
        /* SMIL law: keyTimes must start at 0, end at 1, stay monotonic —
           a mid-cycle pulse needs the 5-point rise/fall form */
        const t0 = Math.round(i * 0.22 * 1000) / 1000;
        const t1 = Math.round((t0 + 0.12) * 1000) / 1000;
        const t2 = Math.round((t1 + 0.12) * 1000) / 1000;
        return (
        <g key={i}>
          <rect x={330} y={l.y - 10} width={l.w} height={12} rx={6} fill={l.tone} opacity={0.22}>
            <animate
              attributeName="opacity"
              values={`0.08;0.08;0.32;0.08;0.08`}
              keyTimes={`0;${t0};${t1};${t2};1`}
              dur="10s"
              repeatCount="indefinite"
            />
          </rect>
          <circle cx={318} cy={l.y - 4} r={3.4} fill={l.tone} />
        </g>
        );
      })}
      {/* evaluation caret */}
      <rect x={330} y={204} width={3} height={100} rx={1.5} fill="var(--net-amber)">
        <animate attributeName="y" values="204;296;204" dur="10s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;1;0.2;1" keyTimes="0;0.9;0.95;1" dur="10s" repeatCount="indefinite" />
      </rect>
    </g>
  );
}

/* ---------- Drones motif: top-down quad, 4 counter-rotating rotors ---------- */

function DroneMotif() {
  /* compact quad: arm 36 + rotor r24 keeps the motif inside the
     y∈[202,322] band between tagline and step card */
  const arm = 36;
  const rotors: Array<[number, number, number]> = [
    [-arm, -arm, 1],
    [arm, -arm, -1],
    [arm, arm, 1],
    [-arm, arm, -1],
  ];
  return (
    <g transform="translate(480 262)">
      {/* X frame arms */}
      {rotors.map(([x, y], i) => (
        <line key={`arm-${i}`} x1={0} y1={0} x2={x} y2={y} stroke="var(--mod-drones)" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
      ))}
      {/* body */}
      <rect x={-13} y={-13} width={26} height={26} rx={7} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.8} className="dw-elev" />
      <circle cx={0} cy={0} r={4} fill="var(--mod-drones)" opacity={0.85} />
      {/* rotors: adjacent spin opposite, diagonal same (course law) */}
      {rotors.map(([x, y, dir], i) => (
        <g key={`rotor-${i}`} transform={`translate(${x} ${y})`}>
          <circle r={24} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.2} opacity={0.9} />
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              values={`${dir * 360};${dir * 360 * 2}`}
              keyTimes="0;1"
              dur={`${5.2 + i * 0.4}s`}
              repeatCount="indefinite"
            />
            <line x1={-20} y1={0} x2={20} y2={0} stroke="var(--mod-drones)" strokeWidth={2.2} strokeLinecap="round" opacity={0.8} />
            <line x1={0} y1={-20} x2={0} y2={20} stroke="var(--mod-drones)" strokeWidth={2.2} strokeLinecap="round" opacity={0.5} />
          </g>
        </g>
      ))}
    </g>
  );
}

/* ---------- the four storyboard scenes ---------- */

export function DronesStory({ step, stepTitle, labels }: GuidedSceneProps) {
  return (
    <StoryboardFrame
      step={step}
      stepTitle={stepTitle}
      conceptTitle={labels.conceptTitle}
      tagline={labels.tagline}
      moduleId="dr"
      accent="var(--mod-drones)"
      motif={<DroneMotif />}
      storyboardNote={labels.note}
    />
  );
}

export function NetworkingStory({ step, stepTitle, labels }: GuidedSceneProps) {
  return (
    <StoryboardFrame
      step={step}
      stepTitle={stepTitle}
      conceptTitle={labels.conceptTitle}
      tagline={labels.tagline}
      moduleId="net"
      accent="var(--mod-networking)"
      motif={<NetMotif />}
      storyboardNote={labels.note}
    />
  );
}

export function RoboticsStory({ step, stepTitle, labels }: GuidedSceneProps) {
  return (
    <StoryboardFrame
      step={step}
      stepTitle={stepTitle}
      conceptTitle={labels.conceptTitle}
      tagline={labels.tagline}
      moduleId="rbt"
      accent="var(--mod-robotics)"
      motif={<RobotMotif />}
      storyboardNote={labels.note}
    />
  );
}

export function PythonStory({ step, stepTitle, labels }: GuidedSceneProps) {
  return (
    <StoryboardFrame
      step={step}
      stepTitle={stepTitle}
      conceptTitle={labels.conceptTitle}
      tagline={labels.tagline}
      moduleId="py"
      accent="var(--mod-python)"
      motif={<PyMotif />}
      storyboardNote={labels.note}
    />
  );
}

/* storyboard labels are dynamic per concept (title/tagline) — these
   defaults carry the UI strings; the overlay injects the concept strings */
export const NETWORKING_STORY_LABELS = {
  ar: { conceptTitle: "مفهوم الشبكات", tagline: "", note: "مشهد هذا المفهوم في طور الإعداد — المحتوى والجولة المُوجَّهة يعملان الآن" },
  en: { conceptTitle: "Networking concept", tagline: "", note: "Bespoke scene ships later — this chapter works now" },
};
export const ROBOTICS_STORY_LABELS = {
  ar: { conceptTitle: "مفهوم الروبوتات", tagline: "", note: "مشهد هذا المفهوم في طور الإعداد — المحتوى والجولة المُوجَّهة يعملان الآن" },
  en: { conceptTitle: "Robotics concept", tagline: "", note: "Bespoke scene ships later — this chapter works now" },
};
export const PYTHON_STORY_LABELS = {
  ar: { conceptTitle: "مفهوم بايثون", tagline: "", note: "مشهد هذا المفهوم في طور الإعداد — المحتوى والجولة المُوجَّهة يعملان الآن" },
  en: { conceptTitle: "Python concept", tagline: "", note: "Bespoke scene ships later — this chapter works now" },
};
export const DRONES_STORY_LABELS = {
  ar: { conceptTitle: "مفهوم الطائرات المسيرة", tagline: "", note: "مشهد هذا المفهوم في طور الإعداد — المحتوى والجولة المُوجَّهة يعملان الآن" },
  en: { conceptTitle: "Drones concept", tagline: "", note: "Bespoke scene ships later — this chapter works now" },
};
