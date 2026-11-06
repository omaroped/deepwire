"use client";

/* ============================================================
   Py-modules scene — MOBILE STEPS — FL65-w8b COMPACT REDRAW
   (Director 19:02; claim docs/team/claims/FL65-py-phone-fit-w8b.md).
   The D14 390x680 canvas rendered s1+s3 at 592.8/540.5 css tall on
   the bounded 240/184 u band — clip 353/357, svgOver 352.8/356.5
   (the d18-fit tall-svg class, 8 census rows RED).

   THE FIX PATTERN IS W7C'S (py-variables FL52 + py-libraries FL27):
   the census-red steps re-authored at 390x230 (rendered 200.5/182.8 px
   — the whole svg INSIDE the band, the accepted py-libraries-s1
   signature): hint <= 2 lines at y 18/36, geometry y 48..182 above
   the DWG plate (top 186), every Lbl size / Chip fontSize >= 16 u,
   labels by reference (PyModulesLabels; zero inline bilingual), the
   SAME truth re-laid-out.

   s1 (file → module): the running import line (bar on it), the file
   glyph's shrink flight into the crate (the desktop beats), the
   crate with the module relabel beat and BOTH member rows
   (greet()/helper()), the check. Disclosed retire: the MCard's four
   lines ALL re-home on stage (fileChip→moduleChip IS the flight +
   the crate label; greet()·helper() ARE the crate rows; wholeModule's
   narration: «الوحدة كلها...» — the crate-as-a-whole drawing carries
   it).
   s3 (from math import sqrt as root): the running line (bar on it),
   the math crate (pi/floor dim on the gate beat, sqrt pulled), the
   direct-name card (the sqrt→root flip slot), the ROOT §8 row (the
   phone-local VarsRow idiom, data-dw-vars), the flyer route, the
   check. Disclosed retire: othersStay (the dimmed pi/floor rows
   carry it; the narration card carries the teaching).
   Steps 2/4/5 (the uncensus'd s2/s4/s5) stay on the 680 composition.
   File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import type { PyModulesLabels } from "./py-modules-labels";
import { PyCodePanel } from "./py-code-panel";
import { ACC, CYAN, GREEN, AMBER, VIOLET, Fade } from "./py-modules-kit";
import { FileGlyph, MCrate, MRow, Stamp } from "./py-modules-scene-mobile-parts";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";

/* greedy wrap at 36 chars — <= 2 lines, clear of the corner brackets */
const wrapLines = (s: string): string[] => {
  if (s.length <= 36) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 36 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [18, 36] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* the §8 row (data-dw-vars; the value as its OWN LTR-isolate text) */
function VarsRow({ y, name, value }: { y: number; name: string; value: string }) {
  return (
    <g data-dw-vars="true">
      <rect x={222} y={y - 11} width={4} height={22} rx={2} fill={GREEN} />
      <g data-dw-code="true">
        <Lbl x={238} y={y} size={16} anchor="start" fill={VIOLET} weight={700}>{name}</Lbl>
      </g>
      <g data-dw-code="true">
        <Lbl x={374} y={y} size={16} anchor="end" fill={GREEN}>{value}</Lbl>
      </g>
    </g>
  );
}

/* ---------- s1 (census rows 1..4): file -> module, redrawn ---------- */

export function PyModulesFileFit({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-12 · MODULES" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* D15-line: the line that makes the file a module runs here */}
        <Fade delay={0.15}>
          <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0} lines={[
            <text key="import-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={AMBER} fontWeight={700}>import</tspan><tspan fill={CYAN} fontWeight={600}> mytools</tspan>
            </text>,
          ]} />
        </Fade>
        {/* the file shrinks into the crate (the desktop beats) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 70, 112], scaleX: [1, 1, 0.5, 0.16] }} transition={{ delay: 0.3, duration: 1.9, times: [0, 0.2, 0.5, 1], ease: "linear" }} style={{ transformOrigin: "52px 120px" }}>
          <FileGlyph x={24} y={104} w={56} h={72} />
        </motion.g>
        <Fade delay={0.35}><Chip x={46} y={158} label={L.fileChip} color={CYAN} fontSize={16} h={26} /></Fade>
        <motion.path d="M 118 124 L 196 124" fill="none" stroke={ACC} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.5, ease: "linear" }} />
        <Fade delay={1.2}><Lbl x={156} y={112} size={16} weight={700} fill={ACC}>import</Lbl></Fade>
        {/* the crate stamps in; the plate relabels (D14-py) */}
        <motion.g initial={{ opacity: 0, scale: 1.12, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.0, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "290px 130px" }}>
          <Aura x={290} y={130} r={80} color={ACC} pulse={false} />
          <MCrate x={200} y={92} w={174} h={90} label="" />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0, 0] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.12, 0.52, 0.56, 1] }}>
            <Lbl x={287} y={116} size={16} weight={800} fill="var(--card)">{L.fileChip}</Lbl></motion.g>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ delay: 2.2, duration: 1.3, times: [0, 0.54, 0.62, 1] }}>
            <Lbl x={287} y={116} size={16} weight={800} fill="var(--card)">{L.moduleChip}</Lbl></motion.g>
          {["greet()", "helper()"].map((nm, i) => (
            <Stamp key={nm} x={287} y={142 + i * 26} delay={2.55 + i * 0.25} from={1.5}><MRow x={222} y={142 + i * 26} w={130} h={22} label={nm} color={GREEN} /></Stamp>
          ))}
        </motion.g>
        <Stamp x={366} y={100} delay={3.35}><Check x={366} y={100} size={16} color={GREEN} /></Stamp>
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): from-import-as, redrawn ---------- */

const ROUTE_C: Array<[number, number]> = [[100, 142], [230, 124], [294, 128]];

export function PyModulesFromFit({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-12 · MODULES" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* D15-line: the from-import-as line runs */}
        <Fade delay={0.15}>
          <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0} lines={[
            <text key="from-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={AMBER} fontWeight={700}>from</tspan><tspan fill={CYAN} fontWeight={600}> math</tspan><tspan fill={AMBER} fontWeight={700}> import</tspan><tspan fill={GREEN} fontWeight={600}> sqrt</tspan><tspan fill={AMBER} fontWeight={700}> as</tspan><tspan fill={VIOLET} fontWeight={700}> root</tspan>
            </text>,
          ]} />
        </Fade>
        {/* the math crate: sqrt pulled (amber), the others dim on the gate */}
        <Fade delay={0.3}>
          <MCrate x={16} y={92} w={184} h={90} label="math" />
        </Fade>
        <MRow x={30} y={118} w={156} h={22} label="pi" color={GREEN} opacity={0.4} />
        <MRow x={30} y={142} w={156} h={22} label="sqrt()" color={AMBER} />
        <MRow x={30} y={166} w={156} h={22} label="floor()" color={GREEN} opacity={0.4} />
        {/* the direct-name card: the tag flips sqrt -> root in place */}
        <Fade delay={0.45}>
          <rect x={214} y={92} width={160} height={58} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
          <Lbl x={294} y={110} size={16} weight={700} fill={VIOLET}>{L.directName}</Lbl>
        </Fade>
        <rect x={250} y={120} width={88} height={26} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={294} y={138} size={16} weight={700} fill={VIOLET}>root</Lbl>
        {/* the flyer: sqrt leaves the crate and lands as root */}
        <motion.path d="M 108 142 L 230 128 L 250 132" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5" opacity={0.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.1, duration: 0.7, ease: "linear" }} />
        <motion.g initial={{ opacity: 0, x: 100, y: 142 }} animate={{ opacity: [0, 1, 1, 0], x: [100, 180, 250, 294], y: [142, 132, 128, 130] }}
          transition={{ delay: 1.1, duration: 0.9, times: [0, 0.3, 0.8, 1], ease: "linear", opacity: { delay: 1.1, duration: 0.9, times: [0, 0.06, 0.9, 1] } }}>
          <Chip x={0} y={0} label="sqrt" color={GREEN} fontSize={16} h={26} />
        </motion.g>
        <Stamp x={366} y={100} delay={2.4}><Check x={366} y={100} size={16} color={GREEN} /></Stamp>
        {/* the ROOT §8 row (the alias binding) */}
        <Fade delay={1.6}>
          <VarsRow y={170} name="root" value="built-in sqrt" />
        </Fade>
      </motion.g>
    </Scene>
  );
}
