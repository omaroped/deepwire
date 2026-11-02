"use client";

/* ============================================================
   Rb-ik scene — MOBILE composition (D4l, 00:24 #7).
   At 390 the 960×540 stage shrank to ~340 px and every label
   fell under the 12 px law. This composition is authored AT
   the phone width (viewBox 390×680): nothing authored under
   16 u — the vt stage scale lands 16 u at ≈12.7 px @360 /
   ≈13.9 px @390 (the 17:25 fix lane). Every formula line is an
   LTR isolate (\u2066…\u2069) inside the rtl-detected label —
   the math reads LTR, the digits follow the locale, and the
   bidi detector's rtl rule is satisfied (the Q3.7 pattern).
   The stage on top (ring fitted to y 100..428), the
   step panel stacked UNDER it as part of the same SVG. Same kit, same solver, same drag interaction —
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
  Annulus, Arm2, Readout, TargetHandle, deg, fallbackPose, fmtM, num, plotPath,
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
  /* 09:3x recompose: the s2 view fits y 62..196 — the law strip below
     ends at 268, inside the ~275-u first-view fold (d18 scroller band) */
  const X0 = 16, X1 = 374, Y0 = 62, Y1 = 180;
  const sc = Math.min((X1 - X0) / (maxX - minX), (Y1 - Y0) / (maxY - minY));
  return {
    sc,
    ox: (X0 + X1) / 2 - ((minX + maxX) / 2) * sc,
    oy: (Y0 + Y1) / 2 + ((minY + maxY) / 2) * sc,
  };
}
/* the hint: split at «: »/« — » then a 42-char greedy wrap — at 16 u
   a line is ≈345 px; three lines end at 95.2, clear of the ring (100) */
const wrapLines = (s: string): string[] => {
  if (s.length <= 42) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 42 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text, lang }: { text: string; lang: "ar" | "en" }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 3);
  const ys = lines.length >= 3 ? [44, 65, 86] : lines.length === 2 ? [50, 71] : [58];
  return (
    <>
      {lines.map((ln, i) => (
        /* EN hints carrying the embedded ب term are rtl-detected but must
           READ ltr — the line rides an LTR isolate inside the rtl node
           (the detector's rtl rule stays satisfied; the words stop scrambling) */
        <Lbl key={i} x={195} y={ys[i]} size={16} fill="var(--ink-2)">
          {lang === "en" ? `\u2066${ln}\u2069` : ln}
        </Lbl>
      ))}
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
      <Hint text={L.s1Hint} lang={L.lang} />
      <Annulus breachOuter={false} breachInner={false} oy={OYM} sc={SM} ox={OXM} />
      <Arm2 pose={pose} color={ACC} oy={OYM} sc={SM} ox={OXM} />
      <TargetHandle tgt={tgt} setTgt={setTgt} color={AMBER} labels={L} oy={OYM} sc={SM} ox={OXM} vw={390} vh={680} />
      <Chip x={t.x} y={t.y - 42} label={L.target} color={AMBER} fontSize={16} h={28} />
      {!st.reachable ? <Cross x={t.x + 30} y={t.y - 26} size={16} color={DANGER} /> : null}
      <Panel h={190}>
        <Lbl x={36} y={472} size={16} weight={700} anchor="start" fill={VIOLET}>{L.theQuestion}</Lbl>
        <Readout x={36} y={500} label={L.tx} value={fmtM(tgt.x, L.lang, L.unitM)} color={AMBER} />
        <Readout x={36} y={526} label={L.ty} value={fmtM(tgt.y, L.lang, L.unitM)} color={AMBER} />
        <Readout x={36} y={552} label={L.dLabel} value={fmtM(st.d, L.lang, L.unitM)} />
        <Readout x={36} y={578} label={L.th1} value={st.reachable ? deg(pose.a1, L.lang) : "—"} color={st.reachable ? CYAN : DANGER} />
        <Readout x={36} y={604} label={L.th2} value={st.reachable ? deg(pose.rel2, L.lang) : "—"} color={st.reachable ? CYAN : DANGER} />
        <Lbl x={36} y={626} size={16} anchor="start" fill={st.reachable ? GREEN : DANGER}>
          {st.reachable ? L.solved : L.outOfReach}
        </Lbl>
      </Panel>
    </motion.g>
  );
}

/* ---------- s2 — the geometry (09:3x recompose, Director 09:18 order:
   the stacked law panel sat at svg y 446..636 — below the ~275-u
   first-view fold of the dw-stage-frame scroller (the d18 portrait
   pattern); the scene-owner debt is paid here: triangle + d mark +
   the three law lines author INSIDE y 0..272, nothing §5-critical
   left to scroll. Full substitutions stay in the narration.) ---------- */
export function MStepGeometry({ labels: L }: { labels: RbIkLabels }) {
  const st = solveIK2(BASE, GEO_TGT, ARM);
  const up = st.solutions.find((s) => s.branch === 1)!;
  const { elbow } = fk2Points(BASE, up, ARM);
  const v = mTriangleView(elbow, GEO_TGT);
  const b = { x: v.ox, y: v.oy };
  const t = { x: v.ox + GEO_TGT.x * v.sc, y: v.oy - GEO_TGT.y * v.sc };
  const rArc = 0.09 * v.sc;
  /* the three law lines, ONE 16-u row each, lighting up in sequence */
  const law = [
    `cos γ = (l1²+l2²−d²)/(2·l1·l2) = ${GEO.cosG.toFixed(2)}`,
    `γ = acos(${GEO.cosG.toFixed(2)}) = ${GEO.gam.toFixed(1)}°`,
    `θ2 = −(180° − γ) = ${(-GEO.th2).toFixed(1).replace("-", "−")}°`,
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={195} y={46} size={16} fill="var(--ink-2)">{L.s2HintShort}</Lbl>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
        <line x1={b.x} y1={b.y} x2={t.x} y2={t.y} stroke={AMBER} strokeWidth={1.8} strokeDasharray="6 6" />
        <DimLine x1={b.x} y1={b.y + 16} x2={t.x} y2={t.y + 16} color={AMBER} />
        <Lbl x={t.x + 6} y={b.y + 26} size={16} weight={700} anchor="start" fill={AMBER}>{`⁦d = ${fmtM(GEO.d, L.lang, L.unitM)}⁩`}</Lbl>
        <Lbl x={b.x - 12} y={b.y - 40} size={16} weight={700} anchor="end" fill={CYAN}>{`⁦l1 = ${fmtM(ARM.l1, L.lang, L.unitM)}⁩`}</Lbl>
        <Lbl x={t.x + 14} y={t.y - 30} size={16} weight={700} anchor="start" fill={GREEN}>{`⁦l2 = ${fmtM(ARM.l2, L.lang, L.unitM)}⁩`}</Lbl>
        <path d={`M ${b.x + rArc} ${b.y} A ${rArc} ${rArc} 0 0 0 ${b.x + rArc * Math.cos(up.a1)} ${b.y - rArc * Math.sin(up.a1)}`} fill="none" stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={b.x - 6} y={b.y + 26} size={16} anchor="end" fill={CYAN}>{`⁦θ1 = ${num(`${GEO.th1.toFixed(1)}°`, L.lang)}⁩`}</Lbl>
        <Arm2 pose={up} color={ACC} oy={v.oy} sc={v.sc} ox={v.ox} />
        <circle cx={t.x} cy={t.y} r={6} fill={AMBER} className="dw-glow-robotics" />
        <Check x={t.x + 30} y={t.y - 8} size={16} color={GREEN} />
      </motion.g>
      {law.map((line, i) => (
        <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.55, duration: 0.4 }}>
          <Lbl x={36} y={198 + i * 18} size={16} anchor="start" fill={i === 2 ? VIOLET : "var(--ink)"}>{`⁦${num(line, L.lang)}⁩`}</Lbl>
        </motion.g>
      ))}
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
      <Hint text={L.s3Hint} lang={L.lang} />
      <Arm2 pose={dn} color={CYAN} opacity={branch === -1 ? 1 : 0.22} ghost={branch !== -1} oy={OYM} sc={SM} ox={OXM} />
      <Arm2 pose={up} color={VIOLET} opacity={branch === 1 ? 1 : 0.22} ghost={branch !== 1} oy={OYM} sc={SM} ox={OXM} />
      <Aura x={t.x} y={t.y} r={26} color={AMBER} pulse={false} peak={0.75} />
      <circle cx={t.x} cy={t.y} r={6.5} fill={AMBER} className="dw-glow-robotics" />
      <Chip x={t.x} y={t.y - 40} label={L.target} color={AMBER} fontSize={16} h={28} />
      <Check x={t.x + 30} y={t.y - 22} size={16} color={GREEN} />
      <Panel h={190}>
        {/* w7 (A11Y lane): keyboard parity with the desktop scene —
            tabIndex + Enter/Space on the branch toggles (BitCell pattern). */}
        <g
          role="button"
          aria-label={L.elbowUp}
          aria-pressed={branch === 1}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setBranch(1);
            }
          }}
          style={{ cursor: "pointer" }}
          onClick={() => setBranch(1)}
        >
          <rect x={28} y={458} width={334} height={58} rx={10} fill="var(--card)" stroke={branch === 1 ? VIOLET : "var(--hairline)"} strokeWidth={branch === 1 ? 2.2 : 1.4} />
          <Lbl x={44} y={481} size={16} weight={700} anchor="start" fill={VIOLET}>{L.elbowUp}</Lbl>
          <Lbl x={44} y={502} size={16} anchor="start" fill="var(--ink-3)">{`\u2066θ1 = ${num(deg(up.a1, L.lang), L.lang)} · θ2 = ${num(deg(up.rel2, L.lang), L.lang)}\u2069`}</Lbl>
        </g>
        <g
          role="button"
          aria-label={L.elbowDown}
          aria-pressed={branch === -1}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setBranch(-1);
            }
          }}
          style={{ cursor: "pointer" }}
          onClick={() => setBranch(-1)}
        >
          <rect x={28} y={524} width={334} height={58} rx={10} fill="var(--card)" stroke={branch === -1 ? CYAN : "var(--hairline)"} strokeWidth={branch === -1 ? 2.2 : 1.4} />
          <Lbl x={44} y={547} size={16} weight={700} anchor="start" fill={CYAN}>{L.elbowDown}</Lbl>
          <Lbl x={44} y={568} size={16} anchor="start" fill="var(--ink-3)">{`\u2066θ1 = ${num(deg(dn.a1, L.lang), L.lang)} · θ2 = ${num(deg(dn.rel2, L.lang), L.lang)}\u2069`}</Lbl>
        </g>
        <Lbl x={28} y={588} size={16} anchor="start" fill="var(--ink-3)">{L.pickToggle}</Lbl>
        {wrapLines(L.solverRule).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={28} y={607 + i * 19} size={16} anchor="start" fill={VIOLET}>{ln}</Lbl>
        ))}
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
      <Hint text={L.s4Hint} lang={L.lang} />
      <Annulus breachOuter={out} breachInner={hole} oy={OYM} sc={SM} ox={OXM} />
      <Arm2 pose={fb} color={ACC} oy={OYM} sc={SM} ox={OXM} />
      {bad ? <DimLine x1={tp.x} y1={tp.y} x2={t.x} y2={t.y} color={DANGER} /> : null}
      <TargetHandle tgt={tgt} setTgt={setTgt} color={AMBER} labels={L} oy={OYM} sc={SM} ox={OXM} vw={390} vh={680} />
      {bad ? <Cross x={t.x} y={t.y - 28} size={16} color={DANGER} /> : <Check x={t.x} y={t.y - 28} size={16} color={GREEN} />}
      <Panel h={168}>
        <Lbl x={36} y={474} size={16} weight={700} anchor="start" fill={bad ? DANGER : GREEN}>
          {out ? L.outOfReach : hole ? L.inHole : L.solved}
        </Lbl>
        <Readout x={36} y={504} label={L.dLabel} value={fmtM(st.d, L.lang, L.unitM)} color={bad ? DANGER : GREEN} />
        <Readout x={36} y={530} label={L.maxReach} value={fmtM(st.outer, L.lang, L.unitM)} />
        <Readout x={36} y={556} label={L.minReach} value={fmtM(st.inner, L.lang, L.unitM)} />
        {/* the prose wraps at 42 and the math run rides its own isolate
            line — at 16 u the one-line form ran 512 px from x36 and
            clipped at the stage edge */}
        {[...wrapLines(L.innerNote).slice(0, 2),
          `\u2066|l2 − l1| = ${num("0.10", L.lang)} ${L.unitM}\u2069`].map((ln, j) => (
            <Lbl key={j} x={36} y={578 + j * 20} size={16} anchor="start" fill="var(--ink-3)">{ln}</Lbl>
          ))}
      </Panel>
    </motion.g>
  );
}

/* ---------- s5 — IK in motion (09:3x recompose, Director 09:18 order:
   the three live plots sat at svg y 460..630 — below the ~275-u
   first-view fold; ring + ب path now sit LEFT (sc 95), the three live
   plots RIGHT (x 222..374), all inside y 0..272. The world data
   (TRACK/TRACKED, 48 samples, real solveIK2 per frame) is unchanged.) ---------- */
export function MStepMotion({ labels: L, stepT }: { labels: RbIkLabels; stepT: number }) {
  const idx = Math.max(0, Math.min(N - 1, Math.floor(stepT * N)));
  const cur = TRACKED[idx];
  const w = TRACK[idx];
  const S5M = { sc: 95, ox: 108, oy: 178 };
  const w2s5 = (p: WorldPt) => ({ x: S5M.ox + p.x * S5M.sc, y: S5M.oy - p.y * S5M.sc });
  const t = w2s5(w);
  const boxes = [
    { x: 222, y: 82, w: 152, h: 32 },
    { x: 222, y: 134, w: 152, h: 32 },
    { x: 222, y: 186, w: 152, h: 32 },
  ];
  const plots = [
    { vals: TRACKED.map((p) => p.th1), title: L.th1Plot, color: CYAN },
    { vals: TRACKED.map((p) => p.th2), title: L.th2Plot, color: VIOLET },
    { vals: TRACKED.map((p) => p.d), title: L.dPlot, color: AMBER },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={195} y={46} size={16} fill="var(--ink-2)">{L.s5HintShort}</Lbl>
      <Annulus breachOuter={false} breachInner={false} oy={S5M.oy} sc={S5M.sc} ox={S5M.ox} />
      {(() => {
        const wp = (p: WorldPt) => { const q = w2s5(p); return `${q.x.toFixed(1)} ${q.y.toFixed(1)}`; };
        const dPath = `M ${wp(P0)} C ${wp(P1)} ${wp(P2)} ${wp(P3)} C ${wp(P4)} ${wp(P5)} ${wp(P6)}`;
        return (
          <g>
            <path d={dPath} fill="none" stroke="var(--hairline)" strokeWidth={12} strokeLinecap="round" opacity={0.5} />
            <path d={dPath} fill="none" stroke={CYAN} strokeWidth={2} strokeDasharray="5 6" opacity={0.8} />
          </g>
        );
      })()}
      <Lbl x={51} y={196} size={16} fill={CYAN}>{L.lang === "en" ? `⁦${L.pathLabel}⁩` : L.pathLabel}</Lbl>
      <Arm2 pose={cur.pose} color={ACC} oy={S5M.oy} sc={S5M.sc} ox={S5M.ox} />
      <circle cx={t.x} cy={t.y} r={6} fill={AMBER} className="dw-glow-robotics" />
      <Chip x={t.x} y={t.y - 36} label={L.target} color={AMBER} fontSize={16} h={28} />
      {plots.map((p, i) => {
        const bx = boxes[i];
        const lo = Math.min(0, ...p.vals);
        const hi = Math.max(0, ...p.vals);
        const span = hi - lo || 1;
        const yOf = (v: number) => bx.y + 6 + bx.h - 12 - ((v - lo) / span) * (bx.h - 16);
        const dot = { x: bx.x + 8 + (idx / (N - 1)) * (bx.w - 16), y: yOf(p.vals[idx]) };
        const y0 = yOf(0);
        return (
          <g key={i}>
            {/* D4j2: unit in the title lane, never inside the box */}
            <Lbl x={bx.x + 2} y={bx.y - 9} size={16} anchor="start" fill={p.color}>{p.title}</Lbl>
            <rect x={bx.x} y={bx.y} width={bx.w} height={bx.h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
            <path d={plotPath(p.vals, { x: bx.x + 8, y: bx.y + 6, w: bx.w - 16, h: bx.h - 16 })} fill="none" stroke={p.color} strokeWidth={2} opacity={0.9} />
            <line x1={bx.x + 8} y1={y0} x2={bx.x + bx.w - 8} y2={y0} stroke={INK3} strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
            <circle cx={dot.x} cy={dot.y} r={3.4} fill={p.color} />
          </g>
        );
      })}
    </motion.g>
  );
}
