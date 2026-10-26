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
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyTuplesLabels } from "./py-tuples-labels";
import { PY_TUPLES_SCENE_T1, PY_TUPLES_SCENE_T2, PY_TUPLES_SCENE_T3, PY_TUPLES_SCENE_T4, PY_TUPLES_SCENE_T5,
  PY_TUPLES_SCENE_T6, PY_TUPLES_SCENE_T7 } from "./py-tuples-scene-texts";
import { TupleColumn, WaxSeal, TupleCell, Fade, Flight, Stamp, SwapValue, arrowHead } from "./py-tuples-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { Hint, MCard, MCode, MStrip, StepPack, StepSwap, StepKey } from "./py-tuples-scene-mobile-parts";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const STAGE = "var(--stage-ink)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const q2 = (v: number) => Math.round(v * 100) / 100;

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
      <MCode>
        <Lbl x={195} y={146} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>t</tspan><tspan fill={INK2}> = (</tspan>
          <tspan fill={CYAN} fontWeight={600}>10, 20, 30</tspan><tspan fill={INK2}>)</tspan></Lbl>
      </MCode>
      {/* the seal band wraps the row (draws itself); clasp + wax seal shut it */}
      <motion.rect x={44} y={198} width={302} height={88} rx={14} fill="var(--card)" stroke={CYAN} strokeWidth={2.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.35, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 0.6, duration: 0.4 } }} />
      {["10", "20", "30"].map((v, i) => (
        <Fade key={v} delay={0.25 + i * 0.25} dy={14}>
          <TupleCell x={111 + i * 84} y={240} value={v} w={76} h={52} size={16} />
        </Fade>
      ))}
      <Fade delay={1.2}><rect x={322} y={184} width={26} height={28} rx={6} fill="var(--panel)" stroke={CYAN} strokeWidth={1.6} /></Fade>
      <Stamp x={335} y={198} delay={1.35} from={1.6}><WaxSeal x={335} y={198} r={13} color={AMBER} /></Stamp>
      <Stamp x={335} y={198} delay={1.55}><Check x={335} y={198} size={16} color={GREEN} /></Stamp>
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
      {/* the read: t[0] → (tokens spaced at ≈ 0.52 × 16 × glyphs) */}
      <MCode>
        <Lbl x={133} y={146} size={16} weight={700} fill={VIOLET}>t</Lbl>
        <Lbl x={161} y={146} size={16} weight={600} fill={CYAN}>[0]</Lbl>
        <Lbl x={205} y={146} size={16} fill="var(--ink-3)">→</Lbl>
        <Stamp x={241} y={146} delay={1.35} from={1.4}><Lbl x={241} y={146} size={16} weight={800} fill={GREEN}>10</Lbl></Stamp>
      </MCode>
      {/* the frozen strip + index rail — the group SHAKES on the write attempt */}
      <Fade delay={0.3} dy={12}>
        <motion.g animate={{ x: [0, -3, 3, -3, 3, 0] }}
          transition={{ delay: 2.05, duration: 0.66, times: [0, 0.18, 0.36, 0.54, 0.72, 1], ease: "linear" }}>
          <MStrip x={195} y={310} items={["10", "20", "30"]} glazed />
          {["0", "1", "2"].map((n, i) => (
            <Stamp key={n} x={111 + i * 84} y={364} delay={0.55 + i * 0.25}><Lbl x={111 + i * 84} y={364} size={16} weight={700} fill={CYAN}>{n}</Lbl></Stamp>
          ))}
        </motion.g>
      </Fade>
      {/* the read arrow draws down into cell 0; the cell flashes green */}
      <motion.path d="M 155 172 C 150 220 118 240 113 278" fill="none" stroke={GREEN} strokeWidth={2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.75, duration: 0.5, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.15 }}>{arrowHead(113, 281, 98, GREEN)}</motion.g>
      <motion.rect x={73} y={284} width={76} height={52} rx={8} fill="none" stroke={GREEN} strokeWidth={2.4}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay: 1.3, duration: 0.9, times: [0, 0.25, 0.45, 0.75, 1] }} />
      {/* the write attempt: danger row (narrow, right) — shock ring + Cross */}
      <Fade delay={1.9} dy={12}>
        <rect x={214} y={176} width={160} height={48} rx={10} fill="var(--panel)" stroke={DANGER} strokeWidth={1.4} />
        <g data-dw-code="true">
          <Lbl x={256} y={204} size={16} weight={700} fill={VIOLET}>t</Lbl>
          <Lbl x={284} y={204} size={16} weight={600} fill={CYAN}>[0]</Lbl>
          <Lbl x={316} y={204} size={16} fill={INK2}>=</Lbl>
          <Lbl x={344} y={204} size={16} weight={800} fill={DANGER}>99</Lbl>
        </g>
      </Fade>
      <motion.circle cx={111} cy={310} r={20} fill="none" stroke={DANGER} strokeWidth={2}
        initial={{ opacity: 0.7, r: 20 }} animate={{ opacity: 0, r: 48 }} transition={{ delay: 2.15, duration: 0.6, ease: "linear" }} />
      <Stamp x={111} y={266} delay={2.4}><Cross x={111} y={266} size={17} color={DANGER} /></Stamp>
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
