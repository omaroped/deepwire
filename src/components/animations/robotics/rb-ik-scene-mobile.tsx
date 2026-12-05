"use client";

/* ============================================================
   Rb-ik scene — MOBILE composition (FL65-RBFIT phone-fit redo,
   the born-RED rb-ik-phone-fit law 33f81b9a paid here). The old
   390×680 portrait svg rendered ~592.8/540.5 css tall inside the
   ~240/184 px bounded .dw-stage-frame window (svgOver 352.8/356.5,
   the FL63/FL65 census's 353–357 class) — the whole stage clipped
   the first view on every phone surface, 20/20 law rows RED.

   REBUILT on the ACCEPTED rb-ai/rb-planning phone pattern
   (12ee4fd9 / 84dff843 family), at the specimen's 390 ≈ 1:1 scale:

   - the stage svg owns the first-view band at viewBox 390×228.
     228 is the BOTH-BANDS height: the svg renders ≈ 340 px wide
     at 390×844 (band 240 px) and ≈ 310 px wide at 360×740
     (band 184 px), so the authored height must satisfy
     340·h/390 ≤ 240 ∧ 310·h/390 ≤ 184 → h ≤ 231.5 — 228 fits
     both with headroom (svg ≈ 198.8 px @390 / 181.5 px @360,
     clip 0; the plan's 272 fit @390 only);
   - authored in-svg text stays 16 u → ≈ 13.9 px @390 / 12.7 px
     @360 — never a text shrink (the 12 px floor kept);
   - s1/s3/s4 readouts and the branch toggles move OUT of the svg
     into the shared MPanel HTML card (rb-mobile-stage), which
     PORTALS to the end of the overlay's narration card — outside
     the bounded window (the cap-occlusion docking); the branch
     toggles become native <button>s (44 px targets, aria-pressed,
     native keyboard — the a11y source law's rule 1 satisfied
     natively);
   - the step hints ride MHint in the panel; the DWG tag moves to
     the panel head (ICapHead — the accepted ACapHead pattern;
     the BlueprintFrame plate no longer rides the short band);
   - s2 keeps its triangle + the three law lines IN-SVG (the
     sequenced-lighting teaching beat), refitted to y 24..158;
   - s5 keeps the accepted 09:3x shape (ring LEFT, three live
     plots RIGHT), scaled to the 228 band.

   Same kit, same solver, same drag interaction — only the layout
   is phone-shaped. One importer: rb-ik-scene.tsx
   (useNarrowViewport(640)).
   ============================================================ */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross, DimLine, Aura } from "../shared";
import type { RbIkLabels } from "./rb-ik-scene-labels";
import { fk2Points, solveIK2, type IkBranch, type IkSolution, type WorldPt } from "./rb-kit";
import {
  ACC, AMBER, CYAN, DANGER, GREEN, VIOLET,
  ARM, BASE, GEO, GEO_TGT, N, TRACK, TRACKED, P0, P1, P2, P3, P4, P5, P6,
  Annulus, Arm2, TargetHandle, deg, fallbackPose, fmtM, num, plotPath,
} from "./rb-ik-scene-parts";
import { MPanel, MHint, MRow, MPill } from "./rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

type Pose = IkSolution;

/* ---------- the mobile maps ---------- */
/* the ring stage, CENTRED: base (195,122), sc 84 — the annulus spans
   y 46.4..197.6 / x 119.4..270.6, clear of the 228 bottom edge (s5 keeps
   its own accepted left map below: ring LEFT, plots RIGHT) */
const SM = 84;
const OXM = 195;
const OYM = 122;
const w2sm = (w: WorldPt) => ({ x: OXM + w.x * SM, y: OYM - w.y * SM });

/* s2's own triangle view, fitted to the mobile stage area (the 09:3x
   accepted fit, raised band: triangle y 24..158, law lines below) */
function mTriangleView(elbow: WorldPt, tgt: WorldPt) {
  const M = { l: 0.1, r: 0.1, t: 0.12, b: 0.18 };
  const xs = [BASE.x, elbow.x, tgt.x];
  const ys = [BASE.y, elbow.y, tgt.y];
  const minX = Math.min(...xs) - M.l, maxX = Math.max(...xs) + M.r;
  const minY = Math.min(...ys) - M.b, maxY = Math.max(...ys) + M.t;
  const X0 = 16, X1 = 374, Y0 = 24, Y1 = 158;
  const sc = Math.min((X1 - X0) / (maxX - minX), (Y1 - Y0) / (maxY - minY));
  return {
    sc,
    ox: (X0 + X1) / 2 - ((minX + maxX) / 2) * sc,
    oy: (Y0 + Y1) / 2 + ((minY + maxY) / 2) * sc,
  };
}

/* ---------- the mobile stage wrapper (one svg, 390×228) ---------- */

/** the stage svg OWNS the first-view band (rb-ik-phone-fit): a bare
 *  390×228 svg — the StageBg look of the accepted MStage siblings,
 *  authored at the phone width so 16 u stays ≥ 12 px rendered. */
function IkStage({ ariaLabel, children }: { ariaLabel: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 390 228" className="block h-auto w-full" role="group" aria-label={ariaLabel} style={{ display: "block", width: "100%", height: "auto", direction: "ltr" }}>
      <rect x={0} y={0} width={390} height={228} fill="var(--panel)" />
      <rect x={1.5} y={1.5} width={387} height={225} fill="none" stroke="var(--hairline)" strokeWidth={1.5} />
      {children}
    </svg>
  );
}

/** phone chrome for the rb-ik scene: the title is sr-only (the panel
 *  head carries it visually) — the accepted RbAiMobileScene shape. */
export function RbIkMobileScene({ labels: L, children }: { labels: RbIkLabels; children: React.ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}

/** the teaching panel's head row: title + DWG tag (15/12 px) — the
 *  chrome the short band no longer carries (the ACapHead pattern). */
export function ICapHead({ labels: L }: { labels: RbIkLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{L.title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-08 · INVERSE KIN</span>
    </div>
  );
}

/* a muted footer line in the panel (12.5 px, the accepted MNote shape) */
function INote({ children }: { children: React.ReactNode }) {
  return <p dir="auto" className="mt-1 text-[12.5px] leading-relaxed text-[var(--ink-3)]">{children}</p>;
}

/* ---------- s1 — the problem ---------- */
export function MStepProblem({ labels: L }: { labels: RbIkLabels }) {
  const [tgt, setTgt] = useState<WorldPt>({ x: 0.38, y: 0.28 });
  const st = solveIK2(BASE, tgt, ARM);
  const up = st.solutions.find((s) => s.branch === 1);
  const pose: Pose = st.reachable ? (up ?? st.stretched) : fallbackPose(st);
  const t = w2sm(tgt);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <IkStage ariaLabel={L.title}>
        <Annulus breachOuter={false} breachInner={false} oy={OYM} sc={SM} ox={OXM} />
        <Arm2 pose={pose} color={ACC} oy={OYM} sc={SM} ox={OXM} />
        <TargetHandle tgt={tgt} setTgt={setTgt} color={AMBER} labels={L} oy={OYM} sc={SM} ox={OXM} vw={390} vh={228} labelClamp={222} labelDy={46} clampXMax={1.12} />
        <Chip x={t.x} y={Math.max(16, t.y - 42)} label={L.target} color={AMBER} fontSize={16} h={28} />
        {!st.reachable ? <Cross x={t.x + 30} y={Math.max(14, t.y - 26)} size={16} color={DANGER} /> : null}
      </IkStage>
      <MPanel>
        <ICapHead labels={L} />
        <MHint text={L.s1Hint} />
        <MRow label={L.tx} value={fmtM(tgt.x, L.lang, L.unitM)} color={AMBER} />
        <MRow label={L.ty} value={fmtM(tgt.y, L.lang, L.unitM)} color={AMBER} />
        <MRow label={L.dLabel} value={fmtM(st.d, L.lang, L.unitM)} />
        <MRow label={L.th1} value={st.reachable ? deg(pose.a1, L.lang) : "—"} color={st.reachable ? CYAN : DANGER} />
        <MRow label={L.th2} value={st.reachable ? deg(pose.rel2, L.lang) : "—"} color={st.reachable ? CYAN : DANGER} />
        <p dir="auto" className="mt-2 text-[13px] font-bold" style={{ color: st.reachable ? GREEN : DANGER }}>
          {st.reachable ? L.solved : L.outOfReach}
        </p>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s2 — the geometry (the 09:3x recompose kept IN-SVG:
   triangle + d mark + the three law lines are the sequenced-lighting
   teaching beat — refitted to y 24..158 with the law strip below;
   full substitutions stay in the narration) ---------- */
export function MStepGeometry({ labels: L }: { labels: RbIkLabels }) {
  const st = solveIK2(BASE, GEO_TGT, ARM);
  const up = st.solutions.find((s) => s.branch === 1)!;
  const { elbow } = fk2Points(BASE, up, ARM);
  const v = mTriangleView(elbow, GEO_TGT);
  const b = { x: v.ox, y: v.oy };
  const t = { x: v.ox + GEO_TGT.x * v.sc, y: v.oy - GEO_TGT.y * v.sc };
  const rArc = 0.09 * v.sc;
  /* the three law lines, ONE 16-u row each at 22 u pitch (the 16-u
   glyph boxes need > 18 u pitch — the label-crossing law), lighting up
   in sequence */
  const law = [
    `cos γ = (l1²+l2²−d²)/(2·l1·l2) = ${GEO.cosG.toFixed(2)}`,
    `γ = acos(${GEO.cosG.toFixed(2)}) = ${GEO.gam.toFixed(1)}°`,
    `θ2 = −(180° − γ) = ${(-GEO.th2).toFixed(1).replace("-", "−")}°`,
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <IkStage ariaLabel={L.title}>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
          <line x1={b.x} y1={b.y} x2={t.x} y2={t.y} stroke={AMBER} strokeWidth={1.8} strokeDasharray="6 6" />
          <DimLine x1={b.x} y1={b.y + 16} x2={t.x} y2={t.y + 16} color={AMBER} />
          <Lbl x={t.x + 6} y={b.y + 26} size={16} weight={700} anchor="start" fill={AMBER}>{`\u2066d = ${fmtM(GEO.d, L.lang, L.unitM)}\u2069`}</Lbl>
          <Lbl x={b.x - 12} y={b.y - 40} size={16} weight={700} anchor="end" fill={CYAN}>{`\u2066l1 = ${fmtM(ARM.l1, L.lang, L.unitM)}\u2069`}</Lbl>
          <Lbl x={t.x + 14} y={t.y - 30} size={16} weight={700} anchor="start" fill={GREEN}>{`\u2066l2 = ${fmtM(ARM.l2, L.lang, L.unitM)}\u2069`}</Lbl>
          <path d={`M ${b.x + rArc} ${b.y} A ${rArc} ${rArc} 0 0 0 ${b.x + rArc * Math.cos(up.a1)} ${b.y - rArc * Math.sin(up.a1)}`} fill="none" stroke={CYAN} strokeWidth={1.8} />
          <Lbl x={b.x - 6} y={b.y + 26} size={16} anchor="end" fill={CYAN}>{`\u2066θ1 = ${num(`${GEO.th1.toFixed(1)}°`, L.lang)}\u2069`}</Lbl>
          <Arm2 pose={up} color={ACC} oy={v.oy} sc={v.sc} ox={v.ox} />
          <circle cx={t.x} cy={t.y} r={6} fill={AMBER} className="dw-glow-robotics" />
          <Check x={t.x + 30} y={t.y - 8} size={16} color={GREEN} />
        </motion.g>
        {law.map((line, i) => (
          <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.55, duration: 0.4 }}>
            <Lbl x={36} y={174 + i * 22} size={16} anchor="start" fill={i === 2 ? VIOLET : "var(--ink)"}>{`\u2066${num(line, L.lang)}\u2069`}</Lbl>
          </motion.g>
        ))}
      </IkStage>
      <MPanel>
        <ICapHead labels={L} />
        <MHint text={L.s2Hint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- s3 — two solutions (the toggles move to the panel as
   native <button>s — 44 px targets, aria-pressed, native keyboard) ---------- */
export function MStepTwo({ labels: L }: { labels: RbIkLabels }) {
  const [branch, setBranch] = useState<IkBranch>(1);
  const TGT: WorldPt = { x: 0.36, y: 0.22 };
  const st = solveIK2(BASE, TGT, ARM);
  const up = st.solutions.find((s) => s.branch === 1)!;
  const dn = st.solutions.find((s) => s.branch === -1)!;
  const t = w2sm(TGT);
  const btn = (active: boolean, c: string) =>
    `flex min-h-[44px] w-full flex-col items-start gap-0.5 rounded-lg border px-3 py-2 text-start transition-colors ${active ? "bg-[var(--card)]" : "bg-transparent"}`;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <IkStage ariaLabel={L.title}>
        <Arm2 pose={dn} color={CYAN} opacity={branch === -1 ? 1 : 0.22} ghost={branch !== -1} oy={OYM} sc={SM} ox={OXM} />
        <Arm2 pose={up} color={VIOLET} opacity={branch === 1 ? 1 : 0.22} ghost={branch !== 1} oy={OYM} sc={SM} ox={OXM} />
        <Aura x={t.x} y={t.y} r={26} color={AMBER} pulse={false} peak={0.75} />
        <circle cx={t.x} cy={t.y} r={6.5} fill={AMBER} className="dw-glow-robotics" />
        {/* the chip rides RIGHT of the target (free side): centred above it, it sat on the elbow-up arm and the check (phone sweep 2026-12-05) */}
        <Chip x={t.x + 80} y={t.y + 12} label={L.target} color={AMBER} fontSize={16} h={28} />
        <Check x={t.x + 30} y={Math.max(14, t.y - 22)} size={16} color={GREEN} />
      </IkStage>
      <MPanel>
        <ICapHead labels={L} />
        <MHint text={L.s3Hint} />
        <div className="grid gap-2">
          <button
            type="button"
            aria-pressed={branch === 1}
            onClick={() => setBranch(1)}
            className={btn(branch === 1, VIOLET)}
            style={{ borderColor: branch === 1 ? VIOLET : "var(--hairline)", borderWidth: branch === 1 ? 2 : 1 }}
          >
            <span dir="auto" className="text-[14px] font-bold" style={{ color: VIOLET }}>{L.elbowUp}</span>
            <span dir="auto" className="font-mono text-[12.5px] text-[var(--ink-3)]">{`\u2066θ1 = ${num(deg(up.a1, L.lang), L.lang)} · θ2 = ${num(deg(up.rel2, L.lang), L.lang)}\u2069`}</span>
          </button>
          <button
            type="button"
            aria-pressed={branch === -1}
            onClick={() => setBranch(-1)}
            className={btn(branch === -1, CYAN)}
            style={{ borderColor: branch === -1 ? CYAN : "var(--hairline)", borderWidth: branch === -1 ? 2 : 1 }}
          >
            <span dir="auto" className="text-[14px] font-bold" style={{ color: CYAN }}>{L.elbowDown}</span>
            <span dir="auto" className="font-mono text-[12.5px] text-[var(--ink-3)]">{`\u2066θ1 = ${num(deg(dn.a1, L.lang), L.lang)} · θ2 = ${num(deg(dn.rel2, L.lang), L.lang)}\u2069`}</span>
          </button>
        </div>
        <INote>{L.pickToggle}</INote>
        <div className="mt-2">
          <MPill label={L.solverRule} color={VIOLET} />
        </div>
      </MPanel>
    </motion.div>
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
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <IkStage ariaLabel={L.title}>
        <Annulus breachOuter={out} breachInner={hole} oy={OYM} sc={SM} ox={OXM} />
        <Arm2 pose={fb} color={ACC} oy={OYM} sc={SM} ox={OXM} />
        {bad ? <DimLine x1={tp.x} y1={tp.y} x2={t.x} y2={t.y} color={DANGER} /> : null}
        <TargetHandle tgt={tgt} setTgt={setTgt} color={AMBER} labels={L} oy={OYM} sc={SM} ox={OXM} vw={390} vh={228} labelClamp={222} labelDy={46} clampXMax={1.12} labelSide="right" />
        {bad ? <Cross x={t.x} y={Math.max(14, t.y - 28)} size={16} color={DANGER} /> : <Check x={t.x} y={Math.max(14, t.y - 28)} size={16} color={GREEN} />}
      </IkStage>
      <MPanel>
        <ICapHead labels={L} />
        <MHint text={L.s4Hint} />
        <p dir="auto" className="mb-1 text-[13px] font-bold" style={{ color: bad ? DANGER : GREEN }}>
          {out ? L.outOfReach : hole ? L.inHole : L.solved}
        </p>
        <MRow label={L.dLabel} value={fmtM(st.d, L.lang, L.unitM)} color={bad ? DANGER : GREEN} />
        <MRow label={L.maxReach} value={fmtM(st.outer, L.lang, L.unitM)} />
        <MRow label={L.minReach} value={fmtM(st.inner, L.lang, L.unitM)} />
        {/* the prose wraps in the panel; the math run rides its own
            isolate span — the one-line form ran 512 px in-svg */}
        <INote>
          {L.innerNote}{" "}
          <span className="font-mono">{`\u2066|l2 − l1| = ${num("0.10", L.lang)} ${L.unitM}\u2069`}</span>
        </INote>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s5 — IK in motion (the accepted 09:3x shape scaled to
   the 228 band: ring + ب path LEFT sc 78, the three live plots RIGHT
   x 222..374; the world data (TRACK/TRACKED, 48 samples, real
   solveIK2 per frame) is unchanged) ---------- */
export function MStepMotion({ labels: L, stepT }: { labels: RbIkLabels; stepT: number }) {
  const idx = Math.max(0, Math.min(N - 1, Math.floor(stepT * N)));
  const cur = TRACKED[idx];
  const w = TRACK[idx];
  const S5M = { sc: 78, ox: 108, oy: 128 };
  const w2s5 = (p: WorldPt) => ({ x: S5M.ox + p.x * S5M.sc, y: S5M.oy - p.y * S5M.sc });
  const t = w2s5(w);
  const boxes = [
    { x: 222, y: 40, w: 152, h: 30 },
    { x: 222, y: 86, w: 152, h: 30 },
    { x: 222, y: 132, w: 152, h: 30 },
  ];
  const plots = [
    { vals: TRACKED.map((p) => p.th1), title: L.th1Plot, color: CYAN },
    { vals: TRACKED.map((p) => p.th2), title: L.th2Plot, color: VIOLET },
    { vals: TRACKED.map((p) => p.d), title: L.dPlot, color: AMBER },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <IkStage ariaLabel={L.title}>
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
        <Lbl x={51} y={214} size={16} fill={CYAN}>{L.lang === "en" ? `\u2066${L.pathLabel}\u2069` : L.pathLabel}</Lbl>
        <Arm2 pose={cur.pose} color={ACC} oy={S5M.oy} sc={S5M.sc} ox={S5M.ox} />
        <circle cx={t.x} cy={t.y} r={6} fill={AMBER} className="dw-glow-robotics" />
        {/* chip lifted 36 -> 48: at -36 the text box grazed the path's
            12 u understroke top (padded reach 60.75 vs text bottom ~62);
            at -48 the box clears it by ~11 u and the hairline by ~4.5 u
            (ORDERS 04:17 debt row) */}
        <Chip x={t.x} y={Math.max(14, t.y - 48)} label={L.target} color={AMBER} fontSize={16} h={28} />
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
              <line x1={bx.x + 8} y1={y0} x2={bx.x + bx.w - 8} y2={y0} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
              <circle cx={dot.x} cy={dot.y} r={3.4} fill={p.color} />
            </g>
          );
        })}
      </IkStage>
      <MPanel>
        <ICapHead labels={L} />
        <MHint text={L.s5Hint} />
      </MPanel>
    </motion.div>
  );
}
