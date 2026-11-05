"use client";

/* ============================================================
   Py-dicts scene — MOBILE composition (D14-py phone lane).
   Authored AT the phone width (the 960×540 stage scaled labels
   to ~4.6 px below 640 px — the P1 reject): Scene 390×680 =
   title, ≤3-line hint lane, geometry y 110..430, note card
   y 446..636; nothing under 16 u. Same truth, zero copied data
   (TEAM §12): desktop steps re-stacked, the SAME typed labels
   + Arabic literals by reference; the D14 story stays intact —
   the scanner sweeps while the key chip takes the DIRECT jump
   in ONE beat; code lines stay LTR islands under data-dw-code
   (Q3.5 — card readouts too). One importer: py-dicts-scene.tsx
   (useNarrowViewport(640), SSR-safe D4l).

   D15-line (FINISH-LINE 20, ORDERS 20:58 item 3): every step RUNS
   its line and carries its variables — the SHARED PyCodePanel
   (bar on the running statement) + PyVarsTable (rowH 22, size 16)
   replace the fake MCode bands, the py-tuples mobile idiom —
   disclosed, never a shrink. The vars cell sits at y 150..212
   (s4: y 174..280 grown), INSIDE the unfocused stage card's
   first view (the window clips the composition below ≈296 u —
   the law: tests/ci/py-dicts-phone-vars.test.mjs). The geometry
   band re-stacks below the cell; every drawer/stamp/print truth
   survives. Steps 4–5 in py-dicts-scene-mobile-parts.tsx.

   FL65-w8b (Director 19:02, the census-red PYTHON rows): the
   census steps s1 + s3 ride the COMPACT 390x230 bounded-fit
   redraws in py-dicts-scene-mobile-steps.tsx (the FL27/w7c
   pattern) — the 680 canvas kept the uncensus'd s2/s4/s5.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { SlotDashed, Fade, Pop, ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, lerp, win, flyerAt } from "./py-dicts-kit";
import type { PyDictsLabels } from "./py-dicts-labels";
import { pyDictsTexts } from "./py-dicts-scene-texts"; /* ORDERS 18:00 — per-locale keys: AR truth + EN mirror */
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { CodeTspan } from "../scene-text"; /* Arabic code tokens ride LTR islands — plain tspans let the bidi run merge key:colon:value into ONE rtl run */
import { Hint, MCard, MDrawer, MMissing, MKeyChip, tok, StepOrder, StepComprehension } from "./py-dicts-scene-mobile-parts";
import { PyDictsCabinetFit, PyDictsGetFit } from "./py-dicts-scene-mobile-steps";
import { PyCodePanel, PyVarsTable, PyLitValue } from "./py-code-panel";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";

const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = []; let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

export function PyDictsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyDictsLabels;
}) {
  /* FL65-w8b: the census-red steps s1 + s3 ride the compact
     390x230 bounded-fit redraws (the FL27/w7c pattern) — the
     680 canvas keeps the uncensus'd s2/s4/s5 until their own order. */
  if (step === 0) return <PyDictsCabinetFit labels={L} />;
  if (step === 2) return <PyDictsGetFit labels={L} />;
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 1 ? <StepJump labels={L} /> : null}
      {step === 3 ? <StepOrder labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepComprehension labels={L} /> : null}
    </Scene>
  );
}

const CAB_Y = [236, 304, 372];

const CELL_X = [21, 109, 197, 285];
const RACE_Y = [342, 376, 410];
const SCAN_T = [1.0, 1.69, 2.43]; /* scanner arrivals (linear) */

function StepJump({ labels: L }: { labels: PyDictsLabels }) {
  const T = pyDictsTexts(L.lang);
  const JUMP_W = tok(T.X4);
  const cells = [T.T1, T.T7, T.T11, T.T10];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the hash-lookup row RUNS + the city table */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0}
        lines={[<text key="hash-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>city</tspan><tspan fill={INK2}>{" = "}</tspan><tspan fill={VIOLET}>user</tspan>
          <CodeTspan text={T.X4} fill={CYAN} />
        </text>]} />
      {/* D15 §8: the lookup binds city (python3 AR: user["المدينة"] → "الرياض";
          EN: user["city"]) — the desktop s2 row, mirrored */}
      <Fade delay={2.0} y={8}>
        <PyVarsTable x={16} y={150} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "city", value: `\u2066${T.T5[1].v}\u2069`, fresh: true }]} />
      </Fade>
      <Fade delay={0.3}><Lbl x={195} y={230} size={16} weight={700} fill={CYAN}>list</Lbl></Fade>
      {cells.map((c, i) => (
        <Fade key={c} delay={0.5 + i * 0.1}>
          <rect x={CELL_X[i]} y={246} width={84} height={48} rx={10} fill="var(--card)" stroke={INK3} strokeWidth={1.8} />
          <Lbl x={CELL_X[i] + 42} y={271} size={16} weight={600} fill={INK2}>{c}</Lbl>
        </Fade>
      ))}
      <motion.rect x={17} y={242} width={92} height={56} rx={10} fill="none" stroke={AMBER} strokeWidth={2.4}
        initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, 88, 176, 264] }}
        transition={{ delay: 1.0, duration: 2.3, times: [0, 0.3, 0.62, 0.9], ease: "linear", opacity: { delay: 1.0, duration: 0.2 } }} />
      {[0, 1, 2].map((i) => (
        <motion.rect key={`miss-${i}`} x={CELL_X[i]} y={246} width={84} height={48} rx={10} fill={AMBER}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0] }} transition={{ delay: SCAN_T[i], duration: 0.5, times: [0, 0.35, 1] }} />
      ))}
      <motion.rect x={CELL_X[3]} y={246} width={84} height={48} rx={10} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.16] }} transition={{ delay: 3.07, duration: 0.5, times: [0, 0.35, 1] }} />
      <Pop x={327} y={232} delay={3.35}><Check x={327} y={232} size={17} color={GREEN} /></Pop>
      <Fade delay={0.5}><Lbl x={195} y={306} size={16} fill={INK2}>4 scans</Lbl></Fade>
      <Fade delay={0.35}><Lbl x={195} y={326} size={16} weight={700} fill={GREEN}>dict</Lbl></Fade>
      {T.T5.map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.18, duration: 0.4 }}>
          <MDrawer x={75} y={RACE_Y[i]} h={32} k={d.k} v={d.v} hot={d.hot} />
        </motion.g>
      ))}
      <motion.path d="M 110 146 L 150 353 L 195 392" fill="none" stroke={GREEN} strokeWidth={2} opacity={0.7}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.6, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 110, y: 146 }} animate={{ opacity: [0, 1, 1, 0], x: [110, 150, 195], y: [146, 353, 392] }}
        transition={{ delay: 1.0, duration: 0.85, times: [0, 0.5, 1], ease: "linear", opacity: { delay: 1.0, duration: 0.85, times: [0, 0.08, 0.9, 1] } }}>
        <MKeyChip w={JUMP_W} label={T.X4} color={GREEN} />
      </motion.g>
      <motion.rect x={75} y={376} width={240} height={32} rx={9} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.15, 0] }} transition={{ delay: 1.78, duration: 0.6, times: [0, 0.3, 1] }} />
      <Pop x={335} y={392} delay={1.95}><Check x={335} y={392} size={17} color={GREEN} /></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.directJump}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>user</tspan><CodeTspan text={T.X4} fill={CYAN} />
          </Lbl>
        </g>
        <Lbl x={195} y={546} size={16} fill={INK2}>{L.hashJump}</Lbl>
      </MCard>
    </motion.g>
  );
}


