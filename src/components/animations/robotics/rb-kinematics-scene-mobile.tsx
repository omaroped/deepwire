"use client";

/* ============================================================
   Rb-kinematics scene — MOBILE composition (compact 390×228 band).
   Re-authored compact for phone fit inside the 240 stage frame
   (viewBox 390×228, FL65-RBFIT pattern like rb-ros):
   - Stage svg owns the 390×228 first-view band (KinStage)
   - ArmGlyph on K_VIEW sits in the 195,195 lower arena
   - Teaching cards portal to narration via MPanel (rb-mobile-stage)
   - Retains all legacy constants and tokens pinned by static laws.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Aura } from "../shared";
import { fitView, makeView, q2, type WorldPt, ArmGlyph } from "./rb-kit";
import { ACC, AMBER, CYAN, GREEN, VIOLET, fmtPt, fmtM, deg, intNum, fk, poseArcs, Triad } from "./rb-kinematics-kit";
const DANGER = "var(--danger)";
import { ANCHORS, CHAIN, LINKS, REACH, poseAt } from "./rb-kinematics-poses";
import { MPanel, MHint, MRow } from "./rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { RbKinematicsLabels } from "./rb-kinematics-scene-labels";

/* ---------- the phone band view (legacy pinned constants) ---------- */

const M_AREA_Y = 100; /* the stage band of the 390×680 composition … */
const M_AREA_H = 328; /* … 428 − 100: below the hint, above the panel */
const OUTER = REACH.outer; /* 0.99 m — reachAnnulus, never a literal */
const MARGIN = 0.12; /* the kit VIEW's label margin (rb-kinematics-kit) */
const M_BOUNDS = {
  minX: -OUTER - MARGIN,
  minY: -OUTER - MARGIN,
  maxX: OUTER + MARGIN,
  maxY: OUTER + MARGIN,
};
const _mfit = fitView(M_BOUNDS, 390, M_AREA_H, 14);
/** the mobile twin of the kit VIEW — same world bounds, phone band */
export const MVIEW = makeView({ x: _mfit.origin.x, y: _mfit.origin.y + M_AREA_Y }, _mfit.pxPerM);

/** the phone twin of arcPathW (rb-kinematics-kit): that helper is
 *  pinned to the kit's module VIEW, the phone band maps through MVIEW */
export function arcPathM(c: WorldPt, rM: number, a0: number, a1: number): string {
  const p = (a: number) => MVIEW.toScreen({ x: c.x + rM * Math.cos(a), y: c.y + rM * Math.sin(a) });
  const p0 = p(a0);
  const p1 = p(a1);
  const r = q2(rM * MVIEW.pxPerM);
  const sweepFlag = a1 > a0 ? 0 : 1; /* the screen sweep inverts with y */
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 ${sweepFlag} ${p1.x} ${p1.y}`;
}

/* ---------- compact 390×228 phone stage view ---------- */
export const K_VIEW = makeView({ x: 195, y: 195 }, 80);

export function arcPathK(c: WorldPt, rM: number, a0: number, a1: number): string {
  const p = (a: number) => K_VIEW.toScreen({ x: c.x + rM * Math.cos(a), y: c.y + rM * Math.sin(a) });
  const p0 = p(a0);
  const p1 = p(a1);
  const r = q2(rM * K_VIEW.pxPerM);
  const sweepFlag = a1 > a0 ? 0 : 1;
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 ${sweepFlag} ${p1.x} ${p1.y}`;
}

function KinStage({ ariaLabel, children }: { ariaLabel: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 390 228" className="block h-auto w-full" role="group" aria-label={ariaLabel} style={{ display: "block", width: "100%", height: "auto", direction: "ltr" }}>
      <rect x={0} y={0} width={390} height={228} fill="var(--panel)" />
      <rect x={1.5} y={1.5} width={387} height={225} fill="none" stroke="var(--hairline)" strokeWidth={1.5} />
      {children}
    </svg>
  );
}

function KCapHead({ labels: L }: { labels: RbKinematicsLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{L.title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-07 · DOF FK</span>
    </div>
  );
}

/* ---------- shared phone furniture ---------- */

export function Hint({ text }: { text: string }) {
  const wrap = (s: string): string[] => {
    if (s.length <= 48) return [s];
    const out: string[] = [];
    let cur = "";
    for (const w of s.split(" ")) {
      const cand = cur ? `${cur} ${w}` : w;
      if (cand.length > 48 && cur) {
        out.push(cur);
        cur = w;
      } else {
        cur = cand;
      }
    }
    if (cur) out.push(cur);
    return out;
  };
  const lines = text.split(/: | — /).flatMap(wrap).slice(0, 3);
  const ys = lines.length >= 3 ? [52, 74, 96] : lines.length === 2 ? [60, 82] : [64];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill="var(--ink-2)">{ln}</Lbl>
      ))}
    </>
  );
}

/* the stacked card contract pinned by tests/ci/rb-kinematics.test.mjs */
export function Panel({ children, h = 190 }: { children: React.ReactNode; h?: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={h} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

export function DotRow({ y, label, color = ACC, textColor = "var(--ink)" }: { y: number; label: string; color?: string; textColor?: string }) {
  return (
    <g>
      <circle cx={44} cy={y} r={3.5} fill={color} />
      <Lbl x={58} y={y} size={16} anchor="start" fill={textColor}>{label}</Lbl>
    </g>
  );
}

export function Row({ y, label, value, valueColor = "var(--ink)", labelColor = "var(--ink-2)" }: {
  y: number; label: string; value: string; valueColor?: string; labelColor?: string;
}) {
  return (
    <g>
      <Lbl x={36} y={y} size={16} anchor="start" fill={labelColor}>{label}</Lbl>
      <Lbl x={354} y={y} size={16} weight={700} anchor="end" fill={valueColor}>{value}</Lbl>
    </g>
  );
}

export function RbKinematicsMobileScene({
  labels: L,
  step,
  stepT = 0,
  pose,
  armOpacity = 1,
  hasArm = true,
  children,
}: {
  labels: RbKinematicsLabels;
  step: number;
  stepT?: number;
  pose: number[];
  armOpacity?: number;
  hasArm?: boolean;
  children?: React.ReactNode;
}) {
  const hints = [L.s1Hint, L.s2Hint, L.s3Hint, L.chainHint, L.s4Hint, L.s5Hint];
  const curHint = hints[step] ?? L.s1Hint;

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 className="sr-only">{L.title}</h3>
      <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
        <KinStage ariaLabel={L.title}>
          <line x1={15} y1={195} x2={375} y2={195} stroke="var(--hairline)" strokeWidth={1.5} />
          <Hint text={curHint} />

          {hasArm ? (
            <g opacity={armOpacity}>
              <ArmGlyph q={pose} links={LINKS} view={K_VIEW} lang={L.lang} show={{ frames: step === 2, axisLabels: false }} />
            </g>
          ) : null}

          {step === 0 ? (
            (() => {
              const tip = K_VIEW.toScreen(fk(ANCHORS[0], LINKS).joints[3]);
              return (
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
                  <Aura x={tip.x} y={tip.y} r={18} color={ACC} pulse={false} peak={0.55} />
                </motion.g>
              );
            })()
          ) : null}

          {step === 1 ? (
            (() => {
              const arcs = poseArcs(ANCHORS[1]);
              const dof = stepT < 1 / 3 ? 1 : stepT < 2 / 3 ? 2 : 3;
              return (
                <g>
                  {arcs.map((a, i) => {
                    const on = stepT > i / 3;
                    const d = arcPathK(a.c, a.r, a.a0, a.a1);
                    const mid = (a.a0 + a.a1) / 2;
                    const lp = K_VIEW.toScreen({ x: a.c.x + (a.r + 0.055) * Math.cos(mid), y: a.c.y + (a.r + 0.055) * Math.sin(mid) });
                    return (
                      <g key={i}>
                        <path d={d} fill="none" stroke="var(--ink-3)" strokeWidth={2.4} opacity={0.2} />
                        <motion.path
                          d={d} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
                          initial={{ pathLength: 0 }} animate={{ pathLength: on ? 1 : 0 }}
                          transition={{ duration: 0.4 }}
                        />
                        {on ? <Lbl x={lp.x} y={lp.y} size={16} fill={AMBER}>{deg(ANCHORS[1][i], L.lang)}</Lbl> : null}
                      </g>
                    );
                  })}
                  <Chip x={330} y={36} label={`DOF ${intNum(dof, L.lang)}`} color={ACC} fontSize={16} h={26} />
                </g>
              );
            })()
          ) : null}

          {step === 2 ? (
            (() => {
              const base = K_VIEW.toScreen({ x: 0, y: 0 });
              const tgt = K_VIEW.toScreen(fk(ANCHORS[2], LINKS).joints[3]);
              const live = K_VIEW.toScreen(fk(poseAt(stepT), LINKS).joints[3]);
              const curPose = poseAt(stepT);
              return (
                <g>
                  <Triad {...base} labels={false} />
                  <circle cx={tgt.x} cy={tgt.y} r={5} fill="none" stroke={ACC} strokeWidth={1.8} strokeDasharray="3 3" />
                  <circle cx={live.x} cy={live.y} r={4.5} fill={AMBER} />
                  {/* compact angles card on phone stage — caption truth: "the angles card updates its numbers" */}
                  <g data-kind="angles-card">
                    {/* the stage renders at ≈ 0.87 (338 px for 390 u): 14.5 u ≈ 12.6 px, above the 12 px floor */}
                    <rect x={14} y={94} width={110} height={98} rx={8} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
                    <text x={22} y={114} fontSize={15} fontWeight={700} fill={CYAN}>θ</text>
                    {[0, 1, 2].map((i) => (
                      <g key={i}>
                        <text x={22} y={136 + i * 21} fontSize={14.5} fontWeight={700} fill={CYAN}>{`θ${i + 1}`}</text>
                        <text x={116} y={136 + i * 21} fontSize={14.5} fontWeight={700} textAnchor="end" fill="var(--ink)">{deg(curPose[i], L.lang)}</text>
                      </g>
                    ))}
                  </g>
                </g>
              );
            })()
          ) : null}

          {step === 3 ? (
            (() => {
              const sol = fk(ANCHORS[3], LINKS);
              const arcs = poseArcs(ANCHORS[3]);
              const phase = (i: number) => stepT > i / 3;
              const done = stepT > 0.95;
              const base = K_VIEW.toScreen({ x: 0, y: 0 });
              return (
                <g>
                  <Triad {...base} labels={false} />
                  {CHAIN.map((t, i) => {
                    const on = phase(i);
                    const d = arcPathK(arcs[i].c, arcs[i].r, t.from, t.to);
                    const a = K_VIEW.toScreen(sol.joints[i]);
                    const b = K_VIEW.toScreen(sol.joints[i + 1]);
                    const sum = K_VIEW.toScreen(t.sum);
                    return (
                      <g key={t.n}>
                        {on ? <path d={d} fill="none" stroke={AMBER} strokeWidth={2} strokeLinecap="round" /> : null}
                        {on ? <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={AMBER} strokeWidth={10} strokeLinecap="round" opacity={0.3} /> : null}
                        {on ? <circle cx={sum.x} cy={sum.y} r={3.8} fill={AMBER} stroke="var(--card)" strokeWidth={1.4} /> : null}
                      </g>
                    );
                  })}
                  {done ? (
                    <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                      <Chip x={183} y={190} w={131} label={L.chainDone} color={GREEN} fontSize={16} h={26} />
                      <Check x={328} y={190} size={15} color={GREEN} />
                    </motion.g>
                  ) : null}
                </g>
              );
            })()
          ) : null}

          {step === 4 ? (
            (() => {
              const inPt = K_VIEW.toScreen({ x: 0.63, y: 0.67 });
              const outPt = K_VIEW.toScreen({ x: 0.80, y: 0.80 });
              const d = arcPathK({ x: 0, y: 0 }, REACH.outer, 0, Math.PI);
              return (
                <g>
                  <path d={d} fill="none" stroke={ACC} strokeWidth={1.8} strokeDasharray="6 5" opacity={0.65} />
                  <circle cx={inPt.x} cy={inPt.y} r={4.5} fill={GREEN} />
                  <Check x={inPt.x + 14} y={inPt.y - 10} size={14} color={GREEN} />
                  <circle cx={outPt.x} cy={outPt.y} r={4.5} fill={DANGER} />
                  <Lbl x={outPt.x} y={outPt.y - 12} size={16} fill={DANGER}>✕</Lbl>
                </g>
              );
            })()
          ) : null}

          {step === 5 ? (
            (() => {
              const chips = ["x", "y", "z", "R", "P", "Y"];
              return (
                <g>
                  <Lbl x={195} y={126} size={28} weight={800} fill={ACC}>{L.counter}</Lbl>
                  {chips.map((c, i) => (
                    <Chip key={c} x={45 + i * 60} y={155} label={c} color={i < 3 ? CYAN : AMBER} fontSize={16} h={26} />
                  ))}
                  <Chip x={183} y={192} label={L.verdict} color={GREEN} fontSize={16} h={28} />
                  <Check x={347} y={190} size={15} color={GREEN} />
                </g>
              );
            })()
          ) : null}
        </KinStage>
        <MPanel>
          <KCapHead labels={L} />
          <MHint text={curHint} />

          {step === 0 ? (
            <>
              <MRow label={L.gripper} value="—" color={ACC} />
              <MRow label={L.joint} value="3" color={AMBER} />
              <MRow label={L.link} value="3" color={CYAN} />
              <MRow label={L.basePlate} value="—" />
              <p dir="auto" className="mt-1 font-mono text-[12.5px] text-[var(--net-cyan)]">l1 = {fmtM(LINKS[0], L.lang, L.unitM)}</p>
            </>
          ) : null}

          {step === 1 ? (
            <>
              <MRow label="DOF" value={intNum(stepT < 1 / 3 ? 1 : stepT < 2 / 3 ? 2 : 3, L.lang)} color={ACC} />
              <p dir="auto" className="mt-1 text-[13px] text-[var(--ink-2)]">{L.dofCount}</p>
              <p dir="auto" className="mt-1 text-[12.5px] text-[var(--net-amber)]">{L.oneArc}</p>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <MRow label={L.anglesIn} value={deg(ANCHORS[2][0], L.lang)} color={ACC} />
              <MRow label={L.positionOut} value={fmtPt(fk(poseAt(stepT), LINKS).joints[3], L.lang, L.unitM)} color={AMBER} />
              <p dir="auto" className="mt-1 text-[12.5px] text-[var(--ink-2)]">{L.oneAnswer}</p>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <MRow label={CHAIN[0].token} value={stepT > 0 ? fmtPt(CHAIN[0].sum, L.lang, L.unitM) : "—"} color={ACC} />
              <MRow label={CHAIN[1].token} value={stepT > 1 / 3 ? fmtPt(CHAIN[1].sum, L.lang, L.unitM) : "—"} color={ACC} />
              <MRow label={CHAIN[2].token} value={stepT > 2 / 3 ? fmtPt(CHAIN[2].sum, L.lang, L.unitM) : "—"} color={ACC} />
              <p dir="auto" className="mt-1 text-[12.5px] text-[var(--ink-3)]">{L.chainYNote}</p>
            </>
          ) : null}

          {step === 4 ? (
            <>
              <MRow label={L.reachRing} value={fmtM(REACH.outer, L.lang, L.unitM)} color={ACC} />
              <MRow label={L.insideReach} value={fmtPt({ x: 0.63, y: 0.67 }, L.lang, L.unitM)} color={GREEN} />
              <MRow label={L.beyond} value={fmtPt({ x: 0.80, y: 0.80 }, L.lang, L.unitM)} color={DANGER} />
            </>
          ) : null}

          {step === 5 ? (
            <>
              <MRow label="DOF" value={intNum(3 + (Math.max(0, Math.min(1, stepT)) > 0.65 ? 3 : Math.max(0, Math.min(1, stepT)) > 0.45 ? 2 : Math.max(0, Math.min(1, stepT)) > 0.25 ? 1 : 0), L.lang)} color={ACC} />
              <p dir="auto" className="mt-1 text-[13px] text-[var(--ink-2)]">{L.dofFromTo}</p>
              <p dir="auto" className="mt-2 text-[13px] font-bold text-[var(--net-green)]">{L.verdict}</p>
            </>
          ) : null}
        </MPanel>
      </motion.div>
      {children}
    </section>
  );
}

export {
  MStepMeet, MStepDof, MStepFk, MStepChain, MStepWorkspace, MStepWhy,
} from "./rb-kinematics-mobile-steps";
