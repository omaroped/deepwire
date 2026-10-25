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
import { ArmGlyph, MobileRobotGlyph, fitView, makeView, q2, type View } from "./rb-kit";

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
   ARM_VIEW: the side-view plane of the 2-link arm (links 0.42 + 0.34 m,
   the D5 links) mounted on a 0.12 m pedestal; the drawn arm IS the kit's
   fk — no scene-side stick drawing survives (FINISH-LINE §8). */
const ARM_LINKS = [0.42, 0.34] as const;
const ARM_VIEW: View = (() => {
  const r = ARM_LINKS[0] + ARM_LINKS[1];
  const v = fitView({ minX: -r - 0.06, minY: -0.02, maxX: r + 0.06, maxY: r + 0.14 }, 300, 236, 16);
  return makeView({ x: v.origin.x, y: v.origin.y }, v.pxPerM);
})();
/* the arm's base lands here on the floor line (screen px, derived once) */
const ARM_BASE_PX = { x: 360, y: FLOOR_Y - q2(0.12 * ARM_VIEW.pxPerM) };

/* the old swing choreography, now as DEGREES on the kit arm's q —
   the same authored values, interpolated on the step clock (deterministic) */
const SWING_T = [0, 0.25, 0.5, 0.75, 1];
const SWING_Q1 = [-30, 26, -26, 30, -30];
const SWING_Q2 = [16, -18, 16, -14, 16];
const DECEL_T = [0, 0.14, 0.28, 0.42, 0.55, 0.68, 0.8, 0.9, 1];
const DECEL_Q1 = [38, -32, 26, -18, 11, -5, 2, 0, 0];
const DECEL_Q2 = [22, -18, 14, -10, 6, -3, 1, 0, 0];

function interpKeys(times: number[], vals: number[], t: number): number {
  const u = Math.min(Math.max(t, 0), 1);
  let i = 0;
  while (i < times.length - 2 && u > times[i + 1]) i++;
  const k = (u - times[i]) / (times[i + 1] - times[i] || 1);
  return q2((vals[i] + (vals[i + 1] - vals[i]) * k) * (Math.PI / 180));
}

/* ---------- the SSS yard: one top-down metre view for BOTH robots ----------
   the arm on its pedestal (left) + the rover (right); rings at TRUE metre
   radii around each; the person walks toward the rover (the §5 demo). */
const YARD_VIEW: View = fitView({ minX: -0.2, minY: -0.2, maxX: 3.4, maxY: 2.4 }, 620, 300, 22);
const ARM_AT: View = makeView(
  { x: q2(YARD_VIEW.toScreen({ x: 0.55, y: 1.1 }).x), y: q2(YARD_VIEW.toScreen({ x: 0.55, y: 1.1 }).y) },
  YARD_VIEW.pxPerM
);
const ROVER_HOME = { x: 2.55, y: 1.1 };
const ARM_WARN_M = 0.9;
const ARM_STOP_M = 0.5;
const ROVER_WARN_M = 0.6;
const ROVER_STOP_M = 0.3;

export function RbSafetyScene({ step, stepT = 0, labels }: GuidedSceneProps<RbSafetyLabels>) {
  const L = labels;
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

const DECEL_TIMES = [0, 0.14, 0.28, 0.42, 0.55, 0.68, 0.8, 0.9, 1];
const COBOT_DUR = 3.4;

function StepCobot({ labels: L, stepT }: { labels: RbSafetyLabels; stepT?: number }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      <line x1={100} y1={FLOOR_Y} x2={860} y2={FLOOR_Y} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.6} />

      {/* the collaborative zone — one green arc, no fence */}
      <path d="M 180 396 A 150 150 0 0 1 480 396" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="7 6" opacity={0.75} />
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
        />
      </g>

      {/* the worker walks in and stops close to the stopped arm */}
      <motion.g
        initial={{ opacity: 0, x: 800 }}
        animate={{ opacity: [0, 1, 1, 1, 1], x: [800, 640, 540, 470, 450] }}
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
   inside its TRUE warning/stop rings (metres — the kit palette); the
   person walks toward the ROVER, the rover's speed drops at the warning
   ring and reaches 0.00 m/s at the stop ring (the §5 demo). The arm's
   rings teach that the same rule guards both machines. */
function StepSss({ labels: L, stepT }: { labels: RbSafetyLabels; stepT?: number }) {
  const t = Math.max(0, Math.min(1, stepT ?? 0));
  /* the person's walk: from the yard's east edge to the stop ring's edge,
     the ring crossings land on the deterministic thresholds 0.45 / 0.8 */
  const pathT = Math.min(1, t / 0.8);
  const wx = q2(3.25 - pathT * (3.25 - (ROVER_HOME.x + ROVER_STOP_M + 0.05)));
  const wy = ROVER_HOME.y;
  const speed = t >= 0.8 ? 0 : t >= 0.45 ? 0.45 : 1.0;
  const stateColor = t >= 0.8 ? DANGER : t >= 0.45 ? AMBER : GREEN;
  const stateWord = t >= 0.8 ? L.spdStop : t >= 0.45 ? L.spdSlow : L.spdFast;
  const sep = q2(Math.max(0, wx - ROVER_HOME.x));
  const fillH = q2(146 * speed);
  const ringPx = (m: number) => q2(m * YARD_VIEW.pxPerM);
  const toS = (p: { x: number; y: number }) => YARD_VIEW.toScreen(p);
  const armBase = toS({ x: 0.55, y: 1.1 });
  const roverC = toS(ROVER_HOME);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the yard floor line (side reference) */}
      <line x1={170} y1={430} x2={790} y2={430} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 6" opacity={0.5} />

      {/* the arm + its TRUE rings (warning 0.90 m, stop 0.50 m) */}
      <circle cx={armBase.x} cy={armBase.y} r={ringPx(ARM_WARN_M)} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="7 5" opacity={0.7} />
      <circle cx={armBase.x} cy={armBase.y} r={ringPx(ARM_STOP_M)} fill="none" stroke={DANGER} strokeWidth={2} opacity={0.7} />
      <g transform={`translate(${armBase.x} ${armBase.y})`}>
        <ArmGlyph q={[interpKeys(DECEL_T, DECEL_Q1, 0.9), interpKeys(DECEL_T, DECEL_Q2, 0.9)]} links={ARM_LINKS as unknown as number[]} view={ARM_AT} lang={L.lang} />
      </g>

      {/* the rover + its rings (warning 0.60 m, stop 0.30 m) */}
      <circle cx={roverC.x} cy={roverC.y} r={ringPx(ROVER_WARN_M)} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="7 5" opacity={0.7} />
      <circle cx={roverC.x} cy={roverC.y} r={ringPx(ROVER_STOP_M)} fill="none" stroke={DANGER} strokeWidth={2} opacity={0.7} />
      <MobileRobotGlyph pose={{ x: ROVER_HOME.x, y: ROVER_HOME.y, th: Math.PI }} view={YARD_VIEW} lang={L.lang} />

      {/* the person walks in along the lane (the kit person, side icon) */}
      <g transform={`translate(${q2(toS({ x: wx, y: wy }).x)} ${q2(toS({ x: wx, y: wy }).y)})`}>
        <WorkerGlyph x={0} y={0} color={ACC} />
      </g>

      {/* the zone legend (metres — never hand-typed prose digits) */}
      <Chip x={190} y={150} label={`${L.warnWord} 0.90 m · 0.60 m`} color={AMBER} fontSize={12} h={26} />
      <Chip x={190} y={184} label={`${L.stopWord} 0.50 m · 0.30 m`} color={DANGER} fontSize={12} h={26} />

      {/* right panel: the rover's speed steps down at the ring crossings */}
      <rect x={706} y={166} width={168} height={226} rx={12} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
      <Lbl x={790} y={188} size={13} weight={700} fill="var(--ink)">{L.speedLabel}</Lbl>
      <rect x={770} y={202} width={40} height={150} rx={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <line x1={760} y1={268.7} x2={770} y2={268.7} stroke="var(--ink-3)" strokeWidth={1.4} />
      <line x1={760} y1={312.5} x2={770} y2={312.5} stroke="var(--ink-3)" strokeWidth={1.4} />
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
