"use client";

/* ============================================================
   Rb-kinematics scene — MOBILE composition (D5 phone, 390).
   Below 640 px the 960×540 stage shrank to ≈ 358 px and every
   readout fell under the 12 px law. This composition is authored
   AT the phone width (viewBox 390×680, rendered ≈ 358 px):
   the stage band on top (y 100..428), the step's card / ledger
   stacked UNDER it (y 446..636) — the accepted D4l pattern
   (rb-ik-scene-mobile, 00:24 #7). Body text 14 u (≈ 12.9 px
   rendered), the fk card + chain ledger carry 14.5 u (≈ 13.3 px),
   titles 18 u (≈ 16.5 px) — nothing authored under the 12 px
   floor except the shared kit's own joint badges.
   Same arm, same truth, zero copied drawing: the arm is the ONE
   rb-kit ArmGlyph (rendered by the scene on MVIEW — a fitView
   derivation of the SAME world bounds as the kit VIEW, fitted to
   the phone band, D2b: no hand-placed origins); the poses, the
   chain terms, the dome and the trajectory all come from
   rb-kinematics-poses; the arcs map through arcPathM, the phone
   twin of the kit's arcPathW (that helper is pinned to the kit's
   module VIEW). The fk metre readout and the chain ledger — the
   teaching points — live in the panel under the stage.
   One importer: rb-kinematics-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, DimLine, Aura, MixedLbl, clamp01m } from "../shared";
import type { RbKinematicsLabels } from "./rb-kinematics-scene-labels";
import { fitView, makeView, q2, type WorldPt } from "./rb-kit";
import {
  ACC, AMBER, CYAN, GREEN, VIOLET, STAMP,
  arDigits, deg, fmtM, fmtPt, fk, poseArcs, Triad,
} from "./rb-kinematics-kit";
import {
  ANCHORS, CHAIN, DOME, DEG, LINKS, REACH, TRAJ, pointAt, poseAt, sweep,
} from "./rb-kinematics-poses";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* ---------- the phone band view (D2b: fitView, no hand placement) ---------- */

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
function arcPathM(c: WorldPt, rM: number, a0: number, a1: number): string {
  const p = (a: number) => MVIEW.toScreen({ x: c.x + rM * Math.cos(a), y: c.y + rM * Math.sin(a) });
  const p0 = p(a0);
  const p1 = p(a1);
  const r = q2(rM * MVIEW.pxPerM);
  const sweepFlag = a1 > a0 ? 0 : 1; /* the screen sweep inverts with y */
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 ${sweepFlag} ${p1.x} ${p1.y}`;
}

/* ---------- shared phone furniture ---------- */

/* the hint at phone width: split at the authored separators, then
   greedy-wrap any long remainder — every line stays ≥ 13.5 u. The
   six authored hints yield ≤ 3 lines. */
function Hint({ text }: { text: string }) {
  const wrap = (s: string): string[] => {
    if (s.length <= 52) return [s];
    const out: string[] = [];
    let cur = "";
    for (const w of s.split(" ")) {
      const cand = cur ? `${cur} ${w}` : w;
      if (cand.length > 52 && cur) {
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
  const ys = lines.length >= 3 ? [48, 69, 90] : lines.length === 2 ? [54, 76] : [58];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={13.5} fill="var(--ink-2)">{ln}</Lbl>
      ))}
    </>
  );
}

/* the stacked card: y 446..636 — always clear of the DWG block (642) */
function Panel({ children, h = 190 }: { children: React.ReactNode; h?: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={h} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* a legend row: colored dot + 14 u prose from the labels tree */
function DotRow({ y, label, color = ACC, textColor = "var(--ink)" }: { y: number; label: string; color?: string; textColor?: string }) {
  return (
    <g>
      <circle cx={44} cy={y} r={3.5} fill={color} />
      <Lbl x={58} y={y} size={14} anchor="start" fill={textColor}>{label}</Lbl>
    </g>
  );
}

/* a readout row: label left, value right (the D4 Readout grammar) */
function Row({ y, label, value, valueColor = "var(--ink)", labelColor = "var(--ink-2)" }: {
  y: number; label: string; value: string; valueColor?: string; labelColor?: string;
}) {
  return (
    <g>
      <Lbl x={36} y={y} size={14} anchor="start" fill={labelColor}>{label}</Lbl>
      <Lbl x={354} y={y} size={14.5} weight={700} anchor="end" fill={valueColor}>{value}</Lbl>
    </g>
  );
}

/* ---------- step 0 — meet the chain: the blueprint becomes a legend ---------- */

export function MStepMeet({ labels: L }: { labels: RbKinematicsLabels }) {
  /* the aura lands on the REAL computed tool (fk, metres → MVIEW) */
  const tip = MVIEW.toScreen(fk(ANCHORS[0], LINKS).joints[3]);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <Aura x={tip.x} y={tip.y} r={24} color={ACC} pulse={false} peak={0.55} />
      </motion.g>
      {/* the desktop callouts become the legend rows under the stage */}
      <Panel h={190}>
        <DotRow y={480} label={L.gripper} />
        <DotRow y={510} label={L.joint} />
        <DotRow y={540} label={L.link} />
        <DotRow y={570} label={L.basePlate} />
        <DotRow y={604} label={`l1 = ${fmtM(LINKS[0], L.lang, L.unitM)}`} color={CYAN} textColor={CYAN} />
      </Panel>
    </motion.g>
  );
}

/* ---------- step 1 — count the DOF: arcs wake on the phone band ---------- */

export function MStepDof({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  /* arcs FROM the previous link's direction — poseArcs shares fk(REST)
     with the drawn sweep, so the deg() readout and the arc agree */
  const arcs = poseArcs(ANCHORS[1]);
  const dof = stepT < 1 / 3 ? 1 : stepT < 2 / 3 ? 2 : 3;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {arcs.map((a, i) => {
        const on = stepT > i / 3;
        const d = arcPathM(a.c, a.r, a.a0, a.a1);
        const mid = (a.a0 + a.a1) / 2;
        const lp = MVIEW.toScreen({ x: a.c.x + (a.r + 0.055) * Math.cos(mid), y: a.c.y + (a.r + 0.055) * Math.sin(mid) });
        const end = MVIEW.toScreen({ x: a.c.x + a.r * Math.cos(a.a1), y: a.c.y + a.r * Math.sin(a.a1) });
        /* a negative sweep (folded wrist) reads to the LEFT of the bisector */
        const anchor = a.a1 < a.a0 ? "end" : "middle";
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="var(--ink-3)" strokeWidth={3} strokeLinecap="round" opacity={0.18} />
            <motion.path
              d={d} fill="none" stroke={AMBER} strokeWidth={3} strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
              transition={{ duration: 0.45, ease: "linear", opacity: { duration: 0.15 } }}
            />
            {on ? (
              <g>
                <motion.circle cx={end.x} cy={end.y} r={2.6} fill={AMBER} initial={{ scale: 0 }} animate={{ scale: [0, 1.7, 1] }} transition={{ duration: 0.35, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${end.x}px ${end.y}px` }} />
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.3 }}>
                  <Lbl x={lp.x} y={lp.y} size={13.5} fill={AMBER} anchor={anchor}>{deg(ANCHORS[1][i], L.lang)}</Lbl>
                </motion.g>
              </g>
            ) : null}
          </g>
        );
      })}
      <Panel h={190}>
        <Chip x={195} y={480} label="DOF" color={ACC} fontSize={13.5} h={28} w={84} />
        <motion.g key={dof} initial={{ opacity: 0, scale: 1.45 }} animate={{ opacity: 1, scale: STAMP.scale }} transition={{ duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: "195px 524px" }}>
          <Lbl x={195} y={524} size={42} weight={800} fill={ACC}>{arDigits(`${dof}`)}</Lbl>
        </motion.g>
        <Lbl x={195} y={562} size={14} fill="var(--ink-2)">{L.dofCount}</Lbl>
        <Lbl x={195} y={590} size={14} fill={AMBER}>{L.oneArc}</Lbl>
        {stepT > 0.9 ? (
          <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: [0.5, 1.25, 1] }} transition={{ duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "252px 516px" }}>
            <Check x={252} y={516} size={15} color={GREEN} />
          </motion.g>
        ) : null}
      </Panel>
    </motion.g>
  );
}

/* ---------- step 2 — angles in, position out: the metre card UNDER the stage ---------- */

export function MStepFk({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const k = sweep(stepT);
  const cur = poseAt(stepT);
  /* the tool position in METRES from the base frame — fk(), never pixels */
  const tip = fk(cur, LINKS).joints[3];
  const tp = MVIEW.toScreen(tip);
  /* comet trail — pure function of stepT along the sampled fk plan */
  const trail = [0.05, 0.1, 0.15].map((d) => MVIEW.toScreen(pointAt(TRAJ, k - d)));
  const trailOp = Math.min(1, k * 6);
  const trajD = TRAJ.map((p, i) => {
    const s = MVIEW.toScreen(p);
    return `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`;
  }).join(" ");
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* angles in: the chip points at the base joint */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <Chip x={108} y={190} label={L.anglesIn} color={CYAN} fontSize={13.5} h={26} />
        <line x1={148} y1={205} x2={186} y2={250} stroke={CYAN} strokeWidth={2} />
        <path d="M 186 250 L 175.5 244.5 L 182.3 238.7 Z" fill={CYAN} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
        {/* the planned tip trajectory draws itself (world metres → MVIEW) */}
        <motion.path
          d={trajD} fill="none" stroke={CYAN} strokeWidth={2} strokeLinecap="round" opacity={0.45}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.7, duration: 1.0, ease: "linear" }}
        />
        {trail.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={2.6} fill={CYAN} opacity={0.32 * trailOp * (1 - i * 0.3)} />
        ))}
        <circle cx={tp.x} cy={tp.y} r={7.5} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
        <circle cx={tp.x} cy={tp.y} r={3} fill={CYAN} />
      </motion.g>
      {stepT > 0.985 ? (
        <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: [0.5, 1.25, 1] }} transition={{ duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${tp.x + 32}px ${tp.y - 26}px` }}>
          <Check x={tp.x + 32} y={tp.y - 26} size={15} color={GREEN} />
        </motion.g>
      ) : null}
      {/* the metre readout card — the teaching point, under the stage */}
      <Panel h={190}>
        <Lbl x={36} y={472} size={14.5} weight={700} anchor="start" fill={CYAN}>{L.toolXy}</Lbl>
        <Chip x={300} y={472} label={L.positionOut} color={GREEN} fontSize={13} h={24} />
        {[0, 1, 2].map((i) => {
          const y = 502 + i * 26;
          const knob = 128 + ((cur[i] * DEG + 90) / 180) * 112;
          return (
            <g key={i}>
              <Lbl x={36} y={y} size={14.5} weight={700} anchor="start" fill={CYAN}>{`θ${i + 1}`}</Lbl>
              <line x1={128} y1={y} x2={240} y2={y} stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map((t) => (
                <line key={t} x1={128 + t * 28} y1={y - 5} x2={128 + t * 28} y2={y + 5} stroke="var(--ink-3)" strokeWidth={1.2} />
              ))}
              <circle cx={knob} cy={y} r={5.5} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
              <Lbl x={354} y={y} size={14.5} weight={700} anchor="end" fill="var(--ink)">{deg(cur[i], L.lang)}</Lbl>
            </g>
          );
        })}
        <Lbl x={195} y={586} size={17} weight={800} fill={ACC}>{fmtPt(tip, L.lang, L.unitM)}</Lbl>
        <Lbl x={195} y={608} size={13.5} fill="var(--ink-3)">{L.toolPosM}</Lbl>
        <Lbl x={195} y={628} size={14} fill="var(--ink-2)">{L.oneAnswer}</Lbl>
      </Panel>
    </motion.g>
  );
}

/* ---------- step 3 — FK is a chain of rotations: the ledger UNDER the stage ---------- */

export function MStepChain({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const sol = fk(ANCHORS[3], LINKS);
  const arcs = poseArcs(ANCHORS[3]);
  const phase = (i: number) => stepT > i / 3; /* term i has applied */
  const base = MVIEW.toScreen({ x: 0, y: 0 });
  const done = stepT > 0.95;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.chainHint} />
      {/* the base frame the sums start from */}
      <Triad {...base} labels />
      {CHAIN.map((t, i) => {
        const on = phase(i);
        const d = arcPathM(arcs[i].c, arcs[i].r, t.from, t.to);
        const a = MVIEW.toScreen(sol.joints[i]);
        const b = MVIEW.toScreen(sol.joints[i + 1]);
        const sum = MVIEW.toScreen(t.sum);
        return (
          <g key={t.n}>
            {/* the term's rotation arc — from the previous link's direction */}
            {on ? (
              <motion.path
                d={d} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.4, ease: "linear" }}
              />
            ) : null}
            {/* the link lights while its rotation applies … */}
            {on ? (
              <motion.line
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke={AMBER} strokeWidth={16} strokeLinecap="round"
                initial={{ opacity: 0.55 }}
                animate={{ opacity: 0.22 }}
                transition={{ delay: 0.35, duration: 0.5 }}
              />
            ) : null}
            {/* … and the running tip jumps to the partial sum */}
            {on ? (
              <motion.g initial={{ opacity: 0, scale: 1.45 }} animate={{ opacity: 1, scale: STAMP.scale }} transition={{ delay: 0.4, duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: `${sum.x}px ${sum.y}px` }}>
                <circle cx={sum.x} cy={sum.y} r={4.5} fill={AMBER} stroke="var(--card)" strokeWidth={1.6} />
              </motion.g>
            ) : null}
          </g>
        );
      })}
      {/* the tool frame rides the latest applied sum */}
      {(() => {
        const last = done ? 2 : phase(1) ? 1 : phase(0) ? 0 : -1;
        if (last < 0) return null;
        const p = MVIEW.toScreen(CHAIN[last].sum);
        return <Triad {...p} len={16} gap={3} />;
      })()}
      {/* the ledger — three rows, one per transform, sums in metres */}
      <Panel h={190}>
        <Lbl x={195} y={470} size={14.5} weight={700} fill={ACC}>{L.chainLedger}</Lbl>
        {CHAIN.map((t, i) => {
          const on = phase(i);
          const y = 506 + i * 32;
          return (
            <g key={t.n}>
              <line x1={36} y1={y - 15} x2={354} y2={y - 15} stroke="var(--hairline)" strokeWidth={1} opacity={0.7} />
              {on ? (
                <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.35, ...EASE }}>
                  <Lbl x={36} y={y} size={14.5} anchor="start" fill="var(--ink-2)">{t.token}</Lbl>
                  <Lbl x={354} y={y} size={14.5} weight={700} anchor="end" fill={ACC}>{fmtPt(t.sum, L.lang, L.unitM)}</Lbl>
                </motion.g>
              ) : (
                <g opacity={0.28}>
                  <Lbl x={36} y={y} size={14.5} anchor="start" fill="var(--ink-3)">{t.token}</Lbl>
                  <Lbl x={354} y={y} size={14.5} anchor="end" fill="var(--ink-3)">{"( — , — )"}</Lbl>
                </g>
              )}
            </g>
          );
        })}
        <Lbl x={195} y={596} size={13.5} fill="var(--ink-3)">{L.chainYNote}</Lbl>
        {done ? (
          <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <Chip x={183} y={618} label={L.chainDone} color={GREEN} fontSize={13} h={24} />
            <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.25, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "310px 618px" }}>
              <Check x={310} y={618} size={15} color={GREEN} />
            </motion.g>
          </motion.g>
        ) : null}
      </Panel>
    </motion.g>
  );
}

/* ---------- step 4 — the workspace dome paints itself ---------- */

export function MStepWorkspace({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const fade = 0.15 + 0.65 * clamp01m(stepT * 1.3);
  const paint = Math.floor(clamp01m(stepT * 1.25) * (DOME.length - 1) + 0.0001);
  const domeD = DOME.map((p, i) => {
    const s = MVIEW.toScreen(p);
    return `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`;
  }).join(" ");
  const base = MVIEW.toScreen({ x: 0, y: 0 });
  const rimL = MVIEW.toScreen({ x: -REACH.outer, y: 0 });
  const rimR = MVIEW.toScreen({ x: REACH.outer, y: 0 });
  const apex = MVIEW.toScreen({ x: 0, y: REACH.outer });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* the dome envelope draws itself along the REAL reach samples … */}
      <motion.path
        d={domeD}
        fill="none" stroke="var(--ink-3)" strokeWidth={1.8} opacity={0.8}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.3, duration: 1.4, ease: "linear" }}
      />
      {/* the ground chord of the reach */}
      <line x1={rimL.x} y1={base.y} x2={rimR.x} y2={base.y} stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.9} />
      <g opacity={fade}>
        {/* … and the swaying tip paints the reach samples (stepT pure fn) */}
        {DOME.map((p, i) => {
          const s = MVIEW.toScreen(p);
          return <circle key={i} cx={s.x} cy={s.y} r={2.4} fill={ACC} opacity={i <= paint ? 0.6 : 0} />;
        })}
      </g>
      {/* the radius, in metres (the reach comes from reachAnnulus) —
         the label is authored ≥ 13.5 u, the DimLine's own 12 u label
         would render under the 12 px law at phone width */}
      <DimLine x1={base.x} y1={base.y + 56} x2={rimR.x} y2={base.y + 56} color={GREEN} />
      <MixedLbl x={(base.x + rimR.x) / 2} y={base.y + 44} size={13.5} fill={GREEN} text={`R = ${fmtM(REACH.outer, L.lang, L.unitM)}`} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={100} y={150} label={L.reachRing} color={GREEN} fontSize={13.5} h={26} />
      </motion.g>
      {stepT > 0.92 ? (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Aura x={apex.x} y={apex.y} r={36} color={GREEN} pulse={false} peak={0.55} />
          <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.25, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${apex.x + 36}px ${apex.y - 26}px` }}>
            <Check x={apex.x + 36} y={apex.y - 26} size={16} color={GREEN} />
          </motion.g>
        </motion.g>
      ) : null}
      <Panel h={130}>
        <DotRow y={478} label={L.insideReach} color={GREEN} />
        <DotRow y={510} label={L.beyond} color="var(--danger)" />
        <Row y={544} label="R" value={fmtM(REACH.outer, L.lang, L.unitM)} valueColor={GREEN} />
      </Panel>
    </motion.g>
  );
}

/* ---------- step 5 — why six joints: the pairs light on the phone stage ---------- */

function MPair({ x, y, label, color, on }: { x: number; y: number; label: string; color: string; on: boolean }) {
  if (!on) {
    return (
      <g opacity={0.22}>
        <Chip x={x} y={y} label={label} color={color} fontSize={13.5} h={30} w={54} />
      </g>
    );
  }
  return (
    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: [0.6, 1.15, 1] }} transition={{ duration: 0.4, times: [0, 0.55, 1], ease: "easeOut" }} style={{ transformOrigin: `${x}px ${y}px` }}>
      <Aura x={x} y={y} r={30} color={color} pulse={false} peak={0.4} />
      <Chip x={x} y={y} label={label} color={color} fontSize={13.5} h={30} w={54} />
    </motion.g>
  );
}

export function MStepWhy({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const u = clamp01m(stepT);
  const lit = u > 0.65 ? 3 : u > 0.45 ? 2 : u > 0.25 ? 1 : 0;
  const dof6 = 3 + lit;
  const pairs = [
    { t: "x", r: "R" },
    { t: "y", r: "P" },
    { t: "z", r: "Y" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* the three translation ⊕ rotation pairs, lit one by one */}
      {pairs.map((p, i) => {
        const y = 155 + i * 55;
        return (
          <g key={p.t}>
            <line x1={142} y1={y} x2={248} y2={y} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" opacity={0.7} />
            <MPair x={110} y={y} label={p.t} color={GREEN} on={lit > i} />
            <MPair x={280} y={y} label={p.r} color={VIOLET} on={lit > i} />
          </g>
        );
      })}
      <Panel h={190}>
        <Lbl x={36} y={474} size={14} anchor="start" fill="var(--ink-2)">{"DOF"}</Lbl>
        <motion.g key={dof6} initial={{ opacity: 0, scale: 1.4 }} animate={{ opacity: 1, scale: [1.4, 0.95, 1] }} transition={{ duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: "195px 516px" }}>
          <Lbl x={195} y={516} size={30} weight={800} fill={ACC}>{arDigits(`${dof6}`)}</Lbl>
        </motion.g>
        <Lbl x={195} y={552} size={14} fill="var(--ink-2)">{"3 → 6"}</Lbl>
        {u > 0.88 ? (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: [0, 1, 1], y: [12, -3, 0] }} transition={{ duration: 0.5, times: [0, 0.6, 1], ease: "easeOut" }}>
              <Chip x={175} y={596} label={L.verdict} color={GREEN} fontSize={13.5} h={26} />
            </motion.g>
            <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.3, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "318px 596px" }}>
              <Check x={318} y={596} size={16} color={GREEN} />
            </motion.g>
          </motion.g>
        ) : null}
      </Panel>
    </motion.g>
  );
}
