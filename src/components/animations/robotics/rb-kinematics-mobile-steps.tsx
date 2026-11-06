"use client";

/* ============================================================
   Rb-kinematics MOBILE STEP PANELS — file-size ratchet split
   (W6-P6.1 barrel pattern): the six MStep* components and the
   MPair helper moved VERBATIM out of
   rb-kinematics-scene-mobile.tsx (492 L > 400 budget). They
   render through the phone MVIEW + arcPathM twin and the shared
   phone furniture (Hint / Panel / DotRow / Row), which stay in
   the mobile module. One importer:
   rb-kinematics-scene-mobile.tsx (barrel re-export).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, DimLine, Aura, MixedLbl, clamp01m } from "../shared";
import type { RbKinematicsLabels } from "./rb-kinematics-scene-labels";
import {
  ACC, AMBER, CYAN, GREEN, VIOLET, STAMP,
  deg, fmtM, fmtPt, fk, intNum, poseArcs, Triad,
} from "./rb-kinematics-kit";
import {
  ANCHORS, CHAIN, DOME, DEG, LINKS, REACH, TRAJ, pointAt, poseAt, sweep,
} from "./rb-kinematics-poses";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { MVIEW, arcPathM, Hint, Panel, DotRow, Row } from "./rb-kinematics-scene-mobile";

/* ---------- step 0 — meet the chain: the blueprint becomes a legend ---------- */

export function MStepMeet({ labels: L }: { labels: RbKinematicsLabels }) {
  /* the aura lands on the REAL computed tool (fk, metres → MVIEW) */
  const tip = MVIEW.toScreen(fk(ANCHORS[0], LINKS).joints[3]);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <Aura x={tip.x} y={tip.y} r={24} color={ACC} pulse={false} peak={0.55} />
      </motion.g>
      {/* the desktop callouts become the legend rows under the stage */}
      <Panel h={184}>
        <DotRow y={480} label={L.gripper} />
        <DotRow y={510} label={L.joint} />
        <DotRow y={540} label={L.link} />
        <DotRow y={570} label={L.basePlate} />
        <DotRow y={604} label={`l1 = ${fmtM(LINKS[0], L.lang, L.unitM)}`} color={CYAN} textColor={CYAN} />
      </Panel>
    </motion.g>
  );
}

/* ---------- step 1 — count the DOF: arcs wake on the phone band ---------- */

export function MStepDof({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  /* arcs FROM the previous link's direction — poseArcs shares fk(REST)
     with the drawn sweep, so the deg() readout and the arc agree */
  const arcs = poseArcs(ANCHORS[1]);
  const dof = stepT < 1 / 3 ? 1 : stepT < 2 / 3 ? 2 : 3;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {arcs.map((a, i) => {
        const on = stepT > i / 3;
        const d = arcPathM(a.c, a.r, a.a0, a.a1);
        const mid = (a.a0 + a.a1) / 2;
        const lp = MVIEW.toScreen({ x: a.c.x + (a.r + 0.055) * Math.cos(mid), y: a.c.y + (a.r + 0.055) * Math.sin(mid) });
        const end = MVIEW.toScreen({ x: a.c.x + a.r * Math.cos(a.a1), y: a.c.y + a.r * Math.sin(a.a1) });
        /* a negative sweep (folded wrist) reads to the LEFT of the bisector */
        const anchor = a.a1 < a.a0 ? "end" : "middle";
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="var(--ink-3)" strokeWidth={3} strokeLinecap="round" opacity={0.18} />
            <motion.path
              d={d} fill="none" stroke={AMBER} strokeWidth={3} strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
              transition={{ duration: 0.45, ease: "linear", opacity: { duration: 0.15 } }}
            />
            {on ? (
              <g>
                <motion.circle cx={end.x} cy={end.y} r={2.6} fill={AMBER} initial={{ scale: 0 }} animate={{ scale: [0, 1.7, 1] }} transition={{ duration: 0.35, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${end.x}px ${end.y}px` }} />
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.3 }}>
                  <Lbl x={lp.x} y={lp.y} size={16} fill={AMBER} anchor={anchor}>{deg(ANCHORS[1][i], L.lang)}</Lbl>
                </motion.g>
              </g>
            ) : null}
          </g>
        );
      })}
      <Panel h={184}>
        <Chip x={195} y={480} label="DOF" color={ACC} fontSize={16} h={28} w={84} />
        <motion.g key={dof} initial={{ opacity: 0, scale: 1.45 }} animate={{ opacity: 1, scale: STAMP.scale }} transition={{ duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: "195px 524px" }}>
          <Lbl x={195} y={524} size={42} weight={800} fill={ACC}>{intNum(dof, L.lang)}</Lbl>
        </motion.g>
        <Lbl x={195} y={562} size={16} fill="var(--ink-2)">{L.dofCount}</Lbl>
        <Lbl x={195} y={590} size={16} fill={AMBER}>{L.oneArc}</Lbl>
        {stepT > 0.9 ? (
          <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: [0.5, 1.25, 1] }} transition={{ duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "252px 516px" }}>
            <Check x={252} y={516} size={15} color={GREEN} />
          </motion.g>
        ) : null}
      </Panel>
    </motion.g>
  );
}

/* ---------- step 2 — angles in, position out: the metre card UNDER the stage ---------- */

export function MStepFk({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const k = sweep(stepT);
  const cur = poseAt(stepT);
  /* the tool position in METRES from the base frame — fk(), never pixels */
  const tip = fk(cur, LINKS).joints[3];
  const tp = MVIEW.toScreen(tip);
  /* comet trail — pure function of stepT along the sampled fk plan */
  const trail = [0.05, 0.1, 0.15].map((d) => MVIEW.toScreen(pointAt(TRAJ, k - d)));
  const trailOp = Math.min(1, k * 6);
  const trajD = TRAJ.map((p, i) => {
    const s = MVIEW.toScreen(p);
    return `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`;
  }).join(" ");
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* angles in: the chip points at the base joint */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <Chip x={108} y={190} label={L.anglesIn} color={CYAN} fontSize={16} h={26} />
        {/* FL17-r2 (ORDERS 06:58 item 2): the arrow used to end at (186, 250) —
            INSIDE the base joint's number badge (badge centre (178.66, 245.74),
            circle r 14 at REST; the tip sat 7.9 px from the centre) and hid the
            digit. The tip now stops 2 px short of the badge rim: worst-case
            17.9 px from the badge centre across the WHOLE REST→TARGET sweep
            (the pause at stepT 0 included). rb-kinematics.test.mjs section N
            re-derives the badge from the mobile MVIEW constants + the kit
            geometry and holds both tips >= 16 px — born RED, green after this. */}
        {/* LABELX (w6d, the 52a2a6e6 tip re-probe): the tuned tip (169.29, 230.21)
            cleared the DISC rim but the rendered digit's em box pokes past it —
            the badge candidate algorithm parks the badge up-left of the joint
            and the tip landed 2.6 px off the digit's box corner. The tip now
            stops at (158, 216.5) on the same approach line: 35.7 px worst-case
            from the section-N derived badge centre (>= 16 kept) and 7.8 px
            clear of the measured digit box. */}
        <line x1={148} y1={205} x2={158} y2={216.5} stroke={CYAN} strokeWidth={2} />
        <path d="M 158 216.5 L 149.1 210.9 L 154 206.8 Z" fill={CYAN} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
        {/* the planned tip trajectory draws itself (world metres → MVIEW) */}
        <motion.path
          d={trajD} fill="none" stroke={CYAN} strokeWidth={2} strokeLinecap="round" opacity={0.45}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.7, duration: 1.0, ease: "linear" }}
        />
        {trail.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={2.6} fill={CYAN} opacity={0.32 * trailOp * (1 - i * 0.3)} />
        ))}
        <circle cx={tp.x} cy={tp.y} r={7.5} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
        <circle cx={tp.x} cy={tp.y} r={3} fill={CYAN} />
      </motion.g>
      {stepT > 0.985 ? (
        <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: [0.5, 1.25, 1] }} transition={{ duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${tp.x + 32}px ${tp.y - 26}px` }}>
          <Check x={tp.x + 32} y={tp.y - 26} size={15} color={GREEN} />
        </motion.g>
      ) : null}
      {/* the metre readout card — the teaching point, under the stage */}
      <Panel h={184}>
        <Lbl x={36} y={472} size={16} weight={700} anchor="start" fill={CYAN}>{L.toolXy}</Lbl>
        <Chip x={300} y={472} label={L.positionOut} color={GREEN} fontSize={16} h={24} />
        {[0, 1, 2].map((i) => {
          const y = 502 + i * 26;
          const knob = 128 + ((cur[i] * DEG + 90) / 180) * 112;
          return (
            <g key={i}>
              <Lbl x={36} y={y} size={16} weight={700} anchor="start" fill={CYAN}>{`θ${i + 1}`}</Lbl>
              <line x1={128} y1={y} x2={240} y2={y} stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map((t) => (
                <line key={t} x1={128 + t * 28} y1={y - 5} x2={128 + t * 28} y2={y + 5} stroke="var(--ink-3)" strokeWidth={1.2} />
              ))}
              <circle cx={knob} cy={y} r={5.5} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
              <Lbl x={354} y={y} size={16} weight={700} anchor="end" fill="var(--ink)">{deg(cur[i], L.lang)}</Lbl>
            </g>
          );
        })}
        {/* LABELX: 576/598/618 -> 575/599/622 — the AR descender boxes
            overlapped the next line by ~3 px at both phone widths.
            Round 2 (the rb-kinematics node law's air check caught the
            overshoot): 575/599/622 -> 572/595/618 — the descender-safe
            23 u pair gaps are KEPT (no AR graze returns) and the
            oneAnswer line's box bottom clears the card's bottom border
            by exactly the law's 4 px again. */}
        <Lbl x={195} y={572} size={17} weight={800} fill={ACC}>{fmtPt(tip, L.lang, L.unitM)}</Lbl>
        <Lbl x={195} y={595} size={16} fill="var(--ink-3)">{L.toolPosM}</Lbl>
        <Lbl x={195} y={618} size={16} fill="var(--ink-2)">{L.oneAnswer}</Lbl>
      </Panel>
    </motion.g>
  );
}

/* ---------- step 3 — FK is a chain of rotations: the ledger UNDER the stage ---------- */

export function MStepChain({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const sol = fk(ANCHORS[3], LINKS);
  const arcs = poseArcs(ANCHORS[3]);
  const phase = (i: number) => stepT > i / 3; /* term i has applied */
  const base = MVIEW.toScreen({ x: 0, y: 0 });
  const done = stepT > 0.95;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.chainHint} />
      {/* the base frame the sums start from */}
      <Triad {...base} labels />
      {CHAIN.map((t, i) => {
        const on = phase(i);
        const d = arcPathM(arcs[i].c, arcs[i].r, t.from, t.to);
        const a = MVIEW.toScreen(sol.joints[i]);
        const b = MVIEW.toScreen(sol.joints[i + 1]);
        const sum = MVIEW.toScreen(t.sum);
        return (
          <g key={t.n}>
            {/* the term's rotation arc — from the previous link's direction */}
            {on ? (
              <motion.path
                d={d} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.4, ease: "linear" }}
              />
            ) : null}
            {/* the link lights while its rotation applies … */}
            {on ? (
              <motion.line
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke={AMBER} strokeWidth={16} strokeLinecap="round"
                initial={{ opacity: 0.55 }}
                animate={{ opacity: 0.22 }}
                transition={{ delay: 0.35, duration: 0.5 }}
              />
            ) : null}
            {/* … and the running tip jumps to the partial sum */}
            {on ? (
              <motion.g initial={{ opacity: 0, scale: 1.45 }} animate={{ opacity: 1, scale: STAMP.scale }} transition={{ delay: 0.4, duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: `${sum.x}px ${sum.y}px` }}>
                <circle cx={sum.x} cy={sum.y} r={4.5} fill={AMBER} stroke="var(--card)" strokeWidth={1.6} />
              </motion.g>
            ) : null}
          </g>
        );
      })}
      {/* the tool frame rides the latest applied sum */}
      {(() => {
        const last = done ? 2 : phase(1) ? 1 : phase(0) ? 0 : -1;
        if (last < 0) return null;
        const p = MVIEW.toScreen(CHAIN[last].sum);
        return <Triad {...p} len={16} gap={3} />;
      })()}
      {/* the ledger — three rows, one per transform, sums in metres */}
      <Panel h={184}>
        <Lbl x={195} y={470} size={16} weight={700} fill={ACC}>{L.chainLedger}</Lbl>
        {CHAIN.map((t, i) => {
          const on = phase(i);
          const y = 506 + i * 28;
          return (
            <g key={t.n}>
              <line x1={36} y1={y - 15} x2={354} y2={y - 15} stroke="var(--hairline)" strokeWidth={1} opacity={0.7} />
              {on ? (
                <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.35, ...EASE }}>
                  <Lbl x={36} y={y} size={16} anchor="start" fill="var(--ink-2)">{t.token}</Lbl>
                  <Lbl x={354} y={y} size={16} weight={700} anchor="end" fill={ACC}>{fmtPt(t.sum, L.lang, L.unitM)}</Lbl>
                </motion.g>
              ) : (
                <g opacity={0.28}>
                  <Lbl x={36} y={y} size={16} anchor="start" fill="var(--ink-3)">{t.token}</Lbl>
                  <Lbl x={354} y={y} size={16} anchor="end" fill="var(--ink-3)">{"( — , — )"}</Lbl>
                </g>
              )}
            </g>
          );
        })}
        <Lbl x={195} y={582} size={16} fill="var(--ink-3)">{L.chainYNote}</Lbl>
        {done ? (
          <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <Chip x={183} y={608} label={L.chainDone} color={GREEN} fontSize={16} h={24} w={262} />
            <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.25, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "328px 608px" }}>
              <Check x={328} y={608} size={15} color={GREEN} />
            </motion.g>
          </motion.g>
        ) : null}
      </Panel>
    </motion.g>
  );
}

/* ---------- step 4 — the workspace dome paints itself ---------- */

export function MStepWorkspace({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const fade = 0.15 + 0.65 * clamp01m(stepT * 1.3);
  const paint = Math.floor(clamp01m(stepT * 1.25) * (DOME.length - 1) + 0.0001);
  const domeD = DOME.map((p, i) => {
    const s = MVIEW.toScreen(p);
    return `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`;
  }).join(" ");
  const base = MVIEW.toScreen({ x: 0, y: 0 });
  const rimL = MVIEW.toScreen({ x: -REACH.outer, y: 0 });
  const rimR = MVIEW.toScreen({ x: REACH.outer, y: 0 });
  const apex = MVIEW.toScreen({ x: 0, y: REACH.outer });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* the dome envelope draws itself along the REAL reach samples … */}
      <motion.path
        d={domeD}
        fill="none" stroke="var(--ink-3)" strokeWidth={1.8} opacity={0.8}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.3, duration: 1.4, ease: "linear" }}
      />
      {/* the ground chord of the reach */}
      <line x1={rimL.x} y1={base.y} x2={rimR.x} y2={base.y} stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.9} />
      <g opacity={fade}>
        {/* … and the swaying tip paints the reach samples (stepT pure fn) */}
        {DOME.map((p, i) => {
          const s = MVIEW.toScreen(p);
          return <circle key={i} cx={s.x} cy={s.y} r={2.4} fill={ACC} opacity={i <= paint ? 0.6 : 0} />;
        })}
      </g>
      {/* the radius, in metres (the reach comes from reachAnnulus) —
         the label is authored ≥ 13.5 u, the DimLine's own 12 u label
         would render under the 12 px law at phone width */}
      <DimLine x1={base.x} y1={base.y + 56} x2={rimR.x} y2={base.y + 56} color={GREEN} />
      {/* LABELX: 44 -> 32 — the DimLine end-tick (6x8) rose into the
          label box; the dome arc and dots stay clear above. ROUND 2
          (the 52a2a6e6 tip re-probe): 32 -> 80 — at 32 the box's TOP
          crossed the glyph's ground line (base.y+24) and the two hatch
          strokes under the base; the corridor between the hatching
          (bottom base.y+33) and the dim run (base.y+56) is narrower
          than the em box, so the label now rides BELOW the dimension
          run (centre base.y+80, clear of the run, its end ticks and
          the hatching alike — re-probed GREEN at both phone widths). */}
      <MixedLbl x={(base.x + rimR.x) / 2} y={base.y + 80} size={16} fill={GREEN} text={`R = ${fmtM(REACH.outer, L.lang, L.unitM)}`} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={100} y={150} label={L.reachRing} color={GREEN} fontSize={16} h={26} />
      </motion.g>
      {stepT > 0.92 ? (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Aura x={apex.x} y={apex.y} r={36} color={GREEN} pulse={false} peak={0.55} />
          <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.25, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${apex.x + 36}px ${apex.y - 26}px` }}>
            <Check x={apex.x + 36} y={apex.y - 26} size={16} color={GREEN} />
          </motion.g>
        </motion.g>
      ) : null}
      <Panel h={130}>
        <DotRow y={478} label={L.insideReach} color={GREEN} />
        <DotRow y={510} label={L.beyond} color="var(--danger)" />
        <Row y={544} label="R" value={fmtM(REACH.outer, L.lang, L.unitM)} valueColor={GREEN} />
      </Panel>
    </motion.g>
  );
}

/* ---------- step 5 — why six joints: the pairs light on the phone stage ---------- */

function MPair({ x, y, label, color, on }: { x: number; y: number; label: string; color: string; on: boolean }) {
  if (!on) {
    return (
      <g opacity={0.22}>
        <Chip x={x} y={y} label={label} color={color} fontSize={16} h={30} w={54} />
      </g>
    );
  }
  return (
    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: [0.6, 1.15, 1] }} transition={{ duration: 0.4, times: [0, 0.55, 1], ease: "easeOut" }} style={{ transformOrigin: `${x}px ${y}px` }}>
      <Aura x={x} y={y} r={30} color={color} pulse={false} peak={0.4} />
      <Chip x={x} y={y} label={label} color={color} fontSize={16} h={30} w={54} />
    </motion.g>
  );
}

export function MStepWhy({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const u = clamp01m(stepT);
  const lit = u > 0.65 ? 3 : u > 0.45 ? 2 : u > 0.25 ? 1 : 0;
  const dof6 = 3 + lit;
  const pairs = [
    { t: "x", r: "R" },
    { t: "y", r: "P" },
    { t: "z", r: "Y" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* the three translation ⊕ rotation pairs, lit one by one */}
      {pairs.map((p, i) => {
        const y = 155 + i * 55;
        return (
          <g key={p.t}>
            <line x1={142} y1={y} x2={248} y2={y} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" opacity={0.7} />
            <MPair x={110} y={y} label={p.t} color={GREEN} on={lit > i} />
            <MPair x={280} y={y} label={p.r} color={VIOLET} on={lit > i} />
          </g>
        );
      })}
      <Panel h={184}>
        <Lbl x={36} y={474} size={16} anchor="start" fill="var(--ink-2)">{"DOF"}</Lbl>
        <motion.g key={dof6} initial={{ opacity: 0, scale: 1.4 }} animate={{ opacity: 1, scale: [1.4, 0.95, 1] }} transition={{ duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: "195px 516px" }}>
          <Lbl x={195} y={516} size={30} weight={800} fill={ACC}>{intNum(dof6, L.lang)}</Lbl>
        </motion.g>
        <Lbl x={195} y={552} size={16} fill="var(--ink-2)">{L.dofFromTo}</Lbl>
        {u > 0.88 ? (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: [0, 1, 1], y: [12, -3, 0] }} transition={{ duration: 0.5, times: [0, 0.6, 1], ease: "easeOut" }}>
              <Chip x={183} y={596} label={L.verdict} color={GREEN} fontSize={16} h={26} w={300} />
            </motion.g>
            <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.3, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "347px 596px" }}>
              <Check x={347} y={596} size={16} color={GREEN} />
            </motion.g>
          </motion.g>
        ) : null}
      </Panel>
    </motion.g>
  );
}
