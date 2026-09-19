"use client";

/* ============================================================
   M52 — rb-see-think-act guided scene (960×540)
   1. the pure cycle — eye → computation → motor → world → eye
   2. the confident blind — open loop: programmed path repeated,
      box struck, feedback arrow severed
   3. closing the loop — error bar shrinks on the player clock
      (deterministic), actual path converges onto the desired
   4. the loop's clock — Hz ladder: home / car / racing drone
   5. every robot, one loop — vacuum, drone, cobot; one cycle
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Cross, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbSeeThinkActLabels } from "./rb-see-think-act-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

export function RbSeeThinkActScene({ step, stepT = 0, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbSeeThinkActLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-07 · SEE THINK ACT" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepPure labels={L} /> : null}
      {step === 1 ? <StepBlind labels={L} /> : null}
      {step === 2 ? <StepClosed labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepClock labels={L} /> : null}
      {step === 4 ? <StepBodies labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the pure cycle ---------- */

function StepPure({ labels: L }: { labels: RbSeeThinkActLabels }) {
  /* three nodes in a triangle: eye (top), think (right-bottom), act (left-bottom) */
  const eye = { x: 480, y: 200 };
  const think = { x: 700, y: 380 };
  const act = { x: 260, y: 380 };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* Step 8 — the three pipeline nodes breathe light: the sensor
          eye (cyan), the planner (violet), the motor (accent) */}
      <Aura x={eye.x} y={eye.y} r={64} color={CYAN} dur={4.2} />
      <Aura x={think.x} y={think.y} r={60} color={VIOLET} dur={4.2} />
      <Aura x={act.x} y={act.y} r={62} color={ACC} dur={4.2} />

      {/* the cycle arrows */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.7 }}>
        <path d={`M ${eye.x + 62} ${eye.y + 26} C ${think.x - 30} ${think.y - 130} ${think.x - 20} ${think.y - 90} ${think.x - 4} ${think.y - 52}`} fill="none" stroke={CYAN} strokeWidth={2.2} />
        <path d={`M ${think.x - 44} ${think.y - 44} L ${think.x - 2} ${think.y - 58} L ${think.x - 30} ${think.y - 14} Z`} fill={CYAN} />
        <path d={`M ${think.x - 60} ${think.y + 16} C ${think.x - 180} ${think.y + 60} ${act.x + 180} ${think.y + 60} ${act.x + 62} ${act.y + 22}`} fill="none" stroke={VIOLET} strokeWidth={2.2} />
        <path d={`M ${act.x + 52} ${act.y + 2} L ${act.x + 66} ${act.y + 40} L ${act.x + 24} ${act.y + 22} Z`} fill={VIOLET} />
        <path d={`M ${act.x + 4} ${act.y - 52} C ${act.x - 20} ${act.y - 130} ${eye.x - 140} ${eye.y - 60} ${eye.x - 58} ${eye.y - 22}`} fill="none" stroke={GREEN} strokeWidth={2.2} />
        <path d={`M ${eye.x - 66} ${eye.y - 16} L ${eye.x - 26} ${eye.y - 30} L ${eye.x - 44} ${eye.y + 6} Z`} fill={GREEN} />
      </motion.g>

      {/* the eye */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, ...EASE }} style={{ transformOrigin: `${eye.x}px ${eye.y}px` }}>
        <circle cx={eye.x} cy={eye.y} r={52} fill="var(--card)" stroke={CYAN} strokeWidth={2.4} className="dw-glow-net" />
        <path d={`M ${eye.x - 30} ${eye.y} a 30 19 0 1 0 60 0 a 30 19 0 1 0 -60 0`} fill="none" stroke={CYAN} strokeWidth={2} />
        <circle cx={eye.x} cy={eye.y} r={10} fill="var(--panel)" stroke={CYAN} strokeWidth={1.6} />
        <circle cx={eye.x} cy={eye.y} r={4} fill={CYAN} />
        <text x={eye.x} y={eye.y + 76} className="svg-lbl" fontSize={15} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
          {L.see}
        </text>
      </motion.g>

      {/* the think box */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.75, ...EASE }} style={{ transformOrigin: `${think.x}px ${think.y}px` }}>
        <rect x={think.x - 60} y={think.y - 40} width={120} height={80} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2.4} />
        <g stroke={VIOLET} strokeWidth={1.8} fill="none">
          <path d={`M ${think.x - 26} ${think.y - 18} L ${think.x + 26} ${think.y - 18} M ${think.x - 26} ${think.y} L ${think.x + 26} ${think.y} M ${think.x - 26} ${think.y + 18} L ${think.x + 8} ${think.y + 18}`} />
        </g>
        <text x={think.x} y={think.y + 66} className="svg-lbl" fontSize={15} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          {L.think}
        </text>
      </motion.g>

      {/* the act motor */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.0, ...EASE }} style={{ transformOrigin: `${act.x}px ${act.y}px` }}>
        <circle cx={act.x} cy={act.y} r={50} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        <g transform={`rotate(-20 ${act.x} ${act.y})`}>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line key={a} x1={act.x + Math.cos((a * Math.PI) / 180) * 16} y1={act.y + Math.sin((a * Math.PI) / 180) * 16} x2={act.x + Math.cos((a * Math.PI) / 180) * 34} y2={act.y + Math.sin((a * Math.PI) / 180) * 34} stroke={ACC} strokeWidth={3.4} strokeLinecap="round" />
          ))}
          <circle cx={act.x} cy={act.y} r={11} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
        </g>
        <text x={act.x} y={act.y + 76} className="svg-lbl" fontSize={15} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={ACC}>
          {L.act}
        </text>
      </motion.g>

      {/* the world — the ground they all act upon */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.5 }}>
        <Lbl x={480} y={486} size={12.5} fill="var(--ink-2)">
          {L.world}
        </Lbl>
        <Chip x={480} y={440} label={L.feedback} color={GREEN} fontSize={11} h={26} w={210} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the confident blind ---------- */

function StepBlind({ labels: L }: { labels: RbSeeThinkActLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>
      <Chip x={180} y={170} label={L.openLoop} color={DANGER} fontSize={13} h={30} w={150} />

      {/* the corridor */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={150} y={190} width={660} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the programmed path — a straight repeat */}
        <path d="M 200 410 L 770 410" fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="10 7" />
        <Lbl x={330} y={388} size={10.5} fill={DANGER}>
          {L.programmedPath}
        </Lbl>
        {/* the box in the way */}
        <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
          <rect x={520} y={376} width={52} height={34} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={2} />
          <line x1={520} y1={393} x2={572} y2={393} stroke={AMBER} strokeWidth={1.2} opacity={0.6} />
        </motion.g>
        {/* the robot — crashed against the box */}
        <motion.g initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.9, ease: "easeIn" }}>
          <rect x={430} y={388} width={54} height={26} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={446} cy={416} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <circle cx={470} cy={416} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <rect x={442} y={396} width={22} height={12} rx={3} fill={ACC} opacity={0.25} />
        </motion.g>
        {/* impact marks */}
        <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.55, duration: 0.25 }} style={{ transformOrigin: "516px 400px" }}>
          {[0, 1, 2].map((k) => (
            <line key={k} x1={504} y1={384 + k * 14} x2={514} y2={390 + k * 14} stroke={DANGER} strokeWidth={2.4} strokeLinecap="round" />
          ))}
        </motion.g>
        <Cross x={548} y={348} size={20} />
        <Lbl x={548} y={316} size={12} weight={700} fill={DANGER}>
          {L.collision}
        </Lbl>
        {/* the severed feedback arrow */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 1.2, duration: 0.5 }}>
          <path d="M 480 300 C 430 280 380 300 356 340" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="4 6" />
          <line x1={406} y1={282} x2={444} y2={312} stroke={DANGER} strokeWidth={2.6} />
          <line x1={444} y1={282} x2={406} y2={312} stroke={DANGER} strokeWidth={2.6} />
        </motion.g>
      </motion.g>

      <Lbl x={480} y={496} size={12} fill="var(--ink-2)">
        {L.noChecking}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: closing the loop ---------- */

function StepClosed({ labels: L, stepT }: { labels: RbSeeThinkActLabels; stepT: number }) {
  /* deterministic on the player clock: error shrinks as the step plays */
  const err = Math.max(0, 1 - stepT * 1.15);
  const barW = 40 + err * 160;
  const inset = (1 - err) * 26;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
      <Chip x={180} y={170} label={L.closedLoop} color={GREEN} fontSize={13} h={30} w={150} />

      {/* two paths converging */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={150} y={190} width={560} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* desired path */}
        <path d="M 200 400 C 320 340 480 300 660 286" fill="none" stroke={GREEN} strokeWidth={2.6} strokeDasharray="1 0" />
        <Lbl x={600} y={258} size={10.5} fill={GREEN}>
          {L.desiredPath}
        </Lbl>
        {/* actual path — deviating then converging as stepT advances */}
        <path
          d={`M 200 400 C ${300 - inset * 1.4} ${352 + inset * 2.6} ${470 - inset * 0.8} ${330 + inset * 1.8} 660 286`}
          fill="none"
          stroke={CYAN}
          strokeWidth={2.6}
        />
        <Lbl x={300} y={452} size={10.5} fill={CYAN}>
          {L.actualPath}
        </Lbl>
        {/* the error wedge between them */}
        <path d={`M 200 400 C ${300 - inset * 1.4} ${352 + inset * 2.6} ${470 - inset * 0.8} ${330 + inset * 1.8} 660 286 L 660 286 C 480 300 320 340 200 400 Z`} fill={DANGER} opacity={Math.max(0.05, err * 0.16)} />
        {/* the robot riding the actual path */}
        <g>
          <rect x={188} y={388} width={44} height={22} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
          <circle cx={200} cy={412} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <circle cx={220} cy={412} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        </g>
      </motion.g>

      {/* the error bar — shrinks with stepT */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={740} y={240} width={170} height={180} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Lbl x={825} y={268} size={11.5} fill="var(--ink-2)">
          {L.errorBar}
        </Lbl>
        <rect x={766} y={286} width={120} height={16} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
        <rect x={768} y={288} width={Math.max(8, (barW / 200) * 116)} height={12} rx={6} fill={err > 0.4 ? DANGER : GREEN} />
        <text x={825} y={332} className="svg-lbl" fontSize={17} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={err > 0.4 ? DANGER : GREEN}>
          {`${(err * 100).toFixed(0)}%`}
        </text>
        <Chip x={825} y={372} label={L.correction} color={CYAN} fontSize={10.5} h={24} w={110} />
      </motion.g>

      {/* the closed-loop note — anchored under the main panel */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <path d="M 250 478 a 12 12 0 1 1 -0.01 0" fill="none" stroke={GREEN} strokeWidth={1.8} />
        <path d="M 258 466 L 270 474 L 256 481 Z" fill={GREEN} />
        <text x={290} y={478} className="svg-lbl" fontSize={12} textAnchor="start" dominantBaseline="middle" fill={GREEN}>
          {L.closedLoop}
        </text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the loop's clock ---------- */

function StepClock({ labels: L }: { labels: RbSeeThinkActLabels }) {
  const rows = [
    { y: 190, label: L.homeRobot, hz: "5 Hz", w: 90, c: GREEN },
    { y: 288, label: L.selfDriving, hz: "50 Hz", w: 260, c: CYAN },
    { y: 386, label: L.racingDrone, hz: "8 kHz", w: 520, c: VIOLET },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {rows.map((r, i) => (
        <motion.g key={r.hz} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.3, ...EASE }}>
          {/* row label + Hz chip on the left */}
          <Lbl x={200} y={r.y} size={12.5} fill="var(--ink-2)" anchor="end">
            {r.label}
          </Lbl>
          <Chip x={250} y={r.y} label={r.hz} color={r.c} fontSize={11.5} h={26} w={80} />
          {/* the frequency bar — tick marks density showing Hz */}
          <rect x={310} y={r.y - 22} width={520} height={44} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          {Array.from({ length: [10, 26, 64][i] }).map((_, k) => (
            <line key={k} x1={326 + k * (488 / [10, 26, 64][i])} y1={r.y - 12} x2={326 + k * (488 / [10, 26, 64][i])} y2={r.y + 12} stroke={r.c} strokeWidth={i === 2 ? 1.4 : 2.4} opacity={0.75} />
          ))}
        </motion.g>
      ))}

      {/* the clock face */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, ...EASE }} style={{ transformOrigin: "480px 480px" }}>
        <circle cx={480} cy={480} r={0} fill="none" />
        <Lbl x={480} y={480} size={12} fill="var(--ink-2)">
          {L.latencyNote}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: every robot, one loop ---------- */

function StepBodies({ labels: L }: { labels: RbSeeThinkActLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* vacuum */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={110} y={190} width={240} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {/* bed leg + vacuum */}
        <rect x={270} y={350} width={18} height={80} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={190} cy={408} r={26} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <circle cx={190} cy={408} r={15} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />
        <path d="M 216 408 C 234 400 240 396 248 394" fill="none" stroke={CYAN} strokeWidth={1.6} strokeDasharray="3 4" />
        <Lbl x={210} y={456} size={11} fill="var(--ink-2)">
          {L.vacuum}
        </Lbl>
      </motion.g>

      {/* drone */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={370} y={190} width={240} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {/* the drone: X frame + 4 rotors + balance arrows */}
        <g stroke={ACC} strokeWidth={2.2} strokeLinecap="round">
          <line x1={448} y1={382} x2={532} y2={382} />
          <line x1={448} y1={382} x2={448} y2={398} />
          <line x1={532} y1={382} x2={532} y2={398} />
        </g>
        <rect x={478} y={392} width={24} height={16} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        {[448, 532].map((rx) => (
          <g key={rx}>
            <line x1={rx} y1={382} x2={rx - 16} y2={368} stroke={ACC} strokeWidth={1.8} />
            <line x1={rx} y1={382} x2={rx + 16} y2={368} stroke={ACC} strokeWidth={1.8} />
            <circle cx={rx - 16} cy={368} r={9} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />
            <circle cx={rx + 16} cy={368} r={9} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />
          </g>
        ))}
        {/* balance arrows */}
        <path d="M 490 340 L 490 324 M 484 330 L 490 322 L 496 330" fill="none" stroke={CYAN} strokeWidth={1.8} />
        <path d="M 490 348 L 490 364 M 484 358 L 490 366 L 496 358" fill="none" stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={490} y={456} size={11} fill="var(--ink-2)">
          {L.drone}
        </Lbl>
      </motion.g>

      {/* cobot */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, ...EASE }}>
        <rect x={630} y={190} width={240} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <line x1={650} y1={430} x2={850} y2={430} stroke="var(--ink-3)" strokeWidth={2} />
        {/* human hand reaching in */}
        <g stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round">
          <path d="M 850 396 L 806 396 L 794 386" fill="none" />
          {[0, 1, 2].map((k) => (
            <line key={k} x1={806} y1={396} x2={796} y2={402 + k * 7} />
          ))}
        </g>
        {/* the arm easing away */}
        <g transform="translate(700 430)">
          <g transform="rotate(-70)">
            <rect x={-6} y={-7} width={84} height={14} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
            <g transform="translate(76 0)">
              <g transform="rotate(46)">
                <rect x={-5} y={-5} width={64} height={10} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
                <circle cx={58} cy={0} r={8} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
                <circle cx={58} cy={0} r={3} fill={GREEN} />
              </g>
            </g>
          </g>
        </g>
        <circle cx={700} cy={430} r={7} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={750} y={456} size={11} fill="var(--ink-2)">
          {L.cobot}
        </Lbl>
      </motion.g>

      {/* the one-loop badge under all three */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, ...EASE }}>
        <Chip x={480} y={498} label={L.oneLoop} color={ACC} fontSize={11.5} h={26} w={170} />
      </motion.g>
    </motion.g>
  );
}
