"use client";

/* ============================================================
   Py-libraries ambient loop (480×270, pure SMIL) — REBUILT to
   the §6 loop standard (D14-py, Director assignment cb78676).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s keyTimes.

   L1 one idea per cycle: ONE reach for a ready-made library —
   the concept's own running example. Beginning: a need appears
   in the program (the gap line `r = ?(url)` pulses) while the
   ready chip waits on the PyPI cloud. Middle: the program
   REACHES INTO THE SHELF — the chip flies PyPI → pip → the env
   bay, the import line names the tool the instant it ARRIVES,
   one line calls the ready machinery, and the ready-made answer
   lands. You never see the library rebuilt: the call goes
   straight to the tool. End: the answer rests, the chip glides
   home unseen and the cycle resets seamlessly.

   L5 truthful motion: the schedule AND the data (the library,
   the response status) are computed by
   src/lib/python/libraries-clock.ts — the same pure module the
   CI law (tests/ci/py-libraries-loop.test.mjs) asserts against.
   No ad-hoc times in this file; the windows ARE the reach.

   L4 seamless restart by construction: the chip is fully faded
   by 21 s, glides home UNSEEN, and every window is closed by
   23 s — the quiet frame holds to 24, so the last frame EQUALS
   the first (no jump, no crossfade needed).

   L3 captions: caption A holds 9.56 s and caption B 7.36 s FULL
   contrast after the shared Timed engine's 0.72 s edge fades
   (floor 2.5); the bottom idea caption is static (always full
   contrast), and the pulsing need line never reads below 75 %.

   L2 fill: both compositions span ~90 % of the stage width —
   the wide corridor (34→466) and the phone stack (12→468 rows,
   the shelf 108→372) with the drawing filling the full 270 u
   height on the phone.

   FONT LAW (Director 08:42 + ORDERS 14:36 phone fix): below
   640 px the 480-wide stage renders ≈ 340 px inside the 390
   card (measured scale 0.7083), so a plain 16 u label lands
   ≈ 11 px — under the 12 px learner law. The narrow branch
   lifts EVERY label through fs() = ×1.42 (16 u → 22.7 u ≈
   16 px rendered at 390; 14.7 px at 360 — ≥ 12 everywhere),
   the accepted ports/dhcp D4l lift.

   PHONE COMPOSITION (L13, ORDERS 14:36): the wide layout runs
   the corridor HORIZONTALLY (cloud left → pip middle → shelf
   right, code card top-right). On a 390 card that clusters the
   drawing into a ~190 px band and leaves it sparse. The phone
   branch STACKS PyPI → pip → environment → code VERTICALLY —
   the cloud at the top, the pip node below it, the env shelf
   under that, and the four code rows at the bottom — so the
   drawing fills the full 270 u stage and the flight becomes a
   readable vertical descent. Both geometries live here as
   W_/P_ constants; the CI law parses BOTH sets and runs the
   band/containment/no-overlap laws against each.

   No-overlap law (Director 08:42): in BOTH layouts the four
   code rows hold disjoint bands inside the card, the flying
   chip's box clears every label on its route, the landed chip
   sits inside the env bay, and the caption rows never touch —
   all checked geometrically in the law test.

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. py-libraries declares no motionIdeas in content, so
   this file holds no motion-map claims and preserves the
   inherited SMIL inventory exactly (1 animateMotion + 1
   animate, same relative order — the motion-map baseline
   identity).
   ============================================================ */

import React from "react";
export { PY_LIBRARIES_LOOP_LABELS } from "./py-libraries-loop-texts";
import { Amb, ALbl, AChip, Timed, Ripple } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { PY_LIBRARIES_LOOP_TEXTS, PY_LIBRARIES_LOOP_TITLES } from "./py-libraries-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { frac } from "@/lib/python/iteration";
import {
  LIB_DUR, chipRide, needPulseTrain,
  needWindow, importWindow, callWindow, answerWindow, slotWindow, chipWindow,
  CAPTION_NEED, CAPTION_CALL,
} from "@/lib/python/libraries-clock";

const DUR = LIB_DUR; /* L6: 24 s, stated — the ONE clock */
const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* ---------- WIDE geometry (≥ 640 px): the horizontal corridor —
   cloud top-left · program card top-right · shelf bottom-right.
   One-line objects — the law test parses these exact shapes. */
const W_CLOUD = { x: 96, y: 52, rx: 62, ry: 26 };
const W_CLOUD_LBL_Y = 40;
const W_REST = { x: 96, y: 66 };
const W_PIP = { x: 196, y: 138, r: 13 };
const W_PIP_LBL_X = 196;
const W_PIP_LBL_Y = 184;
const W_CARD = { x: 248, y: 24, w: 210, h: 98 };
const W_ROW_Y = [42, 63, 84, 105];
const W_CARD_LBL_X = 262;
const W_SHELF = { x: 292, y: 146, w: 174, h: 70 };
const W_SHELF_LBL_X = 379;
const W_SHELF_LBL_Y = 134;
const W_BAY = { x: 302, y: 179, w: 154, h: 30 };
const W_SEAT = { x: 333, y: 181, w: 92, h: 26 };
const W_LAND = { x: 379, y: 194 };
const W_CAP_Y = 230; /* AR caption box is 24 u tall — 230 keeps real air over the idea line at 260 */
const W_IDEA_Y = 260;

/* ---------- PHONE geometry (< 640 px): the L13 vertical stack —
   PyPI cloud top → pip node → env shelf → code card, the flight
   a vertical descent down the centre. Labels sit clear of the
   corridor the flying chip sweeps (± ~59 u half-width at the
   lifted size): the pip label to the node's right, the env label
   to the shelf's right, the static idea line on top, captions
   at the bottom. The law test parses and pins every band. */
const P_CLOUD = { x: 240, y: 48, rx: 86, ry: 20 };
const P_CLOUD_LBL_Y = 33;
const P_REST = { x: 240, y: 54 };
const P_PIP = { x: 240, y: 86, r: 13 };
const P_PIP_LBL_X = 340;
const P_PIP_LBL_Y = 86;
const P_CARD = { x: 84, y: 156, w: 312, h: 88 };
const P_ROW_Y = [170, 190, 210, 230];
const P_CARD_LBL_X = 98;
const P_SHELF = { x: 108, y: 104, w: 264, h: 44 };
const P_SHELF_LBL_X = 414;
const P_SHELF_LBL_Y = 126;
const P_BAY = { x: 114, y: 112, w: 196, h: 28 };
const P_SEAT = { x: 124, y: 114, w: 176, h: 24 };
const P_LAND = { x: 240, y: 126 };
const P_CAP_Y = 258;
const P_IDEA_Y = 10;

/** seconds → Timed's cycle fractions (the clock owns the seconds) */
const win = (w: { at: number; until: number }) => ({ start: w.at / DUR, end: w.until / DUR });

export function PyLibrariesLoop({ lang }: AmbientSceneProps) {
  const L = PY_LIBRARIES_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE reach, from the pure module — the same numbers the CI law checks */
  const ride = chipRide();
  const pulse = needPulseTrain();

  /* D4l lift (the accepted ports/dhcp law): below 640 px the stage
     renders ≈ 340 px wide, so 16 u lands ≈ 11 px — ×1.42 makes every
     label RENDER ≥ 16 px at 390 and ≥ 14 px at 360. */
  const small = useNarrowViewport(640);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  const CLOUD = small ? P_CLOUD : W_CLOUD;
  const CLOUD_LBL_Y = small ? P_CLOUD_LBL_Y : W_CLOUD_LBL_Y;
  const REST = small ? P_REST : W_REST;
  const PIP = small ? P_PIP : W_PIP;
  const PIP_LBL_X = small ? P_PIP_LBL_X : W_PIP_LBL_X;
  const PIP_LBL_Y = small ? P_PIP_LBL_Y : W_PIP_LBL_Y;
  const CARD = small ? P_CARD : W_CARD;
  const ROW_Y = small ? P_ROW_Y : W_ROW_Y;
  const CARD_LBL_X = small ? P_CARD_LBL_X : W_CARD_LBL_X;
  const SHELF = small ? P_SHELF : W_SHELF;
  const SHELF_LBL_X = small ? P_SHELF_LBL_X : W_SHELF_LBL_X;
  const SHELF_LBL_Y = small ? P_SHELF_LBL_Y : W_SHELF_LBL_Y;
  const BAY = small ? P_BAY : W_BAY;
  const SEAT = small ? P_SEAT : W_SEAT;
  const LAND = small ? P_LAND : W_LAND;
  const CAP_Y = small ? P_CAP_Y : W_CAP_Y;
  const IDEA_Y = small ? P_IDEA_Y : W_IDEA_Y;

  const flight = `M ${REST.x} ${REST.y} L ${PIP.x} ${PIP.y} L ${LAND.x} ${LAND.y}`;

  return (
    <Amb title={PY_LIBRARIES_LOOP_TITLES[lang ?? "ar"]}>
      {/* the one-line idea — static, always full contrast (L3);
          top headline on the phone, bottom line on the desktop */}
      <ALbl x={240} y={IDEA_Y} size={fs(16)} fill={AMBER}>{L.idea}</ALbl>

      {/* the PyPI cloud (static furniture) — the ready chip waits here */}
      <g>
        <ellipse cx={CLOUD.x} cy={CLOUD.y} rx={CLOUD.rx} ry={CLOUD.ry} fill="var(--card)" stroke={CYAN} strokeWidth={1.4} strokeDasharray="5 4" />
        <ALbl x={CLOUD.x} y={CLOUD_LBL_Y} size={fs(16)} weight={700} fill={CYAN}>{L.cloudLbl}</ALbl>
        <circle cx={CLOUD.x - CLOUD.rx + 24} cy={CLOUD.y - 6} r={2.4} fill={CYAN} opacity={0.5} />
        <circle cx={CLOUD.x + CLOUD.rx - 24} cy={CLOUD.y - 6} r={2.4} fill={CYAN} opacity={0.5} />
      </g>

      {/* the program (static card) — the code rows land inside it */}
      <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.2} opacity={0.9} />

      {/* the project shelf + the env bay the tool settles into */}
      <g>
        <rect x={SHELF.x} y={SHELF.y} width={SHELF.w} height={SHELF.h} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
        <ALbl x={SHELF_LBL_X} y={SHELF_LBL_Y} size={fs(16)} fill={GREEN}>{L.env}</ALbl>
        <rect x={BAY.x} y={BAY.y} width={BAY.w} height={BAY.h} rx={6} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 3" />
      </g>

      {/* the pip node the reach threads through (label clear of the
          corridor the chip sweeps: below it on the desktop, to its
          right on the phone) */}
      <g>
        <circle cx={PIP.x} cy={PIP.y} r={PIP.r} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <ALbl x={PIP_LBL_X} y={PIP_LBL_Y} size={fs(16)} weight={700} fill={ACC}>{L.pipLbl}</ALbl>
      </g>

      {/* the settled seat — the tool's place in the env, lit on arrival */}
      <Timed {...win(slotWindow())} dur={DUR}>
        <rect x={SEAT.x} y={SEAT.y} width={SEAT.w} height={SEAT.h} rx={6} fill={ACC} opacity={0.25} />
      </Timed>

      {/* THE REACH — the ready chip flies PyPI → pip → the env bay,
          holds the landing, then glides home UNSEEN inside the outro
          (keyPoint 0 at both cycle ends: the wrap finds it waiting) */}
      <Timed {...win(chipWindow())} dur={DUR}>
        <g>
          <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={flight} calcMode="linear" keyPoints={ride.keyPoints} keyTimes={ride.keyTimes} />
          <AChip x={0} y={0} label={L.libName} color={ACC} fontSize={fs(16)} />
        </g>
      </Timed>

      {/* the landing's broadcast ripple */}
      <Ripple x={LAND.x} y={LAND.y} start={slotWindow().at / DUR} dur={DUR} color={ACC} maxR={22} />

      {/* the need — the program's gap appears and PULSES (the ONE
          single pulse element): satisfied only once the tool lands */}
      <Timed {...win(needWindow())} dur={DUR}>
        <g>
          <animate attributeName="opacity" values={pulse.values.join(";")} keyTimes={pulse.times.map((t) => frac(t, DUR)).join(";")} dur={`${DUR}s`} repeatCount="indefinite" />
          <ALbl x={CARD_LBL_X} y={ROW_Y[0]} size={fs(16)} fill={VIOLET} anchor="start" code>{L.needLine}</ALbl>
        </g>
      </Timed>

      {/* the import — names the tool the instant it ARRIVES */}
      <Timed {...win(importWindow())} dur={DUR}>
        <ALbl x={CARD_LBL_X} y={ROW_Y[1]} size={fs(16)} fill={CYAN} anchor="start" code>{L.importLine}</ALbl>
      </Timed>

      {/* the call — one line reaches for the ready machinery */}
      <Timed {...win(callWindow())} dur={DUR}>
        <ALbl x={CARD_LBL_X} y={ROW_Y[2]} size={fs(16)} fill={CYAN} anchor="start" code>{L.callLine}</ALbl>
      </Timed>

      {/* the answer — the ready-made result lands and rests */}
      <Timed {...win(answerWindow())} dur={DUR}>
        <ALbl x={CARD_LBL_X} y={ROW_Y[3]} size={fs(16)} fill={GREEN} anchor="start" code>{L.answerLine}</ALbl>
      </Timed>

      {/* two caption slots — the need→import half, then the call→answer
          half; the windows never co-run (the law pins the gap) */}
      <Timed {...win(CAPTION_NEED)} dur={DUR}>
        <ALbl x={240} y={CAP_Y} size={fs(16)} fill="var(--ink-2)">{L.capNeed}</ALbl>
      </Timed>
      <Timed {...win(CAPTION_CALL)} dur={DUR}>
        <ALbl x={240} y={CAP_Y} size={fs(16)} fill="var(--ink-2)">{L.capCall}</ALbl>
      </Timed>
    </Amb>
  );
}
