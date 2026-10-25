"use client";

/* ============================================================
   Py-dicts ambient loop (480×270, pure SMIL) — REBUILT to the
   §6 loop standard (D14-py-e, the hash truth).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s keyTimes.

   L1 one idea per cycle: ONE key lookup — THE HASH TRUTH (the
   Director's 08:42 rejection of the linear-scan story).
   Beginning: the dict sits complete, every pair in its real
   hash slot (2 s). Middle: the asked key stands at the lookup
   gate while hash(key) is COMPUTED by the module's real
   deterministic fold (3.8 s) — the gate readout then shows the
   computed bucket number, not a decoration — and the trace
   jumps DIRECTLY to that one bucket (3.2 s): one probe, no
   visiting of the other pairs, no scan. End: the pair at that
   bucket answers and its value comes back to the gate (11.4 s),
   then the lookup clears and the dict sits complete again — the
   cycle closes where it began.

   L5 truthful motion: the schedule AND the table are computed by
   src/lib/python/dicts-clock.ts — hashKey is a documented fold
   over the key's UTF-8 bytes, bucketOf is hash % 3, and the
   probe walk touches exactly ONE slot (the CI law re-derives
   every number, the fold included). No ad-hoc times in this
   file; the windows ARE the lookup.

   L4 seamless restart by construction: by 20.4 s every window
   has faded closed and the stage is the complete dict again —
   the last frame EQUALS the first frame (no jump, no crossfade).

   L3 captions: the question holds 6.6 s, the lit slot + trace
   14.2 s and the answer 11 s FULL contrast after the 0.2 s edge
   fades (floor 2.5); the bottom caption is static.

   L2 fill: gate + trace + table form one connected ensemble
   spanning ~83 % of the stage width (74→472 of 480).

   Font law (Director 08:42): the ambient stage renders 340 px
   wide inside the 390 phone card (measured), scale 0.7083 — so
   every authored size here is 16 u, which renders ≥ 11.3 px
   (min-u = ceil(11 × 480 / 340) = 16, pinned by the law test).
   Tag-on-box law (same order): every key pill stays inside its
   slot's inner box — the old middle-row tag crossed the border;
   fixed here and checked geometrically in the law test.

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. py-dicts declares no motionIdeas in content, so this
   file holds no motion-map claims and preserves the
   inherited SMIL inventory exactly (1 animateTransform, 3
   animate, 0 animateMotion — the motion-map baseline identity).
   ============================================================ */

import React from "react";
export { PY_DICTS_LOOP_LABELS } from "./py-dicts-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import { useMeasuredWidths } from "../../scene-text";
import type { AmbientSceneProps } from "../../registry";
import { DRAWERS, PY_DICTS_LOOP_TEXTS, PY_DICTS_LOOP_LABELS, PY_DICTS_LOOP_TITLES } from "./py-dicts-loop-texts";
import { PY_LOOP_DUR, FADE_S, frac } from "@/lib/python/iteration";
import {
  SLOTS, FOUND, PROBES,
  askWindow, questionWindow, litWindow, answerWindow,
} from "@/lib/python/dicts-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* the lookup gate (left) and the drawn bucket table (right);
   these constants are parsed by the law test (the tag-on-box
   law pins the drawn geometry, so no drift) */
const GATE = { x: 104, y: 148 };
const SLOT_X = 318; /* slot i (bucket i): x 318, 150×46, row = DRAWERS[i].y */
const SLOT_W = 150;
const SLOT_H = 46;
const BADGE_X = 324; /* the bucket-number badge on the slot's left */
const BADGE_W = 18;
const BADGE_UP = 9;
const PILL_X = 348; /* the key pill: x 348, top rowY - 17, 18 tall */
const PILL_UP = 17;
const PILL_H = 18;
const VAL_DY = 12; /* the value's baseline offset under the pill */

/** discrete hold: fully visible exactly inside [at, until]
 *  (module windows → SMIL), symmetric FADE_S edge fades */
function holdAnim(atS: number, untilS: number, fade = FADE_S): { values: string; keyTimes: string } {
  const f = (t: number) => Math.min(1, Math.max(0, t / DUR));
  const a = Math.max(0, atS);
  const u = Math.min(DUR, Math.max(a + 2 * fade + 0.04, untilS));
  const kts = sanitizeKeyTimes([0, f(a), f(Math.min(a + fade, u)), f(Math.max(u - fade, a + fade)), f(u), 1]);
  const vals = kts.map((t) => (t <= f(a) || t >= f(u) ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

export function PyDictsLoop({ lang }: AmbientSceneProps) {
  const L = PY_DICTS_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE probe lookup, from the pure module — the same numbers
     the CI law re-derives: hash(key) % 3 names the bucket, the
     walk touches exactly that ONE slot, and the pair answers */
  const ask = askWindow();
  const q = questionWindow();
  const lit = litWindow();
  const ans = answerWindow();
  const probe = PROBES[0]; /* exactly one probe — the hash's own bucket */
  const targetRow = DRAWERS[probe.bucket].y; /* the direct jump's endpoint */

  /* Measured key-pill widths (one hidden layer for all keys, at
     the SAME 16 u the labels render — measured truth, no guess) */
  const [keyWidths, keyMeasure] = useMeasuredWidths(SLOTS.map((s) => s.k), 16, 500, true);
  const pillW = keyWidths.map((kw) => Math.max(46, kw + 14));
  const askedSlot = SLOTS.findIndex((s) => s.k === FOUND.k);
  const chipW = Math.max(56, keyWidths[askedSlot] + 18);

  /* the gate dial runs while the hash computes — three full turns,
     ending where it began (1080 ≡ 0 mod 360) */
  const dial = { values: "0;0;1080;1080", keyTimes: [0, frac(ask.at), frac(ask.until), 1].join(";") };
  const qH = holdAnim(q.at, q.until);
  const litH = holdAnim(lit.at, lit.until);
  const ansH = holdAnim(ans.at, ans.until);

  return (
    <Amb title={PY_DICTS_LOOP_TITLES[lang ?? "ar"]}>
      {keyMeasure}
      {/* the bucket table — slot i = bucket i, complete from t = 0 */}
      <ALbl x={SLOT_X + SLOT_W / 2} y={74} size={16} fill="var(--ink-2)">
        {L.theTable}
      </ALbl>
      {SLOTS.map((s, i) => (
        <g key={s.k}>
          <rect
            x={SLOT_X}
            y={DRAWERS[i].y - SLOT_H / 2}
            width={SLOT_W}
            height={SLOT_H}
            rx={8}
            fill="var(--card)"
            stroke="var(--ink-3)"
            strokeWidth={1.6}
          />
          <rect
            x={BADGE_X}
            y={DRAWERS[i].y - BADGE_UP}
            width={BADGE_W}
            height={BADGE_W}
            rx={5}
            fill="var(--panel)"
            stroke="var(--ink-3)"
            strokeWidth={1.2}
          />
          <ALbl x={BADGE_X + BADGE_W / 2} y={DRAWERS[i].y + 0.5} size={16} fill="var(--ink-2)">
            {String(i)}
          </ALbl>
          <rect x={PILL_X} y={DRAWERS[i].y - PILL_UP} width={pillW[i]} height={PILL_H} rx={6} fill={VIOLET} />
          <ALbl x={PILL_X + pillW[i] / 2} y={DRAWERS[i].y - PILL_UP + PILL_H / 2} size={16} fill="var(--card)">
            {s.k}
          </ALbl>
          <ALbl x={SLOT_X + SLOT_W / 2} y={DRAWERS[i].y + VAL_DY} size={16} fill="var(--ink-2)">
            {s.v}
          </ALbl>
        </g>
      ))}

      {/* the lookup gate — the dial spins while hash(key) computes */}
      <g>
        <rect
          x={GATE.x - 30}
          y={GATE.y - 30}
          width={60}
          height={60}
          rx={12}
          fill="var(--card)"
          stroke={AMBER}
          strokeWidth={2}
        />
        <g transform={`translate(${GATE.x} ${GATE.y})`}>
          <g>
            <line x1={-4} y1={0} x2={13} y2={0} stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
            <circle r={5.5} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6} />
            <animateTransform
              attributeName="transform"
              type="rotate"
              values={dial.values}
              keyTimes={dial.keyTimes}
              dur={`${DUR}s`}
              repeatCount="indefinite"
            />
          </g>
        </g>
        <ALbl x={GATE.x} y={GATE.y + 46} size={16} fill={AMBER}>
          {L.gate}
        </ALbl>
      </g>

      {/* the ask — the key stands at the gate while the hash computes */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={qH.values}
          keyTimes={qH.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <rect
          x={GATE.x - chipW / 2}
          y={65}
          width={chipW}
          height={22}
          rx={7}
          fill="var(--panel)"
          stroke={VIOLET}
          strokeWidth={1.4}
        />
        <ALbl x={GATE.x} y={76} size={16} fill={VIOLET}>
          {`"${FOUND.k}"`}
        </ALbl>
        <ALbl x={GATE.x} y={106} size={16} fill={VIOLET} code>
          {`hash("${FOUND.k}")`}
        </ALbl>
      </g>

      {/* the jump — the hash names the bucket: ONE direct probe; the
         trace never sweeps across the other pairs in order */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={litH.values}
          keyTimes={litH.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <path
          d={`M ${GATE.x + 32} ${GATE.y} L ${SLOT_X - 4} ${targetRow}`}
          fill="none"
          stroke={VIOLET}
          strokeWidth={2}
          strokeDasharray="5 4"
        />
        <rect
          x={SLOT_X - 4}
          y={targetRow - SLOT_H / 2 - 3}
          width={SLOT_W + 8}
          height={SLOT_H + 6}
          rx={10}
          fill="none"
          stroke={GREEN}
          strokeWidth={2.2}
        />
        <ALbl x={GATE.x} y={GATE.y + 66} size={16} fill={VIOLET}>
          {`${L.bucket} ${probe.bucket}`}
        </ALbl>
      </g>

      {/* the answer — the pair at the touched bucket returns its value */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={ansH.values}
          keyTimes={ansH.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <ALbl x={190} y={238} size={16} fill={GREEN} code>
          {`user["${FOUND.k}"] → ${FOUND.v}`}
        </ALbl>
      </g>

      {/* the one-line idea — static, always full contrast (L3) */}
      <ALbl x={240} y={260} size={16} fill={AMBER}>
        {L.idea}
      </ALbl>
    </Amb>
  );
}
