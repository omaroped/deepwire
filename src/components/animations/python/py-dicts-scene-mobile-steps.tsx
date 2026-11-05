"use client";

/* ============================================================
   Py-dicts scene — MOBILE STEPS — FL65-w8b COMPACT REDRAW
   (Director 19:02; claim docs/team/claims/FL65-py-phone-fit-w8b.md).
   The D14 390x680 canvas rendered s1+s3 at 592.8/540.5 css tall on
   the bounded 240/184 u band — clip 353/357, svgOver 352.8/356.5
   (the d18-fit tall-svg class, 8 census rows RED).

   THE FIX PATTERN IS W7C'S (py-variables FL52 + py-libraries FL27):
   the census-red steps re-authored at 390x230 (rendered 200.5/182.8 px
   — the whole svg INSIDE the band, the accepted py-libraries-s1
   signature): hint <= 2 lines at y 18/36, geometry y 48..182 above
   the DWG plate (top 186), every Lbl size >= 16 u, labels by
   reference (PyDictsLabels + pyDictsTexts; zero inline bilingual),
   the SAME truth re-laid-out. Row pitch follows the proven densities:
   the hint's own 18 u two-line pitch and the old plate's 26 u
   bbox-in-26 box (1 u air) — the key chips ride h16 boxes (the same
   ratio the accepted MDrawer plate h26 carried at 16 u).

   Phone-local compact pieces (the accepted py-libraries VarsRow
   idiom — the shared PyVarsTable's 40 u chrome cannot fit the 230
   canvas; the row carries data-dw-vars so the §8 phone-vars probe
   still finds the cell, visible in the first view at BOTH widths):
   - VarsRow: the one binding at h22 (name = value + the §8 title
     right-anchored), green fresh bar.
   - KeyChipRow: the cabinet drawer INLINE inside ONE cabinet rect
     (violet key chip h16 + the value right-anchored, 19 u pitch) —
     the straddling plate/handle of the parts MDrawer are decorative
     chrome; the key->value pair (the drawer's truth) is fully drawn.
   - MissingRow: the danger-dashed absent-key row (MMissing inline).

   Disclosed retires (never a hide — the narration card below the
   stage already carries the teaching VERBATIM, w7c precedent):
   - s1 MCard «أزواج مفتاح:قيمة» + «المفتاح→القيمة»: the cabinet
     narration carries «القاموس يخزّن أزواجًا، كل مفتاح يقود إلى
     قيمته»; s1's Pop check (the hot chip's accent carries it).
   - s3 notFound/noCrash chips + MCard: the get narration carries
     «فلا ينهار البرنامج» + «علامة الغياب» + the «—» badge to the
     pocket («تعود الشارة "—" إلى الجيب بدل الإنذار»); the missing
     row + pocket + both flights stay on stage.
   Steps 2/4/5 (the uncensus'd s2/s4/s5) stay on the 680 composition
   in py-dicts-scene-mobile.tsx until their own order.
   File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Check, Cross } from "../shared";
import { ACC, CYAN, GREEN, VIOLET, DANGER, Fade, Pop } from "./py-dicts-kit";
import type { PyDictsLabels } from "./py-dicts-labels";
import { pyDictsTexts } from "./py-dicts-scene-texts";
import { PyCodePanel, PyLitValue } from "./py-code-panel";
import { CodeTspan } from "../scene-text";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)", CARD = "var(--card)";
const STAGE = "var(--stage-ink)";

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

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [18, 36] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* the one-binding §8 row (data-dw-vars so the phone-vars probe finds
   it; green fresh bar) — the PyVarsTable DOM shape: the NAME and the
   VALUE ride SEPARATE text nodes (the cell-order probe governs the
   value's brace carrier per text), the value an LTR island */
function VarsRow({ y, name, valueNode, value, title }: {
  y: number; name: string; valueNode?: React.ReactNode; value: string; title: string;
}) {
  return (
    <g data-dw-vars="true">
      <rect x={36} y={y - 11} width={4} height={22} rx={2} fill={GREEN} />
      <g data-dw-code="true">
        <Lbl x={52} y={y} size={16} anchor="start" fill={VIOLET} weight={700}>{name}</Lbl>
      </g>
      {valueNode ? (
        <text x={300} y={y} className="svg-lbl" fontSize={16} textAnchor="end" dominantBaseline="middle" fill={INK2}
          style={{ whiteSpace: "pre", direction: "ltr", unicodeBidi: "isolate" }} data-dw-code="true" aria-label={value}>
          {valueNode}
        </text>
      ) : (
        <g data-dw-code="true">
          <Lbl x={300} y={y} size={16} anchor="end" fill={GREEN}>{value}</Lbl>
        </g>
      )}
      <Lbl x={374} y={y} size={16} anchor="end" fill={INK2}>{title}</Lbl>
    </g>
  );
}

/* the cabinet: ONE container rect, the drawers as inline rows
   (violet key chip h16 + the value right-anchored, 19 u pitch) */
function Cabinet({ x, y, w, rows, hot = 0, delayBase = 0.9 }: {
  x: number; y: number; w: number; rows: Array<{ k: string; v: string }>; hot?: number; delayBase?: number;
}) {
  const h = 16 + rows.length * 18;
  return (
    <g>
      <motion.rect x={x} y={y} width={w} height={h} rx={12} fill="var(--panel)" stroke={ACC} strokeWidth={2}
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.8, ease: "linear", opacity: { delay: 0.35, duration: 0.3 } }} />
      {rows.map((d, i) => {
        const cy = y + 16 + i * 18;
        const pw = Math.max(48, Math.round(0.52 * 16 * d.k.length) + 18);
        return (
          <motion.g key={d.k} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delayBase + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
            <rect x={x + 10} y={cy - 8} width={pw} height={16} rx={6} fill={VIOLET} opacity={i === hot ? 1 : 0.82} />
            <Lbl x={x + 10 + pw / 2} y={cy + 0.5} size={16} weight={700} fill={CARD}>{d.k}</Lbl>
            {i === hot ? <rect x={x + 6} y={cy - 10} width={w - 12} height={20} rx={7} fill={ACC} opacity={0.08} /> : null}
            <Lbl x={x + w - 12} y={cy + 0.5} size={16} weight={600} anchor="end" fill={i === hot ? ACC : INK2}>{d.v}</Lbl>
          </motion.g>
        );
      })}
    </g>
  );
}

/* the absent key: danger-dashed row + danger key chip */
function MissingRow({ y, k }: { y: number; k: string }) {
  const pw = Math.max(48, Math.round(0.52 * 16 * k.length) + 18);
  return (
    <g>
      <rect x={216} y={y - 13} width={158} height={26} rx={9} fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="6 5" />
      <rect x={226} y={y - 10} width={pw} height={20} rx={7} fill={DANGER} opacity={0.92} />
      <Lbl x={226 + pw / 2} y={y + 0.5} size={16} weight={700} fill={CARD}>{k}</Lbl>
    </g>
  );
}

/* ---------- s1 (census rows 1..4): the cabinet, redrawn ---------- */

export function PyDictsCabinetFit({ labels: L }: { labels: PyDictsLabels }) {
  const T = pyDictsTexts(L.lang);
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* D15-line: the dict-literal row RUNS (bar on it) */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0}
          lines={[<text key="dict-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={VIOLET}>user</tspan><tspan fill={INK2}>{" = {"}</tspan><CodeTspan text={T.T1} fill={GREEN} />
            <tspan fill={INK2}>{": "}</tspan><CodeTspan text={T.T2} fill={CYAN} /><tspan fill={INK2}>{", …}"}</tspan>
          </text>]} />
        {/* the §8 binding row (data-dw-vars): user = {T1: T2} */}
        <VarsRow y={100} name="user" title={L.varsTitle}
          valueNode={<PyLitValue open="{" close="}" items={[T.T1, T.T2]} sep=": " />}
          value={`{${T.T1}: ${T.T2}}`} />
        {/* the cabinet: one drawer row per pair, hot = the first */}
        <Cabinet x={16} y={112} w={358} rows={T.T3.map((d) => ({ k: d.k, v: d.v }))} hot={0} />
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): the safe .get, redrawn ---------- */

export function PyDictsGetFit({ labels: L }: { labels: PyDictsLabels }) {
  const T = pyDictsTexts(L.lang);
  const phone = T.T7.slice(1, -1);
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* D15-line: the .get default row RUNS */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0}
          lines={[<text key="get-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={VIOLET}>phone</tspan><tspan fill={INK2}>{" = "}</tspan><tspan fill={VIOLET}>user</tspan>
            <tspan fill={CYAN}>{".get("}</tspan><CodeTspan text={T.T7} fill={GREEN} />
            <tspan fill={CYAN}>{", "}</tspan><tspan fill={GREEN}>{'"\u2014"'}</tspan><tspan fill={CYAN}>{")"}</tspan>
          </text>]} />
        {/* the §8 binding row: the fallback lands in phone */}
        <VarsRow y={100} name="phone" title={L.varsTitle} value={`\u2066"\u2014"\u2069`} />
        {/* the cabinet drawers (left column) */}
        <Cabinet x={16} y={112} w={188} rows={T.T3.map((d) => ({ k: d.k, v: d.v }))} hot={-1} />
        {/* the absent key + the safe pocket (right column) */}
        <Fade delay={1.0}><MissingRow y={125} k={phone} /></Fade>
        <motion.rect x={216} y={112} width={158} height={26} rx={9} fill={DANGER}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 2.55, duration: 0.5, times: [0, 0.35, 1] }} />
        <Fade delay={2.65}><Cross x={356} y={125} size={16} color={DANGER} /></Fade>
        <Fade delay={0.7}>
          <rect x={216} y={146} width={158} height={32} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.6} />
          <Lbl x={288} y={166} size={16} weight={700} fill={INK2}>{L.getSafe}</Lbl>
        </Fade>
        <Pop x={356} y={162} delay={3.85}><Check x={356} y={162} size={16} color={GREEN} /></Pop>
        {/* the key chip leaves the code row and lands on the missing row;
            the "—" badge returns from the pocket instead of the alarm */}
        <motion.path d="M 330 64 L 340 96 L 340 112 L 305 125" fill="none" stroke={CYAN} strokeWidth={1.8} opacity={0.5}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.3, duration: 1.2, ease: "linear" }} />
        <motion.g initial={{ opacity: 0, x: 330, y: 64 }} animate={{ opacity: [0, 1, 1, 0], x: [330, 340, 340, 305], y: [64, 96, 112, 125] }}
          transition={{ delay: 1.3, duration: 1.3, times: [0, 0.25, 0.6, 1], ease: "linear", opacity: { delay: 1.3, duration: 1.3, times: [0, 0.06, 0.93, 1] } }}>
          <g transform="translate(0 0)"><MKeyChipFly w={Math.round(0.52 * 16 * T.X6.length) + 26} label={T.X6} /></g>
        </motion.g>
        <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1, 1, 1] }}
          transition={{ delay: 2.8, duration: 0.5, times: [0, 0.2, 0.7, 1] }} style={{ transformOrigin: "288px 162px" }}>
          <g transform="translate(288 162)"><MKeyChipFly w={46} label={'"\u2014"'} color={GREEN} /></g>
        </motion.g>
        <motion.g initial={{ opacity: 0, x: 288, y: 162 }} animate={{ opacity: [0, 0, 1, 1], x: [288, 288, 266, 244], y: [162, 162, 138, 110] }}
          transition={{ delay: 3.2, duration: 0.6, times: [0, 0.1, 0.55, 1], ease: "linear", opacity: { delay: 3.2, duration: 0.2 } }}>
          <g transform="translate(0 0)"><MKeyChipFly w={46} label={'"\u2014"'} color={GREEN} /></g>
        </motion.g>
      </motion.g>
    </Scene>
  );
}

/* the flying key chip (the parts MKeyChip, local origin) */
function MKeyChipFly({ w, label, color = CYAN }: { w: number; label: string; color?: string }) {
  return (
    <g data-dw-code="true">
      <rect x={-w / 2} width={w} height={26} rx={13} y={-13} fill={CARD} stroke={color} strokeWidth={1.6} className="dw-glow-python" />
      <Lbl x={0} y={0.5} size={16} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}
