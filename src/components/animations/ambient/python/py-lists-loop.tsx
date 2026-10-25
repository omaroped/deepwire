"use client";

/* ============================================================
   Py-lists ambient loop (480×270, pure SMIL) — REBUILT to the
   §6 loop standard (D14-py-h).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s windows from the pure
   module src/lib/python/lists-clock.ts.

   L1 one idea per cycle: ONE in-place mutation round-trip.
   Beginning: the shelf rests at three indexed cells, len = 3
   (0–4.5 s). Middle: the append arrow announces the cause
   (2.5 s) and the new cell lands at index 3 — the list's real
   length — as the rail stretches and len flips to 4 (4.5 s); the
   grown list rests; then the pop arrow announces (11 s) and the
   last cell lifts off, len flips back to 3 (15 s). End: the
   shelf rests at its initial state to the wrap. Each operation
   lands BEFORE its new state appears (cause → effect), and each
   new state holds long enough to read.

   L5 truthful motion: the schedule is computed by
   src/lib/python/lists-clock.ts — the same pure module the CI
   law (tests/ci/py-lists-loop.test.mjs) asserts against. The
   appended cell's slot IS the list's real length (newCellIndex);
   the pop takes the real last index. No ad-hoc times here; the
   windows ARE the mutation.

   L4 seamless restart by construction: at t = 15 the shelf is
   back at its initial three cells and holds them to the wrap —
   the last frame EQUALS the first frame (no jump, no crossfade).

   L3 captions: every windowed readout holds ≥ 2.5 s FULL
   contrast after its 0.2 s edge fades (plateauS over
   PLATEAU_FLOOR_S); the bottom caption is static (always full
   contrast).

   L2 fill: the grown chain spans 414/480 = 86 % of the stage
   (the initial shelf holds 64 % — still above the 55 % floor).

   Font law (Director 08:42): the ambient stage renders 340 px wide
   inside the 390 phone card (measured), scale 340/480 = 0.7083 — so
   every authored size here is ≥ 16 u (renders ≥ 11.3 px; the floor
   is ceil(11 × 480 / 340) = 16, pinned by the law test). The bottom
   readout row was re-laid to state | fruits[3] | len(fruits) so the
   16 u labels clear one another — the text is never shrunk below
   the floor (D14-py-font-2).

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. py-lists declares no motionIdeas in content.yaml, so no
   data-motion-map attributes are emitted.
   ============================================================ */

import React from "react";
export { PY_LISTS_LOOP_LABELS } from "./py-lists-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { BASE, NEW, PY_LISTS_LOOP_APPEND, PY_LISTS_LOOP_POP, PY_LISTS_LOOP_TEXTS, PY_LISTS_LOOP_LABELS, PY_LISTS_LOOP_TITLES } from "./py-lists-loop-texts";
import { PY_LOOP_DUR, FADE_S } from "@/lib/python/iteration";
import {
  grownWindow, lenSequence, listsMutations, newCellIndex,
} from "@/lib/python/lists-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const ACC = "var(--mod-python)";
const CELL = 106;
const CELL_W = CELL - 10;
const X0 = 46;
const Y = 150;
const cx = (slot: number) => X0 + slot * CELL + CELL_W / 2; /* a cell's center x */

/** discrete hold: fully visible exactly inside [atS, untilS] (0..1 fractions) */
function holdAnim(atS: number, untilS: number, fade = FADE_S): { values: string; keyTimes: string } {
  const f = (t: number) => Math.min(1, Math.max(0, t / DUR));
  const a = Math.max(0, atS);
  const u = Math.min(DUR, Math.max(a + 2 * fade + 0.04, untilS));
  const kts = sanitizeKeyTimes([
    0,
    f(a),
    f(Math.min(a + fade, u)),
    f(Math.max(u - fade, a + fade)),
    f(u),
    1,
  ]);
  const vals = kts.map((t) => (t <= f(a) || t >= f(u) ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

export function PyListsLoop({ lang }: AmbientSceneProps) {
  const L = PY_LISTS_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE mutation round-trip, from the pure module — the same
     numbers the CI law checks */
  const [appendOp, popOp] = listsMutations(BASE.length);
  const lens = lenSequence(BASE.length);
  const NEW_INDEX = newCellIndex(BASE.length); /* the cell lands at the list's real length */
  const newX = X0 + NEW_INDEX * CELL;

  /* windowed holds (discrete, never overlapping full contrast) */
  const grown = holdAnim(grownWindow.at, grownWindow.until);
  const appendArrow = holdAnim(appendOp.causeAt, appendOp.opUntil);
  const popArrow = holdAnim(popOp.causeAt, popOp.opUntil);

  return (
    <Amb title={PY_LISTS_LOOP_TITLES[lang ?? "ar"]}>
      {/* the three permanent cells — the list's initial state, indexed 0..2 */}
      {BASE.map((b, i) => (
        <g key={b}>
          <rect
            x={X0 + i * CELL}
            y={Y - 30}
            width={CELL_W}
            height={60}
            rx={10}
            fill="var(--card)"
            stroke="var(--ink-3)"
            strokeWidth={1.8}
          />
          <ALbl x={cx(i)} y={Y + 1} size={16} fill="var(--ink-2)">
            {b}
          </ALbl>
          <ALbl x={cx(i)} y={Y + 44} size={16} fill="var(--ink-2)">
            {`${i}`}
          </ALbl>
        </g>
      ))}

      {/* the appended cell — lands at index 3 when the append lands (grown window) */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={grown.values}
          keyTimes={grown.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <rect x={newX} y={Y - 30} width={CELL_W} height={60} rx={10} fill={ACC} opacity={0.12} />
        <rect x={newX} y={Y - 30} width={CELL_W} height={60} rx={10} fill="none" stroke={GREEN} strokeWidth={2.2} />
        <ALbl x={cx(NEW_INDEX)} y={Y + 1} size={16} fill={GREEN}>
          {NEW}
        </ALbl>
        <ALbl x={cx(NEW_INDEX)} y={Y + 44} size={16} fill={GREEN}>
          {`${NEW_INDEX}`}
        </ALbl>
        {/* the real index math, made visible while the grown list rests
            (D14-py-font-2: moved onto the readout row, left of len) */}
        <ALbl x={210} y={230} size={16} fill={CYAN} code>
          {`fruits[${NEW_INDEX}] = "${NEW}"`}
        </ALbl>
      </g>

      {/* the shelf rail stretches when the new cell lands */}
      <line
        x1={X0 - 8}
        y1={Y + 26}
        x2={X0 + NEW_INDEX * CELL - 2}
        y2={Y + 26}
        stroke="var(--ink-3)"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <line
        x1={newX - 6}
        y1={Y + 26}
        x2={newX + CELL_W - 2}
        y2={Y + 26}
        stroke={GREEN}
        strokeWidth={3}
        strokeLinecap="round"
        opacity={0}
      >
        <animate
          attributeName="opacity"
          values={grown.values}
          keyTimes={grown.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
      </line>

      {/* the append arrow + chip — the CAUSE, before the cell lands */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={appendArrow.values}
          keyTimes={appendArrow.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <path d={`M ${newX + 34} ${Y - 52} L ${newX + 34} ${Y - 36}`} stroke={GREEN} strokeWidth={2} />
        <path d={`M ${newX + 34} ${Y - 30} L ${newX + 28} ${Y - 40} L ${newX + 40} ${Y - 40} Z`} fill={GREEN} />
        <ALbl x={newX + 34} y={Y - 66} size={16} fill={GREEN} code>
          {PY_LISTS_LOOP_APPEND}
        </ALbl>
      </g>

      {/* the pop arrow + chip — the CAUSE, before the cell lifts off */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={popArrow.values}
          keyTimes={popArrow.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <path d={`M ${newX + 34} ${Y - 36} L ${newX + 34} ${Y - 52}`} stroke={AMBER} strokeWidth={2} />
        <path d={`M ${newX + 34} ${Y - 58} L ${newX + 28} ${Y - 48} L ${newX + 40} ${Y - 48} Z`} fill={AMBER} />
        <ALbl x={newX + 34} y={Y - 74} size={16} fill={AMBER} code>
          {PY_LISTS_LOOP_POP}
        </ALbl>
      </g>

      {/* len readout — the honest 3 → 4 → 3, discrete holds, never overlapping */}
      {lens.map((s, i) => {
        const h = holdAnim(s.window.at, s.window.until);
        return (
          <g key={i} opacity={0}>
            <animate
              attributeName="opacity"
              values={h.values}
              keyTimes={h.keyTimes}
              dur={`${DUR}s`}
              repeatCount="indefinite"
            />
            <ALbl x={390} y={230} size={16} fill={CYAN} code>{`len(fruits) = ${s.len}`}</ALbl>
          </g>
        );
      })}

      <ALbl x={90} y={230} size={16} fill="var(--ink-2)">
        {L.state}
      </ALbl>
      <ALbl x={240} y={258} size={16} fill={ACC}>
        {L.growsAndShrinks}
      </ALbl>
    </Amb>
  );
}
