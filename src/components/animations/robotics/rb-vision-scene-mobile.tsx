"use client";

/* ============================================================
   Rb-vision scene — MOBILE composition (D13 phone, 390).
   Below 640 px the 960×540 stage fell under the 11-px rendered
   law; authored AT the phone width (viewBox 390×680, rendered
   ≈ 358 px — the accepted D8 pattern). Same truth, zero copied
   math: the phone grid draws the kit's PIX / sobelEdges() /
   detectBox() through THIS file's own cell geometry (the
   desktop pitch cannot fit 390 — M_PITCH derives the phone
   scale; the data and the operators are the kit's, one truth).
   Nothing authored under 16 u: the vt stage scale lands 16 u at
   ≈12.7 px rendered @360 and ≈13.9 px @390 — the lead's 14:25Z
   per-file law (≥12 px at BOTH 360 AND 390; 15 u misses 360 at
   11.9). One importer: rb-vision-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check } from "../shared";
import type { RbVisionLabels } from "./rb-vision-scene-labels";
import {
  PIX, PIX_COLS, PIX_ROWS, sobelEdges, detectBox, levelFill,
  GX0, GY0, PITCH, CELL, MugGlyph, KeyCross, KEYPOINTS, DETECT_CONFIDENCE,
} from "./rb-vision-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const INK2 = "var(--ink-2)";

/* the phone grid geometry — the desktop pitch (38 px) cannot fit
   390: the phone derives its own pitch, the DATA stays the kit's */
const M_CELL = 28;
const M_GAP = 4;
export const M_PITCH = M_CELL + M_GAP;
const M_COLS_SPAN = PIX_COLS * M_PITCH - M_GAP;
const M_GX0 = Math.round((390 - M_COLS_SPAN) / 2);
const M_GY0 = 150;
const mCellX = (c: number) => M_GX0 + c * M_PITCH;
const mCellY = (r: number) => M_GY0 + r * M_PITCH;

/* greedy wrap at 42 chars — at 16 u a 42-char line is ≈345 px,
   inside the 390 lane with margins (the 16-u law) */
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

function Hint({ text }: { text: string }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 3);
  /* the 3-line block starts at 58: the whole header stack (title 34,
     hints, the s1/s2 pills 127) sits BELOW the BlueprintFrame top
     centerline tick (x=w/2, y 6→18, sw 1.5 — stage.tsx furniture):
     the old title 30 bbox top ≈17.4 u was pierced by the tick's tip
     on EVERY step at 390+360 (rb-label-crossing, 18 birth rows);
     the desktop scene already clears it with the title at y=54.
     21 u spacing carries the 16-u line boxes with 2.6 u of air. */
  const ys = lines.length >= 3 ? [58, 79, 100] : lines.length === 2 ? [64, 86] : [67];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

/* the phone pixel grid: draws `values` through levelFill (the kit's
   own display law), centred, one row of value labels on focus */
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

const M_HINTS = (L: RbVisionLabels) => [L.s1Hint, L.s2Hint, L.s3Hint, L.s4Hint, L.s5Hint];

export function RbVisionMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: RbVisionLabels;
}) {
  void stepT;
  return (
    <Scene title={L.title} dwg="DWG RBT-11 · VISION" accentVar={ACC} w={390} h={680}>
      {/* title 30 → 34: bbox top ≈23.7 u — 5.6 u of real air under the
          frame's top centerline tick (ends y=18), the desktop title's
          own clearance pattern (y=54 on 960×540) */}
      <Lbl x={195} y={34} size={18} weight={700}>{L.title}</Lbl>
      <Hint text={M_HINTS(L)[step] ?? L.s1Hint} />
      {step === 0 ? <MPixels labels={L} /> : null}
      {step === 1 ? <MEdges labels={L} /> : null}
      {step === 2 ? <MFeatures labels={L} /> : null}
      {step === 3 ? <MDetect labels={L} /> : null}
      {step === 4 ? <MDecide labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the raw pixels ---------- */

function MPixels({ labels: L }: { labels: RbVisionLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* pill 122 → 127 rides the header shift: the hint block's 3rd
          line now ends ≈109 u, so the pill outline (top stroke y−14)
          keeps 3.8 u off it, and the pill bottom (141) still clears
          the grid (M_GY0 150) by 9 u */}
      <Chip x={195} y={127} label={L.stateObject} color={CYAN} fontSize={16} h={28} />
      <MGrid values={PIX} />
      <Lbl x={195} y={M_GY0 + PIX_ROWS * M_PITCH + 22} size={16} fill={INK2}>{L.rawNumbers}</Lbl>
      <NoteLines text={L.pixelNote} y={478} />
    </motion.g>
  );
}

/* ---------- step 2: the edges ARE the computation ---------- */

function MEdges({ labels: L }: { labels: RbVisionLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Chip x={195} y={127} label={L.edgeChip} color={VIOLET} fontSize={16} h={28} />
      <MGrid values={sobelEdges()} />
      <Lbl x={mCellX(0)} y={M_GY0 + PIX_ROWS * M_PITCH + 22} size={16} anchor="start" fill={INK2}>{L.gradDark}</Lbl>
      <Lbl x={mCellX(PIX_COLS - 3)} y={M_GY0 + PIX_ROWS * M_PITCH + 22} size={16} anchor="end" fill={VIOLET}>{L.gradLight}</Lbl>
      <NoteLines text={L.edgeNote} y={478} />
    </motion.g>
  );
}

/* ---------- step 3: features — the mug + its keypoints ---------- */

function MFeatures({ labels: L }: { labels: RbVisionLabels }) {
  /* the caption's truth: TWO frames — the live camera frame and the
     model-memory frame — with the SAME corner points lit in both and
     joined by the match lines (ORDERS 11:30 s3) */
  const s = 0.42;
  const live = { x: 101, y: 240 };
  const mem = { x: 289, y: 240 };
  const corner = (f: { x: number; y: number }, k: number[]) => [
    Math.round(f.x + k[0] * s), Math.round(f.y + k[1] * s),
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the two frames */}
      {[
        { f: live, label: L.frameLive, color: CYAN, d: 0.2 },
        { f: mem, label: L.frameLearned, color: VIOLET, d: 0.45 },
      ].map(({ f, label, color, d }) => (
        <motion.g key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d, ...EASE }}>
          <rect x={f.x - 78} y={f.y - 96} width={156} height={192} rx={10} fill="var(--card)" stroke={color} strokeWidth={1.8} />
          <g transform={`translate(${f.x} ${f.y}) scale(${s})`}>
            <MugGlyph x={0} y={0} lw={3} />
          </g>
          {KEYPOINTS.map(([kx, ky], i) => {
            const [px, py] = corner(f, [kx, ky]);
            return <KeyCross key={i} x={px} y={py} s={0.62} />;
          })}
          <Lbl x={f.x} y={f.y + 116} size={16} weight={700} fill={color}>{label}</Lbl>
        </motion.g>
      ))}
      {/* the match lines join the same corners across the frames */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        {KEYPOINTS.map(([kx, ky], i) => {
          const [ax, ay] = corner(live, [kx, ky]);
          const [bx, by] = corner(mem, [kx, ky]);
          return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={GREEN} strokeWidth={1.6} strokeDasharray="4 4" opacity={0.8} />;
        })}
        <Check x={195} y={130} size={16} color={GREEN} />
      </motion.g>
      <NoteLines text={L.matchNote} y={478} />
    </motion.g>
  );
}

/* ---------- step 4: the detection box IS the edge bbox ---------- */

function MDetect({ labels: L }: { labels: RbVisionLabels }) {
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
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MGrid values={sobelEdges()} />
      <motion.rect x={bx - 3} y={by - 3} width={bw + 6} height={bh + 6} rx={6}
        fill="none" stroke={GREEN} strokeWidth={2.6} strokeDasharray="9 6"
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, ...EASE }} style={{ transformOrigin: `${bx + bw / 2}px ${by + bh / 2}px` }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.35 }}>
        <Chip x={195} y={M_GY0 + PIX_ROWS * M_PITCH + 26} label={L.detectChip} color={GREEN} fontSize={16} h={28} />
        {/* the module's real confidence — a value + a bar, never a "?" */}
        <Lbl x={110} y={M_GY0 + PIX_ROWS * M_PITCH + 54} size={16} anchor="start" fill={INK2}>{L.confLabel}</Lbl>
        <Lbl x={280} y={M_GY0 + PIX_ROWS * M_PITCH + 54} size={16} weight={800} anchor="end" fill={GREEN}>{`${DETECT_CONFIDENCE.toFixed(2)}`}</Lbl>
        {/* the bar sits 66 u below the grid row: the 16-u labels' descenders
            end ≈ M_PITCH+58 — the old +62 bar grazed them */}
        <rect x={110} y={M_GY0 + PIX_ROWS * M_PITCH + 66} width={170} height={10} rx={5} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
        <rect x={112} y={M_GY0 + PIX_ROWS * M_PITCH + 68} width={Math.round(166 * DETECT_CONFIDENCE)} height={6} rx={3} fill={GREEN} />
      </motion.g>
      <NoteLines text={L.detectNote} y={478} />
    </motion.g>
  );
}

/* ---------- step 5: the chain — see → decide → act ---------- */

function MDecide({ labels: L }: { labels: RbVisionLabels }) {
  const chain = [
    { label: L.chainSee, color: CYAN, y: 170 },
    { label: L.chainDecide, color: VIOLET, y: 260 },
    { label: L.chainAct, color: ACC, y: 350 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {chain.map((c, i) => (
        <motion.g key={c.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.3, ...EASE }}>
          <rect x={95} y={c.y - 24} width={200} height={48} rx={12} fill="var(--card)" stroke={c.color} strokeWidth={2} />
          <Lbl x={195} y={c.y + 1} size={16} weight={700} fill={c.color}>{c.label}</Lbl>
          {i < 2 ? <line x1={195} y1={c.y + 24} x2={195} y2={c.y + 66} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="3 5" /> : null}
        </motion.g>
      ))}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: [0.7, 1.1, 1] }}
        transition={{ delay: 1.3, duration: 0.45, times: [0, 0.6, 1] }} style={{ transformOrigin: "195px 440px" }}>
        <Chip x={195} y={440} label={L.grabVerdict} color={GREEN} fontSize={16} h={28} w={220} />
        <Check x={314} y={440} size={16} color={GREEN} />
      </motion.g>
      <NoteLines text={L.decideNote} y={496} />
    </motion.g>
  );
}

/* the shared note helper (kept close to its users) */
function NoteLines({ text, y }: { text: string; y: number }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 3);
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={y + i * 21} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}
