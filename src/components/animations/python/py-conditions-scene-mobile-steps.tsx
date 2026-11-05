"use client";

/* ============================================================
   Py-conditions scene — MOBILE STEPS — FL65-w8b COMPACT REDRAW
   (Director 19:02: the PYTHON phone-fit RED rows from w0b's
   census 7e7136a9; claim docs/team/claims/FL65-py-phone-fit-w8b.md).
   The D14 390x680 canvas rendered s1+s3 at 592.8/540.5 css tall on
   the bounded 240/184 u stage band — clip 353/357, svgOver 352.8/
   356.5 (the d18-fit tall-svg class, 8 census rows RED).

   THE FIX PATTERN IS W7C'S (py-variables FL52, accepted) at the
   py-libraries FL27 s1-stage shape: the census-red steps re-authored
   at 390x230 (rendered ≈ 200.5 px @390 / 182.8 px @360 — fits WHOLE,
   no internal scroll, no shrink): hint ≤ 2 lines at y 18/36 (the
   ORDERS title-card-air amendments ride along), geometry y 48..182
   above the DWG plate (top 186), every Lbl size / Chip fontSize
   >= 16 u, labels by reference (PyConditionsLabels; no inline
   catalog), the SAME truth re-laid-out.

   Disclosed retires (never a hide — the information moves to the
   surface that already carries it, w7c verbatim):
   - the in-svg MCard verdict card: s1Verdict «الجواب bool — لا ثالث
     له» / firstTrue «أول شرط يصدق وحده يُنفَّذ» / notRead «ما بعدها
     لا يُقرأ أصلًا» ride the narration card below the stage VERBATIM
     (content py-conditions.ts s1: «...مع عبارة «الجواب bool — لا
     ثالث له»»; s3: «...أول شرط يصدق وحده يُنفَّذ...» + «...«ما بعدها
     لا يُقرأ أصلًا»»); s1Question rides the lamp as before.
   - the s3 fall-rail (a decorative connector beside the gates): the
     execution dot's waypoint route through the gate glyphs IS the
     fall now; gates, glyphs, glow, accepted panel, dot timeline kept.
   Steps 2/4/5 (the uncensus'd s2/s4/s5) stay on the 680 composition
   in py-conditions-scene-mobile.tsx until their own order.
   File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import type { PyConditionsLabels } from "./py-conditions-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { CRow, GlowRect, MStamp, MDot } from "./py-conditions-scene-mobile-parts";
import { PY_CONDITIONS_SCENE_T7 } from "./py-conditions-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)", CYAN = "var(--net-cyan)", GREEN = "var(--net-green)";
const DANGER = "var(--danger)", INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";

/* self-drawing stroke (the mobile MPath, linear draw-on) */
function MPath({ d, color, width = 2.2, dash, delay, dur = 0.7 }: { d: string; color: string; width?: number; dash?: string; delay: number; dur?: number }) {
  return (<motion.path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay, duration: dur, ease: "linear" }} />);
}

/* traveling dot on a waypoint route (the parts MDot, linear + times) */
function MTravel({ xs, ys, times, delay, dur }: { xs: number[]; ys: number[]; times: number[]; delay: number; dur: number }) {
  return (
    <motion.g initial={{ opacity: 0, x: xs[0], y: ys[0] }} animate={{ opacity: [0, 1, 1, 0], x: xs, y: ys }} transition={{ delay, duration: dur, times, ease: "linear", opacity: { duration: dur, delay, times: [0, 0.08, 0.88, 1] } }}>
      <MDot />
    </motion.g>
  );
}

/* greedy wrap at 40 chars — <= 2 lines above the geometry band */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

/* the compact hint lane: ys 18/36 (the ORDERS title-card-air
   amendments: line 1 at 18 keeps the hamza glyph box off the stage
   top; line 2 at 36 clears the y-48 panels by >= 4 u) */
function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [18, 36] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* ---------- s1 (census rows 1..4): the question fork, redrawn ---------- */

export function PyConditionsForkFit({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-04 · CONDITIONS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* D15-line machinery: the question code + the bindings table */}
        <PyCodePanel x={16} y={48} w={218} lineNumbers={false} size={16} active={1}
          lines={[ [["score", "var(--net-violet)"], [" = ", "var(--ink-2)"], ["95", "var(--net-amber)"]],
                   [["if ", "var(--net-amber)"], ["score >= 90", CYAN], [":", "var(--ink-2)"]] ]} />
        <PyVarsTable x={246} y={48} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "score", value: "95", fresh: true }]} />
        {/* the condition lamp — two evaluation beats, then it settles true */}
        <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
          <rect x={16} y={116} width={358} height={34} rx={10} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
          <g><circle cx={40} cy={133} r={11} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
            <path d="M 37 137 L 40 129 L 43 137" fill="none" stroke="var(--ink-2)" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" /></g>
          <motion.circle cx={40} cy={133} r={11} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.6, 0.6, 1] }} transition={{ delay: 0.5, duration: 2.2, times: [0, 0.16, 0.28, 0.62, 0.78] }} />
          <motion.circle cx={40} cy={133} r={11} fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 0.6, 0] }} transition={{ delay: 0.5, duration: 2.2, times: [0, 0.4, 0.54, 0.64, 0.74] }} />
          <g data-dw-code="true"><Lbl x={58} y={138} size={16} weight={700} anchor="start" fill="var(--stage-ink)">{L.s1Question}</Lbl></g>
        </motion.g>
        {/* the fork: both arms draw from the lamp — the true arm repaints green */}
        <MPath d="M 189 150 C 160 156 136 152 118 157" color={INK3} delay={2.2} />
        <MPath d="M 201 150 C 230 156 264 152 282 157" color={INK3} delay={2.45} />
        <MPath d="M 189 150 C 160 156 136 152 118 157" color={GREEN} width={2.6} delay={3.05} dur={0.5} />
        {/* the two verdicts stamp under the arms */}
        <MStamp x={110} y={170} delay={2.95}><Chip x={110} y={170} label={L.trueChip} color={GREEN} fontSize={16} h={24} /></MStamp>
        <MStamp x={280} y={170} delay={3.15}><Chip x={280} y={170} label={L.falseChip} color={DANGER} fontSize={16} h={24} /></MStamp>
        {/* the settle glow: the answer lands on True */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 0.5 }}>
          <Aura x={40} y={133} r={20} color={GREEN} pulse={false} />
          <circle cx={40} cy={133} r={15} fill="none" stroke={GREEN} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.8} />
        </motion.g>
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): the chain of checks, redrawn ---------- */

export function PyConditionsChainFit({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-04 · CONDITIONS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* D15-line: the bindings (score 85 → grade "جيد") */}
        <PyVarsTable x={16} y={52} w={150} rowH={20} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "score", value: "85" }, { name: "grade", value: `\u2066${PY_CONDITIONS_SCENE_T7[1][0]}\u2069`, fresh: true }]} />
        {/* gate 1 — if: tested and fails (Cross stays) */}
        <motion.g initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
          <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.55 }} transition={{ delay: 2.4, duration: 0.5 }}>
            <rect x={178} y={52} width={196} height={28} rx={8} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} />
            <CRow x={212} y={70} parts={[["if ", "var(--net-amber)"], ["score >= 90", CYAN], [":", "var(--ink-2)"]]} />
          </motion.g>
          <motion.rect x={178} y={52} width={196} height={28} rx={8} fill="none" stroke={DANGER} strokeWidth={2} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ delay: 1.2, duration: 0.7, times: [0, 0.4, 1] }} />
          <circle cx={194} cy={66} r={11} fill="var(--card)" stroke={INK2} strokeWidth={1.6} opacity={0.9} />
          <MStamp x={194} y={66} delay={1.2}><Cross x={194} y={66} size={16} color={DANGER} /></MStamp>
        </motion.g>
        {/* gate 2 — elif: proves true, its block alone runs */}
        <motion.g initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
          <rect x={178} y={86} width={196} height={28} rx={8} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} />
          <CRow x={212} y={104} parts={[["elif ", "var(--net-amber)"], ["score >= 80", CYAN], [":", "var(--ink-2)"]]} />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.4 }}>
            <GlowRect x={178} y={86} w={196} h={28} color={GREEN} tint={0.16} />
          </motion.g>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.5 }}>
            <Aura x={194} y={100} r={18} color={GREEN} pulse={false} />
          </motion.g>
          <circle cx={194} cy={100} r={11} fill="var(--card)" stroke={INK2} strokeWidth={1.6} opacity={0.9} />
          <MStamp x={194} y={100} delay={1.8}><Check x={194} y={100} size={16} color={GREEN} /></MStamp>
        </motion.g>
        {/* the accepted block: the shared panel, bar on the row the chain ran */}
        <MStamp x={276} y={134} delay={2.2} dur={0.4}>
          <PyCodePanel x={178} y={118} w={196} lineNumbers={false} size={16} active={0} stroke={GREEN} lines={[PY_CONDITIONS_SCENE_T7]} />
        </MStamp>
        {/* gate 3 — else: never read (the dot never reaches it) */}
        <motion.g initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.75, ...EASE }}>
          <g opacity={0.5}>
            <rect x={178} y={156} width={196} height={24} rx={8} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} strokeDasharray="5 5" />
            <CRow x={212} y={172} parts={[["else", "var(--net-amber)"], [":", "var(--ink-2)"]]} />
            <circle cx={194} cy={168} r={10} fill="var(--card)" stroke={INK3} strokeWidth={1.6} strokeDasharray="4 4" />
          </g>
        </motion.g>
        {/* the dot enters the top, falls gate to gate, turns into the winner */}
        <MTravel xs={[194, 194, 194, 214, 240]} ys={[48, 66, 100, 132, 136]} times={[0, 0.18, 0.5, 0.78, 1]} delay={0.9} dur={2.2} />
      </motion.g>
    </Scene>
  );
}
