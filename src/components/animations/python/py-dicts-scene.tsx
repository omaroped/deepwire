"use client";

/* ============================================================
   Py-dicts guided scene (960×540) — DWG PY-08 · DICTS
   The through-line: a dict is a cabinet of labeled drawers.
   1. the cabinet assembles — the frame draws itself, labeled
      drawers slide in, each key plate STAMPS onto its drawer
   2. the split-stage race — left: a scanner sweeps a list
      cell by cell to find "city"; right: the key chip flies
      STRAIGHT to its drawer in one beat — the jump wins
   3. .get() fallback — the key queries a MISSING drawer
      (danger-dashed); the fallback value pops from the side
      pocket and fills the answer slot — no crash
   4. insertion order (stepT-driven): pairs insert one by one,
      queue stamps 1,2,3 land per drawer, then print(user)
      highlights its rows in the SAME order
   5. a comprehension cabinet — the code line sweeps its glow,
      drawers pop as it executes, final cabinet Aura
   Phone (D14-py): below 640 px the scene renders the
   authored-at-phone 390×680 composition of
   py-dicts-scene-mobile via the SSR-safe useNarrowViewport(640)
   branch (D4l — server + first client render stay desktop).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura, useMeasuredTextWidth } from "../shared";
import { CodeTspan, useMeasuredWidths } from "../scene-text";
import type { GuidedSceneProps } from "../registry";
import type { PyDictsLabels } from "./py-dicts-labels";
import { PY_DICTS_SCENE_T1, PY_DICTS_SCENE_T2, PY_DICTS_SCENE_T3, PY_DICTS_SCENE_X4, PY_DICTS_SCENE_T5, PY_DICTS_SCENE_X6, PY_DICTS_SCENE_T7, PY_DICTS_SCENE_T8, PY_DICTS_SCENE_T9, PY_DICTS_SCENE_T10, PY_DICTS_SCENE_T11 } from "./py-dicts-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, lerp, win, flyerAt, Pop, Fade, ScanCell, Drawer, MissingSlot, SlotDashed, KeyChip, StampBadge } from "./py-dicts-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyDictsMobileScene } from "./py-dicts-scene-mobile";

export function PyDictsScene({ step, stepT = 0, labels }: GuidedSceneProps<PyDictsLabels>) {
  const L = labels;
  /* D14-py phone (390): below 640 px render the authored-at-phone
     390×680 composition — SSR-safe D4l, same 5 steps/truth. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <PyDictsMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepCabinet labels={L} /> : null}
      {step === 1 ? <StepJump labels={L} /> : null}
      {step === 2 ? <StepGet labels={L} /> : null}
      {step === 3 ? <StepOrder labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepComprehension labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the labeled cabinet assembles ---------- */

const CAB_Y = [222, 302, 382];

function StepCabinet({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>
      <Fade delay={0.25} y={-8}>
        {/* the D15 shared panel — the dict-literal row runs */}
        <PyCodePanel x={300} y={154} w={420} active={0} lines={[
          <text key="dict-row" className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>user</tspan>
            <tspan fill="var(--ink-2)"> = {"{"}</tspan>
            <CodeTspan text={PY_DICTS_SCENE_T1} fill={GREEN} />
            <tspan fill="var(--ink-2)">: </tspan>
            <CodeTspan text={PY_DICTS_SCENE_T2} fill={CYAN} />
            <tspan fill="var(--ink-2)">, …{"}"}</tspan>
          </text>,
        ]} />
        {/* the §8 variables table — the name binds to the cabinet;
            the pair value rides one LRI…PDI isolate (rb-ik pattern) */}
        <PyVarsTable x={740} y={140} w={180} size={12.5} titleSize={13.5} title={L.varsTitle}
          rows={[{ name: "user", value: `\u2066{${PY_DICTS_SCENE_T1}: ${PY_DICTS_SCENE_T2}}\u2069` }]} />
      </Fade>
      {/* the cabinet frame draws itself first */}
      <motion.rect x={318} y={200} width={294} height={268} rx={14} fill="var(--panel)" stroke={ACC} strokeWidth={2}
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.8, ease: "linear", opacity: { delay: 0.35, duration: 0.3 } }} />
      {PY_DICTS_SCENE_T3.map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0, x: -22 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
          <Drawer x={340} y={CAB_Y[i]} w={250} k={d.k} v={d.v} hot={i === 0} platePop={1.25 + i * 0.25} />
        </motion.g>
      ))}
      <Pop x={612} y={200} delay={2.6}>
        <Check x={612} y={200} size={16} color={GREEN} />
      </Pop>
      <Fade delay={1.0}>
        <Chip x={790} y={250} label={L.pairs} color={VIOLET} fontSize={12} h={27} />
      </Fade>
      <Fade delay={1.25}>
        <Lbl x={790} y={290} size={12.5} fill="var(--ink-2)">
          {L.key} → {L.value}
        </Lbl>
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 2: the split-stage race — scan vs jump ---------- */

const RACE_Y = [240, 318, 396];
const SCAN_T = [1.0, 1.69, 2.43, 3.07]; /* scanner arrivals (linear) */

function StepJump({ labels: L }: { labels: PyDictsLabels }) {
  const [kw, kwEl] = useMeasuredTextWidth(PY_DICTS_SCENE_X4, 12, 700, true);
  const chipW = (kw ?? 70) + 26;
  const cells = [PY_DICTS_SCENE_T1, PY_DICTS_SCENE_T7, PY_DICTS_SCENE_T11, PY_DICTS_SCENE_T10];
  const cx = [126, 212, 298, 384];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>
      <Fade delay={0.25} y={-8}>
        {/* the D15 shared panel — the hash-lookup row runs */}
        <PyCodePanel x={360} y={154} w={240} active={0} lines={[
          <text key="hash-row" className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>user</tspan>
            <CodeTspan text={PY_DICTS_SCENE_X4} fill={CYAN} />
          </text>,
        ]} />
      </Fade>
      <Fade delay={0.9}>
        <Lbl x={300} y={170} size={12} fill={GREEN}>{L.hashJump}</Lbl>
      </Fade>
      <Fade delay={0.3}>
        <line x1={480} y1={214} x2={480} y2={452} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 6" opacity={0.55} />
        <Lbl x={200} y={216} size={13} weight={700} fill={CYAN}>list</Lbl>
        <Lbl x={720} y={210} size={13} weight={700} fill={GREEN}>dict</Lbl>
      </Fade>

      {/* LEFT — the list: a scanner sweeps cell by cell (4 sweeps, linear) */}
      {cells.map((c, i) => (
        <Fade key={c} delay={0.5 + i * 0.1} y={12}>
          <ScanCell x={cx[i] - 38} y={250} label={c} />
        </Fade>
      ))}
      <motion.rect x={82} y={242} width={88} height={72} rx={10} fill="none" stroke={AMBER} strokeWidth={2.4}
        initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, 86, 172, 258] }}
        transition={{ delay: 1.0, duration: 2.3, times: [0, 0.3, 0.62, 0.9], ease: "linear", opacity: { delay: 1.0, duration: 0.2 } }} />
      {[0, 1, 2].map((i) => (
        <motion.rect key={`miss-${i}`} x={cx[i] - 38} y={250} width={76} height={56} rx={10} fill={AMBER}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0] }} transition={{ delay: SCAN_T[i], duration: 0.5, times: [0, 0.35, 1] }} />
      ))}
      <motion.rect x={346} y={250} width={76} height={56} rx={10} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.16] }} transition={{ delay: 3.07, duration: 0.5, times: [0, 0.35, 1] }} />
      <Pop x={388} y={226} delay={3.35}>
        <Check x={388} y={226} size={15} color={GREEN} />
      </Pop>
      <Fade delay={0.5}>
        <Lbl x={257} y={336} size={12} fill="var(--ink-2)">4 scans</Lbl>
      </Fade>

      {/* RIGHT — the dict: the key chip flies STRAIGHT to its drawer */}
      {PY_DICTS_SCENE_T5.map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.18, duration: 0.4 }}>
          <Drawer x={580} y={RACE_Y[i]} w={260} k={d.k} v={d.v} hot={d.hot} />
        </motion.g>
      ))}
      <motion.path d="M 400 208 L 507 263 L 615 318" fill="none" stroke={GREEN} strokeWidth={2} opacity={0.7}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.6, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 400, y: 208 }} animate={{ opacity: [0, 1, 1, 0], x: [400, 507, 615], y: [208, 263, 318] }}
        transition={{ delay: 1.0, duration: 0.85, times: [0, 0.5, 1], ease: "linear", opacity: { delay: 1.0, duration: 0.85, times: [0, 0.08, 0.9, 1] } }}>
        <KeyChip w={chipW} label={PY_DICTS_SCENE_X4} color={GREEN} />
      </motion.g>
      <motion.rect x={580} y={318} width={260} height={58} rx={10} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.15, 0] }} transition={{ delay: 1.78, duration: 0.6, times: [0, 0.3, 1] }} />
      <Pop x={866} y={318} delay={1.95}>
        <Check x={866} y={318} size={15} color={GREEN} />
      </Pop>
      <Fade delay={2.3} y={8}>
        <Chip x={720} y={478} label={L.directJump} color={GREEN} fontSize={12} h={27} />
      </Fade>
      {kwEl}
    </motion.g>
  );
}

/* ---------- Step 3: .get() — the fallback from the side pocket ---------- */

const GET_Y = [212, 282, 352];

function StepGet({ labels: L }: { labels: PyDictsLabels }) {
  const [qw, qwEl] = useMeasuredTextWidth(PY_DICTS_SCENE_X6, 12, 700, true);
  const chipW = (qw ?? 74) + 26;
  const phone = PY_DICTS_SCENE_T7.slice(1, -1);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
      <Fade delay={0.25} y={-8}>
        {/* the D15 shared panel — the .get default row runs */}
        <PyCodePanel x={280} y={154} w={400} active={0} lines={[
          <text key="get-row" className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>user</tspan>
            <tspan fill={CYAN}>.get(</tspan>
            <CodeTspan text={PY_DICTS_SCENE_T7} fill={GREEN} />
            <tspan fill={CYAN}>, </tspan>
            <CodeTspan text={'"—"'} fill={GREEN} />
            <tspan fill={CYAN}>)</tspan>
          </text>,
        ]} />
      </Fade>
      {PY_DICTS_SCENE_T3.map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 + i * 0.25, duration: 0.4 }}>
          <Drawer x={560} y={GET_Y[i]} w={280} h={52} k={d.k} v={d.v} />
        </motion.g>
      ))}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.4 }}>
        <MissingSlot x={560} y={422} w={280} h={52} k={phone} />
      </motion.g>
      {/* the side pocket (the safe-get fallback lives here) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.4 }}>
        <rect x={430} y={340} width={110} height={84} rx={10} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={540} y1={356} x2={540} y2={408} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 4" />
        <Lbl x={485} y={364} size={12} weight={700} fill="var(--ink-2)">{L.getSafe}</Lbl>
      </motion.g>
      {/* the query takes the long way round to the MISSING drawer */}
      <motion.path d="M 300 208 L 400 240 L 400 448 L 700 448" fill="none" stroke={CYAN} strokeWidth={1.8} opacity={0.5}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.3, duration: 1.2, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 300, y: 208 }} animate={{ opacity: [0, 1, 1, 0], x: [300, 400, 400, 700], y: [208, 240, 448, 448] }}
        transition={{ delay: 1.3, duration: 1.3, times: [0, 0.25, 0.6, 1], ease: "linear", opacity: { delay: 1.3, duration: 1.3, times: [0, 0.06, 0.93, 1] } }}>
        <KeyChip w={chipW} label={PY_DICTS_SCENE_X6} color={CYAN} />
      </motion.g>
      {/* the miss: danger flash + Cross on the missing drawer */}
      <motion.rect x={560} y={422} width={280} height={52} rx={10} fill={DANGER}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 2.55, duration: 0.5, times: [0, 0.35, 1] }} />
      <Pop x={854} y={448} delay={2.65}>
        <Cross x={854} y={448} size={14} />
      </Pop>
      {/* the fallback pops from the side pocket and fills the answer slot */}
      <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1, 1, 1] }}
        transition={{ delay: 2.8, duration: 0.5, times: [0, 0.2, 0.7, 1] }} style={{ transformOrigin: "485px 396px" }}>
        <g transform="translate(485 396)">
          <KeyChip w={56} label={'"—"'} color={GREEN} />
        </g>
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 485, y: 396 }} animate={{ opacity: [0, 0, 1, 1], x: [485, 485, 620, 700], y: [396, 396, 448, 448] }}
        transition={{ delay: 3.2, duration: 0.6, times: [0, 0.1, 0.55, 1], ease: "linear", opacity: { delay: 3.2, duration: 0.2 } }}>
        <KeyChip w={56} label={'"—"'} color={GREEN} />
      </motion.g>
      <Pop x={790} y={448} delay={3.85}>
        <Check x={790} y={448} size={15} color={GREEN} />
      </Pop>
      <Fade delay={2.8}>
        <Chip x={240} y={472} label={L.notFound} color={DANGER} fontSize={12} h={27} />
      </Fade>
      <Fade delay={3.9}>
        <Chip x={480} y={472} label={L.noCrash} color={GREEN} fontSize={12} h={27} />
      </Fade>
      {qwEl}
    </motion.g>
  );
}

/* ---------- Step 4: insertion order (stepT-driven) ---------- */

const ORDER_Y = [210, 288, 366];
const ORDER_ORIGIN: Array<[number, number]> = [[340, 208], [435, 208], [530, 208]];

function StepOrder({ labels: L, stepT }: { labels: PyDictsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const pairs = PY_DICTS_SCENE_T8;
  const keys = [PY_DICTS_SCENE_T9, PY_DICTS_SCENE_T10, PY_DICTS_SCENE_T11];
  const [widths, wEl] = useMeasuredWidths(keys, 12, 700, true);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>
      <Fade delay={0.25} y={-8}>
        {/* the D15 shared panel — the rebuilt-cabinet row runs */}
        <PyCodePanel x={220} y={154} w={520} active={0} lines={[
          <text key="rebuild-row" className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>user</tspan>
            <tspan fill="var(--ink-2)"> = {"{"}</tspan>
            <CodeTspan text={PY_DICTS_SCENE_T9} fill={GREEN} />
            <tspan fill="var(--ink-2)">: …, </tspan>
            <CodeTspan text={PY_DICTS_SCENE_T10} fill={GREEN} />
            <tspan fill="var(--ink-2)">: …, </tspan>
            <CodeTspan text={PY_DICTS_SCENE_T11} fill={GREEN} />
            <tspan fill="var(--ink-2)">: … {"}"}</tspan>
          </text>,
        ]} />
      </Fade>
      <Fade delay={0.4}>
        {ORDER_Y.map((y) => (
          <SlotDashed key={y} x={110} y={y} />
        ))}
      </Fade>
      {/* every frame a pure function of stepT: pair k flies, drawer k fills, stamp k lands */}
      {pairs.map((p, i) => {
        const y = ORDER_Y[i];
        const op = win(u, i * 0.25 + 0.1, 0.08);
        const st = win(u, i * 0.25 + 0.16, 0.08);
        const fl = flyerAt(u, i);
        const fx = lerp(ORDER_ORIGIN[i][0], 165, fl.f);
        const fy = lerp(ORDER_ORIGIN[i][1], y, fl.f);
        return (
          <g key={p.k}>
            <g opacity={op} transform={`translate(${-18 * (1 - op)} 0)`}>
              <Drawer x={110} y={y} w={280} k={p.k} v={p.v} />
            </g>
            <g opacity={st} transform={`translate(415 ${y + 29}) scale(${0.5 + 0.5 * st})`}>
              <StampBadge x={0} y={0} n={p.n} />
            </g>
            {fl.op > 0 ? (
              <g opacity={fl.op} transform={`translate(${fx} ${fy})`}>
                <KeyChip w={(widths[i] ?? 90) + 26} label={keys[i]} color={GREEN} />
              </g>
            ) : null}
          </g>
        );
      })}
      {/* print(user) — the rows highlight in the SAME order */}
      <Fade delay={0.55} y={10}>
        <rect x={520} y={196} width={360} height={162} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
        <text x={546} y={222} className="svg-lbl" fontSize={13} fontWeight={700} dominantBaseline="middle" fill={AMBER} data-dw-code="true">
          print(user)
        </text>
        {pairs.map((p, i) => {
          const vis = win(u, 0.78 + i * 0.07, 0.05);
          return (
            <g key={`row-${i}`}>
              <rect x={536} y={245 + i * 34} width={328} height={26} rx={6} fill={GREEN} opacity={0.14 * vis} />
              <text x={550} y={258 + i * 34} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true" opacity={0.35 + 0.65 * vis}>
                <CodeTspan text={keys[i]} fill={GREEN} />
                <tspan fill="var(--ink-2)">: </tspan>
                <CodeTspan text={p.v} fill={CYAN} />
              </text>
            </g>
          );
        })}
        <g opacity={win(u, 0.86, 0.06)}>
          <Check x={858} y={210} size={15} color={GREEN} />
        </g>
      </Fade>
      <g opacity={win(u, 0.9, 0.08)}>
        <Chip x={480} y={470} label={L.insertionOrder} color={AMBER} fontSize={11.5} h={27} />
      </g>
      {wEl}
    </motion.g>
  );
}

/* ---------- Step 5: a cabinet born in one line ---------- */

const COMP_Y = [216, 294, 372];

function StepComprehension({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>
      <Fade delay={0.25} y={-8}>
        {/* the D15 shared panel — the comprehension row runs */}
        <PyCodePanel x={250} y={154} w={460} active={0} lines={[
          <text key="comp-row" className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>squares</tspan>
            <tspan fill="var(--ink-2)"> = {"{"}</tspan>
            <tspan fill={VIOLET}>n</tspan>
            <tspan fill="var(--ink-2)">: </tspan>
            <tspan fill={CYAN}>n**2</tspan>
            <tspan fill={AMBER}> for </tspan>
            <tspan fill={VIOLET}>n</tspan>
            <tspan fill={AMBER}> in </tspan>
            <tspan fill={CYAN}>(1, 2, 3)</tspan>
            <tspan fill="var(--ink-2)">{"}"}</tspan>
          </text>,
        ]} />
        {/* the code line sweeps its glow as it executes — re-aligned
            to the shared panel's row band (y 158–180) */}
        <motion.rect x={258} y={158} width={110} height={22} rx={8} fill={ACC}
          initial={{ opacity: 0.1, x: 0 }} animate={{ opacity: [0.1, 0.16, 0.1], x: [0, 170, 340] }}
          transition={{ delay: 0.5, duration: 2.0, times: [0, 0.5, 1], ease: "linear" }} />
      </Fade>
      {/* final cabinet Aura (sanctioned pulse) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.6 }}>
        <Aura x={530} y={315} r={160} color={ACC} />
      </motion.g>
      {["1", "2", "3"].map((k, i) => (
        <motion.g key={k} initial={{ opacity: 0, scale: 0.72 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.95 + i * 0.25, ...EASE }} style={{ transformOrigin: `530px ${COMP_Y[i] + 29}px` }}>
          <Drawer x={390} y={COMP_Y[i]} w={280} k={k} v={["1", "4", "9"][i]} platePop={1.2 + i * 0.25} />
        </motion.g>
      ))}
      <Fade delay={2.55} y={8}>
        <Chip x={480} y={470} label={L.comprehension} color={ACC} fontSize={12} h={27} />
      </Fade>
    </motion.g>
  );
}
