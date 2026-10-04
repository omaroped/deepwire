"use client";

/* ============================================================
   Rb-timeline guided scene — early decades step panels
   (1961 Unimate · 1970s Stanford Arm + SCARA).
   Split from rb-timeline-scene.tsx (Q8.2 / W6-P6.2); the scene
   shell + step switch live in rb-timeline-scene.tsx.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Bearing, Chip, Lbl } from "../shared";
import type { RbTimelineLabels } from "./rb-timeline-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { ACC, AMBER, DANGER, GREEN } from "./rb-timeline-tokens";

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
          transition={{ duration: 1.6, ease: "easeInOut" }} /* one-shot glow → hold (motion law: guided quiescence) */
        />
        <Lbl x={446} y={400} size={12} fill={DANGER}>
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
      <Lbl x={480} y={370} size={12} fill={GREEN}>
        {L.electric}
      </Lbl>
    </motion.g>
  );
}

export { Step1961, Step1970s };
