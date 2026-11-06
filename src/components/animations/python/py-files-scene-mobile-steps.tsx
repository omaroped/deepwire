"use client";

/* ============================================================
   Py-files scene — MOBILE STEPS — FL65-w8b COMPACT REDRAW
   (Director 19:02; claim docs/team/claims/FL65-py-phone-fit-w8b.md).
   The D14 390x680 canvas rendered s1+s3 at 592.8/540.5 css tall on
   the bounded 240/184 u band — clip 353/357, svgOver 352.8/356.5
   (the d18-fit tall-svg class, 8 census rows RED).

   THE FIX PATTERN IS W7C'S (py-variables FL52 + py-libraries FL27):
   the census-red steps re-authored at 390x230 (rendered 200.5/182.8 px
   — the whole svg INSIDE the band, the accepted py-libraries-s1
   signature): hint <= 2 lines at y 18/36, geometry y 48..182 above
   the DWG plate (top 186), every Lbl size / Chip fontSize >= 16 u,
   labels by reference (PyFilesLabels + PY_FILES_SCENE_*; zero inline
   bilingual), the SAME truth re-laid-out.

   s1 (the doors): the code band (open("data.txt", mode) — the Q3.5
   island), the file glyph, the THREE mode doors as a compact row
   (lamp + mode + caption each — the same three pairs the old MCard
   repeated verbatim BELOW the doors; the doors' own copy remains, so
   the MCard retire loses zero information, disclosed), the key-card
   flight r → w → a keeps its desktop beats.
   s3 (the reads): the file column (glyph + data.txt + the three
   lines it holds), and the three reader rows — readAll (the mini cup
   fills to the brim + check), readLine (the T6 call code + one
   droplet + check), readLines (the T7 list code + the three droplets
   landing on it + the check; the old rack's text chips duplicated
   the file column's own lines — the T7 list code carries the result
   truth, disclosed). The MCard's T6/T7 code lines re-home onto
   their reader rows verbatim.
   Steps 2/4/5 (the uncensus'd s2/s4/s5) stay on the 680 composition.
   File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyFilesLabels } from "./py-files-labels";
import { PY_FILES_SCENE_T3, PY_FILES_SCENE_T6, PY_FILES_SCENE_T7 } from "./py-files-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, Fade, Pop, Flyer, PopCheck, FileGlyph, KeyCard, pathD } from "./py-files-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { wrapHintLines as wrapLines } from "./py-hint-wrap";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";
const ROW_C = [CYAN, GREEN, AMBER];

/* greedy wrap at 36 chars — <= 2 lines, clear of the corner brackets */
/* the WIDTH-AWARE balanced 2-line wrap (see py-operators-scene-mobile-steps
   for the full note): the greedy char-count wrap dropped the EN hints'
   third line — content loss; the balanced width-aware split keeps EVERY
   word on stage, AR widths included */
const estW = (s: string): number => {
  let w = 0;
  for (const c of s) w += /[\u0600-\u06FF\u0750-\u077F]/.test(c) ? 8.6 : 6.4;
  return w;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [17, 37] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* the code band island (the mobile MCode idiom, one row) */
function MCodeBand({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={52} width={358} height={32} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

/* the compact cup (the mobile CupM at 0.6 scale, local origin) */
function MiniCup({ x, y }: { x: number; y: number }) {
  return <path d={`M ${x - 17} ${y - 19} L ${x + 17} ${y - 19} L ${x + 13} ${y + 19} L ${x - 13} ${y + 19} Z`} fill="none" stroke={INK3} strokeWidth={2} />;
}

/* ---------- s1 (census rows 1..4): the doors, redrawn ---------- */

export function PyFilesDoorsFit({ labels: L }: { labels: PyFilesLabels }) {
  const doors = [
    { x: 71, mode: L.readMode, cap: L.doorRead, c: GREEN },
    { x: 195, mode: L.writeMode, cap: L.doorWrite, c: AMBER },
    { x: 319, mode: L.appendMode, cap: L.doorAppend, c: VIOLET },
  ];
  const lampAt = [1.85, 2.72, 3.63];
  const beams = ["M 71 116 C 71 106 140 100 162 96", "M 195 116 V 100", "M 319 116 C 319 106 250 100 228 96"];
  return (
    <Scene title={L.title} dwg="DWG PY-18 · FILES" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* the open() call — Q3.5 island */}
        <MCodeBand>
          <Lbl x={195} y={72} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>open</tspan><tspan fill={INK2}>(</tspan><tspan fill={GREEN}>&quot;data.txt&quot;</tspan><tspan fill={INK2}>, mode)</tspan></Lbl>
        </MCodeBand>
        {/* the file the doors open into */}
        <Fade delay={0.2}>
          <FileGlyph x={64} y={98} scale={0.3} hot lines={false} />
          <Lbl x={120} y={100} size={16} anchor="start" fill={INK2}>data.txt</Lbl>
        </Fade>
        {/* the three mode doors — lamp + mode + caption each */}
        {doors.map((d, i) => (
          <motion.g key={d.cap} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
            <rect x={d.x - 55} y={116} width={110} height={66} rx={10} fill="var(--card)" stroke={d.c} strokeWidth={2} />
            <circle cx={d.x} cy={130} r={6} fill="none" stroke={INK3} strokeWidth={1.6} opacity={0.6} />
            <motion.g initial={{ opacity: 0.35 }} animate={{ opacity: [0.35, 0.35, 1, 1], scale: [1, 1, 1.6, 1] }} transition={{ delay: lampAt[i], duration: 0.5, times: [0, 0.45, 0.7, 1] }} style={{ transformOrigin: `${d.x}px 130px` }}><circle cx={d.x} cy={130} r={6} fill={d.c} /></motion.g>
            <Lbl x={d.x} y={156} size={18} weight={800} fill={d.c}>{d.mode}</Lbl>
            <Lbl x={d.x} y={174} size={16} fill={d.c}>{d.cap}</Lbl>
            <motion.path d={beams[i]} fill="none" stroke={d.c} strokeWidth={1.5} strokeDasharray="4 5" opacity={0.55} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.05 + i * 0.2, duration: 0.5, ease: "linear" }} />
          </motion.g>
        ))}
        {/* the key card flies r → w → a (the desktop beats) */}
        <motion.g initial={{ opacity: 0, x: 195, y: 210 }} animate={{ opacity: [0, 1, 1, 1], x: [195, 71, 71, 195, 195, 319, 319], y: [210, 148, 148, 148, 148, 148, 148] }} transition={{ delay: 1.15, duration: 2.7, times: [0, 0.26, 0.4, 0.58, 0.72, 0.92, 1], ease: "linear", opacity: { delay: 1.15, duration: 0.3 } }}>
          <KeyCard />
        </motion.g>
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): the reads, redrawn ---------- */

export function PyFilesReadsFit({ labels: L }: { labels: PyFilesLabels }) {
  const lines = PY_FILES_SCENE_T3;
  const routes = [
    "M 104 74 C 160 66 220 62 262 64",
    "M 104 122 C 170 116 230 110 268 110",
    "M 104 164 C 170 160 230 158 262 158",
  ];
  return (
    <Scene title={L.title} dwg="DWG PY-18 · FILES" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* the written file (left) — the three lines it holds */}
        <Fade delay={0.25}>
          <FileGlyph x={56} y={86} scale={0.3} lines={false} />
          <Lbl x={56} y={56} size={16} fill={INK2}>data.txt</Lbl>
          {lines.map((ln, i) => (<Lbl key={ln} x={58} y={124 + i * 24} size={16} fill={INK2}>{ln}</Lbl>))}
        </Fade>
        {/* reader rows: chip + the call code + pour route + the result */}
        {ROUTES.map((d, i) => (
          <motion.path key={i} d={d} fill="none" stroke={ROW_C[i]} strokeWidth={2} strokeDasharray="5 5" opacity={0.7} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5 + i * 0.85, duration: 0.55, ease: "linear" }} />
        ))}
        {/* read(): the whole file pours — the mini cup fills to the brim */}
        <Fade delay={0.45}><Chip x={146} y={66} label={L.readAll} color={CYAN} fontSize={16} h={26} /></Fade>
        <Fade delay={0.5}><MiniCup x={322} y={66} /></Fade>
        <motion.rect x={312} width={20} fill={CYAN} opacity={0.5} initial={{ y: 66, height: 0 }} animate={{ y: [66, 52], height: [0, 14] }} transition={{ delay: 1.05, duration: 0.65, ease: "linear" }} />
        <PopCheck x={362} y={66} delay={1.8} size={16} color={CYAN} />
        {/* readline(): the T6 call + one droplet — a single line */}
        <Fade delay={0.7}><Chip x={146} y={112} label={L.readLine} color={GREEN} fontSize={16} h={26} /></Fade>
        <Fade delay={0.7}>
          <g data-dw-code="true"><Lbl x={374} y={112} size={16} anchor="end" fill={GREEN}><CodeTspan text={PY_FILES_SCENE_T6} /></Lbl></g>
        </Fade>
        <Flyer delay={1.55} dur={0.7} times={[0, 0.35, 0.8, 1]} xs={[100, 200, 290, 318]} ys={[124, 116, 112, 112]}><circle r={6} fill={GREEN} className="dw-glow-python" /></Flyer>
        <motion.rect x={312} width={20} fill={GREEN} opacity={0.5} initial={{ y: 80, height: 0 }} animate={{ y: [80, 74], height: [0, 6] }} transition={{ delay: 2.25, duration: 0.3, ease: "linear" }} />
        <PopCheck x={362} y={138} delay={2.55} size={16} color={GREEN} />
        {/* readlines(): the T7 list code + the three-droplet rack */}
        <Fade delay={0.95}><Chip x={146} y={146} label={L.readLines} color={AMBER} fontSize={16} h={26} /></Fade>
        <Fade delay={0.95}>
          <g data-dw-code="true"><Lbl x={374} y={170} size={16} anchor="end" fill={AMBER}><CodeTspan text={PY_FILES_SCENE_T7} /></Lbl></g>
        </Fade>
        
        {[0, 1, 2].map((k) => (<Flyer key={`drop-${k}`} delay={2.8 + k * 0.22} dur={0.45} times={[0, 0.35, 0.8, 1]} xs={[100, 200, 270, 320]} ys={[166, 162, 158, 170]}>
          <circle r={5} fill={AMBER} className="dw-glow-python" />
        </Flyer>))}
        {[0, 1, 2].map((k) => (
          <Pop key={`tick-${k}`} x={306 + (k % 2) * 10} y={170} delay={3.3 + k * 0.22}>
            <circle r={2.6} fill={AMBER} opacity={0.85} />
          </Pop>
        ))}
        <PopCheck x={368} y={146} delay={3.88} size={16} color={AMBER} />
      </motion.g>
    </Scene>
  );
}

/* the three pour routes (file column -> the results) */
const ROUTES = [
  "M 104 74 C 160 66 220 62 262 64",
  "M 104 120 C 170 114 230 110 268 110",
  "M 104 166 C 170 160 230 156 262 156",
];
