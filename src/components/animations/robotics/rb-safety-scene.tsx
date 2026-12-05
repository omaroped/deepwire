"use client";

/* ============================================================
   Rb-safety guided scene (960×540) — DWG RBT-14 · SAFETY
   The through-line: there is no safe robot — only a safe application.
   1. caged — the industrial giant: a 2-link arm swings fast and
      aggressive forever inside a hatched fence zone (posts on the
      top rail, diagonal hatch pattern); the worker stands OUTSIDE;
      the danger chip rides the fence line
   2. cobot — the same floor, no fence: the worker walks in while
      the cobot's speed arcs shrink (scale + opacity) and the arm's
      rotate keyframes decay to a full stop inside the green zone
   3. standards — the certificate card: ISO 10218 / TS 15066 chips,
      the 2025 edition line, and a certification seal that pops in
      with the house ease
   4. sss — speed-and-separation monitoring: the worker dot rides
      stepT across green/amber/red rings; the speed bar in the right
      panel steps down at the deterministic thresholds 0.33 / 0.66
      and stops at the inner ring; a separation readout runs beneath
   5. ethics — three question chips (jobs / accountability /
      privacy) hang toward a rocking balance scale; the verdict
      banner: safety is a property of the application
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbSafetyLabels } from "./rb-safety-scene-labels";
import { WorkerGlyph, ScaleGlyph, arcPath } from "./rb-safety-kit";
import { ArmGlyph, MobileRobotGlyph, fitView, makeView, q2, fmtLen, ringAvoid, type View } from "./rb-kit";
import {
  ARM_WARN_M, ARM_STOP_M, ROVER_WARN_M, ROVER_STOP_M,
  ARM_AT_M, ROVER_HOME, ARM_LINKS,
  SWING_T, SWING_Q1, SWING_Q2, DECEL_T, DECEL_Q1, DECEL_Q2, interpKeys,
  walkX, separation, speedAtT, stateIndexAtT, SLOW_MPS,
} from "./rb-safety-zones";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { RbSafetyMobileScene } from "./rb-safety-scene-mobile";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* the shared factory floor — both eras of robot stand on it */
const FLOOR_Y = 396;

/* ---------- D13: the ONE metre views (fitView — no hand placement) ----------
   ARM_VIEW: the side-view plane of the 2-link arm (links 0.42 + 0.34 m
   from the zones module) mounted on a 0.12 m pedestal; the drawn arm IS
   the kit's fk — no scene-side stick drawing survives (FINISH-LINE §8). */
const ARM_VIEW: View = (() => {
  const r = ARM_LINKS[0] + ARM_LINKS[1];
  const v = fitView({ minX: -r - 0.06, minY: -0.02, maxX: r + 0.06, maxY: r + 0.14 }, 300, 236, 16);
  /* origin-free: both arm steps place the base with a translate group at
     ARM_BASE_PX, so a fitView origin here drew the arm a second offset
     away (below the floor, off its own zone arcs) */
  return makeView({ x: 0, y: 0 }, v.pxPerM);
})();
/* the arm's base lands here on the floor line (screen px, derived once) */
/* the kit pedestal is 24 u tall: its ground line sits ON the floor line */
const ARM_BASE_PX = { x: 360, y: FLOOR_Y - 24 };

/* the scene's long floor line in the arm group's local frame (the kit
   only knows its own short ground line), so no joint badge sits on it */
const FLOOR_AVOID = [{ a: { x: -400, y: FLOOR_Y - ARM_BASE_PX.y }, b: { x: 600, y: FLOOR_Y - ARM_BASE_PX.y } }];

/* the old swing choreography now lives in the pure zones module —
   the scene, the phone composition and the law test read ONE source */

/* ---------- the SSS yard: one top-down metre view for BOTH robots ----------
   the arm on its pedestal (left) + the rover (right); rings at TRUE metre
   radii around each (the radii live in rb-safety-zones — the law test
   pins the speed thresholds to THEIR crossings of the person's walk);
   the person walks toward the rover (the §5 demo). */
const YARD_FIT = fitView({ minX: -0.2, minY: -0.2, maxX: 3.4, maxY: 2.4 }, 620, 300, 22);
const YARD_VIEW: View = makeView(
  { x: YARD_FIT.origin.x, y: q2(YARD_FIT.origin.y + 60) },
  YARD_FIT.pxPerM
);
const ARM_AT: View = makeView(
  { x: q2(YARD_VIEW.toScreen(ARM_AT_M).x), y: q2(YARD_VIEW.toScreen(ARM_AT_M).y) },
  YARD_VIEW.pxPerM
);

export function RbSafetyScene({ step, stepT = 0, labels }: GuidedSceneProps<RbSafetyLabels>) {
  const L = labels;
  /* ---------- D13 phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage fell under the 11-px law; the
     authored 390 composition (the accepted D8 pattern) takes over.
     SSR-safe: server and first client render stay desktop, then
     matchMedia flips (useNarrowViewport). */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <RbSafetyMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG RBT-14 · SAFETY" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepCaged labels={L} stepT={stepT} /> : null}
      {step === 1 ? <StepCobot labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepStandards labels={L} /> : null}
      {step === 3 ? <StepSss labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepEthics labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: caged — the giant behind the fence ---------- */

function StepCaged({ labels: L, stepT }: { labels: RbSafetyLabels; stepT?: number }) {
  const posts = [140, 206, 272, 338, 404, 470, 536, 600];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the fence: diagonal hatch inside, posts on the top rail */}
      <defs>
        <pattern id="rb-safety-hatch" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={10} height={10} fill={AMBER} opacity={0.05} />
          <line x1={0} y1={0} x2={0} y2={10} stroke={AMBER} strokeWidth={1.5} opacity={0.28} />
        </pattern>
      </defs>
      <rect x={140} y={168} width={460} height={228} fill="url(#rb-safety-hatch)" stroke={AMBER} strokeWidth={2} strokeDasharray="8 5" />
      {posts.map((px) => (
        <line key={px} x1={px} y1={168} x2={px} y2={148} stroke={AMBER} strokeWidth={3} strokeLinecap="round" />
      ))}

      {/* the floor */}
      <line x1={100} y1={FLOOR_Y} x2={860} y2={FLOOR_Y} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.6} />

      {/* the arm: the kit's real fk, swinging on the step clock (D13 swap) */}
      <path d={arcPath(ARM_BASE_PX.x, ARM_BASE_PX.y, q2(1.0 * ARM_VIEW.pxPerM), -118, -62)} fill="none" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.5} />
      <path d={arcPath(ARM_BASE_PX.x, ARM_BASE_PX.y, q2(0.82 * ARM_VIEW.pxPerM), -114, -66)} fill="none" stroke={AMBER} strokeWidth={1.4} strokeDasharray="4 7" opacity={0.3} />
      <g transform={`translate(${ARM_BASE_PX.x} ${ARM_BASE_PX.y})`}>
        <ArmGlyph
          q={[interpKeys(SWING_T, SWING_Q1, stepT ?? 0), interpKeys(SWING_T, SWING_Q2, stepT ?? 0)]}
          links={ARM_LINKS as unknown as number[]}
          view={ARM_VIEW}
          lang={L.lang}
          avoid={FLOOR_AVOID}
        />
      </g>

      {/* the worker — safely outside the fence */}
      <WorkerGlyph x={720} y={FLOOR_Y} color={ACC} />

      {/* the danger chip rides the fence line */}
      <motion.g
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, ...EASE }}
        style={{ transformOrigin: "600px 250px" }}
      >
        <Chip x={600} y={250} label={L.dangerChip} color={DANGER} fontSize={12.5} h={27} />
      </motion.g>

      <Lbl x={360} y={430} size={12} fill="var(--ink-2)">{L.armCap}</Lbl>
      <Lbl x={720} y={430} size={12} fill="var(--ink-2)">{L.workerCap}</Lbl>
      <Lbl x={480} y={482} size={12.5} fill="var(--ink-2)">{L.cagedNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: cobot — the colleague without a fence ---------- */

const COBOT_DUR = 3.4;
/* the s2 collaboration arc IS the module's warning ring at the cobot
   base (the same metre→px scale as every drawn ring — ORDERS 10:32
   check: the picture cannot drift from the numbers), and the person
   stops exactly ON it (never inside — the B2 walk law, drawn) */
const COBOT_RING_PX = q2(ARM_WARN_M * ARM_VIEW.pxPerM);
const COBOT_STOP_X = ARM_BASE_PX.x - 30 + COBOT_RING_PX;

function StepCobot({ labels: L, stepT }: { labels: RbSafetyLabels; stepT?: number }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      <line x1={100} y1={FLOOR_Y} x2={860} y2={FLOOR_Y} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.6} />

      {/* the collaborative zone — the cobot's TRUE warning ring from the
          module, one green arc, no fence */}
      <path d={`M ${q2(ARM_BASE_PX.x - 30 - COBOT_RING_PX)} ${FLOOR_Y} A ${COBOT_RING_PX} ${COBOT_RING_PX} 0 0 1 ${q2(ARM_BASE_PX.x - 30 + COBOT_RING_PX)} ${FLOOR_Y}`}
        fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="7 6" opacity={0.75} />
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={330} y={214} label={L.cobotChip} color={GREEN} fontSize={12.5} h={27} />
      </motion.g>

      {/* the speed arcs shrink as the hand nears */}
      <motion.g
        style={{ transformOrigin: `${ARM_BASE_PX.x - 30}px ${ARM_BASE_PX.y}px` }}
        initial={{ scale: 1, opacity: 0 }}
        animate={{ scale: [1, 1, 0.78, 0.5, 0.3], opacity: [0, 0.85, 0.55, 0.3, 0.18] }}
        transition={{ duration: COBOT_DUR, times: [0, 0.35, 0.55, 0.78, 1], ease: "linear" }}
      >
        <path d={arcPath(ARM_BASE_PX.x - 30, ARM_BASE_PX.y, q2(1.0 * ARM_VIEW.pxPerM), -118, -62)} fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="5 6" />
        <path d={arcPath(ARM_BASE_PX.x - 30, ARM_BASE_PX.y, q2(0.82 * ARM_VIEW.pxPerM), -114, -66)} fill="none" stroke={GREEN} strokeWidth={1.5} strokeDasharray="4 7" />
      </motion.g>

      {/* the arm's swings decay to a full stop — the kit fk, q decays (D13) */}
      <g transform={`translate(${ARM_BASE_PX.x - 30} ${ARM_BASE_PX.y})`}>
        <ArmGlyph
          q={[interpKeys(DECEL_T, DECEL_Q1, stepT ?? 0), interpKeys(DECEL_T, DECEL_Q2, stepT ?? 0)]}
          links={ARM_LINKS as unknown as number[]}
          view={ARM_VIEW}
          lang={L.lang}
          avoid={FLOOR_AVOID}
        />
      </g>

      {/* the worker walks in and stops exactly ON the warning ring */}
      <motion.g
        initial={{ opacity: 0, x: 800 }}
        animate={{ opacity: [0, 1, 1, 1, 1], x: [800, 640, 560, COBOT_STOP_X + 40, COBOT_STOP_X] }}
        transition={{ duration: COBOT_DUR, times: [0, 0.3, 0.55, 0.78, 1], ease: "linear", opacity: { duration: 0.3 } }}
      >
        <WorkerGlyph x={0} y={FLOOR_Y} color={ACC} />
      </motion.g>

      <Lbl x={480} y={482} size={12.5} fill="var(--ink-2)">{L.cobotNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: standards — the certificate goes to the application ---------- */

function StepStandards({ labels: L }: { labels: RbSafetyLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      {/* the certificate card, double-bordered like the real thing */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, ...EASE }}>
        <rect x={310} y={140} width={340} height={250} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2} className="dw-elev" />
        <rect x={322} y={152} width={316} height={226} rx={9} fill="none" stroke="var(--hairline)" strokeWidth={1.2} />
        <Lbl x={480} y={182} size={15} weight={700} fill={ACC}>{L.certTitle}</Lbl>
        <Chip x={480} y={224} label="ISO 10218" color={ACC} fontSize={14} h={28} />
        <Chip x={480} y={272} label="TS 15066" color={CYAN} fontSize={14} h={28} />
        <Lbl x={480} y={312} size={12.5} fill="var(--ink-2)">{L.editionLine}</Lbl>
        <line x1={360} y1={332} x2={556} y2={332} stroke="var(--hairline)" strokeWidth={1.2} />
      </motion.g>

      {/* the seal pops in with the house ease */}
      <motion.g
        initial={{ opacity: 0, scale: 0.5, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ delay: 1.05, ...EASE }}
        style={{ transformOrigin: "592px 352px" }}
      >
        <circle cx={592} cy={352} r={22} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <circle cx={592} cy={352} r={16.5} fill="none" stroke={AMBER} strokeWidth={1} strokeDasharray="2.5 3" />
        <Check x={592} y={352} size={24} color={AMBER} />
      </motion.g>
      <Lbl x={536} y={352} size={12} fill={AMBER} anchor="end">{L.stampCap}</Lbl>

      {/* the verdict of the step */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, ...EASE }}>
        <Chip x={480} y={440} label={L.certChip} color={GREEN} fontSize={13} h={30} />
      </motion.g>
      <Lbl x={480} y={482} size={12.5} fill="var(--ink-2)">{L.standardsNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: sss — coexistence by numbers (stepT-driven) ----------
   ONE top-down metre yard: the arm on its pedestal AND the rover, each
   inside its TRUE warning/stop rings (the radii come from the pure
   rb-safety-zones module); the person's walk and the rover's speed are
   the module's ONE law — the speed drops exactly when the walk crosses
   the warning ring and reads 0.00 m/s from the stop crossing on (the
   §5 demo; the arm's rings teach that the same rule guards both). */
function StepSss({ labels: L, stepT }: { labels: RbSafetyLabels; stepT?: number }) {
  const t = Math.max(0, Math.min(1, stepT ?? 0));
  /* the person's walk + the rover's speed: the zones module's law —
     the old inline `t >= 0.45 / t >= 0.8` pair crossed the rings at
     the wrong instants; the crossings now EMERGE from the geometry */
  const wx = q2(walkX(t));
  const wy = ROVER_HOME.y;
  const speed = speedAtT(t);
  const state = stateIndexAtT(t);
  const stateColor = [GREEN, AMBER, DANGER][state];
  const stateWord = [L.spdFast, L.spdSlow, L.spdStop][state];
  const sep = q2(Math.max(0, separation(t)));
  const fillH = q2(146 * speed);
  const ringPx = (m: number) => q2(m * YARD_VIEW.pxPerM);
  const toS = (p: { x: number; y: number }) => YARD_VIEW.toScreen(p);
  const armBase = toS(ARM_AT_M);
  const roverC = toS(ROVER_HOME);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the yard floor line (side reference) */}
      <line x1={170} y1={430} x2={790} y2={430} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 6" opacity={0.5} />

      {/* the arm + its TRUE rings (drawn from the module radii) —
          ARM_AT carries the placement; a translate group around an
          origin-carrying view would draw the arm off its rings */}
      <circle cx={armBase.x} cy={armBase.y} r={ringPx(ARM_WARN_M)} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="7 5" opacity={0.7} />
      <circle cx={armBase.x} cy={armBase.y} r={ringPx(ARM_STOP_M)} fill="none" stroke={DANGER} strokeWidth={2} opacity={0.7} />
      <ArmGlyph q={[interpKeys(DECEL_T, DECEL_Q1, 0.9), interpKeys(DECEL_T, DECEL_Q2, 0.9)]} links={ARM_LINKS as unknown as number[]} view={ARM_AT} lang={L.lang}
        avoid={[...ringAvoid(armBase, ringPx(ARM_STOP_M)), ...ringAvoid(armBase, ringPx(ARM_WARN_M))]} />

      {/* the rover + its TRUE rings (drawn from the module radii) */}
      <circle cx={roverC.x} cy={roverC.y} r={ringPx(ROVER_WARN_M)} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="7 5" opacity={0.7} />
      <circle cx={roverC.x} cy={roverC.y} r={ringPx(ROVER_STOP_M)} fill="none" stroke={DANGER} strokeWidth={2} opacity={0.7} />
      <MobileRobotGlyph pose={{ x: ROVER_HOME.x, y: ROVER_HOME.y, th: Math.PI }} view={YARD_VIEW} lang={L.lang} />

      {/* the person walks in along the lane (the kit person, side icon) */}
      <g transform={`translate(${q2(toS({ x: wx, y: wy }).x)} ${q2(toS({ x: wx, y: wy }).y)})`}>
        <WorkerGlyph x={0} y={0} color={ACC} />
      </g>

      {/* the zone legend — the radii printed FROM the module (fmtLen),
          never hand-typed prose digits (the D8 prose-number law).
          Sits in the clear band under the arm's warning ring: at the old
          (190,150/184) the stop chip ran under the arm's joint badge, and
          at (250,466/498) it sat on the drawing title block (the 1440 s4
          rb-label-crossing rows) */}
      <Chip x={250} y={334} label={`${L.warnWord} ${fmtLen(ARM_WARN_M, L.lang)} · ${fmtLen(ROVER_WARN_M, L.lang)}`} color={AMBER} fontSize={12} h={26} />
      <Chip x={250} y={366} label={`${L.stopWord} ${fmtLen(ARM_STOP_M, L.lang)} · ${fmtLen(ROVER_STOP_M, L.lang)}`} color={DANGER} fontSize={12} h={26} />

      {/* right panel: the speed bar steps down at the ring crossings —
          its slow tick sits at 146·SLOW_MPS, from the module */}
      <rect x={706} y={166} width={168} height={226} rx={12} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
      <Lbl x={790} y={188} size={13} weight={700} fill="var(--ink)">{L.speedLabel}</Lbl>
      <rect x={770} y={202} width={40} height={150} rx={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <line x1={760} y1={q2(349 - 146 * SLOW_MPS)} x2={770} y2={q2(349 - 146 * SLOW_MPS)} stroke="var(--ink-3)" strokeWidth={1.4} />
      {fillH > 0 ? <rect x={773} y={349 - fillH} width={34} height={fillH} rx={6} fill={stateColor} opacity={0.85} /> : null}
      <Lbl x={790} y={374} size={13} weight={700} fill={stateColor}>{stateWord}</Lbl>

      {/* the separation readout in real metres + the speed in m/s */}
      <Lbl x={790} y={418} size={12} fill="var(--ink-2)">{L.sepLabel}</Lbl>
      <Chip x={790} y={446} label={`${sep.toFixed(2)} m · ${speed.toFixed(2)} m/s`} color={stateColor} fontSize={13} h={26} />

      <Lbl x={480} y={486} size={12.5} fill="var(--ink-2)">{L.sssNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: ethics — and after safety? ---------- */

function StepEthics({ labels: L }: { labels: RbSafetyLabels }) {
  const chips = [
    { x: 215, y: 224, label: L.qJobs, color: VIOLET },
    { x: 480, y: 160, label: L.qAccount, color: AMBER },
    { x: 745, y: 224, label: L.qPrivacy, color: CYAN },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* the questions hang toward the scale's pans */}
      <g stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.55} fill="none">
        <path d="M 240 242 C 300 282 350 306 396 324" />
        <path d="M 480 178 L 480 294" />
        <path d="M 720 242 C 660 282 610 306 564 324" />
      </g>

      {chips.map((c, i) => (
        <motion.g key={c.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.25, ...EASE }}>
          <Chip x={c.x} y={c.y} label={c.label} color={c.color} fontSize={13} h={28} />
        </motion.g>
      ))}

      {/* the balance weighs them, rocking gently, deciding nothing */}
      <motion.g
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.85, ...EASE }}
        style={{ transformOrigin: "480px 350px" }}
      >
        <ScaleGlyph cx={480} cy={340} color={ACC} />
      </motion.g>

      {/* the verdict banner */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, ...EASE }}>
        <Chip x={480} y={474} label={L.verdict} color={GREEN} fontSize={13.5} h={32} />
      </motion.g>
    </motion.g>
  );
}
