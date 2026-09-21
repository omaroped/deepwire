"use client";

/* ============================================================
   M49 — rb-timeline guided scene (960×540)
   Six decades in five scenes:
   1. 1961 — the hydraulic Unimate lifting a glowing casting
   2. 1970s — Stanford Arm (1969) + SCARA (1978): electric finesse
   3. 1990s — AIBO wags its tail in the living room, Furbys on shelves
   4. 2002 — the Roomba zigzags the floor and docks
   5. now — Baxter beside a worker, Atlas leaping, Optimus striding
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Bearing } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbTimelineLabels } from "./rb-timeline-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";

export function RbTimelineScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbTimelineLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-04 · SIX DECADES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <Step1961 labels={L} /> : null}
      {step === 1 ? <Step1970s labels={L} /> : null}
      {step === 2 ? <Step1990s labels={L} /> : null}
      {step === 3 ? <Step2002 labels={L} /> : null}
      {step === 4 ? <StepNow labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: 1961 the factory giant ---------- */

function Step1961({ labels: L }: { labels: RbTimelineLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>
      <Chip x={830} y={170} label="1961" color={ACC} fontSize={15} h={34} w={92} />

      {/* die-casting machine */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={150} y={240} width={150} height={170} rx={10} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2.2} />
        <rect x={172} y={262} width={106} height={54} rx={6} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <circle cx={202} cy={348} r={13} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={248} cy={348} r={13} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={202} y1={348} x2={210} y2={356} stroke="var(--ink-3)" strokeWidth={1.4} />
        <line x1={248} y1={348} x2={256} y2={356} stroke="var(--ink-3)" strokeWidth={1.4} />
        <Lbl x={225} y={432} size={11.5} fill="var(--ink-2)">
          {L.dieCast}
        </Lbl>
      </motion.g>

      {/* the hydraulic Unimate — thick links, base column */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        {/* base */}
        <rect x={470} y={428} width={130} height={14} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <rect x={516} y={300} width={34} height={130} rx={9} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        {/* shoulder at (533, 306), heavy links */}
        <g transform="translate(533 306)">
          <g transform="rotate(-58)">
            <rect x={-9} y={-10} width={156} height={20} rx={9} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
            <g transform="translate(140 0)">
              <g transform="rotate(96)">
                <rect x={-8} y={-8} width={128} height={16} rx={8} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
                <g transform="translate(114 0)">
                  <g transform="rotate(-34)">
                    <rect x={-6} y={-6} width={58} height={12} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={2} />
                    {/* gripper holding the hot casting */}
                    <g transform="translate(56 0)">
                      <rect x={0} y={-14} width={16} height={5} rx={2.5} fill={ACC} />
                      <rect x={0} y={9} width={16} height={5} rx={2.5} fill={ACC} />
                      <rect x={16} y={-11} width={30} height={22} rx={4} fill={AMBER} opacity={0.9} />
                      <circle cx={31} cy={0} r={30} fill={AMBER} opacity={0.14} />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
        {/* bearings above */}
        <Bearing x={533} y={306} n={1} r={11} />
        <g transform="translate(533 306)">
          <g transform="rotate(-58)">
            <Bearing x={140} y={0} n={2} r={9} />
            <g transform="translate(140 0)">
              <g transform="rotate(96)">
                <Bearing x={114} y={0} n={3} r={8} />
              </g>
            </g>
          </g>
        </g>
        {/* the pulsing hydraulic hose (opacity pulse — settle-safe) */}
        <motion.path
          d="M 516 380 C 470 400 452 356 486 330"
          fill="none"
          stroke={DANGER}
          strokeWidth={4}
          initial={{ opacity: 0.35 }}
          animate={{ opacity: [0.35, 0.85, 0.35] }}
          transition={{ duration: 1.6, ease: "easeInOut" }} /* one-shot glow → hold (motion law: guided quiescence, D-022) */
        />
        <Lbl x={446} y={400} size={10.5} fill={DANGER}>
          {L.hydraulic}
        </Lbl>
        <Lbl x={620} y={240} size={11.5} fill="var(--ink-2)">
          {L.hotPart}
        </Lbl>
      </motion.g>

      <Lbl x={480} y={506} size={12} fill="var(--ink-2)">
        {L.gm}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: the 1970s — force to finesse ---------- */

function Step1970s({ labels: L }: { labels: RbTimelineLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* 1969 — the Stanford Arm (lab panel) */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={90} y={150} width={380} height={310} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Chip x={170} y={186} label={L.stanfordYear} color={GREEN} fontSize={13} h={28} w={84} />
        <Lbl x={300} y={186} size={13} weight={600} fill="var(--ink-2)">
          {L.stanford}
        </Lbl>
        {/* thin electric arm on a rail — slender, elegant */}
        <line x1={130} y1={420} x2={430} y2={420} stroke="var(--ink-3)" strokeWidth={2} />
        <rect x={200} y={404} width={64} height={16} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <g transform="translate(232 400)">
          <g transform="rotate(-64)">
            <rect x={-4} y={-4} width={118} height={8} rx={4} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
            <g transform="translate(110 0)">
              <g transform="rotate(74)">
                <rect x={-3.5} y={-3.5} width={96} height={7} rx={3.5} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
                <g transform="translate(88 0)">
                  <g transform="rotate(-52)">
                    <rect x={-3} y={-3} width={64} height={6} rx={3} fill="var(--card)" stroke={ACC} strokeWidth={1.5} />
                    <circle cx={62} cy={0} r={5} fill={GREEN} />
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
        <Bearing x={232} y={400} n={1} r={7} />
        <g transform="translate(232 400)">
          <g transform="rotate(-64)">
            <Bearing x={110} y={0} n={2} r={6} />
            <g transform="translate(110 0)">
              <g transform="rotate(74)">
                <Bearing x={88} y={0} n={3} r={5.5} />
              </g>
            </g>
          </g>
        </g>
        {/* precision crosshair grid */}
        {[0, 1, 2].map((i) => (
          <g key={i} stroke={GREEN} strokeWidth={0.9} opacity={0.35}>
            <line x1={150 + i * 90} y1={230} x2={150 + i * 90} y2={380} />
            <line x1={150} y1={250 + i * 55} x2={420} y2={250 + i * 55} />
          </g>
        ))}
        <Lbl x={280} y={446} size={11} fill="var(--ink-2)">
          {L.precision}
        </Lbl>
      </motion.g>

      {/* 1978 — SCARA (assembly panel) */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={500} y={150} width={370} height={310} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Chip x={578} y={186} label={L.scaraYear} color={AMBER} fontSize={13} h={28} w={84} />
        <Lbl x={710} y={186} size={13} weight={600} fill="var(--ink-2)">
          {L.scara}
        </Lbl>
        {/* SCARA: vertical column + two horizontal links + vertical z-axis */}
        <rect x={540} y={250} width={18} height={170} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <rect x={522} y={428} width={54} height={12} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <g transform="translate(549 268)">
          <g transform="rotate(-4)">
            <rect x={-5} y={-5} width={126} height={10} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
            <g transform="translate(118 0)">
              <g transform="rotate(24)">
                <rect x={-4.5} y={-4.5} width={112} height={9} rx={4.5} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
                {/* the z-axis: vertical descent + suction tip */}
                <g transform="translate(104 0)">
                  <rect x={-4} y={-4} width={8} height={52} rx={4} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
                  <line x1={0} y1={48} x2={0} y2={70} stroke={ACC} strokeWidth={2} />
                  <circle cx={0} cy={76} r={5} fill={AMBER} />
                  {/* the picked chip */}
                  <rect x={-7} y={84} width={14} height={5} rx={2} fill={GREEN} />
                </g>
              </g>
            </g>
          </g>
        </g>
        <Bearing x={549} y={268} n={1} r={7} />
        <g transform="translate(549 268)">
          <g transform="rotate(-4)">
            <Bearing x={118} y={0} n={2} r={6} />
          </g>
        </g>
        {/* conveyor of electronic boards */}
        <line x1={610} y1={428} x2={850} y2={428} stroke="var(--ink-3)" strokeWidth={2} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={622 + i * 58} y={414} width={38} height={9} rx={3} fill="var(--panel)" stroke={GREEN} strokeWidth={1.2} />
        ))}
        <Lbl x={730} y={446} size={11} fill="var(--ink-2)">
          PCB
        </Lbl>
      </motion.g>

      {/* the electric motor glyph between panels */}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, ...EASE }} style={{ transformOrigin: "480px 330px" }}>
        <circle cx={480} cy={330} r={22} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
        <path d="M 482 316 L 474 332 L 480 332 L 478 346 L 487 329 L 481 329 Z" fill={GREEN} />
      </motion.g>
      <Lbl x={480} y={370} size={10.5} fill={GREEN}>
        {L.electric}
      </Lbl>
    </motion.g>
  );
}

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
        <Lbl x={257} y={242} size={10.5} fill="var(--ink-2)">
          {L.sofa}
        </Lbl>
        {/* round table (obstacle, top-right) */}
        <circle cx={510} cy={244} r={32} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <circle cx={510} cy={244} r={22} fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.4} />
        {/* charging dock (bottom-right) */}
        <rect x={582} y={386} width={56} height={26} rx={6} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <line x1={594} y1={392} x2={594} y2={406} stroke={GREEN} strokeWidth={1.6} />
        <line x1={626} y1={392} x2={626} y2={406} stroke={GREEN} strokeWidth={1.6} />
        <Lbl x={610} y={432} size={10.5} fill={GREEN}>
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
