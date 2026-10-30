"use client";
/* Py-sets guided scene — PARTS module (the ≤400-line split, ORDERS 12:07).
   Step 5 (the speed race) lives here; the desktop scene file imports it.
   Same truth, same clock, zero copied data — every frame is a pure
   function of stepT at the desktop 960×540 stage.
   One importer: py-sets-scene.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross, Aura } from "../shared";
import { GREEN, AMBER, DANGER, clamp01, ScanCell, Fade } from "./py-sets-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { PySetsLabels } from "./py-sets-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

/* ---------- Step 5: the speed race (deterministic stepT choreography) ----------
   Every frame is a pure function of stepT: the set dot teleports in one
   beat through the hash gate while the list scanner sweeps five cells
   linearly. Verdict chips land under both tracks; the set wins by seconds. */

const RACE = { t0: 0.18, t1: 0.26, sweep0: 0.12, sweep1: 0.92, cells: [351, 439, 527, 615, 703] };
const CELL_VALS = ["12", "9", "3", "7", "5"];

export function StepRace({ labels: L, stepT }: { labels: PySetsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const { t0, t1, sweep0, sweep1, cells } = RACE;
  /* set track: one-beat teleport */
  const jumped = u >= t1;
  const dotOp = u >= t0 && u < t1 ? 0 : 1;
  const landOp = jumped ? clamp01((u - t1) / 0.08) : 0;
  const flashOp = landOp * (1 - landOp) * 4 * 0.25;
  const trueOp = clamp01((u - 0.34) / 0.08);
  const setVerdict = clamp01((u - 0.5) / 0.1);
  /* list track: the linear scan */
  const su = clamp01((u - sweep0) / (sweep1 - sweep0));
  const scanX = 290 + su * (cells[4] - 290);
  const scanOp = u > 0.94 ? clamp01((0.99 - u) / 0.05) : 1;
  const found = scanX >= cells[4] - 6;
  const listVerdict = clamp01((u - 0.96) / 0.04);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* top track: the set — one teleport through the hash gate */}
      <Fade delay={0.15} y={10}>
        <rect x={120} y={122} width={720} height={128} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={152} y={150} size={13} weight={700} anchor="start" fill={GREEN}>set</Lbl>
        <Chip x={216} y={200} label="5 in my_set" color={GREEN} fontSize={12} h={24} />
        <rect x={330} y={170} width={84} height={60} rx={12} fill="var(--panel)" stroke={AMBER} strokeWidth={1.8} />
        <Lbl x={372} y={201} size={12.5} weight={700} anchor="middle" fill={AMBER}>hash</Lbl>
        <rect x={612} y={178} width={56} height={44} rx={9} fill={GREEN} opacity={0.1} stroke={GREEN} strokeWidth={1.6} />
        <Lbl x={640} y={201} size={14} weight={800} anchor="middle" fill={GREEN}>5</Lbl>
      </Fade>
      {jumped ? <g opacity={landOp}><Aura x={585} y={200} r={34} color={GREEN} pulse={false} /></g> : null}
      <circle cx={jumped ? 585 : 290} cy={200} r={8} fill={GREEN} opacity={dotOp} className="dw-glow-python" />
      <rect x={612} y={178} width={56} height={44} rx={9} fill={GREEN} opacity={flashOp} />
      <g opacity={trueOp}>
        <Chip x={742} y={200} label="True" color={GREEN} fontSize={12} h={24} />
      </g>
      <g opacity={setVerdict}>
        <Chip x={240} y={274} label={L.inO1} color={GREEN} fontSize={12} h={26} />
        <Check x={322} y={274} size={16} color={GREEN} />
      </g>
      <Lbl x={450} y={274} size={12} fill="var(--ink-2)" opacity={clamp01((u - 0.56) / 0.1)}>{L.instantJump}</Lbl>

      {/* bottom track: the list — five cells scanned one by one */}
      <Fade delay={0.35} y={10}>
        <rect x={120} y={300} width={720} height={124} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <Lbl x={152} y={328} size={13} weight={700} anchor="start" fill={DANGER}>list</Lbl>
        <Chip x={216} y={378} label="5 in my_list" color={DANGER} fontSize={12} h={24} />
        <line x1={282} y1={340} x2={712} y2={340} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.6} />
        {CELL_VALS.map((v, i) => (
          <ScanCell key={i} x={cells[i]} v={v} passed={scanX >= cells[i] - 6} found={i === 4 && found} />
        ))}
      </Fade>
      <circle cx={scanX} cy={340} r={8} fill={DANGER} opacity={scanOp} />
      <g opacity={listVerdict}>
        <Chip x={250} y={446} label={L.scanAll} color={DANGER} fontSize={12} h={26} />
        <Cross x={408} y={446} size={16} color={DANGER} />
      </g>

      <Fade delay={0.55} y={8}>
        <Lbl x={130} y={480} size={13} weight={700} anchor="start" fill={GREEN}>{L.raceResult}: {L.hashTable}</Lbl>
      </Fade>
      {/* D15 §8: both membership lines run; the running line follows the
          race (set first, the list scan after). python3:
          5 in my_set → True (the 5 sits in its slot),
          5 in [12, 9, 3, 7, 5] → True after five checks */}
      <Fade delay={0.4} y={8}>
        <PyCodePanel x={470} y={434} w={230} active={setVerdict < 1 ? 0 : 1} lines={[
          [["in_set", "var(--stage-ink)"], [" = ", "var(--ink-2)"], ["5 in my_set", GREEN]],
          [["in_list", "var(--stage-ink)"], [" = ", "var(--ink-2)"], ["5 in my_list", DANGER]],
        ]} />
        <PyVarsTable x={720} y={434} w={190} size={12.5} titleSize={13} title={L.varsTitle} rows={[
          ...(trueOp > 0 ? [{ name: "in_set", value: "True", fresh: !found }] : []),
          ...(found ? [{ name: "in_list", value: "True", fresh: true }] : []),
        ]} />
      </Fade>
    </motion.g>
  );
}
