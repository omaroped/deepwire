"use client";
/* Py-tuples guided scene — PARTS module (the ≤400-line split, ORDERS 12:07).
   Step 5 (a tuple as dict key) lives here; the desktop scene file imports
   it. Same truth, same clock, zero copied data — the tuple chip flies the
   hash() gate while the list chip is rejected, at the desktop 960×540 stage.
   One importer: py-tuples-scene.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import {
  PY_TUPLES_SCENE_T1, PY_TUPLES_SCENE_T2, PY_TUPLES_SCENE_T3,
  PY_TUPLES_SCENE_T4, PY_TUPLES_SCENE_T5, PY_TUPLES_SCENE_T6, PY_TUPLES_SCENE_T7,
} from "./py-tuples-scene-texts";
import {
  WaxSeal, TupleStrip, Flight, Stamp, Fade,
} from "./py-tuples-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { PyTuplesLabels } from "./py-tuples-labels";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
/* Python's repr quotes str keys with single quotes */
const q = (v: string) => `'${v.slice(1, -1)}'`;

/* ---------- Step 5: a tuple as dict key ---------- */

export function StepKey({ labels: L }: { labels: PyTuplesLabels }) {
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

      {/* §8 table (python3: repr → {('جدة', 'مكة'): 79}; the list key
          raises TypeError, so distances keeps its one tuple key) */}
      <Fade delay={2.95}>
        <PyVarsTable x={712} y={414} w={236} title={L.varsTitle} rows={[{
          name: "distances", value: `{(${q(PY_TUPLES_SCENE_T4)}, ${q(PY_TUPLES_SCENE_T5)}): 79}`, fresh: true,
          valueNode: <>{"{("}<CodeTspan text={q(PY_TUPLES_SCENE_T4)} />{", "}<CodeTspan text={q(PY_TUPLES_SCENE_T5)} />{"): 79}"}</>,
        }]} />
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
