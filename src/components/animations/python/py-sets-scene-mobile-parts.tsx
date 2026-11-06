"use client";
/* py-sets MOBILE scene — PARTS module (the ≤400-line split, ORDERS 12:07).
   The shared mobile primitives plus the later steps live here; the mobile
   scene file imports them back. Same 390×680 truth, same clocks, zero
   copied data. One importer: py-sets-scene-mobile.tsx.

   D15-line (FINISH-LINE 20, round 11 — ORDERS 14:3x): steps 3–5 run the
   SHARED PyCodePanel (bar on the running statement, size 16) + PyVarsTable
   (rowH 22, size 16, titleSize 16) at the accepted py-dicts phone idiom —
   panel y110, table below, the geometry band re-stacked under the cell.
   s3/s4 the venn shrinks to r 64 (still genuinely overlapping: centers
   105 apart < 2r) and drops to cy 352 so the 3-row table clears; the
   MCard keeps its captions (the oracle statements result = s1 | s2 /
   result = s1 & s2 ride the panel now, not the card). s5 drops the card:
   the in_set/in_list pair runs, the table grows with the race, and the
   verdicts ride inline rows below (the desktop s5 pattern). */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross, Aura } from "../shared";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, q2, Pop, Fade, MarkPop, ChipPop, ValueDot, EmptySlot } from "./py-sets-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import type { PySetsLabels } from "./py-sets-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

const INK2 = "var(--ink-2)";

/* greedy wrap at 40 chars — lines stay inside the 358 px stage */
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

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* phone-local member dot — the kit ValueDot labels its digit at 13 u */
export function MDot({ n, color, x = 0, y = 0, r = 16, glow }: { n: string; color: string; x?: number; y?: number; r?: number; glow?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--card)" stroke={color} strokeWidth={1.8} className={glow} />
      {n ? <Lbl x={0} y={1} size={16} weight={700} fill={color}>{n}</Lbl> : null}
    </g>
  );
}

/* phone race cell — the kit ScanCell labels at 13.5 u; the cell row's
   y is a prop now (the D15-line re-stack moves the track) */
export function RaceCell({ x, y, v, passed, found }: { x: number; y: number; v: string; passed: boolean; found: boolean }) {
  return (
    <g>
      <rect x={x - 30} y={y} width={60} height={44} rx={8} fill="var(--card)"
        stroke={found ? GREEN : passed ? DANGER : "var(--ink-3)"} strokeWidth={passed ? 1.8 : 1.4} />
      {passed ? <rect x={x - 30} y={y} width={60} height={44} rx={8} fill={found ? GREEN : DANGER} opacity={found ? 0.18 : 0.12} /> : null}
      <Lbl x={x} y={y + 22} size={16} weight={600} fill={INK2}>{v}</Lbl>
    </g>
  );
}

/* the venn pair at phone scale, D15-line re-stacked: r=64, centers
   105 apart (< 2r) — the circles genuinely overlap; the lens cusps
   sit at x=202.5, y=352±lh (q2'd, ULP hydration law). Top 288 clears
   the 3-row vars table (150..256) and the operator chip (258..286). */
const VM = { ax: 150, ay: 352, bx: 255, r: 64, lx: 202.5, lh: q2(Math.sqrt(64 * 64 - 52.5 * 52.5)) };

/* ---------- step 3: union — everything pours into one pool ---------- */

const MEMBERS_M: Array<[string, number, number, string, number]> = [
  ["1", 122, 338, CYAN, 2.05], ["2", 116, 386, CYAN, 2.3], ["3", 202, 352, GREEN, 2.55],
  ["4", 288, 338, VIOLET, 2.8], ["5", 294, 386, VIOLET, 3.05],
];

export function StepUnion({ labels: L }: { labels: PySetsLabels }) {
  const { ax, ay, bx, r } = VM;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line: the union statement RUNS (bar on it) + the §8 table —
          the fake MCode band retires (the py-dicts phone idiom) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["result", "var(--stage-ink)"], [" = ", "var(--ink-2)"], ["s1", CYAN], [" | ", AMBER], ["s2", VIOLET]],
      ]} />
      <PyVarsTable x={16} y={150} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "s1", value: "{1, 2, 3}" }, { name: "s2", value: "{3, 4, 5}" },
        { name: "result", value: "{1, 2, 3, 4, 5}", fresh: true },
      ]} />
      {/* both circles draw themselves, then the union flood tints */}
      <motion.circle cx={ax} cy={ay} r={r} fill="none" stroke={CYAN} strokeWidth={2.2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.7, ease: "linear" }} />
      <motion.circle cx={bx} cy={ay} r={r} fill="none" stroke={VIOLET} strokeWidth={2.2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.55, duration: 0.7, ease: "linear" }} />
      <motion.circle cx={ax} cy={ay} r={r} fill={CYAN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.13] }} transition={{ delay: 1.35, duration: 1.1, times: [0, 0.55, 1] }} />
      <motion.circle cx={bx} cy={ay} r={r} fill={VIOLET}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.13] }} transition={{ delay: 1.6, duration: 1.1, times: [0, 0.55, 1] }} />
      {/* the | operator chip drops between the circles */}
      <motion.g initial={{ opacity: 0, y: 160 }} animate={{ opacity: [0, 1, 1], y: [160, 278, 272] }}
        transition={{ delay: 1.15, duration: 0.55, times: [0, 0.75, 1], ease: CURVE.standard, opacity: { delay: 1.15, duration: 0.2 } }}>
        <Chip x={202} y={0} label={L.unionChip} color={AMBER} fontSize={16} h={28} glow />
      </motion.g>
      {/* member dots pop into the union (0.25 stagger) + set tags */}
      {MEMBERS_M.map(([n, x, y, c, d]) => (
        <Pop key={n} x={x} y={y} delay={d}>
          <MDot n={n} color={c} x={x} y={y} glow={n === "3" ? "dw-glow-green" : undefined} />
        </Pop>
      ))}
      <Fade delay={1.9}>
        <Lbl x={118} y={302} size={16} weight={700} fill={CYAN}>s1</Lbl>
        <Lbl x={288} y={302} size={16} weight={700} fill={VIOLET}>s2</Lbl>
      </Fade>
      <MarkPop x={312} y={126} delay={3.5} size={18} />
      <MCard>
        <Lbl x={195} y={482} size={16} fill={INK2}>{L.bothCircles}</Lbl>
        <Lbl x={195} y={514} size={16} fill={INK2}>{L.unionFlood}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: intersection — only the shared lens burns ---------- */

export function StepIntersection({ labels: L }: { labels: PySetsLabels }) {
  const { ax, ay, bx, r, lx, lh } = VM;
  const lens = `M ${lx} ${ay - lh} A ${r} ${r} 0 0 1 ${lx} ${ay + lh}`;
  const lensBack = `M ${lx} ${ay - lh} A ${r} ${r} 0 0 0 ${lx} ${ay + lh}`;
  const lensFill = `${lens} A ${r} ${r} 0 0 1 ${lx} ${ay - lh} Z`;
  const others: Array<[string, number, number, string]> = [
    ["1", 122, 338, CYAN], ["2", 116, 386, CYAN], ["4", 288, 338, VIOLET], ["5", 294, 386, VIOLET],
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the intersection statement RUNS (bar on it) + the §8 table */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["result", "var(--stage-ink)"], [" = ", "var(--ink-2)"], ["s1", CYAN], [" & ", AMBER], ["s2", VIOLET]],
      ]} />
      <PyVarsTable x={16} y={150} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "s1", value: "{1, 2, 3}" }, { name: "s2", value: "{3, 4, 5}" },
        { name: "result", value: "{3}", fresh: true },
      ]} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.45 }}>
        <circle cx={ax} cy={ay} r={r} fill="none" stroke={CYAN} strokeWidth={2.2} />
        <circle cx={bx} cy={ay} r={r} fill="none" stroke={VIOLET} strokeWidth={2.2} />
      </motion.g>
      {/* the lens ignites amber; its two true arcs draw themselves */}
      <motion.path d={lensFill} fill={AMBER} initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} transition={{ delay: 1.1, duration: 0.7 }} />
      <motion.path d={lens} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.55, ease: "linear" }} />
      <motion.path d={lensBack} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.25, duration: 0.55, ease: "linear" }} />
      {/* the & operator chip drops */}
      <motion.g initial={{ opacity: 0, y: 160 }} animate={{ opacity: [0, 1, 1], y: [160, 278, 272] }}
        transition={{ delay: 1.15, duration: 0.55, times: [0, 0.75, 1], ease: CURVE.standard, opacity: { delay: 1.15, duration: 0.2 } }}>
        <Chip x={202} y={0} label={L.intersectionChip} color={AMBER} fontSize={16} h={28} glow />
      </motion.g>
      {/* 3 emerges as the shared element and lights up amber; the rest dims */}
      <motion.circle cx={202} cy={352} r={16} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 0.45, duration: 1.9, times: [0, 0.08, 0.72, 0.82] }} />
      <Pop x={202} y={352} delay={1.85}><MDot n="3" color={AMBER} x={202} y={352} glow="dw-glow-amber" /></Pop>
      {others.map(([n, x, y, c]) => (
        <motion.g key={n} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.28] }} transition={{ delay: 0.5, duration: 2.0, times: [0, 0.07, 0.7, 1] }}>
          <MDot n={n} color={c} x={x} y={y} />
        </motion.g>
      ))}
      <Fade delay={1.9}>
        <Lbl x={118} y={302} size={16} weight={700} fill={CYAN}>s1</Lbl>
        <Lbl x={288} y={302} size={16} weight={700} fill={VIOLET}>s2</Lbl>
      </Fade>
      <MarkPop x={300} y={126} delay={2.8} size={18} />
      <MCard>
        <Lbl x={195} y={482} size={16} fill={INK2}>{L.sharedOnly}</Lbl>
        <Lbl x={195} y={514} size={16} fill={INK2}>{L.dimsOut}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: the speed race (pure stepT choreography) ----------
   The set dot TELEPORTS one beat through the hash gate while the list
   scanner sweeps five cells linearly. D15-line re-stack: the in_set /
   in_list pair RUNS (the bar follows the race) + the §8 table GROWS
   with it (in_set at the true verdict, in_list at the scan's find);
   the verdicts ride inline rows below (the desktop s5 pattern — no
   card) and the «O(n)» complexity verdict lives in the verdict lane,
   never inline next to the shapes. */

/* D15 20:00 air fix: the cell row sits ≥2u INSIDE the track on every
   side — centers 54..334 (cell boxes 24..364 vs the track 16..374:
   8u left / 10u right air, was ON the border), y 450 (cell bottoms
   494 vs the track bottom 500: 6u air, was grazing 498/500). */
const RACE_M = { t0: 0.18, t1: 0.26, sweep0: 0.12, sweep1: 0.92, cells: [54, 124, 194, 264, 334] };
const CELL_VALS = ["12", "9", "3", "7", "5"];

export function StepRace({ labels: L, stepT }: { labels: PySetsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const { t0, t1, sweep0, sweep1, cells } = RACE_M;
  const jumped = u >= t1;
  const dotOp = u >= t0 && u < t1 ? 0 : 1;
  const landOp = jumped ? clamp01((u - t1) / 0.08) : 0;
  const flashOp = landOp * (1 - landOp) * 4 * 0.25;
  const trueOp = clamp01((u - 0.34) / 0.08);
  const setVerdict = clamp01((u - 0.5) / 0.1);
  const su = clamp01((u - sweep0) / (sweep1 - sweep0));
  const scanX = 30 + su * (cells[4] - 30); /* the sweep rides the dashed line (30..350), not the track edge */
  const scanOp = u > 0.94 ? clamp01((0.99 - u) / 0.05) : 1;
  const found = scanX >= cells[4] - 6;
  const listVerdict = clamp01((u - 0.96) / 0.04);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: both membership lines RUN (the bar follows the race:
          set first, the list scan after) + the §8 table grows with it */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={setVerdict < 1 ? 0 : 1} lines={[
        [["in_set", "var(--stage-ink)"], [" = ", "var(--ink-2)"], ["5 in my_set", GREEN]],
        [["in_list", "var(--stage-ink)"], [" = ", "var(--ink-2)"], ["5 in my_list", DANGER]],
      ]} />
      <PyVarsTable x={16} y={176} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        ...(trueOp > 0 ? [{ name: "in_set", value: "True", fresh: !found }] : []),
        ...(found ? [{ name: "in_list", value: "True", fresh: true }] : []),
      ]} />
      {/* top track: the set — one teleport through the hash gate. The
          dot lands BETWEEN the gate and the 5 slot (238 — the desktop
          idiom: 585 before the 612 box), never ON the slot's glyph. */}
      <Fade delay={0.15}>
        <rect x={16} y={268} width={358} height={72} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={32} y={288} size={16} weight={700} anchor="start" fill={GREEN}>set</Lbl>
        <Chip x={86} y={312} label="5 in my_set" color={GREEN} fontSize={16} h={26} />
        <rect x={166} y={290} width={56} height={36} rx={12} fill="var(--panel)" stroke={AMBER} strokeWidth={1.8} />
        <Lbl x={194} y={312} size={16} weight={700} fill={AMBER}>hash</Lbl>
        <rect x={252} y={290} width={48} height={36} rx={9} fill={GREEN} opacity={0.1} stroke={GREEN} strokeWidth={1.6} />
        <Lbl x={276} y={312} size={17} weight={800} fill={GREEN}>5</Lbl>
      </Fade>
      {jumped ? <g opacity={landOp}><Aura x={238} y={312} r={30} color={GREEN} pulse={false} /></g> : null}
      <circle cx={jumped ? 238 : 155} cy={312} r={8} fill={GREEN} opacity={dotOp} className="dw-glow-python" />
      <rect x={252} y={290} width={48} height={36} rx={9} fill={GREEN} opacity={flashOp} />
      <g opacity={trueOp}><Chip x={332} y={312} label="True" color={GREEN} fontSize={16} h={26} /></g>
      {/* bottom track: the list — five cells scanned one by one. The
          track sits BELOW the player's prev/next arrow band (the circles
          occupy x ≤ 64 / x ≥ 326 at svg y ≈ 348..392 — the 16:27
          rejection: the ‹ arrow covered the «list» tag and grazed the
          chip); everything here is inside the arrow-free band. */}
      <Fade delay={0.35}>
        <rect x={16} y={396} width={358} height={104} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} data-dw-list-track />
        <Lbl x={32} y={416} size={16} weight={700} anchor="start" fill={DANGER}>list</Lbl>
        <Chip x={92} y={434} label="5 in my_list" color={DANGER} fontSize={16} h={26} />
        <line x1={30} y1={472} x2={350} y2={472} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.6} />
        {CELL_VALS.map((v, i) => (
          <g key={i} data-dw-race-cell>
            <RaceCell x={cells[i]} y={450} v={v} passed={scanX >= cells[i] - 6} found={i === 4 && found} />
          </g>
        ))}
      </Fade>
      <circle cx={scanX} cy={472} r={7} fill={DANGER} opacity={scanOp} />
      {/* the verdicts ride inline rows below (the desktop s5 pattern) */}
      <g opacity={setVerdict} data-dw-verdict-row="set">
        <Check x={34} y={520} size={18} color={GREEN} />
        <Chip x={104} y={520} label={L.inO1} color={GREEN} fontSize={16} h={28} />
        <Lbl x={230} y={520} size={16} anchor="start" fill={INK2}>{L.instantJump}</Lbl>
      </g>
      <g opacity={listVerdict} data-dw-verdict-row="list">
        <Cross x={34} y={556} size={18} color={DANGER} />
        {/* 172 — the measured EN chip («O(n) — scans every element» ≈220u
            wide) keeps ≥10u air right of the ✕ ring (right edge 45); 150
            put the chip's left end UNDER the ring (the 18:45 defect) */}
        <Chip x={172} y={556} label={L.scanAll} color={DANGER} fontSize={16} h={28} />
      </g>
      <Lbl x={195} y={592} size={16} weight={700} fill={GREEN}>{L.raceResult}: {L.hashTable}</Lbl>
    </motion.g>
  );
}
