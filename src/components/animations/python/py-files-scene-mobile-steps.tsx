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

   D15-LINE (Director 00:22 on red map 89bc6901 — the line+vars half
   of the py-files rows, this lane): s1+s3 now run the SHARED
   PyCodePanel (bar on the census line) + PyVarsTable (exact census
   rows) at the py-conditions-fit grid — panel y46, table y80
   (rowH 20), geometry compressed under the cell (y142..184):
   s1 the three mode doors keep lamp+mode+caption each as bare
   columns; s3 the reader trio rides as the three grade chips.
   REOPENS2 (ORDERS 00:37 crossings, Director 09:19): the door-band
   re-layout — mode lane y152, caption lane y174 (pitch 22; the old
   159/176 pitch 17 grazed: the 16 u Plex glyph boxes measure ±10 u
   and the caption box also crossed the door cards' bottom stroke
   182 and reached the DWG plate top 186 — the watcher's exact
   "captions sit ON the door boxes' bottom stroke"); the stroked
   door-card rects RETIRE (disclosed decorative chrome — the
   stroked cards are what the captions crossed; the doors read as
   lamp + mode letter + name); the key FLIGHT retires (it rode
   y164 straight through the door text lanes and RESTED on the 'a'
   door — the probe's KeyCard-ON-append-caption rows) and the key
   glyph is RE-SEATED inside the panel band at the line's end,
   beside the mode argument it names; the lamps keep the r→w→a
   beat. Per-script hint wrap (the w6d d876ecc4 pattern): AR gets
   40, Latin 44 — BOTH s3 hints keep every word in 2 lines (the EN
   third line "…readlines() a list" was the 02:57 cut; the AR
   «قائمة» was sliced the same way — the 36 budget measured the
   pair at 37 chars with the bidi isolates; AR renders ~4.4 u/char
   so a 40-char line is ~176 u, deep inside the bracket-clear
   span). Disclosed retires (never a hide — the information rides
   the surface that already carries it, w7c rule): s1's standalone
   file-glyph row (data.txt IS the panel line + the s2 table row),
   the door beams and the key flight's beam targets (the lamps
   keep the r→w→a beat), s3's file column and pour plays (the T3
   lines ride s2's stage + the narration's worked example; the
   grades ride the chips + the narration).
   PHONE-FIT: steps 2/4/5 now ride the same compact 390x230 grid in
   py-files-scene-mobile.tsx (the 680 canvas retired with them; this
   they carry their own width-aware Hint). File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyFilesLabels } from "./py-files-labels";
import { PY_FILES_SCENE_T3 } from "./py-files-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, Fade, KeyCard } from "./py-files-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";

/* per-script wrap budget — AR 40 / Latin 44: BOTH s3 hints keep
   every word in 2 lines (the EN third line "…readlines() a list"
   was the 02:57 cut; the AR «قائمة» was sliced the same way — the
   old 36 budget measured the pair at 37 chars with the bidi
   isolates; AR renders ~4.4 u/char (measured on the served frames)
   so a 40-char line is ~176 u, deep inside the bracket-clear span;
   the w6d d876ecc4 per-script pattern for py-exceptions).
   <= 2 lines above the geometry band. */
const wrapLines = (s: string): string[] => {
  const budget = /[\u0600-\u06FF]/.test(s) ? 40 : 44;
  if (s.length <= budget) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > budget && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [17, 32.5] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* ---------- s1 (census rows 1..4): the doors, redrawn ---------- */

export function PyFilesDoorsFit({ labels: L }: { labels: PyFilesLabels }) {
  const doors = [
    { x: 71, mode: L.readMode, cap: L.doorRead, c: GREEN },
    { x: 195, mode: L.writeMode, cap: L.doorWrite, c: AMBER },
    { x: 319, mode: L.appendMode, cap: L.doorAppend, c: VIOLET },
  ];
  const lampAt = [1.85, 2.72, 3.63];
  return (
    <Scene title={L.title} dwg="DWG PY-18 · FILES" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* D15-line: the open() call RUNS (bar on it) + the f bindings table */}
        <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={0} lines={[
          [["f", VIOLET], [" = ", INK2], ["open(", VIOLET], ["\"data.txt\"", GREEN], [", ", INK2], ["\"r\"", AMBER], [")", INK2]],
        ]} />
        <PyVarsTable x={16} y={80} w={358} rowH={20} size={16} titleSize={16} title={L.varsTitle} rows={[
          { name: "f", value: "TextIOWrapper 'r'", fresh: true },
        ]} />
        {/* the three mode doors — lamp + mode + caption as bare columns
            (the stroked card rects retire: the compact band cannot hold
            two 16 u lanes inside cards — the captions crossed the bottom
            stroke, the 00:37 class; pitch 22 = the boxes' ±10 u air) */}
        {doors.map((d, i) => (
          <motion.g key={d.cap} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
            <circle cx={d.x - 12} cy={152} r={5} fill="none" stroke={INK3} strokeWidth={1.6} opacity={0.6} />
            <motion.g initial={{ opacity: 0.35 }} animate={{ opacity: [0.35, 0.35, 1, 1], scale: [1, 1, 1.6, 1] }} transition={{ delay: lampAt[i], duration: 0.5, times: [0, 0.45, 0.7, 1] }} style={{ transformOrigin: `${d.x - 12}px 152px` }}><circle cx={d.x - 12} cy={152} r={5} fill={d.c} /></motion.g>
            <Lbl x={d.x} y={152} size={16} weight={800} anchor="start" fill={d.c}>{d.mode}</Lbl>
            <Lbl x={d.x} y={174} size={16} fill={d.c}>{d.cap}</Lbl>
          </motion.g>
        ))}
        {/* the key seats INSIDE the panel band at the line's end — beside
            the mode argument it names (the flight retired: it rode y164
            through the door text lanes and rested on the 'a' door) */}
        <Fade delay={1.15}>
          <g transform="translate(330 62)"><KeyCard /></g>
        </Fade>
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): the reads, redrawn ---------- */

export function PyFilesReadsFit({ labels: L }: { labels: PyFilesLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-18 · FILES" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* D15-line: read() RUNS (bar on it) + the data bindings table */}
        <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={0} lines={[
          [["data", CYAN], [" = ", INK2], ["f", VIOLET], [".read()", CYAN]],
        ]} />
        <PyVarsTable x={16} y={84} w={358} rowH={20} size={16} titleSize={16} title={L.varsTitle} rows={[
          { name: "data", value: '"' + PY_FILES_SCENE_T3[0] + '\\n…"', valueNode: <><tspan fill={GREEN}>&quot;</tspan><CodeTspan text={PY_FILES_SCENE_T3[0]} fill={GREEN} /><tspan fill={GREEN}>{'\\n…"'}</tspan></>, fresh: true },
        ]} />
        {/* the three grades — the reader trio chips (the pour plays ride the narration) */}
        <Fade delay={0.45}><Chip x={78} y={166} label={L.readAll} color={CYAN} fontSize={16} h={26} /></Fade>
        <Fade delay={0.7}><Chip x={195} y={166} label={L.readLine} color={GREEN} fontSize={16} h={26} /></Fade>
        <Fade delay={0.95}><Chip x={312} y={166} label={L.readLines} color={AMBER} fontSize={16} h={26} /></Fade>
      </motion.g>
    </Scene>
  );
}
