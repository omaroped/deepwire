"use client";

/* ============================================================
   Py-tuples guided scene (960×540) — DWG PY-10 · TUPLES
   The through-line: a tuple is a frozen record — you can read
   it, unpack it, swap through it, and hash it — never mutate it.
   1. freeze — three value chips stand, the seal band wraps
      around them (rect draws itself), a wax-seal Check stamps
      the clasp, and a t[0] = 99 chip BOUNCES off the band
   2. read / readonly — the t[0] query arrow draws, 10 pops, a
      Check stamps; then t[0] = 99 fires: danger shock, the
      tuple SHAKES (x ±3 keyframes) and stays unchanged
   3. pack / unpack — values slide onto the tuple cells, then
      the arrows REVERSE and names pull value copies off into
      their slots; both directions labeled
   4. swap — a, b = b, a: two value dots launch together and
      CROSS mid-air on stepT, the swap arrows draw as they fly,
      the boxes trade values, a Check stamps
   5. dict key — the tuple chip flies through the hash() gate
      (wax stamp) and docks into the dict drawer; a list chip
      is REJECTED at the gate (Cross + bounce)
   PHONE (D14-py): below 640 px PyTuplesMobileScene re-stacks this truth
   at 390×680 — same five steps and clocks, code rows stay data-dw-code islands.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { GuidedSceneProps } from "../registry";
import type { PyTuplesLabels } from "./py-tuples-labels";
import { PY_TUPLES_SCENE_T1, PY_TUPLES_SCENE_T2, PY_TUPLES_SCENE_T3, PY_TUPLES_SCENE_T4, PY_TUPLES_SCENE_T5, PY_TUPLES_SCENE_T6, PY_TUPLES_SCENE_T7 } from "./py-tuples-scene-texts";
import { ValueDot, TupleCell, TupleStrip, TupleColumn, NameSlot, WaxSeal, Flight, Stamp, Fade, CodeT, SwapValue, arrowHead } from "./py-tuples-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyTuplesMobileScene } from "./py-tuples-scene-mobile";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const q2 = (v: number) => Math.round(v * 100) / 100;

export function PyTuplesScene({ step, stepT = 0, labels }: GuidedSceneProps<PyTuplesLabels>) {
  const L = labels;
  const narrow = useNarrowViewport(640);
  if (narrow) { return <PyTuplesMobileScene step={step} stepT={stepT} labels={L} />; } /* D14-py phone */
  return (
    <Scene title={L.title} dwg="DWG PY-10 · TUPLES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepFreeze labels={L} /> : null}
      {step === 1 ? <StepRead labels={L} /> : null}
      {step === 2 ? <StepPack labels={L} /> : null}
      {step === 3 ? <StepSwap labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepKey labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the tuple freezes ---------- */

function StepFreeze({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s1Hint}</Lbl>

      {/* the code line */}
      <Fade delay={0.15}>
        {/* the D15 shared panel — the binding line runs; the §8 table
            beside it: the tuple is born immutable */}
        <PyCodePanel x={356} y={124} w={248} active={0} size={14.5} lines={[[["t", VIOLET], [" = (", INK2], ["10, 20, 30", CYAN], [")", INK2]]]} />
        {/* the table sits below the rejection preview (Cross/TypeError
            own the top-right corner at y 172–210) */}
        <PyVarsTable x={630} y={300} w={200} title={L.varsTitle} rows={[{ name: "t", value: "(10, 20, 30)" }]} />
      </Fade>

      {/* the seal band wraps around the row (draws itself) */}
      <motion.rect x={318} y={176} width={328} height={68} rx={14} fill="var(--card)" stroke={CYAN} strokeWidth={2.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.35, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 0.6, duration: 0.4 } }} />

      {/* three value chips stand in a row (stagger 0.25) */}
      {["10", "20", "30"].map((v, i) => (
        <Fade key={v} delay={0.25 + i * 0.25} dy={14}>
          <TupleCell x={380 + i * 92} y={210} value={v} w={84} h={56} size={16} />
        </Fade>
      ))}

      {/* clasp + wax-seal Check stamps the band shut */}
      <Fade delay={1.2}>
        <rect x={630} y={196} width={26} height={28} rx={6} fill="var(--panel)" stroke={CYAN} strokeWidth={1.6} />
      </Fade>
      <Stamp x={643} y={210} delay={1.35} from={1.6}><WaxSeal x={643} y={210} r={15} color={AMBER} /></Stamp>
      <Stamp x={643} y={210} delay={1.55}><Check x={643} y={210} size={13} color={GREEN} /></Stamp>
      <Fade delay={1.2}>
        <Lbl x={480} y={278} size={12.5} weight={600} fill={CYAN}>{L.iceLock}</Lbl>
      </Fade>

      {/* the mutation attempt — the chip BOUNCES off the sealed band */}
      <Flight xs={[850, 724, 800, 786]} ys={[210, 210, 210, 210]} times={[0, 0.42, 0.68, 1]} delay={1.9} dur={1.15} hold>
        <Chip x={0} y={0} label="t[0] = 99" color={DANGER} fontSize={12} h={27} />
      </Flight>
      <Stamp x={700} y={172} delay={2.55}><Cross x={700} y={172} size={17} color={DANGER} /></Stamp>
      <Fade delay={2.75}>
        <Lbl x={788} y={172} size={12.5} weight={700} fill={DANGER}>{L.mutationRejected}</Lbl>
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 2: read by index — writes are rejected ---------- */

function StepRead({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s2Hint}</Lbl>

      {/* the frozen strip + index rail — the group SHAKES on the write attempt */}
      <Fade delay={0.3} dy={12}>
        <motion.g animate={{ x: [0, -3, 3, -3, 3, 0] }}
          transition={{ delay: 2.05, duration: 0.66, times: [0, 0.18, 0.36, 0.54, 0.72, 1], ease: "linear" }}>
          <TupleStrip x={310} y={216} items={["10", "20", "30"]} w={76} h={58} size={16} glazed />
          {["0", "1", "2"].map((n, i) => (
            <Stamp key={n} x={310 + i * 84} y={268} delay={0.55 + i * 0.25}>
              <Lbl x={310 + i * 84} y={268} size={12.5} weight={700} anchor="middle" fill={CYAN}>{n}</Lbl>
            </Stamp>
          ))}
        </motion.g>
      </Fade>

      {/* the read: the t[0] query arrow draws, the value pops, a Check stamps */}
      <Fade delay={0.6} dy={12}>
        {/* the D15 shared panel — the read row runs */}
        <PyCodePanel x={150} y={336} w={300} active={0} size={14.5} lines={[[["t", VIOLET], ["[0]", CYAN], [" → ", "var(--ink-3)"]]]} />
      </Fade>
      <Stamp x={292} y={362} delay={1.35} from={1.4}>
        <Lbl x={292} y={362} size={15} weight={800} anchor="middle" fill={GREEN}>10</Lbl>
      </Stamp>
      <motion.path d="M 300 332 C 302 302 305 276 308 251" fill="none" stroke={GREEN} strokeWidth={2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.75, duration: 0.5, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.15 }}>
        {arrowHead(308, 248, -87, GREEN)}
      </motion.g>
      <motion.rect x={272} y={187} width={76} height={58} rx={8} fill="none" stroke={GREEN} strokeWidth={2.4}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay: 1.3, duration: 0.9, times: [0, 0.25, 0.45, 0.75, 1] }} />
      <Stamp x={472} y={362} delay={1.55}><Check x={472} y={362} size={17} color={GREEN} /></Stamp>

      {/* the write attempt: danger row, shock ring, shake, Cross, unchanged */}
      <Fade delay={1.9} dy={12}>
        {/* the D15 shared panel — the rejected write keeps its red edge */}
        <PyCodePanel x={560} y={336} w={300} size={14.5} stroke={DANGER} lines={[[["t", VIOLET], ["[0]", CYAN], [" = ", INK2], ["99", CYAN]]]} />
      </Fade>
      <motion.circle cx={310} cy={216} r={20} fill="none" stroke={DANGER} strokeWidth={2}
        initial={{ opacity: 0.7, r: 20 }} animate={{ opacity: 0, r: 48 }} transition={{ delay: 2.15, duration: 0.6, ease: "linear" }} />
      <Stamp x={310} y={162} delay={2.4}><Cross x={310} y={162} size={17} color={DANGER} /></Stamp>
      <Fade delay={2.6}>
        <Lbl x={710} y={316} size={12.5} weight={700} fill={DANGER}>{L.mutationRejected}</Lbl>
      </Fade>
      <Fade delay={2.9}>
        <Lbl x={394} y={300} size={12.5} weight={700} fill={GREEN}>{L.staysUnchanged}</Lbl>
      </Fade>
      <Fade delay={1.7} dy={10}>
        <Chip x={300} y={448} label={L.readByIndex} color={GREEN} fontSize={12} h={27} />
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 3: packing and unpacking ---------- */

const PACK_ROWS = [
  { y: 186, val: "10", name: "x" },
  { y: 252, val: "20", name: "y" },
  { y: 318, val: "30", name: "z" },
];

function StepPack({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s3Hint}</Lbl>

      {/* both directions labeled */}
      <Fade delay={0.5} dy={-8}><Chip x={300} y={132} label={L.packing} color={AMBER} fontSize={12} h={27} /></Fade>
      <Fade delay={2.25} dy={-8}><Chip x={660} y={132} label={L.unpacking} color={GREEN} fontSize={12} h={27} /></Fade>

      {/* the packed tuple glows once all three values land */}
      <Fade delay={2.15}><Aura x={480} y={252} r={104} color={ACC} pulse={false} /></Fade>

      {/* the tuple column: parenthesis walls + empty cells */}
      <Fade delay={0.35}><TupleColumn ys={PACK_ROWS.map((r) => r.y)} /></Fade>

      {/* packing: arrows draw rightward, values slide onto the cells */}
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0.22] }} transition={{ delay: 2.35, duration: 0.4, times: [0, 0.5, 1] }}>
        {PACK_ROWS.map((r, i) => (
          <g key={r.y}>
            <motion.path d={`M 200 ${r.y} L 362 ${r.y}`} fill="none" stroke={AMBER} strokeWidth={1.8}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7 + i * 0.15, duration: 0.35, ease: "linear" }} />
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 + i * 0.15, duration: 0.12 }}>
              {arrowHead(366, r.y, 0, AMBER)}
            </motion.g>
          </g>
        ))}
      </motion.g>
      {PACK_ROWS.map((r, i) => (
        <Flight key={`dot-${r.y}`} xs={[180, 330, 480]} ys={[r.y, r.y, r.y]} times={[0, 0.5, 1]} delay={1.1 + i * 0.25} dur={0.75}>
          <ValueDot label={r.val} color={CYAN} />
        </Flight>
      ))}
      {PACK_ROWS.map((r, i) => (
        <Stamp key={`val-${r.y}`} x={480} y={r.y} delay={1.85 + i * 0.25} from={1.5}>
          <Lbl x={480} y={r.y + 0.5} size={15} weight={700} anchor="middle" fill="var(--stage-ink)">{r.val}</Lbl>
        </Stamp>
      ))}

      {/* unpacking: the arrows REVERSE — names pull value copies off */}
      <Fade delay={2.3}>
        {PACK_ROWS.map((r, i) => (
          <g key={r.y}>
            <motion.path d={`M 594 ${r.y} L 722 ${r.y}`} fill="none" stroke={GREEN} strokeWidth={1.8}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.4 + i * 0.15, duration: 0.3, ease: "linear" }} />
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.66 + i * 0.15, duration: 0.12 }}>
              {arrowHead(726, r.y, 0, GREEN)}
            </motion.g>
          </g>
        ))}
      </Fade>
      {PACK_ROWS.map((r, i) => (
        <Fade key={`slot-${r.y}`} delay={2.3 + i * 0.12} dy={12}>
          <NameSlot x={770} y={r.y} name={r.name} placeholder={false} />
        </Fade>
      ))}
      {PACK_ROWS.map((r, i) => (
        <Flight key={`pull-${r.y}`} xs={[480, 620, 770]} ys={[r.y, r.y, r.y]} times={[0, 0.5, 1]} delay={2.8 + i * 0.15} dur={0.6}>
          <ValueDot label={r.val} color={GREEN} />
        </Flight>
      ))}
      {PACK_ROWS.map((r, i) => (
        <Stamp key={`sv-${r.y}`} x={770} y={r.y + 14} delay={3.4 + i * 0.15} from={1.5}>
          <Lbl x={770} y={r.y + 14} size={14} weight={800} anchor="middle" fill="var(--stage-ink)">{r.val}</Lbl>
        </Stamp>
      ))}

      {/* the two one-line truths + verdict */}
      <Fade delay={2.05}>
        <CodeT x={280} y={420}>
          <tspan fill={VIOLET}>point</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>10, 20, 30</tspan>
        </CodeT>
      </Fade>
      <Fade delay={3.45}>
        <CodeT x={680} y={420}>
          <tspan fill={VIOLET}>x, y, z</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>point</tspan>
        </CodeT>
      </Fade>
      <Stamp x={480} y={420} delay={3.85}><Check x={480} y={420} size={17} color={GREEN} /></Stamp>
    </motion.g>
  );
}

/* ---------- Step 4: the one-line swap (stepT-driven crossing) ---------- */

function StepSwap({ labels: L, stepT }: { labels: PyTuplesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const draw = clamp01(u * 1.1);
  const dotOp = Math.min(clamp01((u - 0.05) * 14), clamp01((0.96 - u) * 14));
  /* the X-crossing: both dots airborne on one beat, paths mirrored */
  const x5 = q2(390 + 180 * u);
  const y5 = q2(292 - 34 * Math.sin(Math.PI * u));
  const x9 = q2(570 - 180 * u);
  const y9 = q2(292 + 34 * Math.sin(Math.PI * u));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s4Hint}</Lbl>

      {/* the one line */}
      <Fade delay={0.15}>
        {/* the D15 shared panel — the swap line runs */}
        <PyCodePanel x={370} y={124} w={220} active={0} size={14.5} lines={[[["a", VIOLET], [", ", INK2], ["b", CYAN], [" = ", INK2], ["b", CYAN], [", ", INK2], ["a", VIOLET]]]} />
      </Fade>

      {/* the two slots (tags never move — only the values trade) */}
      <Fade delay={0.35} dy={14}>
        <rect x={325} y={258} width={130} height={64} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <rect x={355} y={226} width={70} height={26} rx={8} fill="var(--panel)" stroke={CYAN} strokeWidth={1.4} />
        <Lbl x={390} y={239} size={13} weight={700} anchor="middle" fill={CYAN}>a</Lbl>
      </Fade>
      <Fade delay={0.6} dy={14}>
        <rect x={505} y={258} width={130} height={64} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <rect x={535} y={226} width={70} height={26} rx={8} fill="var(--panel)" stroke={AMBER} strokeWidth={1.4} />
        <Lbl x={570} y={239} size={13} weight={700} anchor="middle" fill={AMBER}>b</Lbl>
      </Fade>

      {/* the swap arrows draw as the dots fly (pathLength on stepT) */}
      <motion.path d="M 390 254 C 430 208 530 208 570 254" fill="none" stroke={VIOLET} strokeWidth={2.2} pathLength={draw} opacity={draw > 0 ? 1 : 0} />
      <g opacity={clamp01((draw - 0.9) / 0.1)}>{arrowHead(570, 254, 49, VIOLET)}</g>
      <motion.path d="M 570 326 C 530 372 430 372 390 326" fill="none" stroke={VIOLET} strokeWidth={2.2} pathLength={draw} opacity={draw > 0 ? 1 : 0} />
      <g opacity={clamp01((draw - 0.9) / 0.1)}>{arrowHead(390, 326, 229, VIOLET)}</g>

      {/* two dots launch together and CROSS mid-air (X, one beat) */}
      <g opacity={dotOp} transform={`translate(${x5} ${y5})`}><ValueDot label="5" color={CYAN} /></g>
      <g opacity={dotOp} transform={`translate(${x9} ${y9})`}><ValueDot label="9" color={AMBER} /></g>

      {/* the boxes trade values (deterministic stepT gate) */}
      <SwapValue x={390} y={292} u={u} out="5" outColor={CYAN} inc="9" inColor={AMBER} />
      <SwapValue x={570} y={292} u={u} out="9" outColor={AMBER} inc="5" inColor={CYAN} />
      {u >= 0.97 ? (
        <motion.g key="verdict" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25, ease: CURVE.standard }} style={{ transformOrigin: "480px 200px" }}>
          <Check x={480} y={200} size={17} color={GREEN} />
        </motion.g>
      ) : null}
      <Fade delay={0.4} dy={10}>
        <Chip x={480} y={470} label={L.swapChip} color={ACC} fontSize={12} h={27} />
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 5: a tuple as dict key ---------- */

function StepKey({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s5Hint}</Lbl>

      {/* the dict literal — Q3.5 data-dw-code + CodeTspan LTR islands */}
      <Fade delay={0.15}>
        {/* the D15 shared panel — the dict key rides its Q3.5 islands */}
        <PyCodePanel x={250} y={124} w={460} active={0} size={13.5} lines={[
          <text key="dict-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>distances</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={CYAN}>(</tspan>
            <CodeTspan text={PY_TUPLES_SCENE_T1} fill={GREEN} />, <CodeTspan text={PY_TUPLES_SCENE_T2} fill={GREEN} />
            <tspan fill={CYAN}>)</tspan><tspan fill={INK2}>: </tspan><tspan fill={CYAN}>79</tspan><tspan fill={INK2}>{"}"}</tspan>
          </text>,
        ]} />
      </Fade>

      {/* the hash gate + the wax stamp that fires as the tuple crosses */}
      <Fade delay={0.5}>
        <rect x={444} y={210} width={96} height={60} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={492} y={244} size={12.5} weight={800} anchor="middle" fill={AMBER}>hash()</Lbl>
      </Fade>
      <motion.rect x={444} y={210} width={96} height={60} rx={12} fill="none" stroke={AMBER} strokeWidth={3}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.2, 0.45, 0.75, 1] }} />
      <Stamp x={492} y={210} delay={1.6} from={1.6}><WaxSeal x={492} y={210} r={14} color={AMBER} /></Stamp>

      {/* the tuple chip flies through the gate and docks into the drawer */}
      <Flight xs={[0, 150, 250, 308]} ys={[0, 0, 0, 0]} times={[0, 0.35, 0.62, 1]} delay={0.9} dur={1.5}>
        <g transform="translate(0 240)">
          <TupleStrip x={150} y={0} items={PY_TUPLES_SCENE_T3} w={108} gap={6} h={48} size={13.5} />
        </g>
      </Flight>
      <Fade delay={0.4}>
        <Lbl x={207} y={296} size={12.5} fill={INK2}>{L.frozen} ✓</Lbl>
      </Fade>

      {/* the dict drawer receives the key */}
      <Fade delay={0.6} dx={24}>
        <rect x={640} y={212} width={224} height={76} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
      </Fade>
      <Stamp x={752} y={211} delay={2.5} from={1.4}>
        <rect x={656} y={198} width={192} height={26} rx={8} fill={VIOLET} />
        <g data-dw-code="true">
          <Lbl x={752} y={211} size={12} weight={700} anchor="middle" fill="var(--card)">
            (<CodeTspan text={PY_TUPLES_SCENE_T4} />, <CodeTspan text={PY_TUPLES_SCENE_T5} />)
          </Lbl>
        </g>
      </Stamp>
      <Stamp x={752} y={262} delay={2.75} from={1.4}>
        <Lbl x={752} y={262} size={17} weight={800} anchor="middle" fill={GREEN}>79 km</Lbl>
      </Stamp>
      <Stamp x={752} y={172} delay={2.95}><Check x={752} y={172} size={16} color={GREEN} /></Stamp>

      {/* the list chip tries the gate — REJECTED (Cross + bounce) */}
      <Flight xs={[330, 470, 490, 540, 590]} ys={[354, 300, 284, 320, 352]} times={[0, 0.3, 0.5, 0.72, 1]} delay={2.85} dur={1.15} hold>
        <Chip x={0} y={0} label="list" color={DANGER} fontSize={12} h={27} />
      </Flight>
      <Stamp x={490} y={288} delay={3.6}><Cross x={490} y={288} size={17} color={DANGER} /></Stamp>
      <Fade delay={3.8}>
        <Lbl x={600} y={310} size={12.5} weight={700} fill={DANGER}>unhashable</Lbl>
      </Fade>

      {/* the list attempt row + footer verdicts */}
      <Fade delay={2.2}>
        {/* the D15 shared panel — the list-key attempt keeps its red edge */}
        <PyCodePanel x={250} y={372} w={460} size={12.5} stroke={DANGER} lines={[
          <text key="list-row" className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>distances</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={CYAN}>[</tspan>
            <CodeTspan text={PY_TUPLES_SCENE_T6} fill={GREEN} />, <CodeTspan text={PY_TUPLES_SCENE_T7} fill={GREEN} />
            <tspan fill={CYAN}>]</tspan><tspan fill={INK2}>: …{"}"}</tspan>
          </text>,
        ]} />
      </Fade>
      <Fade delay={2.35} dy={10}>
        <Chip x={330} y={466} label={L.dictKeyChip} color={GREEN} fontSize={12} h={27} />
      </Fade>
      <Fade delay={3.95}>
        <Lbl x={620} y={466} size={13} weight={700} fill={GREEN}>{L.hashable}</Lbl>
      </Fade>
    </motion.g>
  );
}
