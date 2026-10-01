"use client";

/* ============================================================
   DR-CONTROL-MODES — guided scene (960×540, VIEW: SYSTEM)
   Three ways to command one aircraft: the RC sticks in the
   pilot's hands (instant), the ground station's plan over
   telemetry (far missions), and pre-written code on a companion
   board (fully independent). The closing beat lays the three
   side by side — latency, flexibility, range — with FC as the
   one translator for all of them.

   Q4.7g — worst-first primitive migration #7 (Q2 rank after
   the 7a–7f re-ranks): every text floor 13.5 (≥12.3 px
   effective under the k=2.6 phone camera cap, ≥13.4 at 1440)
   and each step frames a ≤360×190 active core — s1 re-composed
   as three source chips converging on the aircraft (the glyph
   trio rode the narration panel), s2 the manual pair pulled
   together, s3 the relay chain tightened (laptop stays left of
   the core), s4 the code→companion→FC→quad chain framed (the
   code card stays left), s5 the comparison table tightened to
   360 with 38px rows — focus-rects.ts →
   docs/adr/0013-phone-strategy.md.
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

/** smooth 0..1 ramp — the stepT beat for the vanishing outside link */
function sm(t: number, a: number, b: number): number {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
}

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
      {step === 3 ? <StepProgrammed labels={labels} stepT={stepT} /> : null}
      {step === 4 ? <StepCompare labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: three sources, one aircraft ---------- */

function StepSources({ labels }: { labels: Record<string, string> }) {
  /* Q4.7g: the three sources compress to named chips stacked on
     the reading start, all wires converging on one quad — the
     whole claim frames ≤352×140 */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the aircraft at the center-right */}
      <QuadTop x={590} y={270} arm={40} motorSpeeds={[0.55, 0.55, 0.55, 0.55]} />

      {/* the three sources, stacked in reading order */}
      <Chip x={350} y={220} label={labels.srcRc} color="var(--net-amber)" fontSize={13.5} h={28} />
      <Chip x={350} y={270} label={labels.srcGcs} color="var(--net-cyan)" fontSize={13.5} h={28} />
      <Chip x={350} y={320} label={labels.srcCode} color="var(--net-violet)" fontSize={13.5} h={28} />

      {/* converging command wires */}
      <Wire d="M 405 222 C 450 228 500 238 550 248" color="var(--net-amber)" width={2.4} />
      <path d="M 560 250 l -15 -5 l 4 15 Z" fill="var(--net-amber)" />
      <Wire d="M 405 270 C 450 270 500 270 550 270" color="var(--net-cyan)" width={2.4} />
      <path d="M 560 270 l -15 -5 l 0 15 Z" fill="var(--net-cyan)" />
      <Wire d="M 405 318 C 450 312 500 302 550 292" color="var(--net-violet)" width={2.4} />
      <path d="M 560 290 l -15 5 l 4 -15 Z" fill="var(--net-violet)" />

      <Note x={62} y={128} w={250} title={labels.srcTitle} lines={[labels.srcLine1, labels.srcLine2]} color={DR_ACCENT} size={13.5} />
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
      <RcGlyph x={270} y={285} scale={1.1} stickL={{ x: swing, y: swing2 * 0.6 }} stickR={{ x: -swing2, y: swing * 0.6 }} />

      {/* instant arrows — no plan, no waiting */}
      {[265, 285, 305].map((y, i) => (
        <g key={y}>
          <Wire d={`M 315 ${y} C 350 ${y + (i - 1) * 2} 390 ${y + (i - 1) * 3} 428 ${y + (i - 1) * 4}`} color="var(--net-amber)" width={1.8 + (i === 1 ? 0.8 : 0)} />
          <path d={`M 437 ${y + (i - 1) * 4 + 1} l -13 -6 l 1 13 Z`} fill="var(--net-amber)" />
        </g>
      ))}
      <Chip x={370} y={212} label={labels.latencyTag} color="var(--net-amber)" fontSize={13.5} h={26} />

      {/* the aircraft tilts the same instant */}
      <QuadTop x={510} y={285} arm={48} motorSpeeds={speeds} tilt={{ x: swing * 9, y: swing2 * 4 }} />

      <Note x={62} y={128} w={250} title={labels.manTitle} lines={[labels.manLine1, labels.manLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 3: autonomous — plan up, readings down ---------- */

function StepAuto({ labels }: { labels: Record<string, string> }) {
  const plan = "M 345 290 C 390 282 440 280 470 282";
  const readings = "M 470 298 C 440 306 390 308 345 300";
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the ground computer draws the route (left of the core) */}
      <Device x={200} y={300} kind="laptop" scale={1.2} color="var(--net-cyan)" />
      <Lbl x={200} y={352} size={13.5} weight={700} fill="var(--ink-2)">
        {labels.planTag}
      </Lbl>

      {/* telemetry waves between station and aircraft */}
      <AntennaGlyph x={320} y={295} color="var(--net-cyan)" />
      <AntennaGlyph x={395} y={295} color="var(--net-cyan)" />
      <Wire d={plan} color="var(--net-violet)" width={2} flow flowSpeed={3.2} />
      <FlowDot path={plan} dur={2.6} index={0} count={2} color="var(--net-violet)" r={3.2} trail />
      <FlowDot path={plan} dur={2.6} index={1} count={2} color="var(--net-violet)" r={3.2} trail />
      <Wire d={readings} color="var(--net-green)" width={2} flow flowSpeed={3.2} />
      <FlowDot path={readings} dur={2.6} index={0} count={2} color="var(--net-green)" r={3.2} trail />
      <FlowDot path={readings} dur={2.6} index={1} count={2} color="var(--net-green)" r={3.2} trail />
      <Chip x={350} y={228} label={labels.planTag} color="var(--net-violet)" fontSize={13.5} h={26} />
      <Lbl x={380} y={262} size={13.5} fill="var(--net-cyan)">
        {labels.rangeTag}
      </Lbl>

      {/* the aircraft rides its waypoint route */}
      <QuadTop x={540} y={290} arm={44} motorSpeeds={[0.62, 0.62, 0.62, 0.62]} />
      {/* P03-B2: marching ants were SMIL dashoffset 0;-52 dur=3s; the dash
          period (7+6=13) makes -52 four full periods, so the framer loop
          wraps seamlessly */}
      <motion.path
        d="M 575 255 L 610 220 L 650 265 L 620 315"
        fill="none"
        stroke="var(--net-violet)"
        strokeWidth={1.8}
        strokeDasharray="7 6"
        opacity={0.75}
        animate={{ strokeDashoffset: [0, -52] }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
      />
      {[
        [610, 220],
        [650, 265],
        [620, 315],
      ].map(([x, y], i) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r={9} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={2} />
          <Lbl x={x} y={y} size={13.5} weight={700} fill="var(--net-violet)">
            {`${i + 1}`}
          </Lbl>
        </g>
      ))}

      <Note x={646} y={360} w={250} title={labels.autoTitle} lines={[labels.autoLine1, labels.autoLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 4: programmed — code on a companion board ---------- */

function StepProgrammed({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const codeLines = ["MISSION v2", "wp = [1, 2, 3]", "for w in wp:", "  goto(w)", "return HOME"];
  /* P03-B2: the outside link now answers the step beat — it fades out
     across a mid-step ramp and STAYS gone (the narration's "watch the
     link vanish"), instead of the old 5s SMIL oscillation 0.45→0.08→0.45
     that never vanished. Frozen stepT (t=1) shows the vanished state. */
  const t = stepT ?? 1;
  const linkOp = 0.45 - 0.37 * sm(t, 0.35, 0.6);
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the code card (left of the core — its prose rides the
         narration panel on phone) */}
      <rect x={140} y={200} width={150} height={140} rx={12} fill="var(--panel)" stroke="var(--net-violet)" strokeWidth={1.8} className="dw-elev" />
      <Chip x={215} y={184} label={labels.codeTag} color="var(--net-violet)" fontSize={13.5} h={26} />
      {codeLines.map((line, i) => (
        <g key={line}>
          <Lbl x={156} y={230 + i * 24} size={13.5} fill="var(--ink-2)" anchor="start" opacity={0.9}>
            {line}
          </Lbl>
          {/* P03-B2: the "step by step" cursors were SMIL opacity 0;1;0
              dur=3.5s begin=i·0.7s — same cascade on a framer loop (delay
              applies once, like the SMIL begin) */}
          <motion.rect
            x={146}
            y={222 + i * 24}
            width={4}
            height={14}
            rx={2}
            fill="var(--net-violet)"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, delay: i * 0.7, ease: "linear" }}
          />
        </g>
      ))}

      {/* code loads onto the companion board, then the FC */}
      <Wire d="M 290 270 C 298 270 304 270 310 270" color="var(--net-violet)" width={2.2} flow flowSpeed={2.4} />
      <Chip x={355} y={270} label="COMPANION" color="var(--net-violet)" fontSize={13.5} h={30} />
      <Wire d="M 404 270 L 434 270" color="var(--net-violet)" width={2.2} />
      <Chip x={462} y={270} label="FC" color={DR_ACCENT} fontSize={13.5} h={30} />

      {/* the aircraft flies its scripted loop with no outside link */}
      <Wire d="M 484 262 C 495 252 500 245 506 238" color={DR_ACCENT} width={2} />
      <QuadTop x={570} y={200} arm={40} motorSpeeds={[0.7, 0.7, 0.7, 0.7]} />
      {/* P03-B2: the scripted loop's ants were SMIL dashoffset 0;-72
          dur=5s; dash period (10+8=18) makes -72 four full periods —
          seamless framer loop */}
      <motion.circle
        cx={570}
        cy={200}
        r={66}
        fill="none"
        stroke={DR_ACCENT}
        strokeWidth={1.4}
        strokeDasharray="10 8"
        opacity={0.5}
        animate={{ strokeDashoffset: [0, -72] }}
        transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
      />

      {/* the outside link fades away to nothing */}
      <g opacity={linkOp}>
        <Wire d="M 570 266 L 570 280" color="var(--ink-3)" width={1.6} dash="3 5" />
        <Chip x={570} y={302} label={labels.noLinkTag} color="var(--ink-3)" fontSize={13.5} h={26} />
      </g>

      <Note x={62} y={360} w={250} title={labels.progTitle} lines={[labels.progLine1, labels.progLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 5: the comparison table ---------- */

function StepCompare({ labels }: { labels: Record<string, string> }) {
  const rows = [
    { name: labels.rowMan, color: "var(--net-amber)", y: 340, lat: labels.cellManLat, flex: labels.cellManFlex, range: labels.cellManRange, icon: "rc" },
    { name: labels.rowAuto, color: "var(--net-cyan)", y: 378, lat: labels.cellAutoLat, flex: labels.cellAutoFlex, range: labels.cellAutoRange, icon: "gcs" },
    { name: labels.rowProg, color: "var(--net-violet)", y: 416, lat: labels.cellProgLat, flex: labels.cellProgFlex, range: labels.cellProgRange, icon: "code" },
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the table frame — Q4.7g: tightened to a 360 core with
         38px rows so all three modes compare under the camera */}
      <rect x={300} y={290} width={360} height={180} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} className="dw-elev" />
      {[455, 545, 615].map((x) => (
        <line key={x} x1={x} y1={290} x2={x} y2={470} stroke="var(--hairline)" strokeWidth={1.2} />
      ))}
      <line x1={300} y1={322} x2={660} y2={322} stroke="var(--hairline)" strokeWidth={1.2} />

      {/* column headers */}
      <Lbl x={500} y={312} size={13.5} weight={700} fill="var(--ink-2)">
        {labels.rowLat}
      </Lbl>
      <Lbl x={580} y={312} size={13.5} weight={700} fill="var(--ink-2)">
        {labels.rowFlex}
      </Lbl>
      <Lbl x={637} y={312} size={13.5} weight={700} fill="var(--ink-2)">
        {labels.rowRange}
      </Lbl>

      {rows.map((r, i) => (
        <motion.g key={r.name} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.16, ...DR_EASE }}>
          {/* mode icon in the left rail */}
          {r.icon === "rc" ? (
            <g transform={`translate(325 ${r.y})`}>
              <rect x={-18} y={-12} width={36} height={24} rx={6} fill="var(--panel)" stroke={r.color} strokeWidth={1.4} />
              <line x1={-8} y1={4} x2={-3} y2={-6} stroke={r.color} strokeWidth={2} strokeLinecap="round" />
              <circle cx={-3} cy={-6} r={2.4} fill={r.color} />
              <line x1={8} y1={4} x2={3} y2={-6} stroke={r.color} strokeWidth={2} strokeLinecap="round" />
              <circle cx={3} cy={-6} r={2.4} fill={r.color} />
            </g>
          ) : null}
          {r.icon === "gcs" ? (
            <g transform={`translate(325 ${r.y})`}>
              <rect x={-17} y={-11} width={34} height={22} rx={4} fill="var(--panel)" stroke={r.color} strokeWidth={1.4} />
              <path d="M 3 2 l 5 -4 l -5 -4" fill="none" stroke={r.color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
              <line x1={-9} y1={2} x2={0} y2={2} stroke={r.color} strokeWidth={1.8} strokeLinecap="round" />
            </g>
          ) : null}
          {r.icon === "code" ? <Lbl x={325} y={r.y} size={15} weight={700} fill={r.color}>{`{ }`}</Lbl> : null}
          <Lbl x={400} y={r.y} size={13.5} weight={700} fill="var(--ink-2)">
            {r.name}
          </Lbl>
          <Lbl x={500} y={r.y} size={13.5} fill="var(--ink-2)">
            {r.lat}
          </Lbl>
          <Lbl x={580} y={r.y} size={13.5} fill="var(--ink-2)">
            {r.flex}
          </Lbl>
          <Lbl x={637} y={r.y} size={13.5} fill="var(--ink-2)">
            {r.range}
          </Lbl>
          <rect x={300} y={r.y - 16} width={4} height={32} rx={2} fill={r.color} />
        </motion.g>
      ))}

      <Lbl x={480} y={494} size={13.5} fill="var(--ink-2)">
        {labels.cmpHint}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.cmpTitle} lines={[labels.cmpLine1, labels.cmpLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}
