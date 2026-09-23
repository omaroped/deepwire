"use client";

/* ============================================================
   M50 — rb-service guided scene (960×540)
   1. from factory to street — two zones: fenced/controlled vs
      open/surprising (the defining split of service robotics)
   2. the home — Roomba zigzag with bumper-turn + 40M counter
   3. the street — Starship cart dodging a pedestrian + Snoonu
   4. the OR — da Vinci: surgeon at console, teleoperated arms
      over the patient through millimeter incisions
   5. wherever people are — service vs industrial sales curves
      + multiplying domain icons
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Device } from "../shared";
import { textDir } from "../typography";
import type { GuidedSceneProps } from "../registry";
import type { RbServiceLabels } from "./rb-service-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

export function RbServiceScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbServiceLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-05 · SERVICE ROBOTS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepSplit labels={L} /> : null}
      {step === 1 ? <StepHome labels={L} /> : null}
      {step === 2 ? <StepStreet labels={L} /> : null}
      {step === 3 ? <StepOR labels={L} /> : null}
      {step === 4 ? <StepCurve labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: from factory to street ---------- */

function StepSplit({ labels: L }: { labels: RbServiceLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the factory zone (left, fenced) */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={90} y={160} width={360} height={300} rx={14} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
        {/* fence around a small arm */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={116 + i * 52} y1={196} x2={116 + i * 52} y2={420} stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.3} />
        ))}
        <rect x={106} y={192} width={330} height={232} rx={6} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.6} />
        <rect x={220} y={396} width={70} height={12} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <g transform="translate(255 396)">
          <g transform="rotate(-52)">
            <rect x={-5} y={-5} width={82} height={10} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
            <g transform="translate(74 0)">
              <g transform="rotate(64)">
                <rect x={-4} y={-4} width={58} height={8} rx={4} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
              </g>
            </g>
          </g>
        </g>
        <circle cx={255} cy={396} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
        <line x1={255} y1={396} x2={255} y2={380} stroke="var(--ink-2)" strokeWidth={1.8} />
        <Lbl x={270} y={452} size={12} weight={600} fill="var(--ink-2)">
          {L.factoryZone}
        </Lbl>
        <Lbl x={270} y={474} size={11} fill="var(--ink-2)">
          {L.constrained}
        </Lbl>
      </motion.g>

      {/* the street zone (right, open) */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <rect x={510} y={160} width={360} height={300} rx={14} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} strokeDasharray="10 6" />
        {/* open sky + road */}
        <line x1={530} y1={400} x2={850} y2={400} stroke="var(--ink-3)" strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={546 + i * 64} y1={400} x2={574 + i * 64} y2={400} stroke={AMBER} strokeWidth={2.4} />
        ))}
        {/* the service cart */}
        <rect x={600} y={356} width={58} height={34} rx={8} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <circle cx={612} cy={394} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={630} cy={394} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={648} cy={394} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <rect x={610} y={366} width={26} height={14} rx={3} fill={CYAN} opacity={0.3} />
        {/* pedestrian walking on the road */}
        <g stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round">
          <circle cx={770} cy={332} r={9} fill="var(--card)" />
          <line x1={770} y1={341} x2={770} y2={370} />
          <line x1={770} y1={350} x2={758} y2={366} />
          <line x1={770} y1={350} x2={782} y2={362} />
          <line x1={770} y1={370} x2={760} y2={396} />
          <line x1={770} y1={370} x2={780} y2={396} />
        </g>
        <Lbl x={690} y={452} size={12} weight={600} fill={CYAN}>
          {L.streetZone}
        </Lbl>
        <Lbl x={690} y={474} size={11} fill="var(--ink-2)">
          {L.openWorld}
        </Lbl>
      </motion.g>

      {/* the VS divider */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, ...EASE }} style={{ transformOrigin: "480px 310px" }}>
        <circle cx={480} cy={310} r={26} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <Lbl x={480} y={311} size={13} weight={800} anchor="middle" fill={ACC}>
          VS
        
            </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the home ---------- */

function StepHome({ labels: L }: { labels: RbServiceLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the living-room floor */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={130} y={170} width={520} height={300} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* sofa */}
        <rect x={170} y={200} width={170} height={64} rx={12} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <rect x={170} y={200} width={170} height={20} rx={10} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        {/* table (round obstacle) */}
        <circle cx={500} cy={240} r={34} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <circle cx={500} cy={240} r={24} fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.4} />
        {/* the zigzag cleaning path — drawn then left behind */}
        <motion.path
          d="M 200 440 L 560 440 L 560 400 L 200 400 L 200 360 L 440 360 L 440 310 L 200 310 L 200 262 L 340 262"
          fill="none"
          stroke={CYAN}
          strokeWidth={2}
          strokeDasharray="7 7"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.6, duration: 2.4, ease: "easeInOut" }}
        />
        {/* the Roomba at the sofa bumper moment */}
        <motion.g initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.6, duration: 0.5, ease: "easeOut" }}>
          <circle cx={340} cy={262} r={24} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
          <circle cx={340} cy={262} r={14} fill="var(--panel)" stroke={CYAN} strokeWidth={1.4} />
          <line x1={340} y1={262} x2={356} y2={262} stroke={CYAN} strokeWidth={1.6} />
          {/* the touch spark at the sofa edge */}
          <line x1={364} y1={256} x2={372} y2={250} stroke={AMBER} strokeWidth={1.8} />
          <line x1={364} y1={262} x2={374} y2={262} stroke={AMBER} strokeWidth={1.8} />
          <line x1={364} y1={268} x2={372} y2={274} stroke={AMBER} strokeWidth={1.8} />
        </motion.g>
        <Lbl x={340} y={300} size={10.5} fill={AMBER}>
          {L.bumper}
        </Lbl>
      </motion.g>

      {/* the sales counter */}
      <motion.g initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={690} y={210} width={180} height={170} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Device x={780} y={252} kind="robot" color={GREEN} scale={0.9} />
        <Lbl x={780} y={310} size={11.5} fill="var(--ink-2)">
          {L.homeCounter}
        </Lbl>
        <motion.text
          x={780}
          y={346}
          className="svg-lbl"
          fontSize={26}
          fontWeight={800}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={GREEN}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          style={{ direction: textDir(L.homeCounterVal), unicodeBidi: "isolate" }}
        >
          {L.homeCounterVal}
        </motion.text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: the street ---------- */

function StepStreet({ labels: L }: { labels: RbServiceLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* sidewalk scene */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={110} y={160} width={560} height={310} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* buildings backdrop */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={134 + i * 128} y={186} width={96} height={64} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.2} />
            {[0, 1].map((j) => (
              <rect key={j} x={150 + i * 128 + j * 32} y={202} width={18} height={16} rx={2} fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.6} />
            ))}
          </g>
        ))}
        {/* curb + road */}
        <line x1={110} y1={380} x2={670} y2={380} stroke="var(--ink-3)" strokeWidth={2} />
        <rect x={110} y={382} width={560} height={10} fill="var(--panel)" />
        <line x1={110} y1={404} x2={670} y2={404} stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.5} />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={140 + i * 110} y1={436} x2={190 + i * 110} y2={436} stroke={AMBER} strokeWidth={2.4} />
        ))}
        {/* the Starship cart advancing */}
        <motion.g initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.9, ease: "easeOut" }}>
          <rect x={260} y={332} width={70} height={40} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
          <rect x={272} y={342} width={30} height={16} rx={4} fill={CYAN} opacity={0.25} />
          <circle cx={276} cy={376} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <circle cx={296} cy={376} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <circle cx={316} cy={376} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <line x1={252} y1={338} x2={242} y2={330} stroke={CYAN} strokeWidth={1.6} />
          <line x1={252} y1={352} x2={240} y2={352} stroke={CYAN} strokeWidth={1.6} />
        </motion.g>
        {/* pedestrian ahead on sidewalk */}
        <g stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round">
          <circle cx={440} cy={318} r={9} fill="var(--card)" />
          <line x1={440} y1={327} x2={440} y2={356} />
          <line x1={440} y1={336} x2={428} y2={352} />
          <line x1={440} y1={336} x2={452} y2={348} />
          <line x1={440} y1={356} x2={430} y2={378} />
          <line x1={440} y1={356} x2={450} y2={378} />
        </g>
        <Lbl x={440} y={296} size={10.5} fill="var(--ink-2)">
          {L.pedestrian}
        </Lbl>
        <line x1={440} y1={304} x2={440} y2={312} stroke="var(--ink-3)" strokeWidth={1} opacity={0.6} />
        {/* avoidance arc */}
        <path d="M 336 352 C 370 322 400 322 428 348" fill="none" stroke={AMBER} strokeWidth={1.6} strokeDasharray="4 5" />
        {/* the doorstep delivery (right edge) */}
        <rect x={600} y={330} width={56} height={50} rx={6} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <circle cx={628} cy={366} r={4} fill={AMBER} />
        <Lbl x={295} y={316} size={10.5} fill={CYAN}>
          {L.starship}
        </Lbl>
      </motion.g>

      {/* Snoonu panel */}
      <motion.g initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <rect x={700} y={200} width={170} height={190} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        {/* the Doha alley map */}
        <line x1={726} y1={236} x2={844} y2={236} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
        <line x1={726} y1={276} x2={844} y2={276} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
        <line x1={726} y1={316} x2={844} y2={316} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
        <path d="M 736 356 C 766 316 766 276 796 236 C 816 210 830 206 844 206" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="5 5" />
        <circle cx={736} cy={356} r={5} fill={VIOLET} />
        <circle cx={844} cy={206} r={5} fill={GREEN} />
        <Lbl x={785} y={380} size={11} fill={VIOLET}>
          {L.snoonu}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the operating room ---------- */

function StepOR({ labels: L }: { labels: RbServiceLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the surgeon console (left) */}
      <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={110} y={180} width={300} height={280} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the stereoscope viewer */}
        <rect x={180} y={210} width={120} height={52} rx={10} fill="var(--panel)" stroke={ACC} strokeWidth={2} />
        <circle cx={216} cy={236} r={12} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
        <circle cx={264} cy={236} r={12} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
        {/* handles */}
        <circle cx={196} cy={296} r={10} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <circle cx={284} cy={296} r={10} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        {/* seated surgeon */}
        <g stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round">
          <circle cx={260} cy={330} r={11} fill="var(--card)" />
          <path d="M 260 341 Q 244 356 250 376" fill="none" />
          <line x1={252} y1={352} x2={284} y2={300} />
          <line x1={252} y1={368} x2={272} y2={396} />
          <line x1={252} y1={368} x2={230} y2={396} />
        </g>
        {/* console desk */}
        <rect x={150} y={396} width={220} height={12} rx={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <Lbl x={260} y={440} size={11} fill="var(--ink-2)">
          {L.consoleUnit}
        </Lbl>
        <Lbl x={168} y={332} size={10.5} fill="var(--ink-2)">
          {L.surgeon}
        </Lbl>
        <line x1={196} y1={334} x2={244} y2={336} stroke="var(--ink-3)" strokeWidth={1} opacity={0.6} />
      </motion.g>

      {/* teleoperation link */}
      <motion.path
        d="M 410 300 C 460 280 500 280 550 300"
        fill="none"
        stroke={CYAN}
        strokeWidth={2}
        strokeDasharray="6 6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      />
      <Lbl x={480} y={272} size={10.5} fill={CYAN}>
        teleop
      </Lbl>

      {/* the patient table (right) */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={550} y={180} width={310} height={280} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the table */}
        <rect x={580} y={330} width={250} height={20} rx={8} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <line x1={600} y1={350} x2={600} y2={420} stroke="var(--ink-3)" strokeWidth={2} />
        <line x1={810} y1={350} x2={810} y2={420} stroke="var(--ink-3)" strokeWidth={2} />
        {/* the patient silhouette */}
        <path d="M 610 330 Q 705 296 800 330" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={642} cy={316} r={10} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        {/* the three robotic arms arching over — millimeter tools */}
        {[0, 1, 2].map((i) => {
          const bx = 640 + i * 70;
          return (
            <g key={i} stroke={ACC} strokeWidth={2} fill="none">
              <line x1={bx} y1={330} x2={bx} y2={392} />
              <rect x={bx - 7} y={392} width={14} height={10} rx={3} fill="var(--card)" />
              <path d={`M ${bx} 392 C ${bx} 344 ${bx + 10} 316 ${bx + 26} 310`} />
              <line x1={bx + 26} y1={310} x2={bx + 26} y2={326} strokeWidth={1.4} />
            </g>
          );
        })}
        {/* the millimeter incision points */}
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={666 + i * 70} cy={326} r={2.6} fill={CYAN} />
        ))}
        <Lbl x={705} y={440} size={11} fill="var(--ink-2)">
          {L.patientTable}
        </Lbl>
        <Lbl x={700} y={244} size={10.5} fill={ACC}>
          {L.instruments}
        </Lbl>
      </motion.g>

      <Chip x={180} y={160} label={L.fdaChip} color={GREEN} fontSize={11.5} h={26} w={110} />
      <Lbl x={480} y={492} size={12} fill="var(--ink-2)">
        {L.procedures}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: wherever people are ---------- */

function StepCurve({ labels: L }: { labels: RbServiceLabels }) {
  /* service curve (steeper) vs industrial — hand-plotted year samples */
  const years = [2018, 2019, 2020, 2021, 2022, 2023];
  const x = (i: number) => 240 + i * 84;
  const yService = [380, 358, 330, 296, 258, 214];
  const yIndust = [388, 378, 372, 360, 348, 336];
  const servicePts = years.map((_, i) => `${x(i)} ${yService[i]}`).join(" L ");
  const industPts = years.map((_, i) => `${x(i)} ${yIndust[i]}`).join(" L ");
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the chart */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={170} y={150} width={620} height={230} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* axes */}
        <line x1={240} y1={160} x2={240} y2={400} stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={240} y1={400} x2={770} y2={400} stroke="var(--ink-3)" strokeWidth={1.6} />
        {years.map((yr, i) => (
          <Lbl key={yr} x={x(i)} y={420} size={10} fill="var(--ink-2)">
            {yr}
          </Lbl>
        ))}
        {/* the service curve — drawn */}
        <motion.path d={`M ${servicePts}`} fill="none" stroke={GREEN} strokeWidth={3} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 1.4, ease: "easeOut" }} />
        {years.map((_, i) => (
          <circle key={i} cx={x(i)} cy={yService[i]} r={4} fill={GREEN} />
        ))}
        {/* the industrial curve — flatter */}
        <motion.path d={`M ${industPts}`} fill="none" stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="1 0" opacity={0.7} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 1.4, ease: "easeOut" }} />
        {years.map((_, i) => (
          <circle key={i} cx={x(i)} cy={yIndust[i]} r={3.2} fill="var(--ink-2)" />
        ))}
        {/* legends */}
        <Chip x={640} y={196} label={L.serviceCurve} color={GREEN} fontSize={11} h={26} w={150} />
        <Chip x={640} y={232} label={L.industrialCurve} color="var(--ink-3)" fontSize={11} h={26} w={150} />
      </motion.g>

      {/* the multiplying domains */}
      <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, ...EASE }}>
        {[
          { cx: 240, icon: "home" },
          { cx: 360, icon: "hospital" },
          { cx: 480, icon: "hotel" },
          { cx: 600, icon: "farm" },
          { cx: 720, icon: "airport" },
        ].map((d, i) => (
          <motion.g
            key={d.icon}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 + i * 0.14, ...EASE }}
          >
            <circle cx={d.cx} cy={466} r={20} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
            {d.icon === "home" ? <path d={`M ${d.cx - 8} 466 L ${d.cx} 458 L ${d.cx + 8} 466 M ${d.cx - 5} 465 L ${d.cx - 5} 473 L ${d.cx + 5} 473 L ${d.cx + 5} 465`} fill="none" stroke={ACC} strokeWidth={1.6} /> : null}
            {d.icon === "hospital" ? (
              <g stroke={ACC} strokeWidth={1.8}>
                <line x1={d.cx - 8} y1={466} x2={d.cx + 8} y2={466} />
                <line x1={d.cx} y1={458} x2={d.cx} y2={474} />
              </g>
            ) : null}
            {d.icon === "hotel" ? (
              <g stroke={ACC} strokeWidth={1.4} fill="none">
                <rect x={d.cx - 7} y={458} width={14} height={16} rx={2} />
                <circle cx={d.cx - 3} cy={463} r={1.4} fill={ACC} stroke="none" />
                <circle cx={d.cx + 3} cy={463} r={1.4} fill={ACC} stroke="none" />
              </g>
            ) : null}
            {d.icon === "farm" ? (
              <g stroke={ACC} strokeWidth={1.5} fill="none">
                <path d={`M ${d.cx - 7} 472 L ${d.cx - 3} 458 M ${d.cx - 3} 458 L ${d.cx + 1} 472`} />
                <path d={`M ${d.cx + 1} 472 L ${d.cx + 5} 460 M ${d.cx + 5} 460 L ${d.cx + 9} 472`} />
              </g>
            ) : null}
            {d.icon === "airport" ? <path d={`M ${d.cx - 9} 472 L ${d.cx + 9} 458 M ${d.cx - 2} 460 L ${d.cx + 9} 458 L ${d.cx + 4} 467`} fill="none" stroke={ACC} strokeWidth={1.5} /> : null}
          </motion.g>
        ))}
        <Lbl x={480} y={498} size={12} fill="var(--ink-2)">
          {L.domains}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
