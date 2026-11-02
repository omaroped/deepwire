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
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepCabinet labels={L} /> : null}
      {step === 1 ? <StepJump labels={L} /> : null}
      {step === 2 ? <StepGet labels={L} /> : null}
      {step === 3 ? <StepOrder labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepComprehension labels={L} /> : null}
    </Scene>
  );
}

const CAB_Y = [236, 304, 372];

function StepCabinet({ labels: L }: { labels: PyDictsLabels }) {
  const T = pyDictsTexts(L.lang);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line: the dict-literal row RUNS (bar on it) + the user
          table — the fake MCode band retires (py-tuples idiom) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0}
        lines={[<text key="dict-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>user</tspan><tspan fill={INK2}>{" = {"}</tspan><CodeTspan text={T.T1} fill={GREEN} />
          <tspan fill={INK2}>{": "}</tspan><CodeTspan text={T.T2} fill={CYAN} /><tspan fill={INK2}>{", …}"}</tspan>
        </text>]} />
      {/* the §8 variables table — the name binds to the cabinet;
          the pair value rides the accepted valueNode treatment
          (the desktop s1 idiom: ONE cell-level LTR isolate + ONE
          CodeTspan island per quoted literal) */}
      <PyVarsTable x={16} y={150} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "user",
          value: `{${T.T1}: ${T.T2}}`,
          valueNode: <PyLitValue open="{" close="}" items={[T.T1, T.T2]} sep=": " /> }]} />
      <motion.rect x={45} y={218} width={300} height={216} rx={14} fill="var(--panel)" stroke={ACC} strokeWidth={2}
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.8, ease: "linear", opacity: { delay: 0.35, duration: 0.3 } }} />
      {T.T3.map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0, x: -22 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
          <MDrawer x={65} y={CAB_Y[i]} w={260} h={52} k={d.k} v={d.v} hot={i === 0} platePop={1.25 + i * 0.25} />
        </motion.g>
      ))}
      <Pop x={330} y={226} delay={2.6}><Check x={330} y={226} size={17} color={GREEN} /></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={VIOLET}>{L.pairs}</Lbl>
        <Lbl x={195} y={512} size={16} fill={INK2}>{L.key}{L.flowArrow}{L.value}</Lbl>
      </MCard>
    </motion.g>
  );
}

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

const GET_Y = [228, 260, 292];
const MISS_Y = 334;
const POCKET_Y = 370;

function StepGet({ labels: L }: { labels: PyDictsLabels }) {
  const T = pyDictsTexts(L.lang);
  const GET_W = tok(T.X6);
  const phone = T.T7.slice(1, -1);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line: the .get default row RUNS + the phone table */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0}
        lines={[<text key="get-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>phone</tspan><tspan fill={INK2}>{" = "}</tspan><tspan fill={VIOLET}>user</tspan>
          <tspan fill={CYAN}>{".get("}</tspan><CodeTspan text={T.T7} fill={GREEN} />
          <tspan fill={CYAN}>{", "}</tspan><tspan fill={GREEN}>{'"\u2014"'}</tspan><tspan fill={CYAN}>{")"}</tspan>
        </text>]} />
      {/* D15 §8: the fallback lands in phone (python3 AR: user.get("الهاتف", "—") → "—";
          EN: user.get("phone", "—")) — the desktop s3 row, mirrored */}
      <Fade delay={2.6} y={8}>
        <PyVarsTable x={16} y={150} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "phone", value: `\u2066"\u2014"\u2069`, fresh: true }]} />
      </Fade>
      {T.T3.map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 + i * 0.25, duration: 0.4 }}>
          <MDrawer x={75} y={GET_Y[i]} h={28} k={d.k} v={d.v} />
        </motion.g>
      ))}
      <Fade delay={1.0}><MMissing x={75} y={MISS_Y} h={30} k={phone} /></Fade>
      <Fade delay={0.7}>
        <rect x={75} y={POCKET_Y} width={240} height={40} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.6} />
        <line x1={245} y1={374} x2={245} y2={406} stroke={INK3} strokeWidth={1.4} strokeDasharray="4 4" />
        <Lbl x={140} y={390} size={16} weight={700} fill={INK2}>{L.getSafe}</Lbl>
      </Fade>
      <motion.path d="M 330 146 L 334 240 L 334 349 L 310 349" fill="none" stroke={CYAN} strokeWidth={1.8} opacity={0.5}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.3, duration: 1.2, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 330, y: 146 }} animate={{ opacity: [0, 1, 1, 0], x: [330, 334, 334, 310], y: [146, 240, 349, 349] }}
        transition={{ delay: 1.3, duration: 1.3, times: [0, 0.25, 0.6, 1], ease: "linear", opacity: { delay: 1.3, duration: 1.3, times: [0, 0.06, 0.93, 1] } }}>
        <MKeyChip w={GET_W} label={T.X6} color={CYAN} />
      </motion.g>
      <motion.rect x={75} y={MISS_Y} width={240} height={30} rx={9} fill={DANGER}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 2.55, duration: 0.5, times: [0, 0.35, 1] }} />
      <Pop x={352} y={324} delay={2.65}><Cross x={352} y={324} size={17} color={DANGER} /></Pop>
      <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1, 1, 1] }}
        transition={{ delay: 2.8, duration: 0.5, times: [0, 0.2, 0.7, 1] }} style={{ transformOrigin: "285px 388px" }}>
        <g transform="translate(285 388)"><MKeyChip w={46} label={'"\u2014"'} color={GREEN} /></g>
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 285, y: 388 }} animate={{ opacity: [0, 0, 1, 1], x: [285, 285, 268, 250], y: [388, 388, 368, 349] }}
        transition={{ delay: 3.2, duration: 0.6, times: [0, 0.1, 0.55, 1], ease: "linear", opacity: { delay: 3.2, duration: 0.2 } }}>
        <MKeyChip w={46} label={'"\u2014"'} color={GREEN} />
      </motion.g>
      <Pop x={290} y={349} delay={3.85}><Check x={290} y={349} size={17} color={GREEN} /></Pop>
      <Fade delay={2.8}><Chip x={100} y={426} label={L.notFound} color={DANGER} fontSize={16} h={28} /></Fade>
      <Fade delay={3.9}><Chip x={290} y={426} label={L.noCrash} color={GREEN} fontSize={16} h={28} /></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.noCrash}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>user</tspan><tspan fill={CYAN}>{".get("}</tspan><CodeTspan text={T.T7} fill={GREEN} />
            <tspan fill={CYAN}>{", "}</tspan><tspan fill={GREEN}>{'"\u2014"'}</tspan><tspan fill={CYAN}>{")"}</tspan>
          </Lbl>
        </g>
        <Lbl x={195} y={546} size={16} fill={INK2}>{L.notFound}</Lbl>
      </MCard>
    </motion.g>
  );
}
