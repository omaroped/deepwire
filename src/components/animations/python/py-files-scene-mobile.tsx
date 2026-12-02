"use client";

/* ============================================================
   Py-files scene — MOBILE composition (D14-py phone lane,
   ORDERS 17-c). Below 640 px the 960×540 stage scaled the
   labels to ~4.6 px — the P1 reject; authored AT the phone width.

   PHONE-FIT (all five steps): the 390x680 canvas RETIRES with its
   last steps. On a 390x844 phone the stage frame is 240 px tall and
   the svg renders ~340 px wide, so a 680 u canvas scrolled inside the
   frame and its lower half (the buffer, the lanes, the gates and the
   readout card) was cut. s2/s4/s5 are re-authored here as compact
   390x230 bounded-fit scenes — the py-dicts FL52 pattern, the same
   grid as s1/s3 in py-files-scene-mobile-steps.tsx: hint <= 2 lines
   at y 17/32.5, the shared PyCodePanel at y 46 (bar on the running
   line), the variables table, the step geometry above the DWG plate
   (top 186), every Lbl size / Chip fontSize >= 16 u, labels by
   reference (PyFilesLabels + PY_FILES_SCENE_*; zero inline bilingual).

   Disclosed retires (never a hide — the narration card / hint below
   and above the stage already carry the information):
   - s2 the 680 readout card (bufferToDisk rides the stage chip,
     "data.txt ✓" rides the disk), the per-chunk T3 text tiles (the
     T3 line rides the code line + the table row; the chunks are the
     buffer's three fill slots);
   - s4 the readout card and evenOnError (the s4 hint carries
     «حتى مع الخطأ» / "even on error" verbatim), the processing dots;
   - s5 the ten flying byte tiles (the narration lists the ten bytes
     D9 85 D8 B1 …), agreeVsGuess and brokenText (the narration
     carries «الاتفاق الصريح يمنع التخمين» / "explicit agreement
     prevents guessing" and the hint carries «مشوهًا» / "mangled";
     the mojibake itself stays on stage).
   One importer: py-files-scene.tsx (useNarrowViewport(640)).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyFilesLabels } from "./py-files-labels";
import { PY_FILES_SCENE_T3, PY_FILES_SCENE_T6, PY_FILES_SCENE_X4 } from "./py-files-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, win, Fade, Pop, PopCheck } from "./py-files-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { PyFilesDoorsFit, PyFilesReadsFit } from "./py-files-scene-mobile-steps";
import { wrapHintLines } from "./py-hint-wrap";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";
const DWG = "DWG PY-18 · FILES";

/* the width-aware balanced 2-line hint (py-hint-wrap): every rendered
   line <= ~296 u, so neither line reaches the corner brackets */
function Hint({ text }: { text: string }) {
  const lines = wrapHintLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [17, 32.5] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

export function PyFilesMobileScene({ step, stepT = 0, labels: L }: { step: number; stepT: number; labels: PyFilesLabels }) {
  /* all five steps ride the compact 390x230 bounded-fit redraws */
  if (step === 0) return <PyFilesDoorsFit labels={L} />;
  if (step === 1) return <PyFilesWriteFit labels={L} />;
  if (step === 2) return <PyFilesReadsFit labels={L} />;
  if (step === 3) return <PyFilesWithFit labels={L} stepT={stepT} />;
  return <PyFilesEncodingFit labels={L} />;
}

/* ---------- s2: write() — the buffer fills, then one flush to disk ---------- */

const SLOT_X = [96, 136, 176];

function PyFilesWriteFit({ labels: L }: { labels: PyFilesLabels }) {
  return (
    <Scene title={L.title} dwg={DWG} accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s2Hint} />
        {/* D15-line: the write() call RUNS (bar on it); the Arabic
            literal keeps its Q3.5 CodeTspan island */}
        <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="write-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={VIOLET} fontWeight={700}>f</tspan>
            <tspan fill={INK2}>.write(</tspan>
            <tspan fill={GREEN}>&quot;</tspan>
            <tspan fill={GREEN}><CodeTspan text={PY_FILES_SCENE_T3[0]} /></tspan>
            <tspan fill={GREEN}>&quot;</tspan>
            <tspan fill={INK2}> + </tspan>
            <tspan fill={CYAN}>{'"\\n"'}</tspan>
            <tspan fill={INK2}>)</tspan>
          </text>,
        ]} />
        <PyVarsTable x={16} y={82} w={206} rowH={20} size={16} titleSize={16} title={L.varsTitle} rows={[
          { name: "data.txt", value: PY_FILES_SCENE_T6, valueNode: <CodeTspan text={PY_FILES_SCENE_T6} fill={GREEN} />, fresh: true },
        ]} />
        {/* the journey named beside the table */}
        <Fade delay={0.4}><Chip x={300} y={112} label={L.bufferToDisk} color={AMBER} fontSize={16} h={26} /></Fade>
        {/* the buffer: three slots fill one write at a time, then empty in one flush */}
        <Fade delay={0.55}>
          <rect x={16} y={148} width={200} height={34} rx={8} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
          <Lbl x={28} y={165.5} size={16} weight={700} anchor="start" fill={AMBER}>buffer</Lbl>
        </Fade>
        {SLOT_X.map((sx, i) => (
          <motion.rect key={sx} x={sx} y={155} width={32} height={20} rx={5} fill={AMBER}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.75, 0.75, 0.15] }}
            transition={{ delay: 0.9 + i * 0.45, duration: 2.6 - i * 0.45, times: [0, 0.1, 0.8, 1] }} />
        ))}
        {/* the flush: one dashed hop from the buffer to the disk */}
        <motion.path d="M 222 165 L 246 165" fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="5 4"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.9, duration: 0.35, ease: "linear" }} />
        {/* the disk platter spins as the data lands */}
        <Fade delay={0.7}>
          <circle cx={268} cy={165} r={16} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
          <circle cx={268} cy={165} r={4} fill="none" stroke={AMBER} strokeWidth={1.6} />
        </Fade>
        <motion.g animate={{ rotate: [0, 360] }} transition={{ delay: 3.0, duration: 0.9, ease: "linear" }} style={{ transformOrigin: "268px 165px" }}>
          <line x1={272} y1={165} x2={282} y2={165} stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
        </motion.g>
        <Fade delay={3.4}><Lbl x={294} y={165.5} size={16} weight={700} anchor="start" fill={GREEN}>data.txt ✓</Lbl></Fade>
      </motion.g>
    </Scene>
  );
}

/* ---------- s4: with closes for you — the smooth lane and the error lane ---------- */

/* a small door: frame + leaf (leafScale 1 = shut, ~0.12 = open, hinge left) */
function DoorM({ x, y, color, leaf }: { x: number; y: number; color: string; leaf: number }) {
  return (
    <g>
      <rect x={x} y={y} width={20} height={26} rx={3} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <g style={{ transformOrigin: `${x + 2}px ${y + 13}px`, transform: `scaleX(${leaf})` }}>
        <rect x={x + 2} y={y + 2} width={16} height={22} rx={2} fill="var(--panel)" stroke={color} strokeWidth={1.6} />
      </g>
    </g>
  );
}

function PyFilesWithFit({ labels: L, stepT }: { labels: PyFilesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const leaf = 1 - 0.88 * (win(u, 0, 0.12) - win(u, 0.55, 0.75));
  const errFlash = win(u, 0.45, 0.5);
  const doneGate = win(u, 0.8, 0.88);
  const verdict = win(u, 0.86, 0.94);
  return (
    <Scene title={L.title} dwg={DWG} accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s4Hint} />
        {/* D15-line: the with statement RUNS (bar on it) */}
        <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={0} lines={[
          [["with ", AMBER], ["open(", CYAN], ["\"data.txt\"", GREEN], [") as ", INK2], ["f", VIOLET], [":", INK2]],
        ]} />
        <PyVarsTable x={234} y={82} w={140} rowH={20} size={16} titleSize={16} title={L.varsTitle} rows={[
          { name: "f.closed", value: "True", fresh: true },
        ]} />
        {/* the with block's indented body line */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.3 }}>
          <rect x={16} y={82} width={208} height={28} rx={8} fill="var(--panel)" />
          <g data-dw-code="true"><Lbl x={48} y={96.5} size={16} anchor="start" fill={STAGE}><tspan fill={CYAN} fontWeight={700}>process(</tspan><tspan fill={VIOLET} fontWeight={700}>f</tspan><tspan fill={CYAN} fontWeight={700}>)</tspan></Lbl></g>
        </motion.g>
        {/* the verdict, once both doors have closed */}
        <g opacity={verdict}><Lbl x={120} y={129} size={16} weight={700} fill={GREEN}>{L.withCloses}</Lbl></g>
        {/* two lanes, one clock */}
        <Fade delay={0.45}>
          <rect x={16} y={148} width={176} height={34} rx={8} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
          <rect x={198} y={148} width={176} height={34} rx={8} fill="var(--card)" stroke={DANGER} strokeWidth={1.6} />
          <Lbl x={26} y={165.5} size={16} weight={600} anchor="start" fill={GREEN}>{L.laneOk}</Lbl>
          <Lbl x={208} y={165.5} size={16} weight={600} anchor="start" fill={DANGER}>{L.laneErr}</Lbl>
        </Fade>
        <DoorM x={164} y={152} color={GREEN} leaf={leaf} />
        <DoorM x={346} y={152} color={DANGER} leaf={leaf} />
        {/* mid-work the error explodes on the red lane… */}
        <g opacity={errFlash}><Cross x={304} y={165} size={16} color={DANGER} /></g>
        {/* …yet BOTH doors still close themselves on the same clock */}
        <g opacity={doneGate}>
          <Check x={144} y={165} size={16} color={GREEN} />
          <Check x={328} y={165} size={16} color={GREEN} />
        </g>
      </motion.g>
    </Scene>
  );
}

/* ---------- s5: encoding — the UTF-8 gate vs the cp1252 gate ---------- */

const MOJIBAKE = "Ù…Ø±Ø­Ø¨Ø§";

function PyFilesEncodingFit({ labels: L }: { labels: PyFilesLabels }) {
  const word = PY_FILES_SCENE_X4.trim();
  return (
    <Scene title={L.title} dwg={DWG} accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s5Hint} />
        {/* D15-line: the encode() call RUNS (bar on it); the word keeps
            its Q3.5 CodeTspan island */}
        <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={0} lines={[
          <text key="encode-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={VIOLET} fontWeight={700}>b</tspan>
            <tspan fill={INK2}> = </tspan>
            <tspan fill={GREEN}>&quot;</tspan>
            <tspan fill={GREEN}><CodeTspan text={word} /></tspan>
            <tspan fill={GREEN}>&quot;</tspan>
            <tspan fill={CYAN}>.encode(</tspan>
            <tspan fill={GREEN}>&quot;utf-8&quot;</tspan>
            <tspan fill={INK2}>)</tspan>
          </text>,
        ]} />
        {/* the byte bindings: compact two-row table (the 40 u title chrome
            cannot fit beside two gates on the 230 canvas) */}
        <g data-dw-vars="true">
          <rect x={16} y={82} width={216} height={52} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1} />
          <rect x={20} y={88} width={3} height={18} rx={1.5} fill={GREEN} />
          <Lbl x={30} y={97} size={16} anchor="start" fill={STAGE}>b</Lbl>
          <Lbl x={222} y={97} size={16} anchor="end" fill={GREEN}>{`b'\\xd9\\x85\\xd8\\xb1…'`}</Lbl>
          <Lbl x={30} y={119} size={16} anchor="start" fill={STAGE}>len(b)</Lbl>
          <Lbl x={222} y={119} size={16} anchor="end" fill={INK2}>10</Lbl>
        </g>
        {/* UTF-8 gate: the word comes back intact */}
        <Fade delay={0.4}><Chip x={274} y={96} label={L.utf8Chip} color={GREEN} fontSize={16} h={24} /></Fade>
        <Pop x={332} y={96} delay={1.4}><Lbl x={332} y={96.5} size={16} weight={700} fill={GREEN}>{word}</Lbl></Pop>
        <PopCheck x={364} y={96} delay={1.7} size={16} color={GREEN} />
        <Fade delay={1.9}><Lbl x={307} y={121} size={16} fill={GREEN}>{L.safeArabic}</Lbl></Fade>
        {/* cp1252 gate: the same ten bytes read as mojibake */}
        <Fade delay={0.6}>
          <rect x={16} y={146} width={358} height={36} rx={9} fill="var(--card)" stroke={DANGER} strokeWidth={1.6} strokeDasharray="6 5" />
          <Chip x={62} y={164} label="cp1252" color={DANGER} fontSize={16} h={24} />
        </Fade>
        <motion.path d="M 106 164 L 140 164" fill="none" stroke={DANGER} strokeWidth={2}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.1, duration: 0.3, ease: "linear" }} />
        <Pop x={210} y={164} delay={2.4}><Lbl x={210} y={164.5} size={16} weight={700} fill={DANGER}>{MOJIBAKE}</Lbl></Pop>
        <Pop x={300} y={164} delay={2.7}><Cross x={300} y={164} size={16} color={DANGER} /></Pop>
      </motion.g>
    </Scene>
  );
}
