"use client";

/* ============================================================
   Py-files scene parts — step 5 (encoding), split out of
   py-files-scene.tsx to keep it under the 400-line cap (D15).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyFilesLabels } from "./py-files-labels";
import { PY_FILES_SCENE_X4 } from "./py-files-scene-texts";
import { GREEN, CYAN, VIOLET, DANGER, Fade, Pop, PopCheck, Gate, TileFlight } from "./py-files-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* the REAL UTF-8 bytes of the step-5 word (2 bytes/letter), in order */
const UTF8_BYTES = ["D9", "85", "D8", "B1", "D8", "AD", "D8", "A8", "D8", "A7"];
/* the latin-1 gate lands the same tiles SCRAMBLED (deterministic tables) */
const L1_X = [548, 584, 620, 656, 692, 548, 584, 620, 656, 692];
const L1_Y = [384, 384, 384, 384, 384, 410, 410, 410, 410, 410];
const L1_ROT = [14, -11, 18, -16, 9, -18, 12, -7, 16, -13];

/* ---------- Step 5: encoding — UTF-8 keeps the word intact ---------- */

export function StepEncoding({ labels: L }: { labels: PyFilesLabels }) {
  const word = PY_FILES_SCENE_X4.trim();
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* the D15 shared panel — the encode line runs; the Arabic literal
          keeps its Q3.5 CodeTspan island. python3: "مرحبا".encode("utf-8")
          → b'\xd9\x85\xd8\xb1\xd8\xad\xd8\xa8\xd8\xa7' (10 bytes) */}
      <Fade delay={0.3}>
        <PyCodePanel x={470} y={266} w={320} active={0} lines={[
          <text key="enc-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>b</tspan>
            <tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={GREEN}>&quot;</tspan>
            <tspan fill={GREEN}><CodeTspan text={word} /></tspan>
            <tspan fill={GREEN}>&quot;</tspan>
            <tspan fill="var(--ink-2)">.encode(</tspan>
            <tspan fill={CYAN}>&quot;utf-8&quot;</tspan>
            <tspan fill="var(--ink-2)">)</tspan>
          </text>,
        ]} />
        <PyVarsTable x={30} y={262} w={250} size={12.5} titleSize={13.5} title={L.varsTitle}
          rows={[{ name: "b", value: "b'\\xd9\\x85\\xd8\\xb1…'", fresh: true }, { name: "len(b)", value: "10" }]} />
      </Fade>

      {/* UTF-8 lane: the word dissolves into ordered byte tiles, reassembles intact */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.2, times: [0, 0.2, 0.75, 1] }}>
        <Chip x={150} y={210} label={word} color={GREEN} fontSize={13} h={30} />
      </motion.g>
      <Fade delay={0.4}><Gate y={210} label={L.utf8Chip} color={GREEN} /></Fade>
      {UTF8_BYTES.map((hex, i) => (
        <TileFlight key={hex + i} hex={hex} color={GREEN} delay={0.9 + i * 0.08} x0={350} y0={210} landX={640} landY={210} />
      ))}
      <Pop x={680} y={210} delay={2.35}>
        <Lbl x={680} y={210} size={17} weight={700} anchor="middle" fill={GREEN}>{word}</Lbl>
      </Pop>
      <PopCheck x={790} y={210} delay={2.6} size={18} color={GREEN} />
      <Fade delay={2.5} y={8}>
        <Lbl x={680} y={248} size={12} anchor="middle" fill={GREEN}>{L.safeArabic}</Lbl>
      </Fade>

      {/* latin-1 lane: the same tiles arrive SCRAMBLED — mojibake */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.2, times: [0, 0.2, 0.75, 1] }}>
        <Chip x={150} y={395} label={word} color={DANGER} fontSize={13} h={30} />
      </motion.g>
      <Fade delay={0.55}><Gate y={395} label="latin-1" color={DANGER} /></Fade>
      {UTF8_BYTES.map((hex, i) => (
        <TileFlight key={`s-${hex}-${i}`} hex={hex} color={DANGER} delay={1.1 + i * 0.08} x0={350} y0={395} landX={L1_X[i]} landY={L1_Y[i]} rot={L1_ROT[i]} rest />
      ))}
      <Pop x={770} y={395} delay={2.6}>
        <Lbl x={770} y={395} size={15} weight={700} anchor="middle" fill={DANGER}>Ù…Ø±Ø­Ø¨Ø§</Lbl>
      </Pop>
      <Pop x={845} y={395} delay={2.85}><Cross x={845} y={395} size={18} color={DANGER} /></Pop>
      <Fade delay={2.95} y={8}>
        <Lbl x={710} y={433} size={12} anchor="middle" fill={DANGER}>{L.brokenText}</Lbl>
      </Fade>
      <Fade delay={3.2} y={8}>
        <Lbl x={480} y={478} size={12.5} anchor="middle" fill="var(--ink-2)">{L.agreeVsGuess}</Lbl>
      </Fade>
    </motion.g>
  );
}
