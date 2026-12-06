"use client";

/* ============================================================
   Py-tuples ambient loop (480×270, pure SMIL) — REBUILT to the
   §6 loop standard (D14-py-b).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s keyTimes.

   L1 one idea per cycle: ONE full pack → freeze → unpack cycle.
   Beginning: the values sit separate, the parentheses rest open
   (intro 0–2.4). Middle: the values pack single-file into the
   row (2.4–5.4), the parentheses CLOSE around them and the ice
   lock lands (frozen 5.0–9.0), then the tuple unpacks onto the
   names one by one — one station per name (9.0–18.0). End: the
   plates let go in order (18.0–19.6) and the film rests on the
   separate values again.

   L5 truthful motion: the schedule is computed by
   src/lib/python/tuples-clock.ts — the same pure module the CI
   law (tests/ci/py-tuples-loop.test.mjs) asserts against. No
   ad-hoc times in this file; the windows ARE the pack/unpack.

   L4 seamless restart by construction: every window closes
   before the reset rest (21.0) — at t = 24 only the static base
   (the separate values, the open parentheses, the empty
   plates) remains, so the last frame EQUALS the first frame
   (no jump, no crossfade needed).

   L3 captions: pack 2.8 s, frozen 3.6 s, unpack 9.2 s FULL
   contrast after the 0.2 s edge fades (floor 2.5); the bottom
   line is static (always full contrast).

   L2 fill: the row spans 352/480 = 73 %, and the tuple with its
   parentheses spans ≈ 408/480 = 85 % of the stage.

   Font law (Director 08:42): the stage renders 340 px inside the
   390 phone card (measured, scale 340/480 = 0.7083), so an
   authored size u renders 0.7083·u px → every label is 16 u
   (≥ 11 px rendered). All eight labels ride 16 u and every
   container already holds its 16 u text: 104-wide cells, 110-wide
   plates, r 12/13 value circles, captions clear of the furniture
   they co-run with (checked by the law test's estimator).

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page.
   ============================================================ */

import React from "react";
export { PY_TUPLES_LOOP_LABELS } from "./py-tuples-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { PY_TUPLES_LOOP_TEXTS, PY_TUPLES_LOOP_TITLES, TUPLE_VALS, TUPLE_NAMES } from "./py-tuples-loop-texts";
import {
  TUPLES_DUR, FADE_S, frac, packSteps, unpackStations, frozenWindow, captionWindows,
} from "@/lib/python/tuples-clock";

const DUR = TUPLES_DUR; /* L6: 24 s, stated — the ONE clock (= PY_LOOP_DUR) */
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-python)";

const TY = 150; /* the tuple row's center y */
const CW = 104; /* one cell's width */
const CH = 52; /* one cell's height */
const GAP = 20; /* the gap that keeps the values separate */
const ROW_X = 64; /* the row's left edge */
const ROW_W = TUPLE_VALS.length * CW + (TUPLE_VALS.length - 1) * GAP;
const ORIGIN = { x: 26, y: 78 }; /* the loose values' single-file origin */
const PLATE_Y = TY + 58; /* the name plates' top */
/* the value circles dock on a cell's rim, never on its value label
   (label band ≈ TY − 12 … TY + 8; a docked r-13 circle clears it) */
const DOCK_IN_Y = TY - CH / 2 + 2; /* the pack glide ends on the top rim */
const DOCK_OUT_Y = TY + CH / 2 - 2; /* the unpack hop departs the bottom rim */

const cellX = (i: number): number => ROW_X + i * (CW + GAP);
const cellCx = (i: number): number => cellX(i) + CW / 2;

/** discrete hold: fully visible exactly inside [at, until] (0..1 fractions) */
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

export function PyTuplesLoop({ lang }: AmbientSceneProps) {
  const L = PY_TUPLES_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE cycle, from the pure module — the same numbers the CI law checks */
  const pack = packSteps(TUPLE_VALS.length);
  const stations = unpackStations(TUPLE_NAMES.length);
  const frozen = frozenWindow(TUPLE_NAMES.length);
  const caps = captionWindows(TUPLE_NAMES.length);
  /* every opacity window is a module window run through the ONE hold helper */
  const frozenH = holdAnim(frozen.from, frozen.until);
  const capH = {
    pack: holdAnim(caps.pack.from, caps.pack.until),
    frozen: holdAnim(caps.frozen.from, caps.frozen.until),
    unpack: holdAnim(caps.unpack.from, caps.unpack.until),
  };

  /* the parentheses at rest AND closed — one geometry, two strokes */
  const parenAt = (side: 1 | -1): string => {
    const tip = ROW_X + (side < 0 ? -16 : ROW_W + 16);
    const bulge = ROW_X + (side < 0 ? -28 : ROW_W + 28);
    return `M ${tip} ${TY - 40} C ${bulge} ${TY - 16} ${bulge} ${TY + 16} ${tip} ${TY + 40}`;
  };
  const parenL = parenAt(-1);
  const parenR = parenAt(1);
  /* the pack glide: loose origin → the TOP EDGE of cell i (single
     file, straight runs). The incoming value docks on the cell's rim
     and fades into it — it never lands ON the cell's own value label
     (two stacked copies of one number read as a blurred double). */
  const packPath = (i: number) => `M ${ORIGIN.x} ${ORIGIN.y} L ${cellCx(i)} ${DOCK_IN_Y}`;
  /* the unpack hop: the copy leaves from cell i's BOTTOM rim (the
     tuple keeps its own value — immutable) and settles beside its
     name; it never sits on top of the cell's value label */
  const hopPath = (i: number) =>
    `M ${cellCx(i)} ${DOCK_OUT_Y} C ${cellCx(i)} ${DOCK_OUT_Y + 22} ${cellCx(i) + 26} ${DOCK_OUT_Y + 22} ${cellCx(i) + 26} ${PLATE_Y + 15}`;

  return (
    <Amb title={PY_TUPLES_LOOP_TITLES[lang ?? "ar"]}>
      {/* the tuple cells — separate until the pack closes the parentheses in */}
      {TUPLE_VALS.map((v, i) => (
        <g key={v}>
          <rect x={cellX(i)} y={TY - CH / 2} width={CW} height={CH} rx={8}
            fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
          <ALbl x={cellCx(i)} y={TY + 1} size={16} fill="var(--ink-2)" code>
            {v}
          </ALbl>
        </g>
      ))}
      {/* the parentheses at rest — open, faint: values, not yet one tuple */}
      <path d={parenL} fill="none" stroke={ACC} strokeWidth={3} strokeLinecap="round"
        opacity={0.25} />
      <path d={parenR} fill="none" stroke={ACC} strokeWidth={3} strokeLinecap="round"
        opacity={0.25} />
      {/* the name plates — empty until the unpack binds each name */}
      {TUPLE_NAMES.map((nm, i) => (
        <g key={`p${nm}`}>
          <rect x={cellCx(i) - 55} y={PLATE_Y} width={110} height={30} rx={8}
            fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
          <ALbl x={cellCx(i) - 26} y={PLATE_Y + 15} size={16} fill={VIOLET} code>
            {nm}
          </ALbl>
        </g>
      ))}

      {/* the frozen tuple — the parentheses close, the ice glaze, the lock */}
      <g opacity={0}>
        <animate attributeName="opacity" values={frozenH.values} keyTimes={frozenH.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite" />
        <path d={parenL} fill="none" stroke={ACC} strokeWidth={3.4} strokeLinecap="round" />
        <path d={parenR} fill="none" stroke={ACC} strokeWidth={3.4} strokeLinecap="round" />
        {/* the ice glaze sweep */}
        <rect x={ROW_X + 2} y={TY - 22} width={ROW_W - 4} height={7} rx={3} fill={CYAN} opacity={0.65} />
        {/* the lock */}
        <g transform={`translate(${ROW_X + ROW_W / 2} ${TY - 44})`}>
          <rect x={-8} y={-2} width={16} height={12} rx={3} fill={CYAN} />
          <path d="M -5 -2 v -4 a 5 5 0 0 1 10 0 v 4" fill="none" stroke={CYAN} strokeWidth={2} />
        </g>
      </g>

      {/* the packing values (the gather) — a strict single-file queue:
          each departs the loose origin after the one before it */}
      {TUPLE_VALS.map((v, i) => {
        const s = pack[i];
        const h = holdAnim(s.depart - FADE_S, s.arrive + FADE_S);
        return (
          <g key={`in${v}`} opacity={0}>
            <animate attributeName="opacity" values={h.values} keyTimes={h.keyTimes}
              dur={`${DUR}s`} repeatCount="indefinite" />
            <circle cx={0} cy={0} r={13} fill="var(--card)" stroke={CYAN} strokeWidth={1.6} />
            <ALbl x={0} y={1} size={16} fill={CYAN} code>
              {v}
            </ALbl>
            <animateMotion
              dur={`${DUR}s`}
              repeatCount="indefinite"
              path={packPath(i)}
              calcMode="linear"
              keyPoints={`0;0;1;1`}
              keyTimes={`0;${frac(s.depart)};${frac(s.arrive)};1`}
            />
          </g>
        );
      })}

      {/* the unpacking values — one hop per station, cell → its name plate,
          then the plate lets go in the outro (the unpacked state resets) */}
      {TUPLE_NAMES.map((nm, i) => {
        const s = stations[i];
        const h = holdAnim(s.depart - FADE_S, s.clearAt + FADE_S);
        return (
          <g key={`out${nm}`} opacity={0}>
            <animate attributeName="opacity" values={h.values} keyTimes={h.keyTimes}
              dur={`${DUR}s`} repeatCount="indefinite" />
            <circle cx={0} cy={0} r={12} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
            <ALbl x={0} y={1} size={16} fill={GREEN} code>
              {TUPLE_VALS[i]}
            </ALbl>
            <animateMotion
              dur={`${DUR}s`}
              repeatCount="indefinite"
              path={hopPath(i)}
              calcMode="linear"
              keyPoints={`0;0;1;1`}
              keyTimes={`0;${frac(s.depart)};${frac(s.land)};1`}
            />
          </g>
        );
      })}

      {/* phase captions */}
      <g opacity={0}>
        <animate attributeName="opacity" values={capH.pack.values} keyTimes={capH.pack.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={80} y={70} size={16} fill={CYAN}>
          {L.pack}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={capH.frozen.values} keyTimes={capH.frozen.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={240} y={62} size={16} fill={ACC}>
          {L.frozen}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={capH.unpack.values} keyTimes={capH.unpack.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={400} y={70} size={16} fill={GREEN}>
          {L.unpack}
        </ALbl>
      </g>

      <ALbl x={240} y={258} size={16} fill={AMBER}>
        {L.packFreezeUnpack}
      </ALbl>
    </Amb>
  );
}
