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
   FL52-rows-w7c (Director IM 02:59, the w3e allsteps census 4eccd8e):
   the REMAINING steps s2/s4/s5 re-authored compact 390x230 below — the
   390x680 canvas retires with its last step (ALL five steps now ride
   the bounded-fit redraws; the router is a pure 5-way switch). The
   disclosed retires are quoted per Fit in the FL52 block below.
   File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import type { PyConditionsLabels } from "./py-conditions-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { CRow, GlowRect, MStamp, MDot, MBulb } from "./py-conditions-scene-mobile-parts";
import {
  PY_CONDITIONS_SCENE_T6, PY_CONDITIONS_SCENE_T7, PY_CONDITIONS_SCENE_T8, PY_CONDITIONS_SCENE_T9,
  PY_CONDITIONS_SCENE_X1, PY_CONDITIONS_SCENE_X2, PY_CONDITIONS_SCENE_X3, PY_CONDITIONS_SCENE_X4,
  PY_CONDITIONS_SCENE_X5,
} from "./py-conditions-scene-texts";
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

/* ============================================================
   FL52-rows-w7c (Director IM 02:59, the w3e allsteps census
   4eccd8e): the remaining steps s2/s4/s5 re-authored compact
   390x230 — the tall 390x680 canvas retired with its last
   step. Same truth, same typed labels, >= 16 u, geometry
   y 48..182 above the DWG plate (186..212).

   Disclosed retires (never a hide — the information moves to
   the surface that already carries it, the w8b/w7c idiom):
   - s2: the MCard verdict pair (ifBranch·executed /
     elseBranch·skipped) rides the narration card VERBATIM
     (content py-conditions.ts s2: «ينفَّذ أحدهما فقط ويُقفز
     فوق الآخر» + «يخفت فرع else تحت شريط «قُفز فوقه»»); the
     grade memory cell retires into the vars table's fresh
     grade row — the fresh edge IS the landing, the dot docks
     there (the s4 compact idiom).
   - s4: the CRow ladder retires (its code IS the panel rows —
     the w8b py-loops idiom); the indentation ruler retires (a
     decorative connector beside the ladder — the indent tokens
     stay ON the panel rows; the narration carries «الإزاحة
     الأعمق تفتح كتلة أعمق»); the MCard (s4Return «عاد صعودًا:
     الكتلة أُغلقت» + indentation·deeper) rides the narration
     VERBATIM (content py-conditions.ts s4).
   - s5: the relay connector (line + arrow polygon) retires —
     the lamp rides the beam pivot directly (a decorative
     connector; the flip beats kept); the MCard (ternaryLine +
     the hint echo) rides the narration VERBATIM (content
     py-conditions.ts s5: «فينقلب المرحّل إلى الفرع الصادق»).
   ============================================================ */

/* the parts win/lerp/clamp01 trio, local (the parts barrel keeps
   only the primitives the compact fits share) */
const clamp01L = (v: number) => Math.max(0, Math.min(1, v));
const winL = (t: number, a: number, b: number) => clamp01L((t - a) / (b - a));
const lerpL = (a: number, b: number, u: number) => a + (b - a) * u;

/* ---------- s2 (FL52-rows): two branches, no third, redrawn ---------- */

export function PyConditionsBranchFit({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-04 · CONDITIONS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s2Hint} />
        {/* D15-line machinery: the whole 5-row program runs — the bar
            sits on the taken body; the grade lands in the fresh row */}
        <PyCodePanel x={16} y={48} w={218} lineNumbers={false} size={16} active={2} lines={[
          [["score", "var(--net-violet)"], [" = ", "var(--ink-2)"], ["95", "var(--net-amber)"]],
          [["if ", "var(--net-amber)"], ["score >= 90", CYAN], [":", "var(--ink-2)"]],
          [["    ", "var(--ink-2)"], ...PY_CONDITIONS_SCENE_T6],
          [["else", "var(--net-amber)"], [":", "var(--ink-2)"]],
          [["    ", "var(--ink-2)"], ...PY_CONDITIONS_SCENE_T7],
        ]} />
        <PyVarsTable x={246} y={48} w={128} rowH={20} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "score", value: "95" }, { name: "grade", value: PY_CONDITIONS_SCENE_X1.trim(), fresh: true }]} />
        {/* the taken body breathes while the dot crosses (rides panel row 2) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.6] }} transition={{ delay: 0.5, duration: 2.3, times: [0, 0.25, 0.55, 1] }}>
          <GlowRect x={22} y={102} w={188} h={22} color={GREEN} tint={0.2} />
        </motion.g>
        {/* the else rows dim once the leap is drawn (the desktop idiom) */}
        <motion.rect x={22} y={128} width={188} height={48} rx={6} fill="var(--panel)"
          initial={{ opacity: 0 }} animate={{ opacity: 0.65 }} transition={{ delay: 2.5, duration: 0.5 }} />
        {/* the leap over else — dashed ribbon draws itself, the chip rides it */}
        <MPath d="M 236 124 C 292 146 322 158 332 168" color={DANGER} width={2} dash="6 6" delay={2.0} />
        <motion.g initial={{ opacity: 0, x: 236, y: 124 }} animate={{ opacity: [0, 1, 1, 0], x: [236, 296, 332, 332], y: [124, 152, 168, 168] }} transition={{ delay: 2.15, duration: 0.9, times: [0, 0.25, 0.85, 1], ease: "linear" }}>
          <Chip x={0} y={0} label={L.skipped} color={DANGER} fontSize={16} h={26} />
        </motion.g>
        <MStamp x={356} y={170} delay={3.0}><Check x={356} y={170} size={16} color={GREEN} /></MStamp>
        {/* the execution dot — leaves the if test, crosses the body,
            docks in the fresh grade row (the cell's retirement dock) */}
        <MTravel xs={[60, 110, 150, 190, 240, 262]} ys={[87, 113, 113, 111, 115, 118]} times={[0, 0.16, 0.34, 0.56, 0.78, 1]} delay={0.9} dur={1.9} />
      </motion.g>
    </Scene>
  );
}

/* ---------- s4 (FL52-rows): a condition within a condition ---------- */

/* the indent tokens (3 spaces per depth level — the desktop idiom) */
const IND1: Array<[string, string]> = [["   ", "var(--ink-2)"]];
const IND2: Array<[string, string]> = [["      ", "var(--ink-2)"]];
const SEG_F = [
  { a: 0, b: 0.16, from: 0, to: 0 }, { a: 0.16, b: 0.32, from: 0, to: 1 }, { a: 0.32, b: 0.5, from: 1, to: 1 },
  { a: 0.5, b: 0.64, from: 1, to: 2 }, { a: 0.64, b: 0.86, from: 2, to: 2 }, { a: 0.86, b: 1.001, from: 2, to: 0 },
];
/* the dive lanes: the dot rides the panel's own indent (row starts) */
const LANES_F = [36, 52, 68], ROWS_F = [61, 87, 113];

export function PyConditionsNestedFit({ labels: L, stepT }: { labels: PyConditionsLabels; stepT: number }) {
  const t = clamp01L(stepT);
  const s = SEG_F.find((g) => t >= g.a && t < g.b) ?? SEG_F[SEG_F.length - 1];
  const u = winL(t, s.a, s.b);
  const dx = lerpL(LANES_F[s.from], LANES_F[s.to], u);
  const dy = lerpL(ROWS_F[s.from], ROWS_F[s.to], u);
  const vWin = winL(t, 0.66, 0.76);
  return (
    <Scene title={L.title} dwg="DWG PY-04 · CONDITIONS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s4Hint} />
        {/* D15-line machinery: the whole nested program — the bar
            follows the dive; the ladder IS the panel rows */}
        <PyCodePanel x={16} y={48} w={218} lineNumbers={false} size={16} active={t < 0.16 ? 0 : t < 0.5 ? 1 : 2} lines={[
          [["if ", "var(--net-amber)"], ["logged_in", CYAN], [":", "var(--ink-2)"]],
          [...IND1, ["if ", "var(--net-amber)"], ["score >= 90", CYAN], [":", "var(--ink-2)"]],
          [...IND2, ...PY_CONDITIONS_SCENE_T8],
          [...IND1, ["else", "var(--net-amber)"], [":", "var(--ink-2)"]],
          [...IND2, ...PY_CONDITIONS_SCENE_T9],
        ]} />
        <PyVarsTable x={238} y={48} w={140} rowH={20} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "logged_in", value: "True" }, { name: "score", value: "95" },
            ...(vWin > 0 ? [{ name: "badge", value: `\u2066${PY_CONDITIONS_SCENE_X2.trim()}\u2069`, fresh: true }] : [])]} />
        {/* nested blocks light per depth (the rows the dot is inside) */}
        <g opacity={0.35 + 0.65 * winL(t, 0.24, 0.34)}>
          <GlowRect x={22} y={76} w={188} h={48} color={GREEN} />
        </g>
        <g opacity={winL(t, 0.58, 0.68)}>
          <GlowRect x={22} y={102} w={188} h={22} color={GREEN} tint={0.2} />
        </g>
        <Lbl x={196} y={113} size={16} fill={ACC}>{L.deeper}</Lbl>
        {/* the badge value stamps below the table (the fresh edge above marks the landing) */}
        <g transform={`translate(308 164) scale(${1.4 - 0.4 * vWin}) translate(-308 -164)`} opacity={vWin}>
          <Lbl x={308} y={164} size={18} weight={800} fill={GREEN}>{PY_CONDITIONS_SCENE_X2.trim()}</Lbl>
        </g>
        <g opacity={winL(t, 0.76, 0.84)}>
          <Check x={356} y={164} size={16} color={GREEN} />
        </g>
        {/* the dot dives one level deeper per beat, then climbs back */}
        <g transform={`translate(${dx} ${dy})`}><MDot /></g>
      </motion.g>
    </Scene>
  );
}

/* ---------- s5 (FL52-rows): choosing in one line ---------- */

export function PyConditionsTernaryFit({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-04 · CONDITIONS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s5Hint} />
        {/* D15-line machinery: the score line + the WHOLE ternary in
            one bar row (the statement is one line of Python) */}
        <PyCodePanel x={16} y={48} w={358} lineNumbers={false} size={16} active={1} lines={[
          [["score", "var(--net-violet)"], [" = ", "var(--ink-2)"], ["72", "var(--net-amber)"]],
          <text key="ternary-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill="var(--net-violet)">label</tspan><tspan fill="var(--ink-2)"> = </tspan><tspan fill={GREEN}>{PY_CONDITIONS_SCENE_X3}</tspan>
            <tspan fill="var(--net-amber)"> if </tspan><tspan fill={CYAN}>score {">="} 60</tspan><tspan fill="var(--net-amber)"> else </tspan><tspan fill={DANGER}>{PY_CONDITIONS_SCENE_X4}</tspan>
          </text>,
        ]} />
        <PyVarsTable x={16} y={108} w={150} rowH={18} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "score", value: "72" }, { name: "label", value: `\u2066${PY_CONDITIONS_SCENE_X5.trim()}\u2069`, fresh: true }]} />
        {/* the lamp feeds the relay (the connector line + arrow retire —
            the bulb rides the beam pivot directly) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
          <MBulb x={270} y={120} />
          <motion.circle cx={270} cy={120} r={12} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.6] }} transition={{ delay: 0.9, duration: 0.9, times: [0, 0.45, 1] }} />
        </motion.g>
        {/* the flip — the beam tilts and settles on the true side */}
        <motion.g initial={{ rotate: 0 }} animate={{ rotate: [0, -6, 3, -6] }} transition={{ delay: 1.5, duration: 1.3, times: [0, 0.4, 0.7, 1], ease: "easeInOut" }} style={{ transformOrigin: "270px 142px" }}>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 0.5 }}>
            <Aura x={200} y={142} r={18} color={GREEN} pulse={false} />
          </motion.g>
          <line x1={200} y1={142} x2={340} y2={142} stroke={ACC} strokeWidth={3} strokeLinecap="round" />
          <circle cx={200} cy={142} r={13} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
          <motion.circle cx={200} cy={142} r={13} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 2.0, duration: 0.4 }} />
          <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.4 }} transition={{ delay: 2.0, duration: 0.4 }}>
            <circle cx={340} cy={142} r={13} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
          </motion.g>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
          <Lbl x={200} y={176} size={16} weight={700} fill={GREEN}>{L.trueChip}</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.45] }} transition={{ delay: 1.3, duration: 1.2, times: [0, 0.5, 1] }}>
          <Lbl x={340} y={176} size={16} weight={700} fill={DANGER}>{L.falseChip}</Lbl>
        </motion.g>
        {/* the result stamps beside the fresh label row (the value lands in the table) */}
        <MStamp x={176} y={150} delay={3.15}><Check x={176} y={150} size={16} color={GREEN} /></MStamp>
      </motion.g>
    </Scene>
  );
}
