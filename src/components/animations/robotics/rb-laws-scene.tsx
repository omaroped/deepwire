"use client";

/* ============================================================
   M47 — rb-laws guided scene (960×540)
   1. the story before the machine — Astounding, March 1942,
      one page open under the light: "Runaround"
   2. the ladder of priorities — three stacked law bars, the
      higher always prevails (cascade note at the side)
   3. Speedy's loophole — a robot orbiting the selenium target:
      Law 2 pulls inward, Law 3 pushes outward, equilibrium at
      a fixed radius. Orbit angle is player-clock driven
      (stepT × 720°) — deterministic, scrub-able.
   4. the arm reads no constitutions — steel arm inside a
      safety fence + separation distance + e-stop (ISO 10218)
   5. safety by engineering — cobot beside a worker, force
      gauge under the ISO/TS 15066 limit

   P01-AG02 quality sweep: blank-stage guard (out-of-range
   stepIndex renders the nearest step, never an empty canvas),
   Law-3 arrow re-aimed OUTWARD (it duplicated Law 2's inward
   direction), orbit/chip and note/e-stop collisions resolved,
   arm seated on its pedestal, sensing halo moved onto the
   wrist, prose literals moved to the labels contract.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Bearing, DimLine, Device } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbLawsLabels } from "./rb-laws-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";

export function RbLawsScene({ step, stepT = 0, labels }: GuidedSceneProps<RbLawsLabels>) {
  const L = labels;
  /* P01-AG02 blank-stage guard: the shared player can transiently
     report stepIndex −1 (usePlayer clamps against an EMPTY steps
     array while the concept chunk loads, then persists −1 into
     state), which left every `step === n` branch false — a canvas
     with nothing but the title. A guided scene must render the
     NEAREST valid state, never a blank stage: clamp into the
     authored 0..4 range. Scene-local defense; the platform-level
     fix is reported to the wave coordinator (shared hook, not
     owned by this agent). */
  const s = Math.max(0, Math.min(step, 4));
  return (
    <Scene title={L.title} dwg="DWG RBT-02 · THREE LAWS 1942" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {s === 0 ? <StepStory labels={L} /> : null}
      {s === 1 ? <StepLadder labels={L} /> : null}
      {s === 2 ? <StepLoophole labels={L} stepT={stepT} /> : null}
      {s === 3 ? <StepReality labels={L} /> : null}
      {s === 4 ? <StepCobot labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the story before the machine ---------- */

function StepStory({ labels: L }: { labels: RbLawsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.storyHint}
      </Lbl>

      {/* the pulp cover */}
      <motion.g initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={170} y={150} width={250} height={330} rx={10} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2.2} />
        <Lbl x={295} y={188} size={19} weight={800} anchor="middle" fill="var(--stage-ink)">
          {L.magazineTitle}
        
            </Lbl>
        <line x1={196} y1={204} x2={394} y2={204} stroke="var(--ink-3)" strokeWidth={1.2} />
        {/* retro planet art */}
        <circle cx={295} cy={300} r={52} fill="var(--panel)" stroke={ACC} strokeWidth={2} />
        <ellipse cx={295} cy={300} rx={78} ry={16} fill="none" stroke={ACC} strokeWidth={1.6} opacity={0.7} />
        <circle cx={278} cy={288} r={9} fill="none" stroke={ACC} strokeWidth={1.2} opacity={0.5} />
        <circle cx={312} cy={312} r={6} fill="none" stroke={ACC} strokeWidth={1.2} opacity={0.5} />
        {/* the date that glows */}
        <motion.g initial={{ opacity: 0.4 }} animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2.4, ease: "easeInOut" }}> {/* one-shot glow → hold (motion law: guided quiescence, D-022) */}
          <rect x={212} y={396} width={166} height={38} rx={8} fill={ACC} opacity={0.16} />
          <Lbl x={295} y={416} size={15} weight={800} anchor="middle" fill={ACC}>
            {L.coverDate}
          
            </Lbl>
        </motion.g>
        <Lbl x={295} y={138} size={11.5} fill="var(--ink-2)">
          {L.magazine}
        </Lbl>
      </motion.g>

      {/* the open page */}
      <motion.g initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={530} y={168} width={280} height={292} rx={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={530} y1={168} x2={530} y2={460} stroke="var(--ink-3)" strokeWidth={1} opacity={0.4} />
        <Lbl x={670} y={212} size={21} weight={800} anchor="middle" fill="var(--stage-ink)">
          {L.storyTitle}
        
            </Lbl>
        <Lbl x={670} y={242} size={12.5} fill="var(--ink-2)">
          {L.author}
        </Lbl>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={560} y1={276 + i * 24} x2={i % 3 === 2 ? 630 : 780} y2={276 + i * 24} stroke="var(--hairline)" strokeWidth={2.4} opacity={0.85} />
        ))}
        <Lbl x={670} y={492} size={11.5} fill="var(--ink-2)">
          {L.openPage}
        </Lbl>
      </motion.g>

      {/* light beam from cover to page — label parked in the gutter
          BELOW the whole curve (the beam passes through y≈306 at the
          old x=480 position and clipped the text) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <path d="M 420 330 C 470 300 490 260 528 234" fill="none" stroke={ACC} strokeWidth={1.6} strokeDasharray="5 6" />
        <Lbl x={475} y={352} size={12} fill="var(--ink-2)">
          {L.dateGlow}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the ladder of priorities ---------- */

function StepLadder({ labels: L }: { labels: RbLawsLabels }) {
  const bars = [
    { y: 140, title: L.law1, text: L.law1Text, n: 1, color: DANGER, w: 660 },
    { y: 252, title: L.law2, text: L.law2Text, n: 2, color: AMBER, w: 660 },
    { y: 364, title: L.law3, text: L.law3Text, n: 3, color: GREEN, w: 660 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.ladderHint}
      </Lbl>
      {bars.map((b, i) => (
        <motion.g key={b.n} initial={{ opacity: 0, x: i === 0 ? 0 : i === 1 ? 24 : 48 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.25, ...EASE }}>
          <rect x={150} y={b.y} width={b.w} height={92} rx={12} fill="var(--card)" stroke={b.color} strokeWidth={2} />
          {/* rank badge — smaller each step down */}
          <circle cx={196} cy={b.y + 46} r={i === 0 ? 20 : i === 1 ? 17 : 14} fill={b.color} />
          <Lbl x={196} y={b.y + 47} size={i === 0 ? 18 : i === 1 ? 16 : 13} weight={800} anchor="middle" fill="var(--card)">
            {b.n}
          
            </Lbl>
          <Lbl x={232} y={b.y + 32} size={15} weight={700} anchor="start" fill={b.color}>
            {b.title}
          
            </Lbl>
          <Lbl x={232} y={b.y + 62} size={12} anchor="start" fill="var(--ink-2)">
            {b.text}
          
            </Lbl>
        </motion.g>
      ))}
      {/* the cascade arrow — upward, higher prevails */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.5 }}>
        <line x1={866} y1={440} x2={866} y2={168} stroke="var(--ink-3)" strokeWidth={2} />
        <path d="M 866 156 L 859 170 L 873 170 Z" fill="var(--ink-2)" />
        <Lbl x={866} y={478} size={11.5} fill="var(--ink-2)">
          {L.cascade}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: Speedy's loophole ---------- */

function StepLoophole({ labels: L, stepT }: { labels: RbLawsLabels; stepT: number }) {
  const cx = 480;
  const cy = 344; /* orbit bottom (484) must clear the balance chip (top 489) */
  const orbitR = 140;
  const dangerR = 58;
  const t = Math.max(0, Math.min(1, stepT));
  const angle = t * 720; // two full revolutions across the step
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.loopholeHint}
      </Lbl>

      {/* the two opposing forces as cards (title + text line) */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={96} y={148} width={280} height={64} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={236} y={170} size={12.5} weight={800} anchor="middle" fill={GREEN}>
          {L.law2Title}
        
            </Lbl>
        <Lbl x={236} y={194} size={11} anchor="middle" fill="var(--ink-2)">
          {L.law2Pull}
        
            </Lbl>
        {/* pull INWARD: card → circle edge (tip stops just outside r=58) */}
        <path d="M 376 200 C 404 234 424 262 440 289" fill="none" stroke={GREEN} strokeWidth={2} />
        <path d="M 444 294 L 432 286 L 440 281 Z" fill={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, ...EASE }}>
        <rect x={584} y={148} width={280} height={64} rx={10} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <Lbl x={724} y={170} size={12.5} weight={800} anchor="middle" fill={DANGER}>
          {L.law3Title}
        
            </Lbl>
        <Lbl x={724} y={194} size={11} anchor="middle" fill="var(--ink-2)">
          {L.law3Push}
        
            </Lbl>
        {/* push OUTWARD: circle edge → card (was a mirrored copy of the
            pull arrow — both tips pointed INTO the zone) */}
        <path d="M 539 309 C 556 278 574 246 592 218" fill="none" stroke={DANGER} strokeWidth={2} />
        <path d="M 596 210 L 585 218 L 594 224 Z" fill={DANGER} />
      </motion.g>

      {/* the danger zone */}
      <circle cx={cx} cy={cy} r={dangerR} fill={DANGER} opacity={0.08} />
      <circle cx={cx} cy={cy} r={dangerR} fill="none" stroke={DANGER} strokeWidth={1.8} strokeDasharray="7 6" />
      {/* 4 cardinal ticks — the 45° diagonals used to graze the labels
          parked inside the zone (bottom-left tick × selenium caption) */}
      {[0, 1, 2, 3].map((k) => {
        const a = (k * Math.PI) / 2;
        return <line key={k} x1={cx + Math.cos(a) * (dangerR - 8)} y1={cy + Math.sin(a) * (dangerR - 8)} x2={cx + Math.cos(a) * dangerR} y2={cy + Math.sin(a) * dangerR} stroke={DANGER} strokeWidth={1.6} opacity={0.6} />;
      })}
      <Lbl x={cx} y={cy - 34} size={12} fill={DANGER}>
        {L.dangerZone}
      </Lbl>
      {/* selenium target crystal */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, ...EASE }} style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <path d={`M ${cx} ${cy - 14} L ${cx + 11} ${cy} L ${cx} ${cy + 14} L ${cx - 11} ${cy} Z`} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <path d={`M ${cx} ${cy - 14} L ${cx} ${cy + 14} M ${cx - 11} ${cy} L ${cx + 11} ${cy}`} stroke={AMBER} strokeWidth={1} opacity={0.6} />
      </motion.g>
      <Lbl x={cx} y={cy + 34} size={12} fill="var(--ink-2)">
        {L.selenium}
      </Lbl>

      {/* the orbit path */}
      <circle cx={cx} cy={cy} r={orbitR} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 8" opacity={0.6} />

      {/* Speedy riding the orbit — player-clock driven rotation */}
      <g transform={`rotate(${angle} ${cx} ${cy})`}>
        <Device x={cx + orbitR} y={cy} kind="robot" color={ACC} scale={0.95} keyGlyph />
      </g>
      <Lbl x={330} y={222} size={11} fill="var(--ink-2)">
        {L.speedy}
      </Lbl>
      {/* below the orbit bottom (484) — the old y=498 pill top (485)
          was bisected by the dashed orbit */}
      <Chip x={480} y={502} label={L.balance} color={ACC} fontSize={11.5} h={26} w={250} />
    </motion.g>
  );
}

/* ---------- Step 4: the arm reads no constitutions ---------- */

function SteelArm() {
  /* planar 3R FK chain, static pose — bearings ABOVE links */
  const S = { x: 330, y: 402 };
  const th1 = -80;
  const th2 = -80 + 115; // absolute 35°
  const th3 = -90;
  return (
    <g>
      <rect x={S.x - 42} y={428} width={84} height={12} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <rect x={S.x - 11} y={344} width={22} height={86} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <g transform={`translate(${S.x} ${S.y})`}>
        <g transform={`rotate(${th1})`}>
          <rect x={-6} y={-6} width={101} height={12} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <g transform="translate(95 0)">
            <g transform={`rotate(${th2 - th1})`}>
              <rect x={-5} y={-5} width={76} height={10} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={2} />
              <g transform="translate(70 0)">
                <g transform={`rotate(${th3 - th2})`}>
                  <rect x={-4} y={-4} width={22} height={8} rx={4} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
                  <g transform="translate(22 0)">
                    <rect x={0} y={-9} width={14} height={4} rx={2} fill={ACC} />
                    <rect x={0} y={5} width={14} height={4} rx={2} fill={ACC} />
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
      {/* static bearings above the links */}
      <Bearing x={S.x} y={S.y} n={1} r={9} />
      <g transform={`translate(${S.x} ${S.y})`}>
        <g transform={`rotate(${th1})`}>
          <Bearing x={95} y={0} n={2} r={8} />
          <g transform="translate(95 0)">
            <g transform={`rotate(${th2 - th1})`}>
              <Bearing x={70} y={0} n={3} r={7} />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

function StepReality({ labels: L }: { labels: RbLawsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.realityHint}
      </Lbl>

      {/* the safety fence */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
        <rect x={150} y={170} width={360} height={300} rx={6} fill="none" stroke={DANGER} strokeWidth={2} opacity={0.8} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={i} x1={166 + i * 47} y1={172} x2={166 + i * 47} y2={468} stroke={DANGER} strokeWidth={2} opacity={0.28} />
        ))}
        <line x1={150} y1={182} x2={510} y2={182} stroke={DANGER} strokeWidth={2} opacity={0.5} />
        <line x1={150} y1={458} x2={510} y2={458} stroke={DANGER} strokeWidth={2} opacity={0.5} />
        <Lbl x={330} y={162} size={11} fill={DANGER}>
          {L.fence}
        </Lbl>
      </motion.g>

      {/* the machine + arm inside — pedestal centered UNDER the arm
          base (S.x=330); the old x=392 slab floated beside the mount */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <rect x={282} y={404} width={96} height={26} rx={5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
        <line x1={294} y1={410} x2={294} y2={424} stroke="var(--ink-3)" strokeWidth={1.2} />
        <line x1={366} y1={410} x2={366} y2={424} stroke="var(--ink-3)" strokeWidth={1.2} />
        <SteelArm />
        <Lbl x={330} y={496} size={12} fill="var(--ink-2)">
          {L.isoChip}
        </Lbl>
      </motion.g>

      {/* e-stop mushroom */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.85, ...EASE }} style={{ transformOrigin: "700px 260px" }}>
        <circle cx={700} cy={260} r={36} fill="var(--card)" stroke={DANGER} strokeWidth={2.4} />
        <circle cx={700} cy={260} r={25} fill={DANGER} />
        <circle cx={700} cy={260} r={25} fill="none" stroke="var(--stage-ink)" strokeWidth={1} opacity={0.25} />
        <Lbl x={700} y={322} size={12.5} weight={700} anchor="middle" fill={DANGER}>
          {L.estop}
        
            </Lbl>
      </motion.g>
      <Chip x={700} y={178} label={L.isoChip} color={ACC} fontSize={12} h={27} w={140} />

      {/* separation distance — under the note block, clear of it */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.5 }}>
        <DimLine x1={512} y1={456} x2={688} y2={456} label={L.separation} color="var(--ink-3)" />
      </motion.g>

      {/* note moved BELOW the e-stop cluster: at y=200 its wrapped
          body (~94px tall) ran straight through the e-stop circle
          (top edge 224) */}
      <Note x={600} y={340} w={280} title={L.isoChip} lines={[L.noConscience]} color={DANGER} />
    </motion.g>
  );
}

/* ---------- Step 5: safety by engineering ---------- */

function WorkerGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y - 74} r={13} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <path d={`M ${x - 20} ${y - 56} L ${x} ${y - 58} L ${x + 20} ${y - 56} L ${x + 14} ${y - 14} L ${x - 14} ${y - 14} Z`} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} strokeLinejoin="round" />
      <line x1={x - 20} y1={y - 52} x2={x - 32} y2={y - 22} stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round" />
      <line x1={x + 20} y1={y - 52} x2={x + 32} y2={y - 22} stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round" />
      <line x1={x - 12} y1={y - 14} x2={x - 14} y2={y} stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round" />
      <line x1={x + 12} y1={y - 14} x2={x + 14} y2={y} stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

function CobotArm() {
  /* rounded collaborative arm reaching toward the worker */
  const S = { x: 640, y: 402 };
  const th1 = -100;
  const th2 = -40; // absolute
  return (
    <g>
      <rect x={S.x - 40} y={428} width={80} height={12} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <g transform={`translate(${S.x} ${S.y})`}>
        <g transform={`rotate(${th1})`}>
          <rect x={-8} y={-9} width={101} height={18} rx={9} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <g transform="translate(85 0)">
            <g transform={`rotate(${th2 - th1})`}>
              <rect x={-7} y={-7} width={77} height={14} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
              <g transform="translate(70 0)">
                <circle r={10} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
                <circle r={4} fill={GREEN} />
              </g>
            </g>
          </g>
        </g>
      </g>
      <Bearing x={S.x} y={S.y} n={1} r={9} />
      <g transform={`translate(${S.x} ${S.y})`}>
        <g transform={`rotate(${th1})`}>
          <Bearing x={85} y={0} n={2} r={8} />
          <g transform="translate(85 0)">
            <g transform={`rotate(${th2 - th1})`}>
              {/* wrist joint: plain bearing (no number tag — keeps clear
                  of the green sensor circle at the same pivot) */}
              <Bearing x={70} y={0} r={7} />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

function StepCobot({ labels: L }: { labels: RbLawsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.cobotHint}
      </Lbl>

      {/* the force gauge */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <Lbl x={480} y={148} size={12.5} fill="var(--ink-2)">
          {L.forceGauge}
        </Lbl>
        <rect x={290} y={164} width={380} height={24} rx={12} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
        <motion.rect initial={{ width: 0 }} animate={{ width: 160 }} transition={{ delay: 0.7, duration: 0.9, ease: "easeOut" }} x={292} y={166} height={20} rx={10} fill={GREEN} opacity={0.75} />
        {/* the limit line at 80% */}
        <line x1={594} y1={156} x2={594} y2={196} stroke={DANGER} strokeWidth={2.4} strokeDasharray="4 4" />
        <Lbl x={594} y={214} size={12} fill={DANGER}>
          {L.limit}
        </Lbl>
        <Lbl x={382} y={214} size={12} fill={GREEN}>
          {L.measuredN}
        </Lbl>
        <Chip x={790} y={176} label={L.isoTs} color={ACC} fontSize={11} h={25} w={130} />
      </motion.g>

      {/* worker + cobot sharing the line */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.5 }}>
        <line x1={140} y1={430} x2={820} y2={430} stroke="var(--ink-3)" strokeWidth={2} />
        <WorkerGlyph x={280} y={430} />
        <Lbl x={280} y={466} size={11.5} fill="var(--ink-2)">
          {L.worker}
        </Lbl>
        <CobotArm />
        <Lbl x={640} y={466} size={11.5} fill="var(--ink-2)">
          {L.cobot}
        </Lbl>
      </motion.g>

      {/* the sensing halo ON the wrist (679,273 = FK of th1=−100°,
          th2=−40°); the old (700,318) floated in empty air */}
      <motion.circle
        cx={679}
        cy={273}
        r={26}
        fill="none"
        stroke={GREEN}
        strokeWidth={1.6}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0, 0.7, 0.25], scale: 1 }}
        transition={{ delay: 1.0, duration: 1.2, ease: "easeOut" }}
        style={{ transformOrigin: "679px 273px" }}
      />

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.5 }}>
        <Lbl x={480} y={490} size={12.5} fill="var(--ink-2)">
          {L.engineered}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
