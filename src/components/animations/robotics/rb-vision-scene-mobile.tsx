"use client";

/* ============================================================
   Rb-vision scene — MOBILE composition (FL65-RBVISION phone-fit
   redo, the born-RED rb-vision-phone-fit law paid here; Director
   08:30: "proceed with rb-vision now; w6d holds rb-safety"). The
   old 390×680 portrait svg rendered ~592.8/540.5 css tall inside
   the ~240/184 px bounded .dw-stage-frame window (svgOver
   352.8/356.5 — the census's 353–357 class; w3e's 20 disclosed
   debtTallComp rows, my remeasure's 8 RED) — the whole stage
   scrolled at full scale on every phone surface, 20/20 law rows
   RED.

   REBUILT on the ACCEPTED rb-ik phone pattern (the same band the
   rb-ik-phone-fit law pins), at the specimen's 390 ≈ 1:1 scale:

   - the stage svg owns the first-view band at viewBox 390×228.
     228 is the BOTH-BANDS height: the svg renders ≈ 340 px wide
     at 390×844 (band 240 px) and ≈ 310 px wide at 360×740
     (band 184 px), so the authored height must satisfy
     340·h/390 ≤ 240 ∧ 310·h/390 ≤ 184 → h ≤ 231.5 — 228 fits
     both with headroom (svg ≈ 198.8 px @390 / 181.5 px @360,
     clip 0);
   - authored in-svg text stays 16 u → ≈ 13.9 px @390 / 12.7 px
     @360 — never a text shrink (the 12 px floor kept);
   - the teaching chrome (state pills, the gradient legend, the
     confidence bar, the chain verdict) moves OUT of the svg into
     the shared MPanel HTML card (rb-mobile-stage), which PORTALS
     to the end of the overlay's narration card — outside the
     bounded window (the accepted cap-occlusion docking);
   - the grid keeps the kit's own PIX / sobelEdges() / detectBox()
     data — same truth, one cell geometry (M_PITCH is this file's
     phone twin of the kit's 38, per the D13 law's contract);
   - s3 keeps the two-frame corners-match beat (live + model
     memory, the kit's KEYPOINTS joined by the match lines);
   - s5 keeps the stacked see → decide → act chain; the verdict
     rides the panel.

   Same kit, same operators, same labels — only the layout is
   phone-shaped. One importer: rb-vision-scene.tsx
   (useNarrowViewport(640)).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip } from "../shared";
import type { RbVisionLabels } from "./rb-vision-scene-labels";
import {
  PIX, PIX_COLS, PIX_ROWS, sobelEdges, detectBox, levelFill,
  GX0, GY0, PITCH, CELL, MugGlyph, KeyCross, KEYPOINTS, DETECT_CONFIDENCE,
} from "./rb-vision-kit";
import { MPanel, MHint, MRow, MPill, MSwatch } from "./rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const INK2 = "var(--ink-2)";

/* ---------- the phone grid geometry (the band's own map) ---------- */
/* the desktop pitch (38) cannot fit the band next to its air: the
   phone derives its own pitch, the DATA stays the kit's */
const M_CELL = 22;
const M_GAP = 2;
export const M_PITCH = M_CELL + M_GAP;
const M_COLS_SPAN = PIX_COLS * M_PITCH - M_GAP;
const M_ROWS_SPAN = PIX_ROWS * M_PITCH - M_GAP;
const M_GX0 = Math.round((390 - M_COLS_SPAN) / 2);
const M_GY0 = Math.round((228 - M_ROWS_SPAN) / 2);
const mCellX = (c: number) => M_GX0 + c * M_PITCH;
const mCellY = (r: number) => M_GY0 + r * M_PITCH;

/* ---------- the band stage wrapper (one svg, 390×228) ---------- */

/** the stage svg OWNS the first-view band (rb-vision-phone-fit): a bare
 *  390×228 svg — the StageBg look of the accepted band siblings,
 *  authored at the phone width so 16 u stays ≥ 12 px rendered. */
function VisionStage({ ariaLabel, children }: { ariaLabel: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 390 228" className="block h-auto w-full" role="group" aria-label={ariaLabel} style={{ display: "block", width: "100%", height: "auto", direction: "ltr" }}>
      <rect x={0} y={0} width={390} height={228} fill="var(--panel)" />
      <rect x={1.5} y={1.5} width={387} height={225} fill="none" stroke="var(--hairline)" strokeWidth={1.5} />
      {children}
    </svg>
  );
}

/** phone chrome for the rb-vision scene: the title is sr-only (the panel
 *  head carries it visually) — the accepted RbIkMobileScene shape. */
export function RbVisionMobileScene({ labels: L, children }: { labels: RbVisionLabels; children: React.ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}

/** the teaching panel's head row: title + DWG tag (15/12 px) — the
 *  chrome the short band no longer carries (the ACapHead pattern). */
function VCapHead({ labels: L }: { labels: RbVisionLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{L.title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-11 · VISION</span>
    </div>
  );
}

/* a muted footer line in the panel (12.5 px, the accepted MNote shape) */
function VNote({ children }: { children: React.ReactNode }) {
  return <p dir="auto" className="mt-1 text-[12.5px] leading-relaxed text-[var(--ink-3)]">{children}</p>;
}

/* ---------- the phone pixel grid: the kit's values through
   levelFill, centred, one row of digits on the strong cells ---------- */
function MGrid({ values }: { values: number[] }) {
  return (
    <g>
      {values.map((v, i) => {
        const c = i % PIX_COLS, r = Math.floor(i / PIX_COLS);
        const f = levelFill(v);
        return (
          <g key={i}>
            <rect x={mCellX(c)} y={mCellY(r)} width={M_CELL} height={M_CELL} rx={4}
              fill={f.fill} fillOpacity={f.op} stroke="var(--hairline)" strokeWidth={1} />
            {v >= 4 ? (
              <text x={mCellX(c) + M_CELL / 2} y={mCellY(r) + M_CELL / 2 + 5.5} textAnchor="middle"
                fontSize={16} fontWeight={700} fill="var(--card)" fontFamily="var(--font-mono-latin), monospace">{v}</text>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}

/* ---------- s1 — the raw pixels ---------- */
export function MVStepPixels({ labels: L }: { labels: RbVisionLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <VisionStage ariaLabel={L.title}>
        <MGrid values={PIX} />
      </VisionStage>
      <MPanel>
        <VCapHead labels={L} />
        <MHint text={L.s1Hint} />
        <div className="flex flex-wrap gap-2">
          <MPill label={L.stateObject} color={CYAN} />
          <MPill label={L.rawNumbers} color={CYAN} />
        </div>
        <VNote>{L.pixelNote}</VNote>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s2 — the edges ARE the computation ---------- */
export function MVStepEdges({ labels: L }: { labels: RbVisionLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <VisionStage ariaLabel={L.title}>
        <MGrid values={sobelEdges()} />
      </VisionStage>
      <MPanel>
        <VCapHead labels={L} />
        <MHint text={L.s2Hint} />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <MPill label={L.edgeChip} color={VIOLET} />
          {/* the gradient legend: the kit's own level ramp, dark → light */}
          <span className="inline-flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((v) => {
              const f = levelFill(v);
              return <span key={v} className="inline-block h-3 w-3 rounded-[3px] border border-[var(--hairline)]" style={{ background: f.fill, opacity: Math.min(1, f.op + 0.25) }} />;
            })}
          </span>
          <MSwatch color="var(--ink-3)" label={L.gradDark} />
          <MSwatch color={VIOLET} label={L.gradLight} />
        </div>
        <VNote>{L.edgeNote}</VNote>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s3 — features: the corners match across two frames ---------- */
export function MVStepFeatures({ labels: L }: { labels: RbVisionLabels }) {
  /* the caption's truth: TWO frames — the live camera frame and the
     model-memory frame — with the SAME corner points lit in both and
     joined by the match lines (ORDERS 11:30 s3), refitted to the band */
  const s = 0.42;
  const live = { x: 111, y: 94 };
  const mem = { x: 279, y: 94 };
  const corner = (f: { x: number; y: number }, k: number[]) => [
    Math.round(f.x + k[0] * s), Math.round(f.y + k[1] * s),
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <VisionStage ariaLabel={L.title}>
        {/* the two frames (156×128, labels in the band's lower air) */}
        {[
          { f: live, label: L.frameLive, color: CYAN, d: 0.2 },
          { f: mem, label: L.frameLearned, color: VIOLET, d: 0.45 },
        ].map(({ f, label, color, d }) => (
          <motion.g key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d, ...EASE }}>
            <rect x={f.x - 78} y={f.y - 64} width={156} height={128} rx={10} fill="var(--card)" stroke={color} strokeWidth={1.8} />
            <g transform={`translate(${f.x} ${f.y}) scale(${s})`}>
              <MugGlyph x={0} y={0} lw={3} />
            </g>
            {KEYPOINTS.map(([kx, ky], i) => {
              const [px, py] = corner(f, [kx, ky]);
              return <KeyCross key={i} x={px} y={py} s={0.62} />;
            })}
            <Lbl x={f.x} y={f.y + 82} size={16} weight={700} fill={color}>{label}</Lbl>
          </motion.g>
        ))}
        {/* the match lines join the same corners across the frames */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
          {KEYPOINTS.map(([kx, ky], i) => {
            const [ax, ay] = corner(live, [kx, ky]);
            const [bx, by] = corner(mem, [kx, ky]);
            return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={GREEN} strokeWidth={1.6} strokeDasharray="4 4" opacity={0.8} />;
          })}
        </motion.g>
      </VisionStage>
      <MPanel>
        <VCapHead labels={L} />
        <MHint text={L.s3Hint} />
        <p dir="auto" className="text-[13px] font-bold" style={{ color: GREEN }}>{L.matchNote}</p>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s4 — the detection box IS the edge bbox ---------- */
export function MVStepDetect({ labels: L }: { labels: RbVisionLabels }) {
  const box = detectBox();
  /* map the kit's desktop-px rect into the phone grid through the
     cell indices it was built from (x = GX0 + c·PITCH there) */
  const c0 = Math.round((box.x - GX0) / PITCH);
  const r0 = Math.round((box.y - GY0) / PITCH);
  const cols = Math.round((box.w - CELL) / PITCH) + 1;
  const rows = Math.round((box.h - CELL) / PITCH) + 1;
  const bx = mCellX(c0);
  const by = mCellY(r0);
  const bw = (cols - 1) * M_PITCH + M_CELL;
  const bh = (rows - 1) * M_PITCH + M_CELL;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <VisionStage ariaLabel={L.title}>
        <MGrid values={sobelEdges()} />
        <motion.rect x={bx - 3} y={by - 3} width={bw + 6} height={bh + 6} rx={6}
          fill="none" stroke={GREEN} strokeWidth={2.6} strokeDasharray="9 6"
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, ...EASE }} style={{ transformOrigin: `${bx + bw / 2}px ${by + bh / 2}px` }} />
      </VisionStage>
      <MPanel>
        <VCapHead labels={L} />
        <MHint text={L.s4Hint} />
        <div className="flex flex-wrap items-center gap-2">
          <MPill label={L.detectChip} color={GREEN} />
        </div>
        {/* the module's real confidence — a value + a bar, never a "?" */}
        <div className="mt-1.5">
          <MRow label={L.confLabel} value={DETECT_CONFIDENCE.toFixed(2)} color={GREEN} />
          <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full border border-[var(--hairline)] bg-[var(--panel)]">
            <div className="h-full rounded-full" style={{ width: `${DETECT_CONFIDENCE * 100}%`, background: GREEN }} />
          </div>
        </div>
        <VNote>{L.detectNote}</VNote>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s5 — the chain — see → decide → act ---------- */
export function MVStepDecide({ labels: L }: { labels: RbVisionLabels }) {
  const chain = [
    { label: L.chainSee, color: CYAN, y: 44 },
    { label: L.chainDecide, color: VIOLET, y: 110 },
    { label: L.chainAct, color: ACC, y: 176 },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <VisionStage ariaLabel={L.title}>
        {chain.map((c, i) => (
          <motion.g key={c.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.3, ...EASE }}>
            <rect x={95} y={c.y - 20} width={200} height={40} rx={10} fill="var(--card)" stroke={c.color} strokeWidth={2} />
            <Lbl x={195} y={c.y + 1} size={16} weight={700} fill={c.color}>{c.label}</Lbl>
            {i < 2 ? <line x1={195} y1={c.y + 20} x2={195} y2={c.y + 46} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="3 5" /> : null}
          </motion.g>
        ))}
      </VisionStage>
      <MPanel>
        <VCapHead labels={L} />
        <MHint text={L.s5Hint} />
        <div className="flex flex-wrap items-center gap-2">
          <MPill label={L.grabVerdict} color={GREEN} />
        </div>
        <VNote>{L.decideNote}</VNote>
      </MPanel>
    </motion.div>
  );
}
