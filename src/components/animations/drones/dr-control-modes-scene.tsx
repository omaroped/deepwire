"use client";

/* ============================================================
   DR-CONTROL-MODES — guided scene (960×540, VIEW: SYSTEM)
   Three ways to command one aircraft: the RC sticks in the
   pilot's hands (instant), the ground station's plan over
   telemetry (far missions), and pre-written code on a companion
   board (fully independent). The closing beat lays the three
   side by side — latency, flexibility, range — with FC as the
   one translator for all of them.
   ============================================================ */

export { DR_CONTROL_MODES_SCENE_LABELS } from "./dr-control-modes-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire, Device } from "../shared";
import { FlowDot } from "../ambient/shared";
import {
  Sheet,
  QuadTop,
  RcGlyph,
  AntennaGlyph,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrControlModesScene({ step, stepT, labels }: GuidedSceneProps) {
  const modeValue = step === 0 ? labels.modeAll : step === 1 ? labels.modeManual : step === 2 ? labels.modeAuto : step === 3 ? labels.modeProg : labels.modeCompare;
  return (
    <Sheet
      title={labels.title}
      dwg="DR-14 · CONTROL MODES"
      view="SYSTEM"
      telemetry={[
        { label: labels.telRc, value: "1" },
        { label: labels.telGcs, value: "1" },
        { label: labels.telMode, value: modeValue },
      ]}
    >
      {step === 0 ? <StepSources labels={labels} /> : null}
      {step === 1 ? <StepManual labels={labels} stepT={stepT} /> : null}
      {step === 2 ? <StepAuto labels={labels} /> : null}
      {step === 3 ? <StepProgrammed labels={labels} /> : null}
      {step === 4 ? <StepCompare labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: three sources, one aircraft ---------- */

function StepSources({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the aircraft at the center */}
      <QuadTop x={480} y={290} arm={62} motorSpeeds={[0.55, 0.55, 0.55, 0.55]} />

      {/* source 1 — the remote in the hand */}
      <RcGlyph x={170} y={260} scale={1.3} stickL={{ x: 0.3, y: -0.2 }} stickR={{ x: -0.2, y: 0.3 }} />
      <Lbl x={170} y={314} size={12.5} weight={700} fill="var(--ink-2)">
        {labels.srcRc}
      </Lbl>
      <Wire d="M 218 262 C 280 270 330 275 386 280" color="var(--net-amber)" width={2.4} />
      <path d="M 398 282 l -14 -7 l 2 16 Z" fill="var(--net-amber)" />

      {/* source 2 — the ground station */}
      <Device x={760} y={190} kind="laptop" scale={1.5} label={labels.srcGcs} color="var(--net-cyan)" keyGlyph />
      <Wire d="M 712 216 C 660 250 620 268 576 280" color="var(--net-cyan)" width={2.4} />
      <path d="M 564 282 l 14 -7 l -2 16 Z" fill="var(--net-cyan)" />

      {/* source 3 — the onboard code board */}
      <Chip x={740} y={400} label={labels.srcCode} color="var(--net-violet)" fontSize={13} h={28} />
      <Wire d="M 695 390 C 650 375 600 360 530 330" color="var(--net-violet)" width={2.4} />
      <path d="M 518 324 L 529 329 L 521 336 Z" fill="var(--net-violet)" />

      <Note x={62} y={128} w={250} title={labels.srcTitle} lines={[labels.srcLine1, labels.srcLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 2: manual — sticks and instant response ---------- */

function StepManual({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const t = stepT ?? 0;
  const swing = Math.sin(t * Math.PI * 2);
  const swing2 = Math.cos(t * Math.PI * 2);
  const speeds: [number, number, number, number] = [0.55 + swing * 0.25, 0.55 - swing * 0.25, 0.55 + swing2 * 0.25, 0.55 - swing2 * 0.25];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the pilot's hands move the sticks */}
      <RcGlyph x={190} y={280} scale={1.6} stickL={{ x: swing, y: swing2 * 0.6 }} stickR={{ x: -swing2, y: swing * 0.6 }} />

      {/* instant arrows — no plan, no waiting */}
      {[252, 280, 308].map((y, i) => (
        <g key={y}>
          <Wire d={`M 250 ${y - 12 + i * 12} C 330 ${y - 6 + i * 6} 420 ${y - 2 + i * 2} 512 ${y}`} color="var(--net-amber)" width={1.8 + (i === 1 ? 0.8 : 0)} />
          <path d={`M 524 ${y + 1} l -13 -6 l 1 13 Z`} fill="var(--net-amber)" />
        </g>
      ))}
      <Chip x={385} y={200} label={labels.latencyTag} color="var(--net-amber)" fontSize={12.5} h={26} />

      {/* the aircraft tilts the same instant */}
      <QuadTop x={620} y={280} arm={62} motorSpeeds={speeds} tilt={{ x: swing * 9, y: swing2 * 4 }} />

      <Note x={62} y={128} w={250} title={labels.manTitle} lines={[labels.manLine1, labels.manLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 3: autonomous — plan up, readings down ---------- */

function StepAuto({ labels }: { labels: Record<string, string> }) {
  const plan = "M 246 288 C 320 268 470 268 540 278";
  const readings = "M 540 294 C 470 314 320 314 246 302";
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the ground computer draws the route */}
      <Device x={190} y={290} kind="laptop" scale={1.6} color="var(--net-cyan)" />
      <Lbl x={190} y={352} size={12.5} weight={700} fill="var(--ink-2)">
        {labels.planTag}
      </Lbl>
      <Lbl x={190} y={378} size={12} fill="var(--net-cyan)">
        {labels.rangeTag}
      </Lbl>

      {/* telemetry waves between station and aircraft */}
      <AntennaGlyph x={300} y={290} color="var(--net-cyan)" />
      <AntennaGlyph x={430} y={290} color="var(--net-cyan)" />
      <Wire d={plan} color="var(--net-violet)" width={2} flow flowSpeed={3.2} />
      <FlowDot path={plan} dur={2.6} index={0} count={2} color="var(--net-violet)" r={3.2} trail />
      <FlowDot path={plan} dur={2.6} index={1} count={2} color="var(--net-violet)" r={3.2} trail />
      <Wire d={readings} color="var(--net-green)" width={2} flow flowSpeed={3.2} />
      <FlowDot path={readings} dur={2.6} index={0} count={2} color="var(--net-green)" r={3.2} trail />
      <FlowDot path={readings} dur={2.6} index={1} count={2} color="var(--net-green)" r={3.2} trail />
      <Chip x={350} y={228} label={labels.planTag} color="var(--net-violet)" fontSize={12} h={24} />

      {/* the aircraft rides its waypoint route */}
      <QuadTop x={620} y={270} arm={50} motorSpeeds={[0.62, 0.62, 0.62, 0.62]} />
      <path d="M 690 250 L 740 200 L 800 260 L 750 330" fill="none" stroke="var(--net-violet)" strokeWidth={1.8} strokeDasharray="7 6" opacity={0.75}>
        <animate attributeName="stroke-dashoffset" values="0;-52" dur="3s" repeatCount="indefinite" />
      </path>
      {[
        [740, 200],
        [800, 260],
        [750, 330],
      ].map(([x, y], i) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r={8} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={2} />
          <Lbl x={x} y={y} size={11} weight={700} fill="var(--net-violet)">
            {`${i + 1}`}
          </Lbl>
        </g>
      ))}

      <Note x={646} y={360} w={250} title={labels.autoTitle} lines={[labels.autoLine1, labels.autoLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 4: programmed — code on a companion board ---------- */

function StepProgrammed({ labels }: { labels: Record<string, string> }) {
  const codeLines = ["MISSION v2", "wp = [1, 2, 3]", "for w in wp:", "  goto(w)", "return HOME"];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the code card */}
      <rect x={130} y={160} width={200} height={190} rx={12} fill="var(--panel)" stroke="var(--net-violet)" strokeWidth={1.8} className="dw-elev" />
      <Chip x={230} y={140} label={labels.codeTag} color="var(--net-violet)" fontSize={12} h={24} />
      {codeLines.map((line, i) => (
        <g key={line}>
          <Lbl x={150} y={192 + i * 26} size={12} fill="var(--ink-2)" anchor="start" opacity={0.9}>
            {line}
          </Lbl>
          <rect x={138} y={184 + i * 26} width={4} height={14} rx={2} fill="var(--net-violet)">
            <animate attributeName="opacity" values="0;1;0" begin={`${i * 0.7}s`} dur="3.5s" repeatCount="indefinite" />
          </rect>
        </g>
      ))}

      {/* code loads onto the companion board, then the FC */}
      <Wire d="M 330 255 C 370 255 400 255 445 255" color="var(--net-violet)" width={2.2} flow flowSpeed={2.4} />
      <Chip x={500} y={255} label="COMPANION" color="var(--net-violet)" fontSize={13} h={30} />
      <Wire d="M 551 255 L 637 255" color="var(--net-violet)" width={2.2} />
      <Chip x={660} y={255} label="FC" color={DR_ACCENT} fontSize={13} h={30} />

      {/* the aircraft flies its scripted loop with no outside link */}
      <Wire d="M 683 248 C 700 238 710 232 722 226" color={DR_ACCENT} width={2} />
      <QuadTop x={790} y={210} arm={44} motorSpeeds={[0.7, 0.7, 0.7, 0.7]} />
      <circle cx={790} cy={210} r={88} fill="none" stroke={DR_ACCENT} strokeWidth={1.4} strokeDasharray="10 8" opacity={0.5}>
        <animate attributeName="stroke-dashoffset" values="0;-72" dur="5s" repeatCount="indefinite" />
      </circle>

      {/* the outside link fades away to nothing */}
      <g>
        <animate attributeName="opacity" values="0.45;0.08;0.45" dur="5s" repeatCount="indefinite" />
        <Wire d="M 790 306 L 790 322" color="var(--ink-3)" width={1.6} dash="3 5" />
        <Chip x={790} y={345} label={labels.noLinkTag} color="var(--ink-3)" fontSize={12} h={24} />
      </g>

      <Note x={62} y={360} w={250} title={labels.progTitle} lines={[labels.progLine1, labels.progLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 5: the comparison table ---------- */

function StepCompare({ labels }: { labels: Record<string, string> }) {
  const rows = [
    { name: labels.rowMan, color: "var(--net-amber)", y: 340, lat: labels.cellManLat, flex: labels.cellManFlex, range: labels.cellManRange, icon: "rc" },
    { name: labels.rowAuto, color: "var(--net-cyan)", y: 385, lat: labels.cellAutoLat, flex: labels.cellAutoFlex, range: labels.cellAutoRange, icon: "gcs" },
    { name: labels.rowProg, color: "var(--net-violet)", y: 430, lat: labels.cellProgLat, flex: labels.cellProgFlex, range: labels.cellProgRange, icon: "code" },
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the table frame — right of the note, below the header band */}
      <rect x={340} y={300} width={560} height={170} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} className="dw-elev" />
      {[470, 610, 760].map((x) => (
        <line key={x} x1={x} y1={300} x2={x} y2={470} stroke="var(--hairline)" strokeWidth={1.2} />
      ))}
      <line x1={340} y1={322} x2={900} y2={322} stroke="var(--hairline)" strokeWidth={1.2} />

      {/* column headers */}
      <Lbl x={540} y={312} size={12.5} weight={700} fill="var(--ink-2)">
        {labels.rowLat}
      </Lbl>
      <Lbl x={685} y={312} size={12.5} weight={700} fill="var(--ink-2)">
        {labels.rowFlex}
      </Lbl>
      <Lbl x={830} y={312} size={12.5} weight={700} fill="var(--ink-2)">
        {labels.rowRange}
      </Lbl>

      {rows.map((r, i) => (
        <motion.g key={r.name} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.16, ...DR_EASE }}>
          {/* mode icon in the left rail */}
          {r.icon === "rc" ? (
            <g transform={`translate(372 ${r.y})`}>
              <rect x={-18} y={-12} width={36} height={24} rx={6} fill="var(--panel)" stroke={r.color} strokeWidth={1.4} />
              <line x1={-8} y1={4} x2={-3} y2={-6} stroke={r.color} strokeWidth={2} strokeLinecap="round" />
              <circle cx={-3} cy={-6} r={2.4} fill={r.color} />
              <line x1={8} y1={4} x2={3} y2={-6} stroke={r.color} strokeWidth={2} strokeLinecap="round" />
              <circle cx={3} cy={-6} r={2.4} fill={r.color} />
            </g>
          ) : null}
          {r.icon === "gcs" ? (
            <g transform={`translate(372 ${r.y})`}>
              <rect x={-17} y={-11} width={34} height={22} rx={4} fill="var(--panel)" stroke={r.color} strokeWidth={1.4} />
              <path d="M 3 2 l 5 -4 l -5 -4" fill="none" stroke={r.color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
              <line x1={-9} y1={2} x2={0} y2={2} stroke={r.color} strokeWidth={1.8} strokeLinecap="round" />
            </g>
          ) : null}
          {r.icon === "code" ? <Lbl x={372} y={r.y} size={15} weight={700} fill={r.color}>{`{ }`}</Lbl> : null}
          <Lbl x={428} y={r.y} size={13} weight={700} fill="var(--ink-2)">
            {r.name}
          </Lbl>
          <Lbl x={540} y={r.y} size={12} fill="var(--ink-2)">
            {r.lat}
          </Lbl>
          <Lbl x={685} y={r.y} size={12} fill="var(--ink-2)">
            {r.flex}
          </Lbl>
          <Lbl x={830} y={r.y} size={12} fill="var(--ink-2)">
            {r.range}
          </Lbl>
          <rect x={340} y={r.y - 20} width={4} height={40} rx={2} fill={r.color} />
        </motion.g>
      ))}

      <Lbl x={620} y={498} size={12.5} fill="var(--ink-2)">
        {labels.cmpHint}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.cmpTitle} lines={[labels.cmpLine1, labels.cmpLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}
