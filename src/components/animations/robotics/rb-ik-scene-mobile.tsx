"use client";

/* ============================================================
   Rb-ik scene — MOBILE composition (D4l, 00:24 #7).
   At 390 the 960×540 stage shrank to ~340 px and every label
   fell under the 12 px law. This composition is authored AT
   the phone width (viewBox 390×680, rendered ≈ 358 px → 0.918
   scale): the stage on top (ring fitted to y 100..428), the
   step panel stacked UNDER it as part of the same SVG, all
   body text 13 u (≈ 11.9–12.9 px rendered) and titles 18 u
   (≈ 16.5 px). Same kit, same solver, same drag interaction —
   only the layout is phone-shaped (the specimen's 390
   precedent: small viewBoxes at ≈ 1:1).
   One importer: rb-ik-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross, DimLine, Aura } from "../shared";
import type { RbIkLabels } from "./rb-ik-scene-labels";
import { fk2Points, solveIK2, type IkBranch, type IkSolution, type WorldPt } from "./rb-kit";
import {
  ACC, AMBER, CYAN, DANGER, GREEN, INK3, VIOLET,
  ARM, BASE, GEO, GEO_TGT, N, TRACK, TRACKED, P0, P1, P2, P3, P4, P5, P6,
  Annulus, Arm2, Ltr, Readout, TargetHandle, deg, fallbackPose, fmtM, num, outwardNormal, plotPath,
} from "./rb-ik-scene-parts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

type Pose = IkSolution;

/* ---------- the mobile maps ---------- */
/* the ring stage: y 100..428, centred at x 195 — ring half-extent 0.9·165 ≈ 149 */
const SM = 165;
const OXM = 195;
const OYM = 264;
const w2sm = (w: WorldPt) => ({ x: OXM + w.x * SM, y: OYM - w.y * SM });

/* s2's own triangle view, fitted to the mobile stage area */
function mTriangleView(elbow: WorldPt, tgt: WorldPt) {
  const M = { l: 0.1, r: 0.1, t: 0.12, b: 0.18 };
  const xs = [BASE.x, elbow.x, tgt.x];
  const ys = [BASE.y, elbow.y, tgt.y];
  const minX = Math.min(...xs) - M.l, maxX = Math.max(...xs) + M.r;
  const minY = Math.min(...ys) - M.b, maxY = Math.max(...ys) + M.t;
  const X0 = 16, X1 = 374, Y0 = 100, Y1 = 428;
  const sc = Math.min((X1 - X0) / (maxX - minX), (Y1 - Y0) / (maxY - minY));
  return {
    sc,
    ox: (X0 + X1) / 2 - ((minX + maxX) / 2) * sc,
    oy: (Y0 + Y1) / 2 + ((minY + maxY) / 2) * sc,
  };
}
/* the s2 label anchors: midpoints of the two links pushed out along their
   normals (the same law as the desktop step) */
function mLabelPoints(elbow: WorldPt, tgt: WorldPt, sc: number, ox: number, oy: number) {
  const n1 = outwardNormal(BASE, elbow, tgt);
  const n2 = outwardNormal(elbow, tgt, BASE);
  const p = (w: WorldPt) => ({ x: ox + w.x * sc, y: oy - w.y * sc });
  return {
    l1: p({ x: (BASE.x + elbow.x) / 2 + n1.x * 0.075, y: (BASE.y + elbow.y) / 2 + n1.y * 0.075 }),
    l2: p({ x: (elbow.x + tgt.x) / 2 + n2.x * 0.075, y: (elbow.y + tgt.y) / 2 + n2.y * 0.075 }),
  };
}

/* the hint: split at «: » or « — » into two 13 u lines (Law 2 at 390) */
function Hint({ text }: { text: string }) {
  const m = text.match(/: | — /);
  if (!m || m.index === undefined) return <Lbl x={195} y={58} size={13} fill="var(--ink-2)">{text}</Lbl>;
  return (
    <>
      <Lbl x={195} y={52} size={13} fill="var(--ink-2)">{text.slice(0, m.index)}</Lbl>
      <Lbl x={195} y={72} size={13} fill="var(--ink-2)">{text.slice(m.index + m[0].length)}</Lbl>
    </>
  );
}

/* the stacked panel card: y 446..636 — always clear of the DWG block (642) */
function Panel({ children, h = 190 }: { children: React.ReactNode; h?: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={h} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* ---------- s1 — the problem ---------- */
export function MStepProblem({ labels: L }: { labels: RbIkLabels }) {
  const [tgt, setTgt] = useState<WorldPt>({ x: 0.38, y: 0.28 });
  const st = solveIK2(BASE, tgt, ARM);
  const up = st.solutions.find((s) => s.branch === 1);
  const pose: Pose = st.reachable ? (up ?? st.stretched) : fallbackPose(st);
  const t = w2sm(tgt);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      <Annulus breachOuter={false} breachInner={false} oy={OYM} sc={SM} ox={OXM} />
      <Arm2 pose={pose} color={ACC} oy={OYM} sc={SM} ox={OXM} />
      <TargetHandle tgt={tgt} setTgt={setTgt} color={AMBER} labels={L} oy={OYM} sc={SM} ox={OXM} vw={390} vh={680} />
      <Chip x={t.x} y={t.y - 42} label={L.target} color={AMBER} fontSize={12.5} h={26} />
      {!st.reachable ? <Cross x={t.x + 30} y={t.y - 26} size={15} color={DANGER} /> : null}
      <Panel h={190}>
        <Lbl x={36} y={472} size={13.5} weight={700} anchor="start" fill={VIOLET}>{L.theQuestion}</Lbl>
        <Readout x={36} y={500} label={L.tx} value={fmtM(tgt.x, L.lang, L.unitM)} color={AMBER} />
        <Readout x={36} y={526} label={L.ty} value={fmtM(tgt.y, L.lang, L.unitM)} color={AMBER} />
        <Readout x={36} y={552} label={L.dLabel} value={fmtM(st.d, L.lang, L.unitM)} />
        <Readout x={36} y={578} label={L.th1} value={st.reachable ? deg(pose.a1, L.lang) : "—"} color={st.reachable ? CYAN : DANGER} />
        <Readout x={36} y={604} label={L.th2} value={st.reachable ? deg(pose.rel2, L.lang) : "—"} color={st.reachable ? CYAN : DANGER} />
        <Lbl x={36} y={628} size={12.5} anchor="start" fill={st.reachable ? GREEN : DANGER}>
          {st.reachable ? L.solved : L.outOfReach}
        </Lbl>
      </Panel>
    </motion.g>
  );
}

/* ---------- s2 — the geometry ---------- */
export function MStepGeometry({ labels: L }: { labels: RbIkLabels }) {
  const st = solveIK2(BASE, GEO_TGT, ARM);
  const up = st.solutions.find((s) => s.branch === 1)!;
  const { elbow } = fk2Points(BASE, up, ARM);
  const v = mTriangleView(elbow, GEO_TGT);
  const lbl = mLabelPoints(elbow, GEO_TGT, v.sc, v.ox, v.oy);
  const b = { x: v.ox, y: v.oy };
  const e = { x: v.ox + elbow.x * v.sc, y: v.oy - elbow.y * v.sc };
  const t = { x: v.ox + GEO_TGT.x * v.sc, y: v.oy - GEO_TGT.y * v.sc };
  const rArc = 0.09 * v.sc;
  const law = [
    `cos γ = (${ARM.l1}² + ${ARM.l2}² − ${GEO.d.toFixed(2)}²) / (2·${ARM.l1}·${ARM.l2}) = ${GEO.cosG.toFixed(2)}`,
    `γ = acos(${GEO.cosG.toFixed(2)}) = ${GEO.gam.toFixed(1)}°`,
    `θ2 = −(180° − γ) = ${(-GEO.th2).toFixed(1)}° (${L.branchNote})`,
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
        <line x1={b.x} y1={b.y} x2={t.x} y2={t.y} stroke={AMBER} strokeWidth={1.8} strokeDasharray="6 6" />
        <DimLine x1={b.x} y1={b.y + 16} x2={t.x} y2={t.y + 16} color={AMBER} />
        <Lbl x={(b.x + t.x) / 2} y={b.y + 34} size={12.5} weight={700} fill={AMBER}><Ltr>{`d = ${fmtM(GEO.d, L.lang, L.unitM)}`}</Ltr></Lbl>
        <Lbl x={lbl.l1.x} y={lbl.l1.y} size={12.5} weight={700} fill={CYAN}><Ltr>{`l1 = ${fmtM(ARM.l1, L.lang, L.unitM)}`}</Ltr></Lbl>
        <Lbl x={lbl.l2.x} y={lbl.l2.y} size={12.5} weight={700} fill={GREEN}><Ltr>{`l2 = ${fmtM(ARM.l2, L.lang, L.unitM)}`}</Ltr></Lbl>
        <path d={`M ${b.x + rArc} ${b.y} A ${rArc} ${rArc} 0 0 0 ${b.x + rArc * Math.cos(up.a1)} ${b.y - rArc * Math.sin(up.a1)}`} fill="none" stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={b.x + (rArc + 26) * Math.cos(up.a1 / 2)} y={b.y - (rArc + 26) * Math.sin(up.a1 / 2)} size={12} fill={CYAN}><Ltr>{`θ1 = ${num(`${GEO.th1.toFixed(1)}°`, L.lang)}`}</Ltr></Lbl>
        <Arm2 pose={up} color={ACC} oy={v.oy} sc={v.sc} ox={v.ox} />
        <circle cx={t.x} cy={t.y} r={6} fill={AMBER} className="dw-glow-robotics" />
        <Check x={t.x + 30} y={t.y - 8} size={15} color={GREEN} />
      </motion.g>
      <Panel h={190}>
        <Lbl x={36} y={472} size={13.5} weight={700} anchor="start" fill={VIOLET}>{L.lawTitle}</Lbl>
        {law.map((line, i) => (
          <g key={i}>
            <rect x={28} y={488 + i * 46} width={334} height={38} rx={8} fill={i === 2 ? VIOLET : "var(--panel)"} opacity={i === 2 ? 0.14 : 0.6} />
            <Lbl x={40} y={511 + i * 46} size={12} anchor="start" fill={i === 2 ? VIOLET : "var(--ink)"}><Ltr>{line}</Ltr></Lbl>
          </g>
        ))}
      </Panel>
    </motion.g>
  );
}

/* ---------- s3 — two solutions ---------- */
export function MStepTwo({ labels: L }: { labels: RbIkLabels }) {
  const [branch, setBranch] = useState<IkBranch>(1);
  const TGT: WorldPt = { x: 0.36, y: 0.22 };
  const st = solveIK2(BASE, TGT, ARM);
  const up = st.solutions.find((s) => s.branch === 1)!;
  const dn = st.solutions.find((s) => s.branch === -1)!;
  const t = w2sm(TGT);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      <Arm2 pose={dn} color={CYAN} opacity={branch === -1 ? 1 : 0.22} ghost={branch !== -1} oy={OYM} sc={SM} ox={OXM} />
      <Arm2 pose={up} color={VIOLET} opacity={branch === 1 ? 1 : 0.22} ghost={branch !== 1} oy={OYM} sc={SM} ox={OXM} />
      <Aura x={t.x} y={t.y} r={26} color={AMBER} pulse={false} peak={0.75} />
      <circle cx={t.x} cy={t.y} r={6.5} fill={AMBER} className="dw-glow-robotics" />
      <Chip x={t.x} y={t.y - 40} label={L.target} color={AMBER} fontSize={12.5} h={24} />
      <Check x={t.x + 30} y={t.y - 22} size={14} color={GREEN} />
      <Panel h={190}>
        <g role="button" aria-label={L.elbowUp} style={{ cursor: "pointer" }} onClick={() => setBranch(1)}>
          <rect x={28} y={458} width={334} height={58} rx={10} fill="var(--card)" stroke={branch === 1 ? VIOLET : "var(--hairline)"} strokeWidth={branch === 1 ? 2.2 : 1.4} />
          <Lbl x={44} y={481} size={13} weight={700} anchor="start" fill={VIOLET}>{L.elbowUp}</Lbl>
          <Lbl x={44} y={502} size={12} anchor="start" fill="var(--ink-3)"><Ltr>{`θ1 = ${num(deg(up.a1, L.lang), L.lang)} · θ2 = ${num(deg(up.rel2, L.lang), L.lang)}`}</Ltr></Lbl>
        </g>
        <g role="button" aria-label={L.elbowDown} style={{ cursor: "pointer" }} onClick={() => setBranch(-1)}>
          <rect x={28} y={524} width={334} height={58} rx={10} fill="var(--card)" stroke={branch === -1 ? CYAN : "var(--hairline)"} strokeWidth={branch === -1 ? 2.2 : 1.4} />
          <Lbl x={44} y={547} size={13} weight={700} anchor="start" fill={CYAN}>{L.elbowDown}</Lbl>
          <Lbl x={44} y={568} size={12} anchor="start" fill="var(--ink-3)"><Ltr>{`θ1 = ${num(deg(dn.a1, L.lang), L.lang)} · θ2 = ${num(deg(dn.rel2, L.lang), L.lang)}`}</Ltr></Lbl>
        </g>
        <Lbl x={28} y={606} size={12} anchor="start" fill="var(--ink-3)">{L.pickToggle}</Lbl>
        <Lbl x={28} y={626} size={12} anchor="start" fill={VIOLET}>{L.solverRule}</Lbl>
      </Panel>
    </motion.g>
  );
}

/* ---------- s4 — unreachable ---------- */
export function MStepUnreachable({ labels: L }: { labels: RbIkLabels }) {
  const [tgt, setTgt] = useState<WorldPt>({ x: 1.02, y: 0.3 });
  const st = solveIK2(BASE, tgt, ARM);
  const out = st.reason === "outer";
  const hole = st.reason === "inner";
  const bad = out || hole;
  const t = w2sm(tgt);
  const fb = bad ? fallbackPose(st) : st.solutions[1];
  const tip = fk2Points(BASE, fb, ARM).tip;
  const tp = w2sm(tip);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      <Annulus breachOuter={out} breachInner={hole} oy={OYM} sc={SM} ox={OXM} />
      <Arm2 pose={fb} color={ACC} oy={OYM} sc={SM} ox={OXM} />
      {bad ? <DimLine x1={tp.x} y1={tp.y} x2={t.x} y2={t.y} color={DANGER} /> : null}
      <TargetHandle tgt={tgt} setTgt={setTgt} color={AMBER} labels={L} oy={OYM} sc={SM} ox={OXM} vw={390} vh={680} />
      {bad ? <Cross x={t.x} y={t.y - 28} size={16} color={DANGER} /> : <Check x={t.x} y={t.y - 28} size={15} color={GREEN} />}
      <Panel h={168}>
        <Lbl x={36} y={474} size={13.5} weight={700} anchor="start" fill={bad ? DANGER : GREEN}>
          {out ? L.outOfReach : hole ? L.inHole : L.solved}
        </Lbl>
        <Readout x={36} y={504} label={L.dLabel} value={fmtM(st.d, L.lang, L.unitM)} color={bad ? DANGER : GREEN} />
        <Readout x={36} y={530} label={L.maxReach} value={fmtM(st.outer, L.lang, L.unitM)} />
        <Readout x={36} y={556} label={L.minReach} value={fmtM(st.inner, L.lang, L.unitM)} />
        <Lbl x={36} y={590} size={12} anchor="start" fill="var(--ink-3)">
          {L.innerNote} <Ltr>{`|l2 − l1| = ${num("0.10", L.lang)} ${L.unitM}`}</Ltr>
        </Lbl>
      </Panel>
    </motion.g>
  );
}

/* ---------- s5 — IK in motion ---------- */
export function MStepMotion({ labels: L, stepT }: { labels: RbIkLabels; stepT: number }) {
  const idx = Math.max(0, Math.min(N - 1, Math.floor(stepT * N)));
  const cur = TRACKED[idx];
  const w = TRACK[idx];
  const t = w2sm(w);
  const boxes = [
    { x: 16, y: 460, w: 112, h: 170 },
    { x: 139, y: 460, w: 112, h: 170 },
    { x: 262, y: 460, w: 112, h: 170 },
  ];
  const plots = [
    { vals: TRACKED.map((p) => p.th1), label: L.th1, unit: L.unitDeg, color: CYAN },
    { vals: TRACKED.map((p) => p.th2), label: L.th2, unit: L.unitDeg, color: VIOLET },
    { vals: TRACKED.map((p) => p.d), label: L.dLabel, unit: L.unitM, color: AMBER },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      <Annulus breachOuter={false} breachInner={false} oy={OYM} sc={SM} ox={OXM} />
      {(() => {
        const wp = (w: WorldPt) => { const q = w2sm(w); return `${q.x.toFixed(1)} ${q.y.toFixed(1)}`; };
        const dPath = `M ${wp(P0)} C ${wp(P1)} ${wp(P2)} ${wp(P3)} C ${wp(P4)} ${wp(P5)} ${wp(P6)}`;
        return (
          <g>
            <path d={dPath} fill="none" stroke="var(--hairline)" strokeWidth={12} strokeLinecap="round" opacity={0.5} />
            <path d={dPath} fill="none" stroke={CYAN} strokeWidth={2} strokeDasharray="5 6" opacity={0.8} />
          </g>
        );
      })()}
      {(() => { const q = w2sm(P0); return <Lbl x={q.x + 4} y={q.y + 30} size={12.5} fill={CYAN}>{L.pathLabel}</Lbl>; })()}
      <Arm2 pose={cur.pose} color={ACC} oy={OYM} sc={SM} ox={OXM} />
      <circle cx={t.x} cy={t.y} r={6} fill={AMBER} className="dw-glow-robotics" />
      <Chip x={t.x} y={t.y - 36} label={L.target} color={AMBER} fontSize={12} h={22} />
      {plots.map((p, i) => {
        const bx = boxes[i];
        const lo = Math.min(0, ...p.vals);
        const hi = Math.max(0, ...p.vals);
        const span = hi - lo || 1;
        const yOf = (v: number) => bx.y + 8 + bx.h - 22 - ((v - lo) / span) * (bx.h - 30);
        const dot = { x: bx.x + 10 + (idx / (N - 1)) * (bx.w - 20), y: yOf(p.vals[idx]) };
        const y0 = yOf(0);
        return (
          <g key={i}>
            <Lbl x={bx.x + 2} y={bx.y - 9} size={12.5} anchor="start" fill={p.color}>{p.label}</Lbl>
            <rect x={bx.x} y={bx.y} width={bx.w} height={bx.h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
            <path d={plotPath(p.vals, { x: bx.x + 10, y: bx.y + 8, w: bx.w - 20, h: bx.h - 30 })} fill="none" stroke={p.color} strokeWidth={2} opacity={0.9} />
            <line x1={bx.x + 10} y1={y0} x2={bx.x + bx.w - 10} y2={y0} stroke={INK3} strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
            <Lbl x={bx.x + bx.w - 8} y={bx.y + 16} size={11.5} anchor="end" fill="var(--ink-3)">{p.unit}</Lbl>
            <circle cx={dot.x} cy={dot.y} r={3.4} fill={p.color} />
          </g>
        );
      })}
    </motion.g>
  );
}
