"use client";

/* ============================================================
   DR-BRUSHLESS — guided scene (960×540, VIEW: SYSTEM)
   Why drones run brushless: the brushed motor's contact-wear
   problem (sparks, heat, consumed brushes), the brushless
   anatomy (stator coils + rotor magnets, never touching), the
   three-phase sequence A→B→C that flips the field, the RPM
   race brushed vs brushless, and KV-vs-size with the 520KV
   datasheet (course p3).
   ============================================================ */

export { DR_BRUSHLESS_SCENE_LABELS } from "./dr-brushless-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip } from "../shared";
import { MOTOR_KV, SERIES_VOLTAGES, rpmNoLoad } from "@/lib/course-constants";
import {
  Sheet,
  MotorGlyph,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrBrushlessScene({ step, labels }: GuidedSceneProps) {
  const telemetry =
    step === 0
      ? [
          { label: labels.telRpm, value: "—", color: "var(--danger)" },
          { label: labels.telTemp, value: "high", color: "var(--danger)" },
        ]
      : step === 1
        ? [
            { label: labels.telPh, value: "3" },
            { label: labels.telTemp, value: "low", color: "var(--net-green)" },
          ]
        : step === 2
          ? [
              { label: labels.telPh, value: "A·B·C" },
              { label: labels.telSeq, value: "ABC" },
            ]
          : step === 3
            ? [
                { label: labels.telRpm, value: "high", color: "var(--net-green)" },
                { label: labels.telTemp, value: "low", color: "var(--net-green)" },
              ]
            : [
                { label: labels.telKv, value: "520" },
                { label: labels.telRpm, value: "×V" },
              ];

  return (
    <Sheet title={labels.title} dwg="DR-06 · BRUSHLESS" view="SYSTEM" telemetry={telemetry}>
      {step === 0 ? <StepBrushes labels={labels} /> : null}
      {step === 1 ? <StepAnatomy labels={labels} /> : null}
      {step === 2 ? <StepPhases labels={labels} /> : null}
      {step === 3 ? <StepWhy labels={labels} /> : null}
      {step === 4 ? <StepKv labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: the brush problem ---------- */

function StepBrushes({ labels }: { labels: Record<string, string> }) {
  /* classic motor sliced open: commutator drum + carbon brushes
     pressing on it, sparks scattering at the contact points */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.brushHint}
      </Lbl>
      {/* motor cross-section */}
      <g>
        <circle cx={480} cy={290} r={95} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.4} className="dw-elev" />
        {/* rotating commutator drum with contact segments */}
        <g>
          <circle cx={480} cy={290} r={42} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.6} />
          {/* P03-B2: was SMIL rotate 0;360 dur=3.2s. The SMIL rotate had
              no center — it spun the segments around the USER-SPACE origin
              (0,0), sweeping them off the drum; the framer loop rotates
              around the drum center (480,290), the intent the segments'
              own rotate(a 480 290) transforms already encode. */}
          <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3.2, ease: "linear" }} style={{ transformOrigin: "480px 290px" }}>
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <line key={a} x1={498} y1={290} x2={520} y2={290} stroke="var(--ink-3)" strokeWidth={2} transform={`rotate(${a} 480 290)`} />
            ))}
          </motion.g>
          <circle cx={480} cy={290} r={5} fill={DR_ACCENT} />
        </g>
        {/* the two carbon brushes pressing inward from outside */}
        {[{ y: 195, s: -1 }, { y: 385, s: 1 }].map((b, i) => (
          <g key={i}>
            <rect x={454} y={b.y - (b.s < 0 ? 26 : 0)} width={52} height={26} rx={5} fill="var(--ink-2)" opacity={0.85} />
            <line x1={438} y1={b.y + b.s * 43} x2={438} y2={b.y + b.s * 26} stroke="var(--ink-3)" strokeWidth={2} />
            <line x1={522} y1={b.y + b.s * 43} x2={522} y2={b.y + b.s * 26} stroke="var(--ink-3)" strokeWidth={2} />
          </g>
        ))}
        {/* sparks scattering at both contacts — P03-B2: was SMIL opacity
            1;0.15;1 dur=(0.5+i·0.17)s per spark; same per-spark periods on
            framer loops (no begin offsets — all sparks start together,
            exactly like the SMIL) */}
        {[
          { x: 446, y: 188, d: "M 0 0 L -9 -12" },
          { x: 514, y: 188, d: "M 0 0 L 10 -10" },
          { x: 446, y: 392, d: "M 0 0 L -9 12" },
          { x: 514, y: 392, d: "M 0 0 L 10 10" },
        ].map((s, i) => (
          <motion.path
            key={i}
            d={s.d}
            transform={`translate(${s.x} ${s.y})`}
            stroke="var(--danger)"
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
            animate={{ opacity: [1, 0.15, 1] }}
            transition={{ repeat: Infinity, duration: 0.5 + i * 0.17, ease: "linear" }}
          />
        ))}
      </g>
      {/* the wear gauge — brushes consumed over time */}
      <g>
        <rect x={140} y={288} width={26} height={130} rx={6} fill="var(--panel)" stroke="var(--danger)" strokeWidth={1.4} />
        <rect x={140} y={394} width={26} height={24} rx={6} fill="var(--danger)" opacity={0.55} />
        <Lbl x={153} y={440} size={11} fill="var(--danger)">
          {"WEAR"}
        </Lbl>
      </g>
      <Chip x={480} y={430} label={labels.chipBrushed} color="var(--danger)" fontSize={13} h={32} w={150} />
      <Note x={62} y={150} w={250} title={labels.brushTitle} lines={[labels.brushLine1, labels.brushLine2]} color="var(--danger)" />
      <Note x={646} y={150} w={250} title={labels.wearTitle} lines={[labels.wearLine1, labels.wearLine2]} color="var(--net-amber)" />
    </motion.g>
  );
}

/* ---------- Step 2: brushless anatomy ---------- */

function StepAnatomy({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the open brushless motor — stator in the center, rotor orbiting */}
      <MotorGlyph x={480} y={310} scale={1.55} spinning label={labels.chipNoContact} />
      {/* call-outs: stator and rotor */}
      <line x1={425} y1={300} x2={310} y2={300} stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 4" />
      <Chip x={252} y={300} label={labels.chipStator} color="var(--danger)" fontSize={12.5} h={28} w={105} />
      <line x1={535} y1={300} x2={650} y2={300} stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 4" />
      <Chip x={708} y={300} label={labels.chipRotor} color="var(--net-amber)" fontSize={12.5} h={28} w={105} />
      {/* the air gap call-out */}
      <line x1={545} y1={356} x2={612} y2={386} stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 4" />
      <Lbl x={660} y={396} size={12.5} weight={700} fill="var(--net-violet)">
        {labels.gapLabel}
      </Lbl>
      <Lbl x={480} y={452} size={12.5} fill="var(--ink-3)">
        {labels.anat2Line2}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.anatTitle} lines={[labels.anatLine1, labels.anatLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.anat2Title} lines={[labels.anat2Line1, labels.anat2Line2]} color="var(--net-green)" />
    </motion.g>
  );
}

/* ---------- Step 3: the three phases ---------- */

function StepPhases({ labels }: { labels: Record<string, string> }) {
  /* three wires from the motor to the ESC, glowing in A→B→C order */
  const phases = [
    { x: 400, name: "A", color: "var(--net-amber)" },
    { x: 480, name: "B", color: "var(--net-green)" },
    { x: 560, name: "C", color: "var(--net-violet)" },
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.phHint}
      </Lbl>
      {/* motor on the left */}
      <MotorGlyph x={190} y={290} spinning />
      {/* ESC on the right */}
      <rect x={736} y={252} width={140} height={76} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
      <Lbl x={806} y={280} size={15} weight={700} fill="var(--mod-drones-text)">
        ESC
      </Lbl>
      <Lbl x={806} y={306} size={11} fill="var(--ink-3)">
        3-phase
      </Lbl>
      {/* the three phase wires, pulsing in sequence — P03-B2: the A→B→C
          commutation was SMIL (opacity 0.25;1;0.25 / r 4;8;4) dur=3.6s
          begin=i·1.2s; the framer loops keep the same period and the same
          1.2s phase offsets (delay applies once, like the SMIL begin;
          before it the elements show their base 0.85 / r=5 state, exactly
          as the SMIL did) */}
      {phases.map((p, i) => (
        <g key={p.name}>
          <motion.path
            d={`M ${240 + i * 16} ${268 + i * 22} C 420 ${240 + i * 40} 600 ${230 + i * 30} 736 ${276 + i * 18}`}
            fill="none"
            stroke={p.color}
            strokeWidth={2.6}
            opacity={0.85}
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ repeat: Infinity, duration: 3.6, delay: i * 1.2, ease: "linear" }}
          />
          <motion.circle
            cx={240 + i * 16}
            cy={268 + i * 22}
            r={5}
            fill={p.color}
            animate={{ r: [4, 8, 4] }}
            transition={{ repeat: Infinity, duration: 3.6, delay: i * 1.2, ease: "linear" }}
          />
          <Lbl x={700} y={330 + i * 26} size={13} weight={700} fill={p.color}>
            {p.name}
          </Lbl>
        </g>
      ))}
      {/* the A→B→C sequence chip */}
      <Chip x={480} y={430} label="A → B → C" color="var(--net-amber)" fontSize={14} h={32} w={130} />
      <Note x={62} y={150} w={250} title={labels.phTitle} lines={[labels.phLine1, labels.phLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.ph2Title} lines={[labels.ph2Line1, labels.ph2Line2]} color="var(--net-amber)" />
    </motion.g>
  );
}

/* ---------- Step 4: why aircraft need it — the RPM race ---------- */

function StepWhy({ labels }: { labels: Record<string, string> }) {
  /* two rev bars: brushed stalls at the first third, brushless climbs */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.whyHint}
      </Lbl>
      {/* brushed bar — limited */}
      <g>
        <Lbl x={290} y={282} size={13.5} weight={700} fill="var(--danger)">
          {labels.barBrushed}
        </Lbl>
        <rect x={170} y={298} width={240} height={26} rx={13} fill="var(--panel)" stroke="var(--danger)" strokeWidth={1.4} />
        <rect x={170} y={298} width={80} height={26} rx={13} fill="var(--danger)" opacity={0.6} />
        <Lbl x={290} y={348} size={12.5} fill="var(--danger)">
          {labels.rpmLow}
        </Lbl>
      </g>
      {/* brushless bar — very high */}
      <g>
        <Lbl x={670} y={282} size={13.5} weight={700} fill="var(--net-green)">
          {labels.barBldc}
        </Lbl>
        <rect x={550} y={298} width={240} height={26} rx={13} fill="var(--panel)" stroke="var(--net-green)" strokeWidth={1.4} />
        <rect x={550} y={298} width={240} height={26} rx={13} fill="var(--net-green)" opacity={0.6} />
        <Lbl x={670} y={348} size={12.5} fill="var(--net-green)">
          {labels.rpmHigh}
        </Lbl>
      </g>
      {/* the life + maintenance contrast */}
      <Lbl x={290} y={386} size={12.5} fill="var(--ink-3)">
        {labels.why2Line2}
      </Lbl>
      <Lbl x={670} y={386} size={12.5} fill="var(--ink-3)">
        {labels.why2Line1}
      </Lbl>
      {/* a spinning brushless motor anchors the claim */}
      <MotorGlyph x={480} y={440} scale={0.85} spinning label={"BLDC"} />
      <Note x={62} y={150} w={250} title={labels.whyTitle} lines={[labels.whyLine1, labels.whyLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.why2Title} lines={[labels.why2Line1, labels.why2Line2]} color="var(--net-green)" />
    </motion.g>
  );
}

/* ---------- Step 5: KV and size ---------- */

function StepKv({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.kvHint}
      </Lbl>
      {/* same KV — two sizes */}
      <MotorGlyph x={300} y={280} scale={0.85} spinning label={labels.smallLabel} />
      <MotorGlyph x={660} y={280} scale={1.45} spinning label={labels.bigLabel} />
      {/* same KV chip over both */}
      <Chip x={480} y={196} label={labels.chipKv} color="var(--net-amber)" fontSize={14} h={32} w={110} />
      {/* thrust arrows under each motor */}
      <line x1={300} y1={372} x2={300} y2={406} stroke="var(--net-green)" strokeWidth={3} strokeLinecap="round" />
      <path d="M 300 414 L 294 402 L 306 402 Z" fill="var(--net-green)" />
      <Lbl x={300} y={436} size={12.5} weight={700} fill="var(--net-green)">
        {labels.thrustS}
      </Lbl>
      <line x1={660} y1={386} x2={660} y2={428} stroke="var(--net-green)" strokeWidth={4} strokeLinecap="round" />
      <path d="M 660 438 L 653 424 L 667 424 Z" fill="var(--net-green)" />
      <Lbl x={660} y={458} size={12.5} weight={700} fill="var(--net-green)">
        {labels.thrustB}
      </Lbl>
      {/* the datasheet card — with the no-load RPM law computed from course-constants */}
      <g>
        <rect x={404} y={280} width={152} height={112} rx={12} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.8} className="dw-elev" />
        <Lbl x={480} y={304} size={13} weight={700} fill="var(--net-violet)">
          {labels.dsChip}
        </Lbl>
        <Lbl x={480} y={330} size={12} fill="var(--ink-2)">
          {"520KV · 14\""}
        </Lbl>
        <Lbl x={480} y={354} size={12} fill="var(--ink-2)">
          {"thrust / amps"}
        </Lbl>
        <Lbl x={480} y={378} size={11.5} weight={700} fill="var(--net-violet)">
          {`RPM ${Math.round(rpmNoLoad(MOTOR_KV, SERIES_VOLTAGES[4]))} = KV × V`}
        </Lbl>
      </g>
      <Note x={62} y={150} w={250} title={labels.kvTitle} lines={[labels.kvLine1, labels.kvLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.kv2Title} lines={[labels.kv2Line1, labels.kv2Line2]} color="var(--net-amber)" />
    </motion.g>
  );
}
