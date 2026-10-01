"use client";

/* ============================================================
   P01-AG01 — rb-origins guided scene (960×540), rebuilt.
   From the word "robota" to a working definition.
   Steps: the word → the fiction (timeline) → the definition
   (sense/think/act anatomy) → who counts as a robot? →
   from fiction to reality.

   Motion design — the two canonical ideas this concept owns:
   - step 1 is a packet-travel timeline: the player clock (stepT)
     drives a marker down the decade axis; each node fills with
     accent exactly when the marker reaches it (causal truth,
     scrub-safe, geometry-driven — no opacity-gated text).
   - step 4 is a pose-table arm (the rb-industrial pattern):
     the Unimate survey sweep is a pure function of stepT, so
     scrubbing scrubs the arm. NO SMIL, no free-running clocks.
   Everything else: one-shot staggered entrances on the shared
   EASE curve with a 0.12 s beat. All prose lives in the labels
   tree; all color via CSS vars (C map / module accents).
   ============================================================ */

import React from "react";
export { RB_ORIGINS_SCENE_LABELS } from "./rb-origins-labels";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Card, Device, Check, Cross, Aura, SceneParagraph, Bearing } from "../shared";
import { afterHeight } from "../layout/geometry";
import type { GuidedSceneProps } from "../registry";
import { RB_ORIGINS_SCENE_LABELS, type RbOriginsLabels } from "./rb-origins-labels";

/* ---------- shared motion tokens ---------- */

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };
/** stagger rhythm base — one beat = 0.12 s */
const BEAT = 0.12;

const ACC = "var(--mod-robotics)";
const ACC_TEXT = "var(--mod-robotics-text)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const AMBER = "var(--net-amber)";
const GREEN = "var(--net-green)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** smoothstep between pose keyframes (the rb-industrial law) */
const smooth = (f: number) => f * f * (3 - 2 * f);

export function RbOriginsScene({ step, stepT = 0, labels }: GuidedSceneProps<RbOriginsLabels>) {
  return (
    <Scene title={labels.title} dwg="DWG RBT-01 · ROBOT ORIGINS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {labels.title}
      </Lbl>
      {step === 0 ? <StepWord labels={labels} /> : null}
      {step === 1 ? <StepFiction labels={labels} stepT={stepT} /> : null}
      {step === 2 ? <StepDefinition labels={labels} /> : null}
      {step === 3 ? <StepWhoCounts labels={labels} /> : null}
      {step === 4 ? <StepReality labels={labels} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the word ---------- */

function StepWord({ labels }: { labels: RbOriginsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the word itself — the step's hero type, stamped in */}
      <motion.g
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: BEAT, duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
        style={{ transformOrigin: "480px 218px" }}
      >
        <Lbl x={480} y={218} size={58} weight={700} anchor="middle" fill="var(--stage-ink)">
          ROBOTA
        </Lbl>
      </motion.g>
      {/* underline sweep — center-out, a stamp confirming the word */}
      <motion.line
        x1={372}
        y1={254}
        x2={588}
        y2={254}
        stroke={ACC}
        strokeWidth={2.5}
        strokeLinecap="round"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 0.32, duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
        style={{ transformOrigin: "480px 254px" }}
      />
      <Lbl x={480} y={292} size={17} fill="var(--ink-2)">
        {labels.wordMeaning}
      </Lbl>
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <Note x={250} y={332} w={460} title={labels.wordOrigin} lines={[labels.wordOriginText]} color={ACC} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: three decades of fiction (player-clock timeline) ---------- */

const AXIS_X0 = 110;
const AXIS_X1 = 850;
const AXIS_Y = 300;
/** year tokens — numeric, identical in both locales */
const AXIS_YEARS = ["1920", "1942", "1950", "1956"];

function StepFiction({ labels, stepT }: { labels: RbOriginsLabels; stepT: number }) {
  const t = clamp01(stepT);
  const markerX = AXIS_X0 + (AXIS_X1 - AXIS_X0) * t;
  const events = [
    { x: 190, year: AXIS_YEARS[0], label: labels.ev1920 },
    { x: 390, year: AXIS_YEARS[1], label: labels.ev1942 },
    { x: 590, year: AXIS_YEARS[2], label: labels.ev1950 },
    { x: 790, year: AXIS_YEARS[3], label: labels.ev1956 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={140} size={15} fill="var(--ink-2)">
        {labels.fictionHint}
      </Lbl>
      {/* the axis, drawn once, with dimension end-ticks */}
      <motion.line
        x1={AXIS_X0}
        y1={AXIS_Y}
        x2={AXIS_X1}
        y2={AXIS_Y}
        stroke="var(--ink-3)"
        strokeWidth={2}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
      />
      <line x1={AXIS_X0} y1={AXIS_Y - 6} x2={AXIS_X0} y2={AXIS_Y + 6} stroke="var(--ink-3)" strokeWidth={2} />
      <line x1={AXIS_X1} y1={AXIS_Y - 6} x2={AXIS_X1} y2={AXIS_Y + 6} stroke="var(--ink-3)" strokeWidth={2} />
      {/* traveled progress — rides the player clock */}
      <line x1={AXIS_X0} y1={AXIS_Y} x2={markerX} y2={AXIS_Y} stroke={ACC} strokeWidth={2.5} strokeLinecap="round" />
      {events.map((e, i) => {
        const th = (e.x - AXIS_X0) / (AXIS_X1 - AXIS_X0);
        const reached = t >= th - 0.004;
        return (
          <motion.g
            key={e.year}
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * BEAT, ...EASE }}
          >
            <line x1={e.x} y1={259} x2={e.x} y2={AXIS_Y - 10} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 4" />
            {reached ? <circle cx={e.x} cy={AXIS_Y} r={11} fill="none" stroke={ACC} strokeWidth={1.6} opacity={0.35} /> : null}
            <circle cx={e.x} cy={AXIS_Y} r={7} fill={reached ? ACC : "var(--card)"} stroke={ACC} strokeWidth={2.4} />
            <Chip x={e.x} y={244} label={e.year} color={ACC} fontSize={15} h={30} />
            <SceneParagraph x={e.x - 92} y={332} w={184} align="center" fill="var(--ink-2)" text={e.label} />
          </motion.g>
        );
      })}
      {/* the marker dot at the head of the traveled progress */}
      <g>
        <Aura x={markerX} y={AXIS_Y} r={16} color={ACC} pulse={false} />
        <circle cx={markerX} cy={AXIS_Y} r={5.5} fill={ACC} stroke="var(--card)" strokeWidth={1.6} />
      </g>
    </motion.g>
  );
}

/* ---------- Step 3: the definition ----------
   Layout contract (Q1.6/R6.9 heritage): the robot glyph owns the
   top band and draws LAST (a key glyph is never covered, R6.10);
   three pillar cards hang from a fan of connectors that start at
   the robot base — no text between them; card heights are
   MEASURED and equalized (uniform minH = max reported) so the
   row reads as one block; the definition note sits after the
   measured band (layout-positioned, never a fixed y). */

const PILLAR_TOP = 236;
/** pre-measure default = the observed worst-case pillar height;
 * replaced by the real max as soon as all three cards report */
const PILLAR_DEFAULT_H = 116;
/** visual gap between the pillar band and the definition note */
const PILLAR_NOTE_GAP = 26;
/** connector origin: just below the robot's feet */
const ROBOT_CX = 480;
const ROBOT_FOOT_Y = 184;

function StepDefinition({ labels }: { labels: RbOriginsLabels }) {
  const pillars = [
    { x: 190, title: labels.pillarSense, text: labels.pillarSenseText, color: CYAN },
    { x: 480, title: labels.pillarThink, text: labels.pillarThinkText, color: VIOLET },
    { x: 770, title: labels.pillarAct, text: labels.pillarActText, color: AMBER },
  ];
  /* Q4.3 grow-aware + uniform: each Card reports its measured
     height; the row height is the max of the REPORTED values,
     fed back as minH so all three cards share one block height */
  const [measured, setMeasured] = React.useState<Record<string, number>>({});
  const allReported = pillars.every((p) => measured[p.title] != null);
  const pillarH = allReported ? Math.max(...pillars.map((p) => measured[p.title])) : PILLAR_DEFAULT_H;
  const noteY = afterHeight(PILLAR_TOP + pillarH, PILLAR_NOTE_GAP);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the thesis line, top-center above the robot */}
      <Lbl x={ROBOT_CX} y={88} size={15} weight={600} fill="var(--stage-ink)">
        {labels.definitionHint}
      </Lbl>
      {/* pillar cards first; connectors then the robot (never covered) */}
      {pillars.map((p, i) => (
        <motion.g key={p.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * BEAT, ...EASE }}>
          <Card
            x={p.x - 105}
            y={PILLAR_TOP}
            w={210}
            title={p.title}
            text={p.text}
            color={p.color}
            titleAlign="center"
            minH={allReported ? pillarH : 0}
            onMeasuredHeight={(h) =>
              setMeasured((prev) => (prev[p.title] === h ? prev : { ...prev, [p.title]: h }))
            }
          />
        </motion.g>
      ))}
      {/* fan of connectors: robot base → card top centers */}
      {pillars.map((p, i) => (
        <motion.line
          key={`fan-${p.title}`}
          x1={ROBOT_CX}
          y1={ROBOT_FOOT_Y}
          x2={p.x}
          y2={PILLAR_TOP}
          stroke={p.color}
          strokeWidth={1.4}
          opacity={0.55}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.2 + i * BEAT, duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
        />
      ))}
      <Device x={ROBOT_CX} y={158} kind="robot" color={ACC} scale={1.75} labelBelow={false} keyGlyph />
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, ...EASE }}>
        <Note x={240} y={noteY} w={480} title={labels.definitionTitle} lines={[labels.definitionText]} color={ACC} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: who counts? ---------- */

const COUNTS_TOP = 176;
const COUNTS_ROW_GAP = 26;
const COUNTS_CARD_H = 132;
const COUNTS_COL = [{ x: 235 }, { x: 725 }];
const COUNTS_CARD_W = 330;

function StepWhoCounts({ labels }: { labels: RbOriginsLabels }) {
  const items = [
    { col: 0, row: 0, name: labels.itemWasher, robot: false, why: labels.itemWasherWhy },
    { col: 0, row: 1, name: labels.itemElevator, robot: false, why: labels.itemElevatorWhy },
    { col: 1, row: 0, name: labels.itemArm, robot: true, why: labels.itemArmWhy },
    { col: 1, row: 1, name: labels.itemVacuum, robot: true, why: labels.itemVacuumWhy },
  ];
  const cardTop = (row: number) => COUNTS_TOP + row * (COUNTS_CARD_H + COUNTS_ROW_GAP);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* column headers with underline rules — one rhythm band */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.4 }}>
        <Lbl x={COUNTS_COL[0].x} y={138} size={15} weight={700} fill="var(--ink-2)">
          {labels.notRobots}
        </Lbl>
        <line x1={COUNTS_COL[0].x - 60} y1={154} x2={COUNTS_COL[0].x + 60} y2={154} stroke="var(--ink-3)" strokeWidth={1.5} opacity={0.6} />
        <Lbl x={COUNTS_COL[1].x} y={138} size={15} weight={700} fill={GREEN}>
          {labels.robots}
        </Lbl>
        <line x1={COUNTS_COL[1].x - 60} y1={154} x2={COUNTS_COL[1].x + 60} y2={154} stroke={GREEN} strokeWidth={1.5} opacity={0.5} />
      </motion.g>
      {items.map((it, i) => {
        const x = COUNTS_COL[it.col].x;
        const y = cardTop(it.row);
        return (
          <motion.g
            key={it.name}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * BEAT, ...EASE }}
            style={{ transformOrigin: `${x}px ${y + COUNTS_CARD_H / 2}px` }}
          >
            <rect
              x={x - COUNTS_CARD_W / 2}
              y={y}
              width={COUNTS_CARD_W}
              height={COUNTS_CARD_H}
              rx={14}
              fill="var(--card)"
              stroke={it.robot ? GREEN : "var(--hairline)"}
              strokeWidth={it.robot ? 2 : 1.4}
            />
            <Lbl x={x} y={y + 32} size={17} weight={700}>
              {it.name}
            </Lbl>
            <SceneParagraph x={x - 145} y={y + 50} w={290} align="center" fill="var(--ink-2)" text={it.why} />
            {/* status mark rides the same corner on every card */}
            {it.robot ? (
              <Check x={x + 137} y={y + 27} size={20} color={GREEN} />
            ) : (
              <Cross x={x + 137} y={y + 27} size={20} color="var(--ink-3)" />
            )}
          </motion.g>
        );
      })}
      <Lbl x={480} y={492} size={15} fill="var(--ink-2)">
        {labels.countsHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: fiction → reality ----------
   Two equal panels; the Unimate survey sweep is a pure function
   of stepT (scrub = scrub). Pose table below is angle-checked to
   keep every link inside the right panel at every keyframe. */

const PANEL_Y = 190;
const PANEL_H = 180;
const PANEL_MID = PANEL_Y + PANEL_H / 2; // 280
const SHOULDER = { x: 750, y: 296 };
const ARM_L = 60;

interface ArmPose {
  t: number;
  th: number; // link angle, degrees, 0 = +x, positive = down
}

const ARM_CYCLE: ArmPose[] = [
  { t: 0.0, th: -115 }, // home (up-left)
  { t: 0.22, th: 25 }, // sweep to the right station
  { t: 0.5, th: -70 }, // swing back through the top
  { t: 0.72, th: 25 }, // sweep again
  { t: 1.0, th: -115 }, // home
];

function armAt(t: number): number {
  const tt = clamp01(t);
  for (let i = 0; i < ARM_CYCLE.length - 1; i++) {
    const a = ARM_CYCLE[i];
    const b = ARM_CYCLE[i + 1];
    if (tt >= a.t && tt <= b.t) {
      const f = (tt - a.t) / Math.max(0.0001, b.t - a.t);
      return a.th + (b.th - a.th) * smooth(f);
    }
  }
  return ARM_CYCLE[ARM_CYCLE.length - 1].th;
}

function StepReality({ labels, stepT }: { labels: RbOriginsLabels; stepT: number }) {
  const th = armAt(stepT);
  const rad = (th * Math.PI) / 180;
  const elbow = { x: SHOULDER.x + ARM_L * Math.cos(rad), y: SHOULDER.y + ARM_L * Math.sin(rad) };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* left: the fiction (play script) */}
      <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15, ...EASE }}>
        <rect x={110} y={PANEL_Y} width={200} height={PANEL_H} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        {/* abstract script lines */}
        <g stroke="var(--ink-3)" strokeWidth={1.5} opacity={0.5} strokeLinecap="round">
          <line x1={150} y1={222} x2={270} y2={222} />
          <line x1={150} y1={238} x2={252} y2={238} />
          <line x1={150} y1={254} x2={262} y2={254} />
        </g>
        <Lbl x={210} y={300} size={22} weight={700} anchor="middle" fill={VIOLET}>
          R.U.R.
        </Lbl>
        <Lbl x={210} y={332} size={15} fill="var(--ink-2)">
          1920
        </Lbl>
        <Lbl x={210} y={PANEL_Y + PANEL_H + 24} size={15} weight={600} fill={VIOLET}>
          {labels.fictionCaption}
        </Lbl>
      </motion.g>
      {/* the 41-year span */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <Chip x={480} y={246} label={labels.span41} color={ACC} fontSize={15} h={30} />
        <motion.path
          d="M 330 280 L 616 280"
          stroke={ACC}
          strokeWidth={2.4}
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.7, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
        />
        <path d="M 606 272 L 624 280 L 606 288" fill="none" stroke={ACC} strokeWidth={2.4} />
      </motion.g>
      {/* right: the reality (Unimate survey sweep, player-clock driven) */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={650} y={PANEL_Y} width={200} height={PANEL_H} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        {/* floor + base */}
        <line x1={662} y1={346} x2={838} y2={346} stroke="var(--ink-3)" strokeWidth={1.6} />
        <rect x={712} y={346} width={76} height={12} rx={4} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
        <rect x={742} y={296} width={16} height={52} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
        {/* swing range arc (dashed blueprint annotation) */}
        <path
          d="M 723.8 239.8 A 62 62 0 0 1 806.2 322.2"
          fill="none"
          stroke="var(--ink-3)"
          strokeWidth={1.2}
          strokeDasharray="3 5"
          opacity={0.6}
        />
        {/* the arm — one link + gripper, angles from the pose table */}
        <g transform={`translate(${SHOULDER.x} ${SHOULDER.y})`}>
          <g transform={`rotate(${th})`}>
            <rect x={-7} y={-7} width={ARM_L + 14} height={14} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
            <g transform={`translate(${ARM_L} 0)`}>
              <rect x={0} y={-6} width={6} height={12} rx={2} fill={ACC} />
              <rect x={6} y={-10} width={13} height={4} rx={2} fill={ACC} />
              <rect x={6} y={6} width={13} height={4} rx={2} fill={ACC} />
            </g>
          </g>
        </g>
        {/* bearings ABOVE the link — pivots visibly fixed */}
        <Bearing x={elbow.x} y={elbow.y} r={7} />
        <Bearing x={SHOULDER.x} y={SHOULDER.y} r={9} />
        <Lbl x={750} y={PANEL_Y + PANEL_H + 24} size={15} weight={600} fill={ACC_TEXT}>
          {labels.unimateCaption}
        </Lbl>
      </motion.g>
      <Lbl x={480} y={440} size={15} fill="var(--ink-2)">
        {labels.realityHint}
      </Lbl>
    </motion.g>
  );
}
