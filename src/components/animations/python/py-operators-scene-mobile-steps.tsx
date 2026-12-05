"use client";

/* ============================================================
   Py-operators scene — MOBILE STEPS — FL65-w8b COMPACT REDRAW
   (Director 19:02; claim docs/team/claims/FL65-py-phone-fit-w8b.md).
   The D14 390x680 canvas rendered s1+s3 at 592.8/540.5 css tall on
   the bounded 240/184 u band — clip 353/357, svgOver 352.8/356.5
   (the d18-fit tall-svg class, 8 census rows RED).

   THE FIX PATTERN IS W7C'S (py-variables FL52 + py-libraries FL27):
   the census-red steps re-authored at 390x230 (rendered 200.5/182.8 px
   — the whole svg INSIDE the band, the accepted py-libraries-s1
   signature): hint <= 2 lines at y 18/36, geometry y 48..182 above
   the DWG plate (top 186), every Lbl size / Chip fontSize >= 16 u,
   labels by reference (PyOperatorsLabels; zero inline bilingual), the
   SAME truth re-laid-out.

   s1 (arith): the running line (bar on it), the a/b/r §8 rows (the
   phone-local VarsRow idiom in one data-dw-vars group + the float
   tag on r), and the FOUR operation rows compressed to h24 rects
   (7 op 2 = result — the operands/op/result stamps keep their beats).
   Disclosed retire: the MCard's resultSlot caption (EVERY row's
   result slot IS the caption's subject; the narration card carries
   the teaching).
   s3 (power): the two running lines (bar flips at the halfway beat),
   the x/ok §8 rows, and the power ladder re-laid HORIZONTAL (the 7
   rung powers 2..1024 as wire chips — the vertical 24 u pitch could
   not fit 7 labelled rungs beside the program; the same sequence,
   same ACC highlight on 1024, the climber keeps its HOP_W beats as a
   hop along the wire), then the two comparison gates side by side
   (the code's own 7 >= 7 -> True first, then 7 < 3 -> False — the
   desktop's third == gate retires disclosed; stamps + checks kept,
   the badges clear of their verdict chips).
   Steps 2/4/5 ride their own compact redraws (py-operators-scene-mobile
   + -parts); the 390x680 canvas is retired on every step.
   File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import type { PyOperatorsLabels } from "./py-operators-labels";
import { PyCodePanel } from "./py-code-panel";
import { Stamp } from "./py-operators-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { wrapHintLines as wrapLines } from "./py-hint-wrap";

const ACC = "var(--mod-python)", CYAN = "var(--net-cyan)", GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)", VIOLET = "var(--net-violet)", DANGER = "var(--danger)";
const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (u: number) => u * u * (3 - 2 * u);

/* the WIDTH-AWARE balanced 2-line wrap — the greedy char-count wrap
   dropped the EN hints' third line (content loss, the 02:18 + 02:25
   reopens: py-modules s1 lost «importing makes it a module»,
   py-operators s3 was cut right before «False»); the balanced split
   keeps EVERY word on stage in exactly 2 lines, balanced on the
   RENDERED width (an Arabic glyph renders ~8.6 u at 16 u, a Latin one
   ~6.4 — the 90a2ccf8 lesson: a char-count wrap let a 40-char AR line
   cross the top corner brackets). Single line only when it renders
   <= ~300 u (a Plex-rendered line <= ~330 u, centred clear of the brackets at 26/364). */
const estW = (s: string): number => {
  let w = 0;
  for (const c of s) w += /[\u0600-\u06FF\u0750-\u077F]/.test(c) ? 8.6 : 6.4;
  return w;
};

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [17, 37] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* the phone-local compact §8 box (one data-dw-vars group): title row
   + one name/value row per binding at `pitch` u — the ArithFit idiom,
   shared by the s2/s4/s5 redraws (the PyVarsTable's 40 u chrome cannot
   fit beside a multi-row program in the bounded canvas) */
export function VarsBox({ x, y, w, title, rows, pitch = 21 }: {
  x: number; y: number; w: number; title: string; pitch?: number;
  rows: Array<{ name: string; value: string; fresh?: boolean }>;
}) {
  const h = 46 + (rows.length - 1) * pitch;
  return (
    <g data-dw-vars="true">
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1} opacity={0.98} />
      <Lbl x={x + 16} y={y + 14} size={16} weight={700} anchor="start" fill={INK2}>{title}</Lbl>
      {rows.map((r, i) => {
        const ry = y + 34 + i * pitch;
        return (
          <g key={r.name}>
            {r.fresh ? <rect x={x + 4} y={ry - 7} width={3} height={14} rx={1.5} fill={GREEN} /> : null}
            <Lbl x={x + 16} y={ry} size={16} anchor="start" fill={STAGE}>{r.name}</Lbl>
            <Lbl x={x + w - 14} y={ry} size={16} anchor="end" fill={r.fresh ? GREEN : INK2}>{r.value}</Lbl>
          </g>
        );
      })}
    </g>
  );
}

/* ---------- s1 (census rows 1..4): arithmetic, redrawn ---------- */

const ARITH = [
  { op: "+", res: "9", c: GREEN, at: 0.3 }, { op: "-", res: "5", c: AMBER, at: 0.55 },
  { op: "*", res: "14", c: VIOLET, at: 0.8 }, { op: "/", res: "3.5", c: DANGER, at: 1.05 },
];

export function PyOperatorsArithFit({ labels: L }: { labels: PyOperatorsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-03 · OPERATORS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* D15-line: the running line (the bar ON it) — the hint band
            (ys 17/37) clears the card top 52 by >= 4.7 px and the four
            rows below keep the band 87..183 clear of the DWG plate
            (the 02:25 reopen: row 4 sat ON the plate at 194) */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0}
          lines={[[["r", VIOLET], [" = ", INK2], ["a", "var"], [" / ", "op"], ["b", "var"]]]} />
        {/* the a/b/r §8 rows (one data-dw-vars group) + the float tag */}
        <g data-dw-vars="true">
          <rect x={246} y={54} width={128} height={88} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1} opacity={0.98} />
          <Lbl x={262} y={68} size={16} weight={700} anchor="start" fill={INK2}>{L.varsTitle}</Lbl>
          {[["a", "7", false], ["b", "2", false], ["r", "3.5", true]].map(([nm, v, fresh], i) => (
            <g key={nm as string}>
              {fresh ? <rect x={250} y={82 + i * 21} width={3} height={14} rx={1.5} fill={GREEN} /> : null}
              <Lbl x={262} y={88 + i * 21} size={16} anchor="start" fill={STAGE}>{nm as string}</Lbl>
              <Lbl x={360} y={88 + i * 21} size={16} anchor="end" fill={fresh ? GREEN : INK2}>{v as string}</Lbl>
            </g>
          ))}
        </g>
        <Lbl x={360} y={154} size={16} anchor="end" fill={DANGER}>float</Lbl>
        {/* the four operation rows (7 op 2 = result) — pitch 24 (the
            rows ride edge to edge, the hairline strokes separate them),
            the last row bottom 182, 4 u air above the DWG plate (186) */}
        {ARITH.map((t, i) => {
          const y = 99 + i * 24;
          return (
            <g key={t.op}>
              <motion.rect x={16} y={y - 12} width={224} height={24} rx={8} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: t.at, ...EASE }} />
              <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: [-18, -5, 0] }} transition={{ delay: t.at + 0.15, duration: 0.5, times: [0, 0.7, 1], ease: "linear", opacity: { delay: t.at + 0.15, duration: 0.2 } }}>
                <Lbl x={44} y={y + 1} size={17} weight={700} fill={CYAN}>7</Lbl>
              </motion.g>
              <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.4, 1] }} transition={{ delay: t.at + 0.45, duration: 0.55, times: [0, 0.5, 1], ease: "linear" }} style={{ transformOrigin: `72px ${y}px` }}>
                <Lbl x={72} y={y + 1} size={18} weight={800} fill={t.c}>{t.op}</Lbl>
              </motion.g>
              <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: [18, 5, 0] }} transition={{ delay: t.at + 0.15, duration: 0.5, times: [0, 0.7, 1], ease: "linear", opacity: { delay: t.at + 0.15, duration: 0.2 } }}>
                <Lbl x={100} y={y + 1} size={17} weight={700} fill={CYAN}>2</Lbl>
              </motion.g>
              <Stamp at={t.at + 0.8} ox={190} oy={y} from={0.6}>
                <Lbl x={158} y={y + 1} size={16} fill={INK2}>=</Lbl>
                <rect x={170} y={y - 12} width={56} height={24} rx={8} fill="var(--panel)" stroke={t.c} strokeWidth={1.8} />
                <Lbl x={198} y={y + 1} size={17} weight={800} fill={t.c}>{t.res}</Lbl>
              </Stamp>
            </g>
          );
        })}
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): power, redrawn ---------- */

const RUNGS = ["2", "4", "8", "16", "64", "256", "1024"]; /* 7 of 10 — the wire pitch */
const HOP_W: Array<[number, number]> = [[0.3, 0.38], [0.42, 0.5], [0.54, 0.62]];
const smoothHop = (u: number) => smooth(clamp01(u));

export function PyOperatorsPowerFit({ labels: L, stepT = 1 }: { labels: PyOperatorsLabels; stepT?: number }) {
  const t = clamp01(stepT);
  /* the climber's level + hop progress along the horizontal wire */
  let lvl = 0, hu = 0;
  for (let k = 0; k < 3; k++) {
    if (t >= HOP_W[k][1]) lvl = k + 1;
    else if (t >= HOP_W[k][0]) { lvl = k; hu = clamp01((t - HOP_W[k][0]) / (HOP_W[k][1] - HOP_W[k][0])); }
  }
  const hx = 40 + (lvl + smoothHop(hu)) * 50;
  const hy = 125 - 10 * Math.sin(Math.min(1, hu) * Math.PI);
  return (
    <Scene title={L.title} dwg="DWG PY-03 · OPERATORS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* D15-line: the two running lines (the bar flips at halfway) */}
        <PyCodePanel x={16} y={52} w={218} lineNumbers={false} size={16} active={t < 0.5 ? 0 : 1}
          lines={[[["x", VIOLET], [" = ", INK2], ["2", "lit"], [" ** ", "op"], ["10", "lit"]],
                  [["ok", VIOLET], [" = ", INK2], ["7", "lit"], [" >= ", "op"], ["7", "lit"]]]} />
        {/* the x/ok §8 rows (one data-dw-vars group) */}
        <g data-dw-vars="true">
          <rect x={246} y={54} width={128} height={68} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1} opacity={0.98} />
          <Lbl x={262} y={68} size={16} weight={700} anchor="start" fill={INK2}>{L.varsTitle}</Lbl>
          <Lbl x={262} y={88} size={16} anchor="start" fill={STAGE}>x</Lbl>
          <Lbl x={360} y={88} size={16} anchor="end" fill={INK2}>1024</Lbl>
          <Lbl x={262} y={109} size={16} anchor="start" fill={STAGE}>ok</Lbl>
          <Lbl x={360} y={109} size={16} anchor="end" fill={t < 0.5 ? INK2 : GREEN}>True</Lbl>
        </g>
        {/* the power wire (the ladder re-laid horizontal): 2 .. 1024 */}
        <line x1={20} y1={137} x2={368} y2={137} stroke={INK3} strokeWidth={2} />
        {RUNGS.map((v, i) => (
          <g key={v}>
            <rect x={18 + i * 50} y={125} width={44} height={24} rx={8} fill="var(--card)" />
            <rect x={18 + i * 50} y={125} width={44} height={24} rx={8} fill={ACC} opacity={i === 6 ? 0.14 : 0} />
            <rect x={18 + i * 50} y={125} width={44} height={24} rx={8} fill="none" stroke={i === 6 ? ACC : "var(--hairline)"} strokeWidth={i === 6 ? 2.4 : 1.6} />
            <Lbl x={40 + i * 50} y={141} size={16} weight={i === 6 ? 800 : 600} fill={i === 6 ? ACC : INK2}>{v}</Lbl>
          </g>
        ))}
        {/* the hopper (the climber keeps its HOP_W beats) */}
        <g transform={`translate(${hx} ${hy})`}>
          <Aura x={0} y={0} r={14} color={ACC} pulse={false} />
          <circle cx={0} cy={0} r={8} fill={ACC} className="dw-glow-python" />
        </g>
        {/* the two comparison gates, side by side — THE CODE'S OWN
            COMPARISON FIRST (the 02:25 reopen: the ok = 7 >= 7 line's
            gate must read 7 >= 7 -> True like the code; the desktop's
            third == gate retires disclosed — the narration card names
            == verbatim). The row re-lays at y 166 with each badge AFTER
            its verdict chip (>= 3 u air): the old x0+164 badge sat
            7 u INSIDE the True/False chip (the 02:25 cover). The
            connector stubs retire — the row had 12 spare units, the
            chips ride adjacent, the flow reads through adjacency. */}
        {([[{ expr: "7 >= 7", op: ">=", ok: true, res: "True", at: 1.7, xExpr: 64, xOp: 90, xRes: 142, xB: 182, wRes: 54 },
           { expr: "7 < 3", op: "<", ok: false, res: "False", at: 2.25, xExpr: 246, xOp: 270, xRes: 324, xB: 365.5, wRes: 60 }]][0]).map((r) => (
          <g key={r.op}>
            <Lbl x={r.xExpr} y={166} size={16} weight={700} anchor="end" fill={STAGE}>{r.expr}</Lbl>
            <Stamp at={r.at} ox={r.xOp} oy={166} from={0.6}><Chip x={r.xOp} y={166} label={r.op} color={VIOLET} fontSize={16} h={24} w={44} /></Stamp>
            <Stamp at={r.at + 0.7} ox={r.xRes} oy={166}><Chip x={r.xRes} y={166} label={r.res} color={r.ok ? GREEN : DANGER} fontSize={16} h={24} w={r.wRes} /></Stamp>
            <Stamp at={r.at + 0.95} ox={r.xB} oy={166} from={0.3}>{r.ok ? <Check x={r.xB} y={166} size={16} color={GREEN} /> : <Cross x={r.xB} y={166} size={16} color={DANGER} />}</Stamp>
          </g>
        ))}
      </motion.g>
    </Scene>
  );
}
