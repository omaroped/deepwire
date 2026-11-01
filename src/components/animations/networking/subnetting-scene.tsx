"use client";

/* ============================================================
   Subnetting guided scene (960×540)
   1. one huge /24 — a broadcast lights every card at once
   2. borrowing bits — the divider slides 24 → 25 → 26, two
      host cells flip to network color (exact cell geometry)
   3. the law — arithmetic panel: 256 ÷ 4 = 64; 4 × 64 = 256
   4. the two reserved — .0 network, .63 broadcast, 62 usable
   5. the neighborhood map — four fenced subnets + router
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { SubnettingLabels } from "./subnetting-labels";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MSubnetStage, MStepOne, MStepBorrow, MStepMath, MStepReserved, MStepMap } from "./subnetting-scene-mobile";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

export function SubnettingScene({ step, labels }: GuidedSceneProps<SubnettingLabels>) {
  const L = labels;
  /* L13 phone composition below 640 px — same steps, same truths. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MSubnetStage labels={L}>
        {step === 0 ? <MStepOne labels={L} /> : null}
        {step === 1 ? <MStepBorrow labels={L} /> : null}
        {step === 2 ? <MStepMath labels={L} /> : null}
        {step === 3 ? <MStepReserved labels={L} /> : null}
        {step === 4 ? <MStepMap labels={L} /> : null}
      </MSubnetStage>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG NET-09 · SUBNETTING" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepOne labels={L} /> : null}
      {step === 1 ? <StepBorrow labels={L} /> : null}
      {step === 2 ? <StepMath labels={L} /> : null}
      {step === 3 ? <StepReserved labels={L} /> : null}
      {step === 4 ? <StepMap labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: one huge network ---------- */

function StepOne({ labels }: { labels: SubnettingLabels }) {
  const cols = [230, 410, 590, 770];
  const rows = [230, 370];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.oneNetHint}
      </Lbl>

      <rect x={140} y={140} width={680} height={300} rx={18} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} strokeDasharray="8 6" />
      <Lbl x={480} y={166} size={12} fill={DANGER}>
        {labels.broadcastDomain}
      </Lbl>
      <Chip x={758} y={166} label="/24 · 256" color="var(--ink-2)" fontSize={12} h={26} />

      {/* 8 device cards, all lighting together on broadcast */}
      {rows.flatMap((ry, r) =>
        cols.map((cx, c) => (
          <motion.g key={`${r}-${c}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + (r * 4 + c) * 0.06, ...EASE }}>
            <motion.rect
              x={cx - 60}
              y={ry - 30}
              width={120}
              height={60}
              rx={10}
              fill="var(--panel)"
              stroke="var(--ink-3)"
              strokeWidth={1.4}
              animate={{ stroke: DANGER, fill: `color-mix(in srgb, ${DANGER} 10%, var(--panel))` }}
              transition={{ delay: 1.0, duration: 0.4 }}
            />
            <Device x={cx - 26} y={ry} kind={c % 2 ? "pc" : "laptop"} color="var(--ink-2)" scale={0.72} />
            <Lbl x={cx + 30} y={ry} size={11} fill="var(--ink-2)">
              {`.${r * 4 + c + 10}`}
            </Lbl>
          </motion.g>
        ))
      )}

      {/* the broadcast ripple from the center */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.3 }}>
        <circle cx={480} cy={300} r={10} fill={DANGER} opacity={0.9} />
        {[46, 96, 150].map((r) => (
          <motion.circle
            key={r}
            cx={480}
            cy={300}
            r={r}
            fill="none"
            stroke={DANGER}
            strokeWidth={2}
            initial={{ opacity: 0 }}
            /* one-shot entrance pulse → hold at the active opacity (motion law:
               guided scenes must reach quiescence) */
            animate={{ opacity: [0, 0.8, 0.3] }}
            transition={{ duration: 1.6, times: [0, 0.5, 1] }}
          />
        ))}
      </motion.g>

      <Lbl x={480} y={478} size={13} fill={DANGER}>
        {labels.everyoneHears}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: borrowing bits ---------- */

const BIT = { size: 22, gap: 3, y: 210, x0: 81 };
function bitX(i: number) {
  return BIT.x0 + i * (BIT.size + BIT.gap);
}

function StepBorrow({ labels }: { labels: SubnettingLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.borrowHint}
      </Lbl>

      {/* part labels */}
      <Lbl x={400} y={178} size={12.5} fill={CYAN} weight={700}>
        {labels.networkPart}
      </Lbl>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.6, times: [0, 0.25, 0.4, 1] }}>
        <Lbl x={804} y={178} size={12.5} fill={AMBER} weight={700} anchor="middle">
          {labels.hostPart}
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.6, times: [0, 0.55, 0.7, 1] }}>
        <Lbl x={bitX(24) + 12} y={286} size={11} fill={ACC} weight={700}>
          {labels.borrowed}
        </Lbl>
      </motion.g>

      {/* the 32-bit bar */}
      {Array.from({ length: 32 }).map((_, i) => {
        const isNet = i < 24;
        const isBorrowed = i === 24 || i === 25;
        return (
          <g key={i}>
            <rect
              x={bitX(i)}
              y={BIT.y}
              width={BIT.size}
              height={BIT.size}
              rx={4}
              fill={isNet ? `color-mix(in srgb, ${CYAN} 20%, var(--card))` : "var(--card)"}
              stroke={isNet ? CYAN : "var(--ink-3)"}
              strokeWidth={1.3}
            />
            {/* borrowed overlay cells flip to network color, one bit at a time */}
            {isBorrowed ? (
              <motion.rect
                x={bitX(i)}
                y={BIT.y}
                width={BIT.size}
                height={BIT.size}
                rx={4}
                fill={`color-mix(in srgb, ${CYAN} 20%, var(--card))`}
                stroke={CYAN}
                strokeWidth={1.6}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0, 1, 1] }}
                transition={{ duration: 1.7, times: [0, i === 24 ? 0.3 : 0.55, i === 24 ? 0.42 : 0.67, 1] }}
              />
            ) : null}
          </g>
        );
      })}

      {/* the divider: 24 → 25 → 26 — Step 8: traveling divider
          carries a comet tail + danger glow (slides right, steps) */}
      <motion.g initial={{ x: 0 }} animate={{ x: [0, 0, 25, 25, 50, 50] }} transition={{ duration: 1.7, times: [0, 0.36, 0.42, 0.61, 0.67, 1] }}>
        <line x1={bitX(24) - 2 - 34} y1={BIT.y + BIT.size / 2} x2={bitX(24) - 2 - 10} y2={BIT.y + BIT.size / 2} stroke={DANGER} strokeWidth={3} strokeLinecap="round" opacity={0.28} />
        <line x1={bitX(24) - 2 - 55} y1={BIT.y + BIT.size / 2} x2={bitX(24) - 2 - 40} y2={BIT.y + BIT.size / 2} stroke={DANGER} strokeWidth={2} strokeLinecap="round" opacity={0.14} />
        <line x1={bitX(24) - 2} y1={BIT.y - 14} x2={bitX(24) - 2} y2={BIT.y + BIT.size + 14} stroke={DANGER} strokeWidth={2.6} className="dw-glow-accent" />
      </motion.g>

      {/* mask chips appearing per state */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.08, 1] }}>
        <Chip x={200} y={330} label="/24" color="var(--ink-3)" fontSize={13} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.45, 0.55, 1] }}>
        <Chip x={360} y={330} label="/25" color={AMBER} fontSize={13} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.68, 0.78, 1] }}>
        <Chip x={520} y={330} label="/26" color={GREEN} fontSize={13} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.78, 0.9, 1] }}>
        <Chip x={720} y={330} label={labels.subnetsCount} color={GREEN} fontSize={13} h={28} />
      </motion.g>

      {/* doubling / halving annotations */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.5, 0.62, 1] }}>
        <Lbl x={360} y={372} size={11.5} fill={AMBER}>
          ×2 · ÷2
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.72, 0.84, 1] }}>
        <Lbl x={520} y={372} size={11.5} fill={GREEN}>
          ×4 · ÷4
        </Lbl>
      </motion.g>

      <Lbl x={480} y={452} size={13.5} fill="var(--ink-2)">
        {labels.subnetSize}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: the arithmetic panel ---------- */

function StepMath({ labels }: { labels: SubnettingLabels }) {
  const lines = [
    { y: 200, text: labels.borrowedTwo, color: VIOLET, size: 16 },
    { y: 252, text: labels.mathLine2, color: CYAN, size: 16 },
    { y: 304, text: labels.mathNote, color: GREEN, size: 16 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.mathHint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={280} y={150} width={400} height={200} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {lines.map((l, i) => (
          <motion.g key={l.y} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 + i * 0.3, ...EASE }}>
            <rect x={306} y={l.y - 22} width={348} height={44} rx={10} fill="var(--panel)" />
            <Lbl x={480} y={l.y + 1} size={l.size} weight={700} anchor="middle" fill={l.color}>
              {l.text}
            </Lbl>
          </motion.g>
        ))}
        <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.55, ...EASE }} style={{ transformOrigin: "704px 304px" }}>
          {/* the check rides clear RIGHT of the card (the scene-overlap-desktop
              finding, owner w2b): at x=640 the EN «mathNote» box (313.4 u wide
              at size 16/700 → right edge 636.7) poked 9.2u into the Check box
              (r = 11·18/18 + 1.5 = 12.5 → left edge 627.5), 19.8u on y — the
              ✓ sat on "returns". x=704 puts the box at 691.5..716.5: 54.8 u
              clear of the EN label right edge, 11.5 u clear of the card's
              right edge (680), clear of the strip band (ends 654); the AR
              string (right edge 590.8) clears further. Never an ALLOWED
              entry — the rejected geometry stays pinned in the gate's
              red-before fixture. */}
          <Check x={704} y={304} size={18} color={GREEN} />
        </motion.g>
      </motion.g>

      <Chip x={480} y={402} label="/26" color={GREEN} fontSize={15} h={32} w={90} />
      <Lbl x={480} y={462} size={13.5} fill="var(--ink-2)">
        {labels.subnetSize}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: the two reserved addresses ---------- */

function StepReserved({ labels }: { labels: SubnettingLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.reservedHint}
      </Lbl>

      {/* the 64-address bar of the first subnet */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={200} y={220} width={560} height={44} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
        {/* reserved network address */}
        <motion.rect x={200} y={220} width={44} height={44} rx={8} fill={DANGER} opacity={0.85} initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.7, duration: 0.3 }} />
        {/* usable span */}
        <motion.rect
          x={248}
          y={220}
          width={464}
          height={44}
          rx={4}
          fill={`color-mix(in srgb, ${GREEN} 18%, var(--panel))`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.3 }}
        />
        {/* reserved broadcast address */}
        <motion.rect x={716} y={220} width={44} height={44} rx={8} fill={VIOLET} opacity={0.85} initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 1.1, duration: 0.3 }} />
        <Lbl x={222} y={294} size={11.5} fill={DANGER} weight={700}>
          .0
        </Lbl>
        <Lbl x={738} y={294} size={11.5} fill={VIOLET} weight={700}>
          .63
        </Lbl>
        <Chip x={480} y={296} label={labels.usableChip} color={GREEN} fontSize={13} h={30} />
      </motion.g>

      {/* the two reserved cards */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, ...EASE }}>
        <rect x={170} y={360} width={300} height={96} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <Lbl x={320} y={388} size={13} weight={700} fill={DANGER}>
          {labels.reservedTag}
        </Lbl>
        <Lbl x={320} y={418} size={13.5} weight={700} anchor="middle" fill="var(--ink)">
          192.168.1.0
        </Lbl>
        <Lbl x={320} y={440} size={11.5} fill="var(--ink-2)">
          {labels.networkAddr}
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, ...EASE }}>
        <rect x={490} y={360} width={300} height={96} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
        <Lbl x={640} y={388} size={13} weight={700} fill={VIOLET}>
          {labels.reservedTag}
        </Lbl>
        <Lbl x={640} y={418} size={13.5} weight={700} anchor="middle" fill="var(--ink)">
          192.168.1.63
        </Lbl>
        <Lbl x={640} y={440} size={11.5} fill="var(--ink-2)">
          {labels.broadcastAddr}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: the neighborhood map ---------- */

function StepMap({ labels }: { labels: SubnettingLabels }) {
  const quads = [
    { x: 70, y: 140, name: labels.accounting, i: 0, color: CYAN },
    { x: 590, y: 140, name: labels.engineering, i: 1, color: GREEN },
    { x: 70, y: 350, name: labels.admin, i: 2, color: VIOLET },
    { x: 590, y: 350, name: labels.guests, i: 3, color: AMBER },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.mapHint}
      </Lbl>

      {/* the router at the center */}
      <Device x={480} y={310} kind="router" label={labels.routerLabel} color={ACC} scale={1.15} />

      {quads.map((q, k) => {
        const cx = q.x + 150;
        const cy = q.y + 66;
        return (
          <motion.g key={q.name} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 + k * 0.18, ...EASE }} style={{ transformOrigin: `${cx}px ${cy}px` }}>
            <rect x={q.x} y={q.y} width={300} height={132} rx={16} fill="var(--card)" stroke={q.color} strokeWidth={2} />
            <Lbl x={cx} y={q.y + 28} size={15} weight={700} fill={q.color}>
              {q.name}
            </Lbl>
            <Chip x={cx} y={q.y + 58} label={labels.rangeOf(q.i)} color="var(--ink-2)" fontSize={12} h={25} />
            {/* two resident devices */}
            <Device x={cx - 70} y={q.y + 98} kind="pc" color={q.color} scale={0.8} />
            <Device x={cx + 70} y={q.y + 98} kind="laptop" color={q.color} scale={0.8} />
            {/* router wire */}
            <Wire
              d={`M ${cx + (k % 2 ? -150 : 150)} ${cy} C ${cx + (k % 2 ? -80 : 80)} ${cy} ${480 + (k % 2 ? 60 : -60)} ${310 + (k < 2 ? -30 : 30)} ${k < 2 ? 480 : 480} ${k < 2 ? 280 : 340}`}
              color="var(--ink-3)"
              width={1.4}
              opacity={0.7}
            />
          </motion.g>
        );
      })}

      {/* contained broadcast pulse — inside accounting only */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.35 }}>
        <motion.circle
          cx={220}
          cy={238}
          r={26}
          fill="none"
          stroke={CYAN}
          strokeWidth={2}
          initial={{ opacity: 0 }}
          /* one-shot entrance pulse → hold (motion law: guided quiescence) */
          animate={{ opacity: [0, 0.8, 0.3] }}
          transition={{ duration: 1.6, times: [0, 0.5, 1] }}
        />
        <Chip x={220} y={298} label={labels.containedChip} color={CYAN} fontSize={12} h={22} />
      </motion.g>
    </motion.g>
  );
}
