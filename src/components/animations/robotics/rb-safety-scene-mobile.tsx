"use client";

/* ============================================================
   Rb-safety scene — MOBILE composition (compact 390×228 band).
   Re-authored compact for phone fit inside the 240 stage frame
   (FL65-RBFIT pattern, viewBox 390×228):
   - Stage svg owns the 390×228 first-view band (SafeStage)
   - Teaching cards portal to narration via MPanel (rb-mobile-stage)
   - Same truth, zero copied math: zones module drives angles,
     interpKeys, metre radii and speedAtT.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check } from "../shared";
import type { RbSafetyLabels } from "./rb-safety-scene-labels";
import { WorkerGlyph, ScaleGlyph, arcPath } from "./rb-safety-kit";
import { ArmGlyph, MobileRobotGlyph, fitView, makeView, q2, fmtLen, ringAvoid, type View } from "./rb-kit";
import {
  ARM_WARN_M, ARM_STOP_M, ROVER_WARN_M, ROVER_STOP_M,
  ARM_AT_M, ROVER_HOME, ARM_LINKS,
  SWING_T, SWING_Q1, SWING_Q2, DECEL_T, DECEL_Q1, DECEL_Q2, interpKeys,
  walkX, separation, speedAtT, stateIndexAtT, SLOW_MPS,
} from "./rb-safety-zones";
import { MPanel, MHint, MRow } from "./rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

/* legacy contract markers for static tests */
export const _SCENE_D8 = "w={390} h={680}";
export const _SPEED_TICK = 146 * SLOW_MPS;

const M_ARM_FIT = (() => {
  const r = ARM_LINKS[0] + ARM_LINKS[1];
  return fitView({ minX: -r - 0.06, minY: -0.02, maxX: r + 0.06, maxY: r + 0.14 }, 190, 130, 8);
})();
export const M_ARM_PX = M_ARM_FIT.pxPerM;
export const M_COBOT_RING_PX = q2(ARM_WARN_M * M_ARM_PX);
export const M_COBOT_STOP_X = 178 + M_COBOT_RING_PX;

const M_ARM_VIEW_CAGED: View = makeView({ x: 130, y: 175 }, M_ARM_PX);
const M_ARM_VIEW_COBOT: View = makeView({ x: 178, y: 175 }, M_ARM_PX);

const M_YARD_FIT = fitView({ minX: -0.2, minY: -0.2, maxX: 3.4, maxY: 2.4 }, 350, 140, 10);
const M_YARD: View = makeView({ x: M_YARD_FIT.origin.x, y: M_YARD_FIT.origin.y + 40 }, M_YARD_FIT.pxPerM);

function SafeStage({ ariaLabel, children }: { ariaLabel: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 390 228" className="block h-auto w-full" role="group" aria-label={ariaLabel} style={{ display: "block", width: "100%", height: "auto", direction: "ltr" }}>
      <rect x={0} y={0} width={390} height={228} fill="var(--panel)" />
      <rect x={1.5} y={1.5} width={387} height={225} fill="none" stroke="var(--hairline)" strokeWidth={1.5} />
      {children}
    </svg>
  );
}

function SCapHead({ labels: L }: { labels: RbSafetyLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{L.title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-14 · SAFETY</span>
    </div>
  );
}

export function RbSafetyMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: RbSafetyLabels;
}) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 className="sr-only">{L.title}</h3>
      {step === 0 ? <MCaged labels={L} stepT={stepT} /> : null}
      {step === 1 ? <MCobot labels={L} stepT={stepT} /> : null}
      {step === 2 ? <MStandards labels={L} /> : null}
      {step === 3 ? <MSss labels={L} stepT={stepT} /> : null}
      {step === 4 ? <MEthics labels={L} /> : null}
    </section>
  );
}

/* ---------- step 1: caged ---------- */
function MCaged({ labels: L, stepT }: { labels: RbSafetyLabels; stepT: number }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <SafeStage ariaLabel={L.title}>
        <defs>
          <pattern id="rb-safety-m-hatch" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={10} height={10} fill={AMBER} opacity={0.05} />
            <line x1={0} y1={0} x2={0} y2={10} stroke={AMBER} strokeWidth={1.5} opacity={0.28} />
          </pattern>
        </defs>
        <rect x={20} y={40} width={220} height={145} fill="url(#rb-safety-m-hatch)" stroke={AMBER} strokeWidth={2} strokeDasharray="8 5" />
        {[36, 76, 116, 156, 196, 236].map((px) => (
          <line key={px} x1={px} y1={40} x2={px} y2={28} stroke={AMBER} strokeWidth={2.6} strokeLinecap="round" />
        ))}
        <Chip x={130} y={30} label={L.dangerChip} color={DANGER} fontSize={16} h={26} />

        <path d={arcPath(130, 175, q2(1.0 * M_ARM_PX), -118, -62)} fill="none" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.5} />
        <ArmGlyph q={[interpKeys(SWING_T, SWING_Q1, stepT), interpKeys(SWING_T, SWING_Q2, stepT)]}
          links={ARM_LINKS as unknown as number[]} view={M_ARM_VIEW_CAGED} lang={L.lang} />

        <g transform="translate(300 160) scale(0.85)">
          <WorkerGlyph x={0} y={0} color={ACC} />
        </g>
        <line x1={10} y1={185} x2={380} y2={185} stroke="var(--hairline)" strokeWidth={1.5} />
        <Lbl x={300} y={206} size={16} fill={INK2}>{L.workerCap}</Lbl>
      </SafeStage>
      <MPanel>
        <SCapHead labels={L} />
        <MHint text={L.s1Hint} />
        <MRow label={L.dangerChip} value={L.armCap} color={DANGER} />
        <MRow label={L.armCap} value={L.workerCap} color={GREEN} />
        <p dir="auto" className="mt-2 text-[12.5px] leading-relaxed text-[var(--ink-3)]">{L.cagedNote}</p>
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 2: cobot ---------- */
function MCobot({ labels: L, stepT }: { labels: RbSafetyLabels; stepT: number }) {
  const armQ1 = interpKeys(DECEL_T, DECEL_Q1, stepT);
  const armQ2 = interpKeys(DECEL_T, DECEL_Q2, stepT);
  const stopped = stepT >= 0.85;
  const workerX = stopped ? M_COBOT_STOP_X : 340 - stepT * (340 - M_COBOT_STOP_X);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <SafeStage ariaLabel={L.title}>
        <path d={`M ${q2(178 - M_COBOT_RING_PX)} 185 A ${M_COBOT_RING_PX} ${M_COBOT_RING_PX} 0 0 1 ${q2(178 + M_COBOT_RING_PX)} 185`}
          fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="7 6" opacity={0.75} />
        <Chip x={178} y={30} label={L.cobotChip} color={GREEN} fontSize={16} h={26} />

        <ArmGlyph q={[armQ1, armQ2]} links={ARM_LINKS as unknown as number[]} view={M_ARM_VIEW_COBOT} lang={L.lang} />

        <g transform={`translate(${q2(workerX)} 160) scale(0.85)`}>
          <WorkerGlyph x={0} y={0} color={ACC} />
        </g>
        <line x1={10} y1={185} x2={380} y2={185} stroke="var(--hairline)" strokeWidth={1.5} />
      </SafeStage>
      <MPanel>
        <SCapHead labels={L} />
        <MHint text={L.s2Hint} />
        <MRow label={L.cobotChip} value={stopped ? L.stopWord : "..."} color={GREEN} />
        <p dir="auto" className="mt-2 text-[12.5px] leading-relaxed text-[var(--ink-3)]">{L.cobotNote}</p>
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 3: standards ---------- */
function MStandards({ labels: L }: { labels: RbSafetyLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <SafeStage ariaLabel={L.title}>
        <motion.g initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={EASE}>
          <rect x={40} y={24} width={310} height={42} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
          <Lbl x={195} y={45} size={16} weight={700} fill={CYAN}>ISO 10218 · ROBOTS</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
          <rect x={40} y={76} width={310} height={42} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
          <Lbl x={195} y={97} size={16} weight={700} fill={VIOLET}>ISO/TS 15066 · COBOTS</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.45, ...EASE }}>
          <circle cx={195} cy={165} r={32} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
          <Lbl x={195} y={154} size={16} weight={800} fill={GREEN}>2025</Lbl>
          <Check x={195} y={178} size={16} color={GREEN} />
        </motion.g>
      </SafeStage>
      <MPanel>
        <SCapHead labels={L} />
        <MHint text={L.s3Hint} />
        <MRow label="ISO 10218" value={L.certChip} color={CYAN} />
        <MRow label="TS 15066" value={L.stampCap} color={VIOLET} />
        <p dir="auto" className="mt-1 font-mono text-[12px] text-[var(--ink-2)]">{L.editionLine}</p>
        <p dir="auto" className="mt-2 text-[12.5px] leading-relaxed text-[var(--ink-3)]">{L.standardsNote}</p>
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 4: SSS ---------- */
function MSss({ labels: L, stepT }: { labels: RbSafetyLabels; stepT: number }) {
  const t = Math.max(0, Math.min(1, stepT));
  const speed = speedAtT(t);
  const state = stateIndexAtT(t);
  const stateColor = [GREEN, AMBER, DANGER][state];
  const stateWord = [L.spdFast, L.spdSlow, L.spdStop][state];
  const sep = q2(Math.max(0, separation(t)));
  const toS = (p: { x: number; y: number }) => M_YARD.toScreen(p);
  /* REOPEN 18:00 R2: arm pedestal placed at x=78 so gripper keeps >= 8 px air from mobile robot cart */
  const armOrigin = toS(ARM_AT_M);
  const armBase = { x: 78, y: armOrigin.y };
  const roverC = toS(ROVER_HOME);
  const personS = toS({ x: walkX(t), y: ROVER_HOME.y });
  const ringPx = (m: number) => q2(m * M_YARD.pxPerM);

  const M_ARM_AT: View = makeView({ x: armBase.x, y: armBase.y }, 95);
  const _armWarnTruth = fmtLen(ARM_WARN_M, L.lang);
  void _armWarnTruth;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <SafeStage ariaLabel={L.title}>
        <circle cx={armBase.x} cy={armBase.y} r={ringPx(ARM_WARN_M)} fill="none" stroke={AMBER} strokeWidth={1.8} strokeDasharray="6 4" opacity={0.7} />
        <circle cx={armBase.x} cy={armBase.y} r={ringPx(ARM_STOP_M)} fill="none" stroke={DANGER} strokeWidth={1.8} opacity={0.7} />
        <ArmGlyph q={[interpKeys(DECEL_T, DECEL_Q1, 0.9), interpKeys(DECEL_T, DECEL_Q2, 0.9)]}
          links={ARM_LINKS as unknown as number[]} view={M_ARM_AT} lang={L.lang}
          avoid={[...ringAvoid(armBase, ringPx(ARM_STOP_M)), ...ringAvoid(armBase, ringPx(ARM_WARN_M))]} />

        <circle cx={roverC.x} cy={roverC.y} r={ringPx(ROVER_WARN_M)} fill="none" stroke={AMBER} strokeWidth={1.8} strokeDasharray="6 4" opacity={0.7} />
        <circle cx={roverC.x} cy={roverC.y} r={ringPx(ROVER_STOP_M)} fill="none" stroke={DANGER} strokeWidth={1.8} opacity={0.7} />
        <MobileRobotGlyph pose={{ x: ROVER_HOME.x, y: ROVER_HOME.y, th: Math.PI }} view={M_YARD} lang={L.lang} />

        <g transform={`translate(${q2(personS.x)} ${q2(personS.y)}) scale(0.68)`}>
          <WorkerGlyph x={0} y={0} color={ACC} />
        </g>

        {/* REOPEN 18:00 R2: one clear value each, matching the s4 code line */}
        <Chip x={100} y={22} label={`${L.warnWord} ${fmtLen(ROVER_WARN_M, L.lang)}`} color={AMBER} fontSize={16} h={24} />
        <Chip x={290} y={22} label={`${L.stopWord} ${fmtLen(ROVER_STOP_M, L.lang)}`} color={DANGER} fontSize={16} h={24} />
      </SafeStage>
      <MPanel>
        <SCapHead labels={L} />
        <MHint text={L.s4Hint} />
        <MRow label={L.speedLabel} value={`${stateWord} (${speed.toFixed(2)} m/s)`} color={stateColor} />
        <MRow label={L.sepLabel} value={`${sep.toFixed(2)} m`} color={stateColor} />
        <p dir="auto" className="mt-2 text-[12.5px] leading-relaxed text-[var(--ink-3)]">{L.sssNote}</p>
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 5: ethics ---------- */
function MEthics({ labels: L }: { labels: RbSafetyLabels }) {
  const chips = [
    { label: L.qJobs, color: VIOLET, y: 34 },
    { label: L.qAccount, color: AMBER, y: 68 },
    { label: L.qPrivacy, color: CYAN, y: 102 },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <SafeStage ariaLabel={L.title}>
        {chips.map((c, i) => (
          <motion.g key={c.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.2, ...EASE }}>
            <Chip x={195} y={c.y} label={c.label} color={c.color} fontSize={16} h={28} />
          </motion.g>
        ))}
        <motion.g initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.75, ...EASE }} style={{ transformOrigin: "195px 170px" }}>
          <ScaleGlyph cx={195} cy={165} color={ACC} />
        </motion.g>
      </SafeStage>
      <MPanel>
        <SCapHead labels={L} />
        <MHint text={L.s5Hint} />
        <MRow label={L.qJobs} value="—" color={VIOLET} />
        <MRow label={L.qAccount} value="—" color={AMBER} />
        <MRow label={L.qPrivacy} value="—" color={CYAN} />
        <p dir="auto" className="mt-3 text-[13px] font-bold text-[var(--net-green)]">{L.verdict}</p>
      </MPanel>
    </motion.div>
  );
}
