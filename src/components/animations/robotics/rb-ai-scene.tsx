"use client";

/* ============================================================
   Rb-ai guided scene (960×540) — DWG RBT-13 · ROBOT AI
   The through-line: from a written script to a robot that learns.
   1. scripted — the 2-link arm runs the same pick-place three
      times on a deterministic clock; the fourth box arrives
      off-position, the arm grabs air (brittleness)
   2. rl — inside the sim card: three failed ghost trials crossed
      at their ends on the mount clock, then one glowing policy
      path draws through the reward cookies; the attempts counter
      renders the same drawn state as the trails (one clock)
   3. sim2real — sim grid world vs real floor; the skill spark
      flies the dashed arc while light/shadow/friction chips
      scatter over the sim card (domain randomization)
   4. vla — the image stream and the language command flow into
      one model card, motion flows out to the arm
   5. today — the 1961 → RL → sim2real → VLA timeline pops its
      milestones; the today marker glows
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbAiLabels } from "./rb-ai-scene-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import {
  arrowHead, clamp01, pathD, pointAt, ScriptArm, PickBox, Cookie,
  FlagGlyph, SimGrid, SkillGlyph, EyeGlyph, FlowDot, useDrawnAttempts,
} from "./rb-ai-kit";
import { ATTEMPT_DELAYS } from "./rb-ai-clock";
import { ArmGlyph, fitView, makeView, q2 } from "./rb-kit";
import { ARM_LINKS, METAL_Q, VLA_Q } from "./rb-ai-poses";
import { StepVla, StepToday } from "./rb-ai-scene-timeline";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  RbAiMobileScene,
  MStepScripted, MStepRl, MStepSim2Real, MStepVla, MStepToday,
} from "./rb-ai-scene-mobile";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

/* ---------- D13: the two static arms are rb-kit ArmGlyphs now ----------
   Real metre poses (relative joint angles, rad, CCW y-up) through ONE
   fitView-derived view each; the retired MiniArm's hand-placed screen
   joints are gone. The kit draws its own pedestal + hatched ground, so
   each view pins the ground line (world y 0) where the composition's
   floor sits — scale and in-box origin come from fitView only. */

/* step 3 METAL: the ground line lands exactly on the retired floor y 376 */
const METAL_BOX = { x: 610, y: 216, w: 240, h: 160 };
const METAL_FIT = fitView({ minX: -0.35, minY: 0, maxX: 0.35, maxY: 0.62 }, METAL_BOX.w, METAL_BOX.h, 24);
const METAL_VIEW = makeView(
  { x: METAL_BOX.x + METAL_FIT.origin.x, y: METAL_BOX.y + METAL_FIT.origin.y },
  METAL_FIT.pxPerM,
);

/* step 4 motion-out: ground clears the motionCap label below */
const VLA_BOX = { x: 700, y: 186, w: 180, h: 150 };
const VLA_FIT = fitView({ minX: -0.35, minY: 0, maxX: 0.35, maxY: 0.6 }, VLA_BOX.w, VLA_BOX.h, 12);
const VLA_VIEW = makeView(
  { x: VLA_BOX.x + VLA_FIT.origin.x, y: VLA_BOX.y + VLA_FIT.origin.y },
  VLA_FIT.pxPerM,
);


/* step 1 — four identical reps on one clock; the fourth is dimmed */
const REP_T = [0.5, 2.0, 3.5, 5.0];
/* step 2 — the winning route, its reward cookies, and the failed
   attempts (the schedule is the module's ATTEMPT_DELAYS) */
const RL_PATH: Array<[number, number]> = [[215, 330], [320, 272], [440, 232], [560, 214], [660, 196], [742, 186]];
const COOKIE_U = [0.2, 0.4, 0.6, 0.78, 0.92];
/* the failed attempts' trails — drawn one by one on the mount clock
   at ATTEMPT_DELAYS; the counter renders the same drawn state */
const GHOST_PATHS: Array<Array<[number, number]>> = [
  [[215, 330], [420, 375], [640, 368]],
  [[215, 330], [300, 220], [260, 160], [340, 140]],
  [[215, 330], [350, 410], [540, 400]],
];
/* step 5 — the milestones (Latin identifiers are terminology) */
const MILESTONES = [
  { x: 180, tag: "1961", color: AMBER },
  { x: 390, tag: "RL", color: CYAN },
  { x: 600, tag: "sim2real", color: VIOLET },
  { x: 790, tag: "VLA", color: GREEN },
];

export function RbAiScene({ step, stepT = 0, labels }: GuidedSceneProps<RbAiLabels>) {
  const L = labels;
  /* ---------- D13 phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage fell under the 11-px law; the
     authored 390 composition (the accepted D8 pattern) takes over.
     SSR-safe: server and first client render stay desktop, then
     matchMedia flips (useNarrowViewport). */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    /* the accepted rb-fsm/rb-frames narrow branch: each MStep* owns
       one MStage svg (960×540 — the stage OWNS the first-view band)
       plus one MPanel HTML teaching card that portals to the end of
       the overlay's narration card (rb-ai-phone-fit) */
    return (
      <RbAiMobileScene labels={L}>
        {step === 0 ? <MStepScripted labels={L} /> : null}
        {step === 1 ? <MStepRl labels={L} stepT={stepT} /> : null}
        {step === 2 ? <MStepSim2Real labels={L} /> : null}
        {step === 3 ? <MStepVla labels={L} /> : null}
        {step === 4 ? <MStepToday labels={L} /> : null}
      </RbAiMobileScene>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG RBT-13 · ROBOT AI" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepScripted labels={L} /> : null}
      {step === 1 ? <StepRl labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepSim2Real labels={L} /> : null}
      {step === 3 ? <StepVla labels={L} /> : null}
      {step === 4 ? <StepToday labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the fixed script ---------- */

function StepScripted({ labels: L }: { labels: RbAiLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s1Hint}</Lbl>

      {/* the production line + the scripted world */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.5 }}>
        <line x1={160} y1={346} x2={800} y2={346} stroke="var(--ink-3)" strokeWidth={2} />
        {[186, 258, 330, 402, 474, 546, 618, 690, 762].map((x) => (
          <circle key={x} cx={x} cy={352} r={5.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        ))}
        <rect x={333} y={324} width={32} height={22} rx={3} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 3" />
        <rect x={576} y={300} width={8} height={46} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <rect x={646} y={300} width={8} height={46} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <Lbl x={210} y={376} size={12} fill={INK2}>{L.beltLabel}</Lbl>
        <Lbl x={349} y={376} size={12} fill={INK2}>{L.pickSpot}</Lbl>
        <Lbl x={615} y={376} size={12} fill={INK2}>{L.binLabel}</Lbl>
      </motion.g>

      {/* the arm's pedestal, behind every rep */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05, duration: 0.4 }}>
        <rect x={464} y={228} width={32} height={108} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <rect x={450} y={210} width={60} height={13} rx={4} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
      </motion.g>

      {/* three clean reps, then the dimmed fourth: same script, new world */}
      {REP_T.slice(0, 3).map((t, k) => (
        <ScriptArm key={k} delay={t} />
      ))}
      <ScriptArm delay={REP_T[3]} dim carry={false} />

      {/* boxes: one on the pick spot per rep, the stack growing in the bin */}
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0] }} transition={{ delay: 0.5, duration: 0.15, times: [0, 0.33, 1] }}>
        <rect x={333} y={324} width={32} height={22} rx={3} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.6} />
      </motion.g>
      {[2.0, 3.5].map((t) => (
        <PickBox key={t} delay={t - 0.2} cx={349} cy={335} />
      ))}
      <PickBox delay={4.8} cx={288} cy={335} off />
      {[1.25, 2.75, 4.25].map((t, k) => (
        <motion.g key={t} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: t, ...EASE }} style={{ transformOrigin: `611px ${335 - k * 22}px` }}>
          <rect x={595} y={324 - k * 22} width={32} height={22} rx={3} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6} />
        </motion.g>
      ))}

      {/* the miss: same motion, nothing there */}
      <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 5.25, ...EASE }} style={{ transformOrigin: "349px 335px" }}>
        <Cross x={349} y={335} size={20} color={DANGER} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 5.5, ...EASE }}>
        <Chip x={349} y={420} label={L.brittleness} color={DANGER} fontSize={12} h={27} />
      </motion.g>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
        <Lbl x={480} y={478} size={12.5} fill={INK2}>{L.scriptNote}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: training by reward (stepT owns the clock) ---------- */

function StepRl({ labels: L, stepT }: { labels: RbAiLabels; stepT: number }) {
  /* ONE clock for the attempts (ORDERS 12:24): the trails and the
     counter render the SAME `drawn` state — the counter equals the
     count of attempts drawn at every instant, > 0 by the shot settle */
  const drawn = useDrawnAttempts(ATTEMPT_DELAYS);
  const pathT = clamp01((stepT - 0.2) / 0.65);
  const tip = pointAt(RL_PATH, pathT);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s2Hint}</Lbl>

      {/* the sim card */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.5 }}>
        <rect x={120} y={130} width={720} height={290} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={480} y={158} size={13} weight={700} fill={CYAN}>{L.simCard}</Lbl>
      </motion.g>

      {/* three failed attempts, crossed at their ends — each appears
          (with its cross) exactly when the drawn state increments */}
      {GHOST_PATHS.map((pts, i) =>
        i < drawn ? (
          <g key={i}>
            <motion.path d={pathD(pts)} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="4 5"
              initial={{ opacity: 0 }} animate={{ opacity: 0.38 }} transition={{ duration: 0.25 }} />
            <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.25, ...EASE }}
              style={{ transformOrigin: `${pts[pts.length - 1][0]}px ${pts[pts.length - 1][1]}px` }}>
              <Cross x={pts[pts.length - 1][0]} y={pts[pts.length - 1][1]} size={16} color={DANGER} />
            </motion.g>
          </g>
        ) : null,
      )}

      {/* reward cookies along the winning route; each fades as it is collected */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <Lbl x={352} y={214} size={12} fill={AMBER}>{L.rewardLabel}</Lbl>
      </motion.g>
      {COOKIE_U.map((u) => {
        const p = pointAt(RL_PATH, u);
        const op = pathT <= u ? 1 : Math.max(0, 1 - (pathT - u) * 14);
        return <Cookie key={u} x={p[0]} y={p[1]} op={op} />;
      })}

      {/* the policy path draws on the player clock; the dot rides its tip */}
      <motion.path d={pathD(RL_PATH)} fill="none" stroke={GREEN} strokeWidth={3.5} strokeLinecap="round" pathLength={pathT} />
      {pathT > 0 ? (
        <g transform={`translate(${tip[0]} ${tip[1]})`}>
          <Aura x={0} y={0} r={16} color={GREEN} pulse={false} peak={0.8} />
          <circle r={6} fill={GREEN} className="dw-glow-robotics" />
        </g>
      ) : null}

      {/* start + goal */}
      <circle cx={215} cy={330} r={8} fill={ACC} className="dw-glow-robotics" />
      <circle cx={215} cy={330} r={3} fill="var(--card)" />
      <FlagGlyph x={742} y={188} />
      <Lbl x={742} y={212} size={12} fill={GREEN}>{L.targetLabel}</Lbl>
      <g opacity={pathT > 0.98 ? 1 : 0}>
        <Check x={778} y={150} size={16} color={GREEN} />
      </g>

      {/* the attempts panel — the counter IS the drawn state
          (ORDERS 12:24: counter == attempts drawn, > 0 by the shot) */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={660} y={356} width={170} height={52} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
        <Lbl x={745} y={376} size={12} fill={INK2}>{L.attemptsLabel}</Lbl>
        <Lbl x={745} y={400} size={17} weight={800} fill={GREEN}>{`${drawn}`}</Lbl>
      </motion.g>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.4 }}>
        <Lbl x={480} y={478} size={12.5} fill={INK2}>{L.rlNote}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: from fake to real ---------- */

function StepSim2Real({ labels: L }: { labels: RbAiLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s3Hint}</Lbl>

      {/* SIM: the grid world, with randomization chips scattering over it */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={90} y={148} width={300} height={272} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={240} y={176} size={15} weight={700} fill={CYAN}>{L.colSim}</Lbl>
        <SimGrid x={122} y={196} />
        <rect x={238} y={282} width={34} height={20} rx={5} fill="none" stroke={ACC} strokeWidth={1.8} strokeDasharray="4 3" />
        <circle cx={247} cy={306} r={4} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="2.5 2" />
        <circle cx={263} cy={306} r={4} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="2.5 2" />
      </motion.g>
      {[
        { x: 166, y: 214, label: L.texLight, d: 0.7 },
        { x: 306, y: 232, label: L.texShadow, d: 0.95 },
        { x: 176, y: 336, label: L.texFriction, d: 1.2 },
      ].map((c) => (
        <motion.g key={c.label} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: c.d, ...EASE }} style={{ transformOrigin: `${c.x}px ${c.y}px` }}>
          <Chip x={c.x} y={c.y} label={c.label} color={VIOLET} fontSize={12} h={26} />
        </motion.g>
      ))}

      {/* METAL: the real floor + the real arm waiting */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={570} y={148} width={300} height={272} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        <Lbl x={720} y={176} size={15} weight={700} fill={AMBER}>{L.colReal}</Lbl>
        <line x1={598} y1={376} x2={842} y2={376} stroke="var(--ink-3)" strokeWidth={2} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={i} x1={614 + i * 28} y1={384} x2={624 + i * 28} y2={392} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.55} />
        ))}
        <ArmGlyph q={METAL_Q} links={ARM_LINKS} view={METAL_VIEW} lang={L.lang} />
      </motion.g>

      {/* the dashed transfer arc + the skill spark flying it */}
      <motion.path d="M 352 262 C 410 182 552 182 610 262" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.6, ease: "linear" }} />
      <Lbl x={352} y={302} size={12} fill={VIOLET}>{L.skillChip}</Lbl>
      <motion.g
        initial={{ opacity: 0, x: 352, y: 262 }}
        animate={{ opacity: [0, 1, 1], x: [352, 420, 481, 542, 610], y: [262, 208, 196, 208, 262] }}
        transition={{
          x: { delay: 1.7, duration: 1.2, times: [0, 0.25, 0.5, 0.75, 1], ease: "linear" },
          y: { delay: 1.7, duration: 1.2, times: [0, 0.25, 0.5, 0.75, 1], ease: "linear" },
          opacity: { delay: 1.6, duration: 0.3, times: [0, 0.5, 1] },
        }}
      >
        <SkillGlyph />
      </motion.g>

      {/* landed: the skill now lives on metal */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.95, duration: 0.35 }}>
        <Aura x={610} y={262} r={20} color={GREEN} pulse={false} />
        <Check x={610} y={226} size={16} color={GREEN} />
      </motion.g>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.1, duration: 0.4 }}>
        <Lbl x={480} y={478} size={12.5} fill={INK2}>{L.drNote}</Lbl>
      </motion.g>
    </motion.g>
  );
}
