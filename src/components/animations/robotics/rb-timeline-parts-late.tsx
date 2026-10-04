"use client";

/* ============================================================
   Rb-timeline guided scene — recent decades step panels
   (1990s AIBO/Furby · 2002 Roomba · now Baxter/Atlas/Optimus).
   Split from rb-timeline-scene.tsx (Q8.2 / W6-P6.2); the scene
   shell + step switch live in rb-timeline-scene.tsx.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Bearing, Chip, Lbl, Note } from "../shared";
import type { RbTimelineLabels } from "./rb-timeline-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { ACC, AMBER, GREEN } from "./rb-timeline-tokens";

/* ---------- Step 3: the 1990s — the robot plays ---------- */

function AiboGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {/* body */}
      <rect x={x - 34} y={y - 14} width={52} height={20} rx={9} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
      {/* head */}
      <rect x={x + 14} y={y - 26} width={26} height={20} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
      <circle cx={x + 23} cy={y - 17} r={2.2} fill={GREEN} />
      <circle cx={x + 31} cy={y - 17} r={2.2} fill={GREEN} />
      {/* ears */}
      <line x1={x + 18} y1={y - 26} x2={x + 16} y2={y - 33} stroke={ACC} strokeWidth={1.8} />
      <line x1={x + 32} y1={y - 26} x2={x + 34} y2={y - 33} stroke={ACC} strokeWidth={1.8} />
      {/* legs */}
      <line x1={x - 26} y1={y + 6} x2={x - 26} y2={y + 18} stroke={ACC} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={x - 6} y1={y + 6} x2={x - 6} y2={y + 18} stroke={ACC} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={x + 8} y1={y + 6} x2={x + 8} y2={y + 18} stroke={ACC} strokeWidth={2.4} strokeLinecap="round" />
      {/* wagging tail — finite swing then settle */}
      <motion.g
        initial={{ rotate: 0 }}
        animate={{ rotate: [0, 28, 0, 28, 0, 18, 0] }}
        transition={{ delay: 0.9, duration: 2.2, ease: "easeInOut" }}
        style={{ transformOrigin: `${x - 34}px ${y - 4}px` }}
      >
        <line x1={x - 34} y1={y - 4} x2={x - 46} y2={y - 16} stroke={ACC} strokeWidth={2.6} strokeLinecap="round" />
      </motion.g>
    </g>
  );
}

function FurbyGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={15} ry={17} fill="var(--card)" stroke={AMBER} strokeWidth={1.6} />
      <circle cx={x - 5.5} cy={y - 4} r={3} fill={AMBER} />
      <circle cx={x + 5.5} cy={y - 4} r={3} fill={AMBER} />
      <path d={`M ${x - 5} ${y + 6} Q ${x} ${y + 10} ${x + 5} ${y + 6}`} fill="none" stroke={AMBER} strokeWidth={1.4} />
      <path d={`M ${x - 9} ${y - 15} L ${x - 13} ${y - 22} M ${x + 9} ${y - 15} L ${x + 13} ${y - 22}`} stroke={AMBER} strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
}

function Step1990s({ labels: L }: { labels: RbTimelineLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
      <Chip x={836} y={170} label="1999" color={ACC} fontSize={15} h={34} w={92} />

      {/* the living room */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        {/* rug */}
        <ellipse cx={480} cy={412} rx={330} ry={44} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.6} />
        {/* sofa right */}
        <rect x={700} y={300} width={190} height={90} rx={16} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={2} />
        <rect x={700} y={278} width={190} height={34} rx={12} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={2} />
        <line x1={795} y1={312} x2={795} y2={390} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
        {/* shelf left with Furbys */}
        <rect x={130} y={210} width={230} height={12} rx={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <FurbyGlyph x={175} y={192} />
        <FurbyGlyph x={245} y={192} />
        <FurbyGlyph x={315} y={192} />
        <rect x={130} y={270} width={230} height={12} rx={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <FurbyGlyph x={210} y={252} />
        {/* the AIBO on the rug */}
        <AiboGlyph x={480} y={392} />
        <Lbl x={508} y={448} size={11.5} fill="var(--ink-2)">
          {L.aibo}
        </Lbl>
        <Lbl x={245} y={330} size={11.5} fill="var(--ink-2)">
          {L.furby}
        </Lbl>
      </motion.g>

      <Note x={560} y={160} w={230} title={L.livingRoom} lines={[L.friendNotTool]} color={AMBER} />
    </motion.g>
  );
}

/* ---------- Step 4: 2002 — the home opens its doors ---------- */

function Step2002({ labels: L }: { labels: RbTimelineLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>
      <Chip x={836} y={170} label="2002" color={ACC} fontSize={15} h={34} w={92} />

      {/* floor plan view */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={140} y={190} width={510} height={290} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* sofa base (obstacle, top-left) */}
        <rect x={172} y={212} width={170} height={58} rx={10} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <Lbl x={257} y={242} size={12} fill="var(--ink-2)">
          {L.sofa}
        </Lbl>
        {/* round table (obstacle, top-right) */}
        <circle cx={510} cy={244} r={32} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <circle cx={510} cy={244} r={22} fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.4} />
        {/* charging dock (bottom-right) */}
        <rect x={582} y={386} width={56} height={26} rx={6} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <line x1={594} y1={392} x2={594} y2={406} stroke={GREEN} strokeWidth={1.6} />
        <line x1={626} y1={392} x2={626} y2={406} stroke={GREEN} strokeWidth={1.6} />
        <Lbl x={610} y={432} size={12} fill={GREEN}>
          {L.dock}
        </Lbl>
        {/* the survey zigzag — clears both obstacles, ends at the dock */}
        <motion.path
          d="M 200 310 L 570 310 L 570 358 L 200 358 L 200 404 L 556 404"
          fill="none"
          stroke={ACC}
          strokeWidth={2}
          strokeDasharray="6 6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.7, duration: 2.0, ease: "easeInOut" }}
        />
        {/* the Roomba disc parked against the dock */}
        <motion.g initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.5, duration: 0.5, ease: "easeOut" }}>
          <circle cx={556} cy={404} r={21} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
          <circle cx={556} cy={404} r={12} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />
          <line x1={556} y1={404} x2={570} y2={404} stroke={ACC} strokeWidth={1.6} />
        </motion.g>
        <Lbl x={490} y={446} size={11.5} fill="var(--ink-2)">
          {L.roomba}
        </Lbl>
      </motion.g>

      {/* the sales counter */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={680} y={210} width={190} height={150} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={775} y={240} size={12} fill="var(--ink-2)">
          {L.salesCounter}
        </Lbl>
        <motion.text
          x={775}
          y={286}
          className="svg-lbl"
          fontSize={30}
          fontWeight={800}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={GREEN}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          1M+
        </motion.text>
        <Chip x={775} y={326} label={L.price} color={GREEN} fontSize={11.5} h={26} w={130} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: now — shoulder to shoulder ---------- */

function HumanoidGlyph({ x, y, pose }: { x: number; y: number; pose: "leap" | "stride" }) {
  /* simple jointed silhouette — planar line art */
  const leap = pose === "leap";
  return (
    <g stroke={ACC} strokeWidth={2.4} strokeLinecap="round" fill="none">
      {/* head */}
      <circle cx={x} cy={y - 66} r={11} fill="var(--card)" />
      {/* torso */}
      <line x1={x} y1={y - 55} x2={x} y2={y - 10} />
      {leap ? (
        <g>
          {/* arms spread in leap */}
          <line x1={x} y1={y - 46} x2={x - 26} y2={y - 62} />
          <line x1={x} y1={y - 46} x2={x + 24} y2={y - 30} />
          {/* legs bent mid-air */}
          <line x1={x} y1={y - 10} x2={x - 20} y2={y + 16} />
          <line x1={x - 20} y1={y + 16} x2={x - 34} y2={y + 2} />
          <line x1={x} y1={y - 10} x2={x + 18} y2={y + 14} />
          <line x1={x + 18} y1={y + 14} x2={x + 32} y2={y + 26} />
        </g>
      ) : (
        <g>
          {/* striding arms/legs opposite swing */}
          <line x1={x} y1={y - 46} x2={x - 22} y2={y - 20} />
          <line x1={x} y1={y - 46} x2={x + 22} y2={y - 30} />
          <line x1={x} y1={y - 10} x2={x - 16} y2={y + 22} />
          <line x1={x} y1={y - 10} x2={x + 18} y2={y + 20} />
        </g>
      )}
    </g>
  );
}

function StepNow({ labels: L }: { labels: RbTimelineLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>
      <Chip x={836} y={170} label={L.nowChip} color={GREEN} fontSize={14} h={32} w={92} />

      {/* Baxter + worker (left vignette) */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={110} y={220} width={280} height={250} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <line x1={130} y1={428} x2={370} y2={428} stroke="var(--ink-3)" strokeWidth={2} />
        {/* worker */}
        <g>
          <circle cx={180} cy={318} r={10} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
          <path d="M 166 332 L 180 328 L 194 332 L 190 366 L 170 366 Z" fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} strokeLinejoin="round" />
          <line x1={170} y1={366} x2={168} y2={424} stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round" />
          <line x1={190} y1={366} x2={192} y2={424} stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round" />
        </g>
        {/* Baxter: dual arms + screen face */}
        <rect x={230} y={380} width={44} height={48} rx={8} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <rect x={238} y={344} width={28} height={20} rx={5} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} />
        <circle cx={247} cy={354} r={2.4} fill={GREEN} />
        <circle cx={257} cy={354} r={2.4} fill={GREEN} />
        <g transform="translate(238 372)">
          <g transform="rotate(-66)">
            <rect x={-4} y={-4} width={64} height={8} rx={4} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
            <g transform="translate(58 0)">
              <g transform="rotate(48)">
                <rect x={-3.5} y={-3.5} width={46} height={7} rx={3.5} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
                <circle r={5.5} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
              </g>
            </g>
          </g>
        </g>
        <Bearing x={238} y={372} r={6} />
        <Lbl x={250} y={456} size={11} fill="var(--ink-2)">
          {L.baxter}
        </Lbl>
      </motion.g>

      {/* Atlas leaping (center vignette) */}
      <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={410} y={220} width={190} height={250} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {/* the obstacle box */}
        <rect x={470} y={396} width={44} height={32} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        {/* motion arc under the leap */}
        <path d="M 444 428 Q 505 366 566 428" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="6 6" opacity={0.85} />
        <HumanoidGlyph x={505} y={392} pose="leap" />
        <Lbl x={505} y={456} size={11} fill="var(--ink-2)">
          {L.atlas}
        </Lbl>
      </motion.g>

      {/* Optimus striding (right vignette) */}
      <motion.g initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <rect x={620} y={220} width={240} height={250} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {/* stage spotlight cone */}
        <path d="M 740 236 L 690 428 L 790 428 Z" fill={ACC} opacity={0.07} />
        <HumanoidGlyph x={740} y={404} pose="stride" />
        <line x1={640} y1={428} x2={840} y2={428} stroke="var(--ink-3)" strokeWidth={2} />
        <Lbl x={740} y={456} size={11} fill="var(--ink-2)">
          {L.optimus}
        </Lbl>
      </motion.g>

      <Lbl x={480} y={498} size={12.5} fill="var(--ink-2)">
        {L.decades}
      </Lbl>
    </motion.g>
  );
}

export { Step1990s, Step2002, StepNow };
