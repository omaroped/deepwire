"use client";

/* ============================================================
   Rb-see-think-act guided scene (960×540)
   The through-line: one loop — see, think, act, and the arrow home.
   1. the loop RUNS: the sense arrow draws itself, a perception dot
      rides it, the think block pulses while deciding, a command
      chip rides think→act to the motor, the motor spins the wheels,
      then the loop-back arrow draws itself to sense — and the
      feedback verdict pops where the story lands
   2. the confident blind — open loop: the programmed path repeated,
      the rover slams the box (recoil keyframes), feedback severed
   3. closing the loop — the desired path draws itself; the rover
      advances along its own converging path (stepT-driven) while
      the error bar shrinks on the player clock; Check on landing
   4. the loop's clock — Hz ladder: home / car / motor current loop,
      tick bands sweeping in at their densities
   5. every robot, one loop — vacuum, rover, cobot; one pulse
      sweeps all three bodies, one verdict badge
   D13: the cycle (phases + edges), the beat clock, the diagram
   arrows and every metre world live in src/lib/sta/sta.ts — this
   scene draws ONLY from those exports (+ kit glyphs and derived
   views), so the drawn geometry, the taught cycle and the CI
   laws cannot disagree. Every robot is the rb-kit ONE robot
   (MobileRobotGlyph) or the rb-kit arm (ArmGlyph) at a module
   metre pose through a derived view.
   ============================================================ */


import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbSeeThinkActLabels } from "./rb-see-think-act-labels";
import { ARM_LINKS, ARM_Q, CLOCK_ROWS, TRIO_POSES } from "@/lib/sta/sta";
import { ARM_VIEW, TRIO_VIEW } from "./rb-see-think-act-kit";
import { ArmGlyph, MobileRobotGlyph } from "./rb-kit";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MStaStage, MStepPure, MStepBlind, MStepClosed, MStepClock, MStepBodies } from "./rb-see-think-act-scene-mobile";
import { ACC, CYAN, GREEN, AMBER, VIOLET } from "./rb-see-think-act-scene-parts";
import { StepPure, StepBlind, StepClosed } from "./rb-see-think-act-scene-steps";

export function RbSeeThinkActScene({ step, stepT = 0, labels }: GuidedSceneProps<RbSeeThinkActLabels>) {
  const L = labels;
  /* D13 390 redo (Director 11:13): the authored stacked phone
     composition (vertical cycle, ≥ 12 px text) renders below 640 px. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MStaStage labels={L}>
        {step === 0 ? <MStepPure labels={L} /> : null}
        {step === 1 ? <MStepBlind labels={L} stepT={stepT} /> : null}
        {step === 2 ? <MStepClosed labels={L} stepT={stepT} /> : null}
        {step === 3 ? <MStepClock labels={L} /> : null}
        {step === 4 ? <MStepBodies labels={L} /> : null}
      </MStaStage>
    );
  }

  return (
    <Scene title={L.title} dwg="DWG RBT-07 · SEE THINK ACT" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepPure labels={L} /> : null}
      {step === 1 ? <StepBlind labels={L} /> : null}
      {step === 2 ? <StepClosed labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepClock labels={L} /> : null}
      {step === 4 ? <StepBodies labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 4: the loop's clock ---------- */

function StepClock({ labels: L }: { labels: RbSeeThinkActLabels }) {
  /* the MODULE's Hz ladder (chip text + tick density); the rows'
     screen slots + colors are this scene's composition */
  const rows = [
    { y: 190, label: L.homeRobot, ...CLOCK_ROWS[0], c: GREEN },
    { y: 288, label: L.selfDriving, ...CLOCK_ROWS[1], c: CYAN },
    { y: 386, label: L.motorCurrent, ...CLOCK_ROWS[2], c: VIOLET },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {rows.map((r, i) => (
        <motion.g key={r.hz} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.3, ...EASE }}>
          <Lbl x={200} y={r.y} size={12.5} fill="var(--ink-2)" anchor="end">{r.label}</Lbl>
          <Chip x={250} y={r.y} label={r.hz} color={r.c} fontSize={12} h={26} w={80} />
          <rect x={310} y={r.y - 22} width={520} height={44} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          {/* the tick band sweeps in at its loop's density */}
          <motion.g initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.45 + i * 0.3, duration: 0.6, ease: "linear", opacity: { delay: 0.45 + i * 0.3, duration: 0.15 } }} style={{ transformOrigin: `310px ${r.y}px` }}>
            {Array.from({ length: r.ticks }).map((_, k) => (
              <line key={k} x1={326 + k * (488 / r.ticks)} y1={r.y - 12} x2={326 + k * (488 / r.ticks)} y2={r.y + 12} stroke={r.c} strokeWidth={i === 2 ? 1.4 : 2.4} opacity={0.75} />
            ))}
          </motion.g>
        </motion.g>
      ))}

      {/* the verdict where the story lands */}
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5, duration: 0.4 }} style={{ transformOrigin: "480px 480px" }}>
        <Lbl x={480} y={480} size={12} fill="var(--ink-2)">{L.latencyNote}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: every robot, one loop ---------- */

function StepBodies({ labels: L }: { labels: RbSeeThinkActLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* vacuum — the kit robot in its home role */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={110} y={190} width={240} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <MobileRobotGlyph pose={TRIO_POSES.vacuum} view={TRIO_VIEW} />
        <Lbl x={210} y={456} size={12} fill="var(--ink-2)">{L.vacuum}</Lbl>
      </motion.g>

      {/* rover (D1e) — the kit robot */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={370} y={190} width={240} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <MobileRobotGlyph pose={TRIO_POSES.rover} view={TRIO_VIEW} />
        <Lbl x={490} y={456} size={12} fill="var(--ink-2)">{L.rover}</Lbl>
      </motion.g>

      {/* cobot — the rb-kit arm at the module's q and links */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, ...EASE }}>
        <rect x={630} y={190} width={240} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <ArmGlyph q={ARM_Q} links={ARM_LINKS} view={ARM_VIEW} lang={L.lang} />
        <Lbl x={750} y={456} size={12} fill="var(--ink-2)">{L.cobot}</Lbl>
      </motion.g>

      {/* BEAT — the same loop sweeps through all three bodies */}
      <motion.g
        initial={{ opacity: 0, x: 130, y: 358 }}
        animate={{ opacity: [0, 1, 1, 0], x: [130, 230, 230, 460, 460, 720, 720] }}
        transition={{
          delay: 1.15, duration: 2.1, times: [0, 0.16, 0.3, 0.48, 0.62, 0.8, 1], ease: "linear",
          opacity: { delay: 1.15, duration: 2.1, times: [0, 0.08, 0.88, 1], ease: "linear" },
        }}
      >
        <circle r={6} fill={CYAN} className="dw-glow-networking" />
      </motion.g>

      {/* the verdict — one loop under every skin */}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: [0.7, 1.1, 1] }} transition={{ delay: 3.3, duration: 0.45, times: [0, 0.6, 1], opacity: { delay: 3.3, duration: 0.2 } }} style={{ transformOrigin: "480px 498px" }}>
        <Chip x={480} y={498} label={L.oneLoop} color={ACC} fontSize={12} h={26} w={170} />
      </motion.g>
    </motion.g>
  );
}
