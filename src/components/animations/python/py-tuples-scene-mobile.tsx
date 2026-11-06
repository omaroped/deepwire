"use client";

/* ============================================================
   Py-tuples scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   the labels to ~4.6 px — the P1 reject. Authored AT the phone
   width (viewBox 390×680): title, a ≤3-line hint lane, the
   step's geometry in y 110..430, a readout card at y 446..636.
   Nothing under 16 u (≈ 13.5 px @360 — the ≥12 px law at BOTH
   widths). Same truth, zero copied data (TEAM §12): the desktop
   steps re-stacked; the SAME typed labels (PyTuplesLabels) plus
   the texts module's Arabic city literals (T1..T7) ride through
   — Arabic-bearing code rows stay inside data-dw-code LTR
   islands (Q3.5); code rows space tokens at ≈ 0.52 × fontSize ×
   glyphs (≥ 10 u clearance). One importer: py-tuples-scene.tsx
   (the SSR-safe useNarrowViewport(640) D4l flip).

   D15-line (FINISH-LINE 20, w1i round 9): every step RUNS its line
   and carries its variables — the SHARED PyCodePanel (bar on the
   running statement) + PyVarsTable (size 16) replace the fake
   MCode bands — disclosed, never a shrink. s1: bar on
   `t = (10, 20, 30)` + the t table. s2: the desktop's read +
   rejected-write pair — TWO panels (the write keeps its danger
   edge), bars on BOTH rows (the law's set equality), the 10 stamp
   rides inside the read panel below the row (the desktop idiom) +
   the t table. Steps 3–5 in py-tuples-scene-mobile-parts.tsx.
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import type { PyTuplesLabels } from "./py-tuples-labels";
import { WaxSeal, TupleCell, Fade, Flight, Stamp, arrowHead } from "./py-tuples-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { Hint, MCard, MStrip, StepPack, StepSwap, StepKey } from "./py-tuples-scene-mobile-parts";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const STAGE = "var(--stage-ink)";

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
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

export function PyTuplesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyTuplesLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-10 · TUPLES" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepFreeze labels={L} /> : null}
      {step === 1 ? <StepRead labels={L} /> : null}
      {step === 2 ? <StepPack labels={L} /> : null}
      {step === 3 ? <StepSwap labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepKey labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the tuple freezes ---------- */
function StepFreeze({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line: the freeze line runs (the bar ON it) + the t table —
          side-by-side upper band clears the seal band below */}
      <PyCodePanel x={16} y={104} w={196} lineNumbers={false} size={16} active={0}
        lines={[[["t", VIOLET], [" = (", INK2], ["10, 20, 30", CYAN], [")", INK2]]]} />
      <PyVarsTable x={220} y={104} w={154} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "t", value: "(10, 20, 30)" }]} />
      {/* the seal band wraps the row (draws itself); clasp + wax seal shut it — separate band */}
      <motion.rect x={44} y={190} width={302} height={72} rx={14} fill="var(--card)" stroke={CYAN} strokeWidth={2.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.35, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 0.6, duration: 0.4 } }} />
      {["10", "20", "30"].map((v, i) => (
        <Fade key={v} delay={0.25 + i * 0.25} dy={14}>
          <TupleCell x={111 + i * 84} y={226} value={v} w={76} h={52} size={16} />
        </Fade>
      ))}
      <Fade delay={1.2}><rect x={322} y={176} width={26} height={28} rx={6} fill="var(--panel)" stroke={CYAN} strokeWidth={1.6} /></Fade>
      <Stamp x={335} y={190} delay={1.35} from={1.6}><WaxSeal x={335} y={190} r={13} color={AMBER} /></Stamp>
      <Stamp x={335} y={190} delay={1.55}><Check x={335} y={190} size={16} color={GREEN} /></Stamp>
      {/* the mutation attempt — the chip BOUNCES off the sealed band */}
      <Flight xs={[225, 225, 237, 231]} ys={[396, 302, 316, 310]} times={[0, 0.42, 0.68, 1]} delay={1.9} dur={1.15} hold>
        <Chip x={0} y={0} label="t[0] = 99" color={DANGER} fontSize={16} h={28} />
      </Flight>
      <Stamp x={195} y={336} delay={2.55}><Cross x={195} y={336} size={16} color={DANGER} /></Stamp>
      <Fade delay={2.75}><Lbl x={262} y={336} size={16} weight={700} fill={DANGER}>{L.mutationRejected}</Lbl></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>{L.iceLock}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>t</tspan><tspan fill={INK2}> = (</tspan>
          <tspan fill={CYAN} fontWeight={600}>10, 20, 30</tspan><tspan fill={INK2}>)</tspan></Lbl></g>
        <Lbl x={195} y={566} size={16} weight={700} fill={GREEN}>{L.frozen} ✓</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: read by index — writes are rejected ---------- */
function StepRead({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the read AND the rejected write run — TWO panels, the
          bar ON each row (the law's read+write set), the write keeps its
          danger edge; the 10 stamp rides inside the read panel below the
          row (the desktop idiom); the fake MCode band retires */}
      <PyCodePanel x={16} y={110} w={178} lineNumbers={false} size={16} active={0}
        lines={[[["t", VIOLET], ["[0]", CYAN], [" → ", "var(--ink-3)"]]]} />
      <PyCodePanel x={206} y={110} w={168} lineNumbers={false} size={16} active={0} stroke={DANGER}
        lines={[[["t", VIOLET], ["[0]", CYAN], [" = ", INK2], ["99", DANGER]]]} />
      <Stamp x={140} y={139} delay={1.35} from={1.4}><Lbl x={140} y={139} size={16} weight={800} fill={GREEN}>10</Lbl></Stamp>
      <PyVarsTable x={178} y={150} w={196} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "t", value: "(10, 20, 30)" }]} />
      {/* the frozen strip + index rail — the group SHAKES on the write attempt */}
      <Fade delay={0.3} dy={12}>
        <motion.g animate={{ x: [0, -3, 3, -3, 3, 0] }}
          transition={{ delay: 2.05, duration: 0.66, times: [0, 0.18, 0.36, 0.54, 0.72, 1], ease: "linear" }}>
          <MStrip x={195} y={248} items={["10", "20", "30"]} glazed />
          {["0", "1", "2"].map((n, i) => (
            <Stamp key={n} x={111 + i * 84} y={302} delay={0.55 + i * 0.25}><Lbl x={111 + i * 84} y={302} size={16} weight={700} fill={CYAN}>{n}</Lbl></Stamp>
          ))}
        </motion.g>
      </Fade>
      {/* the read arrow draws down into cell 0; the cell flashes green */}
      <motion.path d="M 100 142 C 96 180 102 208 109 224" fill="none" stroke={GREEN} strokeWidth={2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.75, duration: 0.5, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.15 }}>{arrowHead(111, 227, 95, GREEN)}</motion.g>
      <motion.rect x={73} y={222} width={76} height={52} rx={8} fill="none" stroke={GREEN} strokeWidth={2.4}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay: 1.3, duration: 0.9, times: [0, 0.25, 0.45, 0.75, 1] }} />
      {/* the write attempt: shock ring + Cross over cell 0 */}
      <motion.circle cx={111} cy={248} r={20} fill="none" stroke={DANGER} strokeWidth={2}
        initial={{ opacity: 0.7, r: 20 }} animate={{ opacity: 0, r: 48 }} transition={{ delay: 2.15, duration: 0.6, ease: "linear" }} />
      <Stamp x={111} y={204} delay={2.4}><Cross x={111} y={204} size={17} color={DANGER} /></Stamp>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.readByIndex}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>t</tspan>
          <tspan fill={CYAN} fontWeight={600}>[0]</tspan><tspan fill="var(--ink-3)"> → </tspan><tspan fill={GREEN} fontWeight={800}>10</tspan></Lbl></g>
        <g data-dw-code="true"><Lbl x={195} y={554} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>t</tspan>
          <tspan fill={CYAN} fontWeight={600}>[0]</tspan><tspan fill={INK2}> = </tspan><tspan fill={DANGER} fontWeight={800}>99</tspan>
          <tspan fill={DANGER}> → {L.mutationRejected}</tspan></Lbl></g>
        <Lbl x={195} y={592} size={16} fill={INK2}>{L.staysUnchanged}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: packing and unpacking ---------- */
