"use client";

/* ============================================================
   DR-TYPES — guided scene (960×540, VIEW: SIDE)
   The drone family album: what a drone is (an aircraft with
   no pilot aboard), the multirotor that lifts and hovers, the
   fixed-wing that glides on wing lift, the VTOL that starts
   as one and becomes the other, and the mission gallery where
   every task picks its family (course p1).
   ============================================================ */

export { DR_TYPES_SCENE_LABELS } from "./dr-types-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire } from "../shared";
import { FlowDot } from "../ambient/shared";
import {
  Sheet,
  QuadTop,
  PlaneSide,
  Rotor,
  RcGlyph,
  ForceArrow,
  Cross,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

/** smooth 0..1 ramp for the VTOL transition beat */
function sm(t: number, a: number, b: number): number {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
}

export function DrTypesScene({ step, stepT, labels }: GuidedSceneProps) {
  const telemetry =
    step === 0
      ? [
          { label: labels.telPlt, value: "0" },
          { label: labels.telType, value: "UAV" },
        ]
      : step === 1
        ? [
            { label: labels.telRtr, value: "4" },
            { label: labels.telType, value: "QUAD" },
          ]
        : step === 2
          ? [
              { label: labels.telType, value: "WING" },
              { label: labels.telEnd, value: "45m+" },
            ]
          : step === 3
            ? [
                { label: labels.telMode, value: "HYB" },
                { label: labels.telType, value: "VTOL" },
              ]
            : [
                { label: labels.telFam, value: "3" },
                { label: labels.telUse, value: "4" },
              ];

  return (
    <Sheet title={labels.title} dwg="DR-02 · TYPES" view="SIDE" telemetry={telemetry}>
      {step === 0 ? <StepDefinition labels={labels} /> : null}
      {step === 1 ? <StepMultirotor labels={labels} /> : null}
      {step === 2 ? <StepFixedWing labels={labels} /> : null}
      {step === 3 ? <StepVtol labels={labels} stepT={stepT} /> : null}
      {step === 4 ? <StepUses labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: what a drone is — silhouette + no pilot ---------- */

function StepDefinition({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={116} size={15} fill="var(--ink-2)">
        {labels.defHint}
      </Lbl>
      {/* side-profile multirotor silhouette */}
      <g>
        <rect x={400} y={290} width={160} height={40} rx={16} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
        {/* masts + rotor discs */}
        <line x1={430} y1={290} x2={430} y2={254} stroke={DR_ACCENT} strokeWidth={3} strokeLinecap="round" />
        <line x1={530} y1={290} x2={530} y2={254} stroke={DR_ACCENT} strokeWidth={3} strokeLinecap="round" />
        <line x1={398} y1={254} x2={462} y2={254} stroke={DR_ACCENT} strokeWidth={3.4} strokeLinecap="round" opacity={0.75} />
        <line x1={498} y1={254} x2={562} y2={254} stroke={DR_ACCENT} strokeWidth={3.4} strokeLinecap="round" opacity={0.75} />
        <circle cx={430} cy={254} r={4} fill={DR_ACCENT} />
        <circle cx={530} cy={254} r={4} fill={DR_ACCENT} />
        {/* camera gimbal */}
        <line x1={480} y1={330} x2={480} y2={336} stroke={DR_ACCENT} strokeWidth={2} />
        <circle cx={480} cy={341} r={6} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.6} />
        {/* landing skids */}
        <line x1={415} y1={330} x2={405} y2={356} stroke={DR_ACCENT} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={545} y1={330} x2={555} y2={356} stroke={DR_ACCENT} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={390} y1={356} x2={430} y2={356} stroke={DR_ACCENT} strokeWidth={2.6} strokeLinecap="round" />
        <line x1={530} y1={356} x2={570} y2={356} stroke={DR_ACCENT} strokeWidth={2.6} strokeLinecap="round" />
      </g>
      {/* the no-pilot icon */}
      <g stroke="var(--ink-2)" strokeWidth={2.4} strokeLinecap="round" fill="none">
        <circle cx={700} cy={258} r={8} />
        <line x1={700} y1={266} x2={700} y2={296} />
        <line x1={688} y1={278} x2={712} y2={278} />
        <line x1={700} y1={296} x2={690} y2={314} />
        <line x1={700} y1={296} x2={710} y2={314} />
      </g>
      <Cross x={700} y={284} size={30} />
      <Chip x={700} y={348} label={labels.def2Title} color="var(--net-amber)" fontSize={13} h={30} />
      {/* the ground link */}
      <RcGlyph x={250} y={420} color={DR_ACCENT} stickL={{ x: 0.4, y: 0 }} stickR={{ x: 0, y: -0.3 }} label={labels.rcLabel} />
      <Wire d="M 294 378 C 340 350 370 330 398 310" color="var(--net-cyan)" width={1.6} dash="3 6" opacity={0.8} />
      <Note x={62} y={140} w={250} title={labels.defTitle} lines={[labels.defLine1, labels.defLine2]} color={DR_ACCENT} />
      <Note x={646} y={140} w={250} title={labels.def2Title} lines={[labels.def2Line1, labels.def2Line2]} color="var(--net-cyan)" />
    </motion.g>
  );
}

/* ---------- Step 2: the multirotor — vertical arrows, hover ---------- */

function StepMultirotor({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={112} size={15} fill="var(--ink-2)">
        {labels.multiHint}
      </Lbl>
      <QuadTop x={480} y={292} arm={72} color={DR_ACCENT} />
      {/* thrust arrows rising from the top motors */}
      <ForceArrow x={408} y={186} dx={0} dy={-54} label={labels.liftLabel} color="var(--net-green)" width={3.5} />
      <ForceArrow x={552} y={186} dx={0} dy={-54} color="var(--net-green)" width={3.5} />
      <Chip x={480} y={440} label={labels.chipHover} color="var(--net-green)" fontSize={13} h={30} />
      <Note x={62} y={150} w={250} title={labels.multiTitle} lines={[labels.multiLine1, labels.multiLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.multi2Title} lines={[labels.multi2Line1, labels.multi2Line2]} color="var(--net-green)" />
    </motion.g>
  );
}

/* ---------- Step 3: the fixed wing — gliding on wing lift ---------- */

function StepFixedWing({ labels }: { labels: Record<string, string> }) {
  const upper = "M 150 286 C 250 282 320 278 358 274";
  const lower = "M 150 322 C 250 324 320 322 358 320";
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={112} size={15} fill="var(--ink-2)">
        {labels.wingHint}
      </Lbl>
      <PlaneSide x={480} y={300} scale={1.15} />
      {/* the airstream */}
      <FlowDot path={upper} dur={3.4} index={0} count={2} color="var(--net-cyan)" r={3} trail />
      <FlowDot path={upper} dur={3.4} index={1} count={2} color="var(--net-cyan)" r={3} trail />
      <FlowDot path={lower} dur={5.2} index={0} count={2} color="var(--ink-3)" r={2.6} />
      <FlowDot path={lower} dur={5.2} index={1} count={2} color="var(--ink-3)" r={2.6} />
      {/* lift off the wing */}
      <ForceArrow x={480} y={258} dx={0} dy={-84} label={labels.liftLabel} color={DR_ACCENT} width={4} />
      <Chip x={740} y={330} label={labels.chipEndur} color="var(--net-green)" fontSize={13} h={30} />
      <Note x={62} y={150} w={250} title={labels.wingTitle} lines={[labels.wingLine1, labels.wingLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.wing2Title} lines={[labels.wing2Line1, labels.wing2Line2]} color="var(--net-green)" />
    </motion.g>
  );
}

/* ---------- Step 4: VTOL — rotors first, the wing takes over ---------- */

function StepVtol({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const t = stepT ?? 1;
  /* rotor phase fades out as the wing phase fades in */
  const rotorOp = 1 - sm(t, 0.45, 0.72);
  const wingOp = sm(t, 0.28, 0.62);
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={112} size={15} fill="var(--ink-2)">
        {labels.vtolHint}
      </Lbl>
      {/* the fuselage stays through the transition */}
      <g>
        <rect x={420} y={300} width={120} height={40} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
        {/* skids */}
        <line x1={438} y1={340} x2={428} y2={366} stroke={DR_ACCENT} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={522} y1={340} x2={532} y2={366} stroke={DR_ACCENT} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={416} y1={366} x2={452} y2={366} stroke={DR_ACCENT} strokeWidth={2.6} strokeLinecap="round" />
        <line x1={508} y1={366} x2={544} y2={366} stroke={DR_ACCENT} strokeWidth={2.6} strokeLinecap="round" />
      </g>
      {/* rotor mode — masts, rotors, vertical thrust */}
      <g opacity={rotorOp}>
        <line x1={440} y1={300} x2={440} y2={266} stroke={DR_ACCENT} strokeWidth={3} strokeLinecap="round" />
        <line x1={520} y1={300} x2={520} y2={266} stroke={DR_ACCENT} strokeWidth={3} strokeLinecap="round" />
        <Rotor x={440} y={258} r={20} dir={-1} dur={1.6} color={DR_ACCENT} />
        <Rotor x={520} y={258} r={20} dir={1} dur={1.6} color={DR_ACCENT} />
        <ForceArrow x={440} y={228} dx={0} dy={-48} color="var(--net-green)" width={3.5} />
        <ForceArrow x={520} y={228} dx={0} dy={-48} color="var(--net-green)" width={3.5} />
      </g>
      {/* wing mode — the wing, tail and tractor prop take over */}
      <g opacity={wingOp}>
        <rect x={398} y={303} width={164} height={13} rx={4} fill={DR_ACCENT} opacity={0.2} stroke={DR_ACCENT} strokeWidth={1.4} />
        <path d="M 420 303 L 402 272 L 414 270 L 434 303 Z" fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.6} strokeLinejoin="round" />
        <g transform="translate(576 309)">
          <circle r={13} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.6} />
          {/* P03-B2: was SMIL rotate 0;360 dur=0.5s indefinite — same
              framer loop the kit PlaneSide prop uses (period + linear
              easing preserved, 0≡360 seamless) */}
          <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.5, ease: "linear" }} style={{ transformOrigin: "0px 0px" }}>
            <line x1={0} y1={-12} x2={0} y2={12} stroke={DR_ACCENT} strokeWidth={2.2} strokeLinecap="round" opacity={0.75} />
          </motion.g>
        </g>
        <ForceArrow x={600} y={309} dx={96} dy={0} label={labels.fwdLabel} color="var(--net-amber)" width={3.5} />
      </g>
      <Note x={62} y={150} w={250} title={labels.vtolTitle} lines={[labels.vtolLine1, labels.vtolLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.vtol2Title} lines={[labels.vtol2Line1, labels.vtol2Line2]} color="var(--net-amber)" />
    </motion.g>
  );
}

/* ---------- Step 5: the uses gallery — a family per mission ---------- */

function StepUses({ labels }: { labels: Record<string, string> }) {
  const stations = [
    { x: 170, chip: labels.chipPhoto, fam: labels.famPhoto },
    { x: 360, chip: labels.chipSpray, fam: labels.famSpray },
    { x: 550, chip: labels.chipDeliver, fam: labels.famDeliver },
    { x: 740, chip: labels.chipScan, fam: labels.famScan },
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={112} size={15} fill="var(--ink-2)">
        {labels.usesHint}
      </Lbl>
      {stations.map((s, i) => (
        <motion.g
          key={s.x}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.09 * i, ...DR_EASE }}
        >
          {i === 0 ? (
            /* camera */
            <g>
              {/* S084: stable class for the contract's no-overlap + order clauses */}
              <rect x={146} y={246} width={44} height={30} rx={5} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.8} className="dw-elev uses-station-photo" />
              <circle cx={196} cy={261} r={7} fill="var(--panel)" stroke={DR_ACCENT} strokeWidth={1.6} />
              <circle cx={196} cy={261} r={2.6} fill={DR_ACCENT} />
            </g>
          ) : i === 1 ? (
            /* sprayer */
            <g>
              {/* S084: stable class for the contract's no-overlap + order clauses */}
              <path d="M 346 246 L 374 246 L 360 262 Z" fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.8} strokeLinejoin="round" className="uses-station-spray" />
              <line x1={360} y1={246} x2={360} y2={236} stroke={DR_ACCENT} strokeWidth={2} strokeLinecap="round" />
              <circle cx={350} cy={276} r={2.6} fill="var(--net-cyan)" />
              <circle cx={360} cy={282} r={2.6} fill="var(--net-cyan)" />
              <circle cx={370} cy={276} r={2.6} fill="var(--net-cyan)" />
            </g>
          ) : i === 2 ? (
            /* parcel */
            <g>
              {/* S084: stable class for the contract's no-overlap + order clauses */}
              <rect x={528} y={244} width={44} height={34} rx={4} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.8} className="dw-elev uses-station-deliver" />
              <line x1={550} y1={244} x2={550} y2={278} stroke={DR_ACCENT} strokeWidth={1.4} opacity={0.6} />
              <line x1={528} y1={261} x2={572} y2={261} stroke={DR_ACCENT} strokeWidth={1.4} opacity={0.6} />
            </g>
          ) : (
            /* monitor with radar sweep */
            <g>
              {/* S084: stable class for the contract's no-overlap + order clauses */}
              <rect x={716} y={246} width={48} height={32} rx={5} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.8} className="dw-elev uses-station-scan" />
              <line x1={740} y1={278} x2={740} y2={288} stroke={DR_ACCENT} strokeWidth={2} />
              <line x1={724} y1={290} x2={756} y2={290} stroke={DR_ACCENT} strokeWidth={2.4} strokeLinecap="round" />
              {/* P03-B2: was SMIL rotate around (740,262) dur=3s —
                  same sweep, framer loop, linear */}
              <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} style={{ transformOrigin: "740px 262px" }}>
                <line x1={740} y1={262} x2={758} y2={254} stroke="var(--net-cyan)" strokeWidth={1.6} strokeLinecap="round" opacity={0.8} />
              </motion.g>
            </g>
          )}
          <Chip x={s.x} y={322} label={s.chip} color={DR_ACCENT} fontSize={13} h={30} />
          <Lbl x={s.x} y={362} size={12.5} fill="var(--ink-2)">
            {s.fam}
          </Lbl>
        </motion.g>
      ))}
      <Note x={62} y={138} w={250} title={labels.usesTitle} lines={[labels.usesLine1, labels.usesLine2]} color={DR_ACCENT} />
      <Note x={646} y={138} w={250} title={labels.uses2Title} lines={[labels.uses2Line1, labels.uses2Line2]} color="var(--net-cyan)" />
    </motion.g>
  );
}
