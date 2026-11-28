"use client";

/* ============================================================
   OSI guided scene (960×540)
   1. the seven-floor tower, L7 at the summit → L1 at the base
   2. the upper floors (software world) + callouts
   3. the lower floors (wires world) + callouts
   4. ENCAPSULATION — descent with the onion: nested wrappers
      in floor colors, one per floor, exact ring geometry
   5. DECAPSULATION — the mirror tower peels the onion; the
      bare message arrives exactly as written
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Check, Chip, Lbl, Note, Scene, glowClassOf } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { OsiLabels } from "./osi-labels";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MOsiStage, MStepTower, MStepUpper, MStepLower, MStepDown, MStepUp } from "./osi-scene-mobile";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* floor colors L7 → L1 */
const FLOOR_COLORS = [
  "var(--net-violet)",
  "var(--net-pink)",
  "var(--net-cyan)",
  "var(--net-green)",
  "var(--net-amber)",
  "var(--mod-networking)",
  "var(--ink-2)",
];

const FLOOR_H = 48;
const FLOOR_GAP = 4;
const TOWER_TOP = 128;
const TOWER_H = 7 * FLOOR_H + 6 * FLOOR_GAP; /* 360 */

function floorY(i: number) {
  return TOWER_TOP + i * (FLOOR_H + FLOOR_GAP);
}

export function OsiScene({ step, labels }: GuidedSceneProps<OsiLabels>) {
  const L = labels;
  /* L13 phone composition below 640 px — same steps, same truths. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MOsiStage labels={L}>
        {step === 0 ? <MStepTower labels={L} /> : null}
        {step === 1 ? <MStepUpper labels={L} /> : null}
        {step === 2 ? <MStepLower labels={L} /> : null}
        {step === 3 ? <MStepDown labels={L} /> : null}
        {step === 4 ? <MStepUp labels={L} /> : null}
      </MOsiStage>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG NET-08 · OSI" accentVar="var(--mod-networking)">
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepTower labels={L} /> : null}
      {step === 1 ? <StepUpper labels={L} /> : null}
      {step === 2 ? <StepLower labels={L} /> : null}
      {step === 3 ? <StepDown labels={L} /> : null}
      {step === 4 ? <StepUp labels={L} /> : null}
    </Scene>
  );
}

/* ---------- the tower (shared) ---------- */

function Tower({ x, w, litFrom, litTo, labels }: { x: number; w: number; litFrom?: number; litTo?: number; labels: OsiLabels }) {
  return (
    <g>
      {labels.floors.map((name, i) => {
        const lit = litFrom !== undefined && litTo !== undefined && i >= litFrom && i <= litTo;
        const color = FLOOR_COLORS[i];
        const num = 7 - i;
        return (
          <motion.g
            key={name}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.09, ...EASE }}
          >
            <rect
              x={x}
              y={floorY(i)}
              width={w}
              height={FLOOR_H}
              rx={8}
              fill={lit ? `color-mix(in srgb, ${color} 16%, var(--card))` : "var(--card)"}
              stroke={lit ? color : "var(--hairline)"}
              strokeWidth={lit ? 2.2 : 1.4}
            />
            <Lbl x={x + 26} y={floorY(i) + FLOOR_H / 2} size={19} weight={700} fill={lit ? color : "var(--ink-3)"}>
              {num}
            </Lbl>
            <Lbl x={x + w / 2 + 8} y={floorY(i) + FLOOR_H / 2} size={14.5} weight={600} fill={lit ? "var(--ink)" : "var(--ink-2)"}>
              {name}
            </Lbl>
          </motion.g>
        );
      })}
    </g>
  );
}

/* ---------- Step 1: the tower ---------- */

function StepTower({ labels }: { labels: OsiLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={98} size={14} fill="var(--ink-2)">
        {labels.towerHint}
      </Lbl>
      <Tower x={330} w={300} labels={labels} />
      {/* FL18 net3w class fix (osi s1 @1440, 2 rows): the caption sat at
          +30 (bbox bottom ≈ 524.5) and grazed the stage chrome's bottom-
          centre tick (480, 522..534 — stage.tsx's h−18..h−6 pointer);
          +22 lifts the box clear (bottom ≈ 516.5, 5.5 u above the tick),
          the tower floor ends at 488 so the caption still reads as the
          tower's. A move, not a shrink. */}
      <Lbl x={480} y={TOWER_TOP + TOWER_H + 22} size={13} fill="var(--ink-2)">
        {labels.oneFunction}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: upper floors ---------- */

function StepUpper({ labels }: { labels: OsiLabels }) {
  const ann = [
    { i: 0, text: labels.annApp },
    { i: 1, text: labels.annPres },
    { i: 2, text: labels.annSess },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={98} size={14} fill="var(--ink-2)">
        {labels.softwareHint}
      </Lbl>
      <Tower x={140} w={280} litFrom={0} litTo={2} labels={labels} />

      {ann.map((a, k) => {
        const y = floorY(a.i) + FLOOR_H / 2;
        return (
          <motion.g key={a.i} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + k * 0.22, ...EASE }}>
            <path d={`M 426 ${y} L 480 ${y}`} stroke={FLOOR_COLORS[a.i]} strokeWidth={1.6} strokeDasharray="4 5" />
            <rect x={484} y={y - 21} width={390} height={42} rx={10} fill="var(--card)" stroke={FLOOR_COLORS[a.i]} strokeWidth={1.6} />
            <circle cx={506} cy={y} r={4} fill={FLOOR_COLORS[a.i]} />
            <Lbl x={524} y={y} size={13.5} weight={600} anchor="start" fill="var(--ink)">
              {a.text}
            </Lbl>
          </motion.g>
        );
      })}

    </motion.g>
  );
}

/* ---------- Step 3: lower floors ---------- */

function StepLower({ labels }: { labels: OsiLabels }) {
  const ann = [
    { i: 3, text: labels.annTrans },
    { i: 4, text: labels.annNet },
    { i: 5, text: labels.annLink },
    { i: 6, text: labels.annPhys },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={98} size={14} fill="var(--ink-2)">
        {labels.wiresHint}
      </Lbl>
      <Tower x={540} w={280} litFrom={3} litTo={6} labels={labels} />

      {ann.map((a, k) => {
        const y = floorY(a.i) + FLOOR_H / 2;
        return (
          <motion.g key={a.i} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + k * 0.22, ...EASE }}>
            <path d={`M 534 ${y} L 480 ${y}`} stroke={FLOOR_COLORS[a.i]} strokeWidth={1.6} strokeDasharray="4 5" />
            <rect x={86} y={y - 21} width={390} height={42} rx={10} fill="var(--card)" stroke={FLOOR_COLORS[a.i]} strokeWidth={1.6} />
            <circle cx={108} cy={y} r={4} fill={FLOOR_COLORS[a.i]} />
            <Lbl x={126} y={y} size={13.5} weight={600} anchor="start" fill="var(--ink)">
              {a.text}
            </Lbl>
          </motion.g>
        );
      })}

    </motion.g>
  );
}

/* ---------- the onion (shared by steps 4 & 5) ---------- */

/* nested rings: core = L7 message; each outer ring = one wrapper.
   ring k (k=0 innermost core) … ring 6 outermost (L1). */
function onionRects(cx: number, cy: number) {
  const CORE_W = 150;
  const CORE_H = 56;
  const STEP = 19;
  const out: Array<{ k: number; x: number; y: number; w: number; h: number; color: string }> = [];
  for (let k = 0; k < 7; k++) {
    const w = CORE_W + 2 * k * STEP;
    const h = CORE_H + 2 * k * STEP;
    out.push({ k, x: cx - w / 2, y: cy - h / 2, w, h, color: FLOOR_COLORS[6 - k] });
  }
  return out;
}

/* D16: each ring carries its REAL header tag — layer, protocol, bytes
   added and the running size (100 B message -> 158 B frame, the narration's
   worked example) — as a legend on the ring's own top edge. */
function RingTags({ rings, labels, peel }: { rings: ReturnType<typeof onionRects>; labels: OsiLabels; peel: boolean }) {
  return (
    <>
      {rings.slice(1).map((r, idx) => {
        const text = labels.ringTags[idx];
        const w = Math.min(r.w - 24, text.length * 7.4 + 18);
        return (
          <motion.g
            key={`t-${r.k}`}
            data-ring-tag={text}
            initial={{ opacity: peel ? 1 : 0 }}
            animate={peel ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }}
            transition={peel
              ? { duration: 2.6, times: [0, (6 - r.k) * 0.13 + 0.1, (6 - r.k) * 0.13 + 0.3, 1] }
              : { delay: 0.55 + idx * 0.3, duration: 0.25 }}
          >
            <rect x={r.x + r.w / 2 - w / 2} y={r.y - 8} width={w} height={16} rx={5} fill="var(--card)" />
            <Lbl x={r.x + r.w / 2} y={r.y} size={12} fill={r.color} weight={600}>
              {text}
            </Lbl>
          </motion.g>
        );
      })}
    </>
  );
}

/* ---------- Step 4: encapsulation (descent + onion) ---------- */

function StepDown({ labels }: { labels: OsiLabels }) {
  const rings = onionRects(724, 288);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={98} size={14} fill="var(--ink-2)">
        {labels.encapsHint}
      </Lbl>

      <Tower x={120} w={250} labels={labels} />

      {/* the descent arrow along the tower */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.4 }}>
        <path d={`M 86 ${floorY(0) + 24} L 86 ${floorY(6) + 24}`} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6" />
        <path d={`M 79 ${floorY(6) + 14} L 86 ${floorY(6) + 26} L 93 ${floorY(6) + 14}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeLinecap="round" />
      </motion.g>

      {/* the onion: wrappers land one floor at a time — Step 8:
          each wrapper carries its color-matched glow as it lands */}
      {rings.map((r, idx) => (
        <motion.rect
          key={r.k}
          x={r.x}
          y={r.y}
          width={r.w}
          height={r.h}
          rx={12}
          fill="none"
          stroke={r.color}
          strokeWidth={r.k === 0 ? 0 : 2.6}
          className={glowClassOf(r.color)}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + idx * 0.3, ...EASE }}
          style={{ transformOrigin: "724px 288px" }}
        />
      ))}
      {/* the core message */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.35 }}>
        <rect x={724 - 75} y={288 - 28} width={150} height={56} rx={10} fill={`color-mix(in srgb, ${FLOOR_COLORS[0]} 14%, var(--card))`} stroke={FLOOR_COLORS[0]} strokeWidth={2} />
        <Lbl x={724} y={288} size={14} weight={700} fill={FLOOR_COLORS[0]}>
          {labels.message}
        </Lbl>
      </motion.g>
      <RingTags rings={rings} labels={labels} peel={false} />

      <Chip x={724} y={452} label={labels.encapsChip} color="var(--mod-networking)" fontSize={13} h={30} />
    </motion.g>
  );
}

/* ---------- Step 5: decapsulation (peel + bare message) ---------- */

function StepUp({ labels }: { labels: OsiLabels }) {
  const rings = onionRects(236, 288);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={98} size={14} fill="var(--ink-2)">
        {labels.decapsHint}
      </Lbl>

      <Tower x={590} w={250} labels={labels} />

      {/* the climb arrow */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.4 }}>
        <path d={`M 874 ${floorY(6) + 24} L 874 ${floorY(0) + 24}`} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6" />
        <path d={`M 867 ${floorY(0) + 34} L 874 ${floorY(0) + 22} L 881 ${floorY(0) + 34}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeLinecap="round" />
      </motion.g>

      {/* the onion peels: outer rings fade first, inner last */}
      {rings.map((r, idx) => (
        <motion.rect
          key={r.k}
          x={r.x}
          y={r.y}
          width={r.w}
          height={r.h}
          rx={12}
          fill="none"
          stroke={r.color}
          strokeWidth={r.k === 0 ? 0 : 2.6}
          initial={{ opacity: 1 }}
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 2.6, times: [0, (6 - idx) * 0.13 + 0.1, (6 - idx) * 0.13 + 0.3, 1] }}
        />
      ))}
      <RingTags rings={rings} labels={labels} peel />
      {/* the bare message rises to the summit */}
      <motion.g initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, ...EASE }}>
        <rect x={236 - 85} y={288 - 28} width={170} height={56} rx={10} fill={`color-mix(in srgb, ${FLOOR_COLORS[0]} 14%, var(--card))`} stroke={FLOOR_COLORS[0]} strokeWidth={2} />
        <Lbl x={236} y={280} size={13.5} weight={700} fill={FLOOR_COLORS[0]}>
          {labels.bareMessage}
        </Lbl>
        <Lbl x={236} y={300} size={12} fill="var(--ink-2)">
          {labels.asWritten}
        </Lbl>
        <Check x={340} y={266} size={16} color={FLOOR_COLORS[0]} />
      </motion.g>

      <Chip x={236} y={452} label={labels.decapsChip} color="var(--mod-networking)" fontSize={13} h={30} />
    </motion.g>
  );
}
