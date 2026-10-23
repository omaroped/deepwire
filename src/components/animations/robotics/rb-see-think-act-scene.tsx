"use client";

/* ============================================================
   Rb-see-think-act guided scene (960×540)
   The through-line: one loop — see, think, act, and the arrow home.
   1. the loop RUNS: the sense arrow draws itself, a perception dot
      rides it (linear + times), the think block pulses while
      deciding, a command chip rides think→act to the motor, the
      motor spins the wheels, then the loop-back arrow draws itself
      to sense — and the feedback verdict pops where the story lands
   2. the confident blind — open loop: the programmed path repeated,
      the rover slams the box (recoil keyframes), feedback severed
   3. closing the loop — the desired path draws itself; the rover
      advances along its own converging path (stepT-driven) while
      the error bar shrinks on the player clock; Check on landing
   4. the loop's clock — Hz ladder: home / car / motor current loop,
      tick bands sweeping in at their densities
   5. every robot, one loop — vacuum, rover, cobot; one pulse
      sweeps all three bodies, one verdict badge
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbSeeThinkActLabels } from "./rb-see-think-act-labels";
import { A2E, ACT, EYE, S2T, T2A, THINK, ActMotorGlyph, CobotGlyph, EyeGlyph, RoverGlyph, ThinkGlyph, VacuumGlyph, bez, clamp01 } from "./rb-see-think-act-kit";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

export function RbSeeThinkActScene({ step, stepT = 0, labels }: GuidedSceneProps<RbSeeThinkActLabels>) {
  const L = labels;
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

/* tiny delayed pop for arrowheads + verdict marks */
function Pop({ at, children }: { at: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: at, duration: 0.15 }}>
      {children}
    </motion.g>
  );
}

/* ---------- Step 1: the pure cycle — the loop RUNS ----------
   beat clock: nodes pop 0.15/0.3/0.45 · sense arrow draws 0.6–1.05 ·
   perception dot rides 1.0–1.8 · think decides 1.8–2.3 · act arrow
   draws 1.6–2.05 · command chip rides 2.3–3.3 · motor spins 3.2 ·
   loop-back arrow draws 3.4–3.9 · feedback verdict pops 3.9 */

function StepPure({ labels: L }: { labels: RbSeeThinkActLabels }) {
  const sXs = S2T.route.map((p) => p[0]);
  const sYs = S2T.route.map((p) => p[1]);
  const sT = S2T.route.map((_, k) => k / (S2T.route.length - 1));
  const cXs = T2A.route.map((p) => p[0]);
  const cYs = T2A.route.map((p) => p[1]);
  const cT = T2A.route.map((_, k) => k / (T2A.route.length - 1));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the three pipeline glows — quiescent; the run below is the story */}
      <Aura x={EYE.x} y={EYE.y} r={64} color={CYAN} dur={4.2} pulse={false} />
      <Aura x={THINK.x} y={THINK.y} r={60} color={VIOLET} dur={4.2} pulse={false} />
      <Aura x={ACT.x} y={ACT.y} r={62} color={ACC} dur={4.2} pulse={false} />

      {/* BEAT — the forward arrows draw themselves in narrative order */}
      <motion.path d={S2T.d} fill="none" stroke={CYAN} strokeWidth={2.2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.45, ease: "linear" }} />
      <Pop at={1.0}>
        <path d={S2T.head} fill={CYAN} />
      </Pop>
      <motion.path d={T2A.d} fill="none" stroke={VIOLET} strokeWidth={2.2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.6, duration: 0.45, ease: "linear" }} />
      <Pop at={2.0}>
        <path d={T2A.head} fill={VIOLET} />
      </Pop>

      {/* the eye — sense */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, ...EASE }} style={{ transformOrigin: `${EYE.x}px ${EYE.y}px` }}>
        <EyeGlyph />
        <Lbl x={EYE.x} y={EYE.y + 76} size={15} weight={700} anchor="middle" fill={CYAN}>{L.see}</Lbl>
      </motion.g>

      {/* BEAT — the think block pulses while deciding (scale/opacity keyframes) */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, ...EASE }} style={{ transformOrigin: `${THINK.x}px ${THINK.y}px` }}>
        <motion.g
          initial={{ opacity: 1, scale: 1 }}
          animate={{ scale: [1, 1.05, 1, 1.05, 1], opacity: [1, 0.85, 1, 0.85, 1] }}
          transition={{ delay: 1.8, duration: 0.5, times: [0, 0.25, 0.5, 0.75, 1], ease: "easeInOut" }}
          style={{ transformOrigin: `${THINK.x}px ${THINK.y}px` }}
        >
          <ThinkGlyph />
          <motion.rect x={THINK.x - 60} y={THINK.y - 40} width={120} height={80} rx={12} fill={VIOLET} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.22, 0, 0.22, 0] }} transition={{ delay: 1.8, duration: 0.5, times: [0, 0.25, 0.5, 0.75, 1], ease: "linear" }} />
        </motion.g>
        <Lbl x={THINK.x} y={THINK.y + 66} size={15} weight={700} anchor="middle" fill={VIOLET}>{L.think}</Lbl>
      </motion.g>

      {/* BEAT — the motor spins the wheels when the command lands */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.45, ...EASE }} style={{ transformOrigin: `${ACT.x}px ${ACT.y}px` }}>
        <ActMotorGlyph spinAt={3.2} />
        <Lbl x={ACT.x} y={ACT.y + 76} size={15} weight={700} anchor="middle" fill={ACC}>{L.act}</Lbl>
      </motion.g>

      {/* BEAT — the perception dot rides sense→think (linear + times) */}
      <motion.g
        initial={{ opacity: 0, x: sXs[0], y: sYs[0] }}
        animate={{ opacity: [0, 1, 1, 0], x: sXs, y: sYs }}
        transition={{
          delay: 1.0, duration: 0.85, times: [0, 0.12, 0.8, 1], ease: "linear",
          x: { delay: 1.0, duration: 0.8, times: sT, ease: "linear" },
          y: { delay: 1.0, duration: 0.8, times: sT, ease: "linear" },
        }}
      >
        <circle r={7} fill={CYAN} className="dw-glow-networking" />
        <circle r={3} fill="var(--card)" />
      </motion.g>

      {/* BEAT — the command chip rides think→act (the packets pattern) */}
      <motion.g
        initial={{ opacity: 0, x: cXs[0], y: cYs[0] }}
        animate={{ opacity: [0, 1, 1, 0], x: cXs, y: cYs }}
        transition={{
          delay: 2.3, duration: 1.0, times: [0, 0.08, 0.85, 1], ease: "linear",
          x: { delay: 2.3, duration: 0.95, times: cT, ease: "linear" },
          y: { delay: 2.3, duration: 0.95, times: cT, ease: "linear" },
        }}
      >
        <Chip x={0} y={0} label={L.motionCmd} color={VIOLET} fontSize={12} h={26} />
      </motion.g>

      {/* BEAT — the loop-back arrow draws itself to sense */}
      <motion.path d={A2E.d} fill="none" stroke={GREEN} strokeWidth={2.2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 3.4, duration: 0.5, ease: "linear" }} />
      <Pop at={3.85}>
        <path d={A2E.head} fill={GREEN} />
      </Pop>

      {/* the world they act upon */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <Lbl x={480} y={486} size={12.5} fill="var(--ink-2)">{L.world}</Lbl>
      </motion.g>

      {/* the verdict where the story lands: feedback — the whole secret */}
      <motion.g
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: [0.7, 1.1, 1] }}
        transition={{ delay: 3.9, duration: 0.5, times: [0, 0.6, 1], opacity: { delay: 3.9, duration: 0.25 } }}
        style={{ transformOrigin: "480px 440px" }}
      >
        <Chip x={480} y={440} label={L.feedback} color={GREEN} fontSize={12} h={26} w={210} />
        <Check x={604} y={440} size={16} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the confident blind ---------- */

function StepBlind({ labels: L }: { labels: RbSeeThinkActLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      <Chip x={180} y={170} label={L.openLoop} color={DANGER} fontSize={13} h={30} w={150} />

      {/* the corridor */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={150} y={190} width={660} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the programmed path — a straight repeat, fixed by design */}
        <path d="M 200 410 L 770 410" fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="10 7" />
        <Lbl x={330} y={388} size={12} fill={DANGER}>{L.programmedPath}</Lbl>
        {/* the box in the way */}
        <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
          <rect x={520} y={376} width={52} height={34} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={2} />
          <line x1={520} y1={393} x2={572} y2={393} stroke={AMBER} strokeWidth={1.2} opacity={0.6} />
        </motion.g>
        {/* BEAT — the blind rover drives its repeat, SLAMS the box, recoils */}
        <motion.g
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: [-80, 0, -7, 0] }}
          transition={{ delay: 0.5, duration: 1.5, opacity: { delay: 0.5, duration: 0.2 }, x: { delay: 0.5, duration: 1.5, times: [0, 0.72, 0.86, 1], ease: "linear" } }}
        >
          <rect x={430} y={388} width={54} height={26} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={446} cy={416} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <circle cx={470} cy={416} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <rect x={442} y={396} width={22} height={12} rx={3} fill={ACC} opacity={0.25} />
        </motion.g>
        {/* impact marks + the collision verdict stamp */}
        <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6, duration: 0.25 }} style={{ transformOrigin: "516px 400px" }}>
          {[0, 1, 2].map((k) => (
            <line key={k} x1={504} y1={384 + k * 14} x2={514} y2={390 + k * 14} stroke={DANGER} strokeWidth={2.4} strokeLinecap="round" />
          ))}
        </motion.g>
        <motion.g
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: [0.6, 1.15, 1] }}
          transition={{ delay: 1.85, duration: 0.35, times: [0, 0.55, 1], opacity: { delay: 1.85, duration: 0.15 } }}
          style={{ transformOrigin: "548px 332px" }}
        >
          <Cross x={548} y={348} size={20} />
          <Lbl x={548} y={316} size={12} weight={700} fill={DANGER}>{L.collision}</Lbl>
        </motion.g>
        {/* the severed feedback arrow */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 1.35, duration: 0.5 }}>
          <path d="M 480 300 C 430 280 380 300 356 340" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="4 6" />
          <line x1={406} y1={282} x2={444} y2={312} stroke={DANGER} strokeWidth={2.6} />
          <line x1={444} y1={282} x2={406} y2={312} stroke={DANGER} strokeWidth={2.6} />
        </motion.g>
      </motion.g>

      <Lbl x={480} y={496} size={12} fill="var(--ink-2)">{L.noChecking}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: closing the loop ---------- */

function StepClosed({ labels: L, stepT }: { labels: RbSeeThinkActLabels; stepT: number }) {
  /* deterministic on the player clock: the error sags the actual path,
     then the correction pulls it onto the desired one (inset → 0) */
  const t = clamp01(stepT);
  const err = Math.max(0, 1 - t * 1.15);
  const barW = 40 + err * 160;
  const inset = err * 26;
  /* BEAT — the rover advances along its own converging path (stepT-driven) */
  const rover = bez([200, 400], [320 - inset * 1.4, 340 + inset * 2.6], [480 - inset * 0.8, 300 + inset * 1.8], [660, 286], t);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      <Chip x={180} y={170} label={L.closedLoop} color={GREEN} fontSize={13} h={30} w={150} />

      {/* two paths converging */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={150} y={190} width={560} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* BEAT — the desired path draws itself (the target) */}
        <motion.path d="M 200 400 C 320 340 480 300 660 286" fill="none" stroke={GREEN} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.45, duration: 0.9, ease: "linear" }} />
        <Lbl x={600} y={258} size={12} fill={GREEN}>{L.desiredPath}</Lbl>
        {/* the actual path — sags, then converges onto the desired as stepT advances */}
        <motion.path
          d={`M 200 400 C ${320 - inset * 1.4} ${340 + inset * 2.6} ${480 - inset * 0.8} ${300 + inset * 1.8} 660 286`}
          fill="none" stroke={CYAN} strokeWidth={2.6}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35, duration: 0.45 }}
        />
        <Lbl x={300} y={452} size={12} fill={CYAN}>{L.actualPath}</Lbl>
        {/* the error wedge between them */}
        <path
          d={`M 200 400 C ${320 - inset * 1.4} ${340 + inset * 2.6} ${480 - inset * 0.8} ${300 + inset * 1.8} 660 286 L 660 286 C 480 300 320 340 200 400 Z`}
          fill={DANGER} opacity={err * 0.16}
        />
        {/* the rover riding the actual path */}
        <g transform={`translate(${rover[0]} ${rover[1]})`}>
          <RoverGlyph />
        </g>
      </motion.g>

      {/* the error bar — shrinks with stepT */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={740} y={240} width={170} height={180} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Lbl x={825} y={268} size={12} fill="var(--ink-2)">{L.errorBar}</Lbl>
        <rect x={766} y={286} width={120} height={16} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
        <rect x={768} y={288} width={Math.max(8, (barW / 200) * 116)} height={12} rx={6} fill={err > 0.4 ? DANGER : GREEN} />
        <Lbl x={825} y={332} size={17} weight={800} anchor="middle" fill={err > 0.4 ? DANGER : GREEN}>{`${(err * 100).toFixed(0)}%`}</Lbl>
        <Chip x={825} y={372} label={L.correction} color={CYAN} fontSize={12} h={24} w={110} />
      </motion.g>

      {/* the closed-loop note — its loop icon draws itself */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.5 }}>
        <motion.path d="M 250 478 a 12 12 0 1 1 -0.01 0" fill="none" stroke={GREEN} strokeWidth={1.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.3, duration: 0.6, ease: "linear" }} />
        <Pop at={1.85}>
          <path d="M 258 466 L 270 474 L 256 481 Z" fill={GREEN} />
        </Pop>
        <Lbl x={290} y={478} size={12} anchor="start" fill={GREEN}>{L.closedLoop}</Lbl>
      </motion.g>

      {/* landing verdict — the loop closes (stepT-gated) */}
      {err <= 0 ? (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }} style={{ transformOrigin: "676px 254px" }}>
          <Check x={676} y={254} size={16} color={GREEN} />
        </motion.g>
      ) : null}
    </motion.g>
  );
}

/* ---------- Step 4: the loop's clock ---------- */

function StepClock({ labels: L }: { labels: RbSeeThinkActLabels }) {
  const rows = [
    { y: 190, label: L.homeRobot, hz: "5 Hz", c: GREEN, ticks: 10 },
    { y: 288, label: L.selfDriving, hz: "50 Hz", c: CYAN, ticks: 26 },
    { y: 386, label: L.motorCurrent, hz: "8 kHz", c: VIOLET, ticks: 64 },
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

      {/* vacuum */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={110} y={190} width={240} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <VacuumGlyph />
        <Lbl x={210} y={456} size={12} fill="var(--ink-2)">{L.vacuum}</Lbl>
      </motion.g>

      {/* rover (D1e) */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={370} y={190} width={240} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <g transform="translate(490 384) scale(2.1)">
          <RoverGlyph />
        </g>
        <Lbl x={490} y={456} size={12} fill="var(--ink-2)">{L.rover}</Lbl>
      </motion.g>

      {/* cobot */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, ...EASE }}>
        <rect x={630} y={190} width={240} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <CobotGlyph />
        <Lbl x={750} y={456} size={12} fill="var(--ink-2)">{L.cobot}</Lbl>
      </motion.g>

      {/* BEAT — the same loop sweeps through all three bodies */}
      <motion.g
        initial={{ opacity: 0, x: 130, y: 322 }}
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
