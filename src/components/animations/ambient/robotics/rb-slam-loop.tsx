"use client";

/* ============================================================
   Rb-slam ambient loop (480×270, pure SMIL, 24 s — §6 L6)
   The SLAM breath over the REAL apartment patrol (src/lib/slam/
   slam.ts — L5): every SMIL string the loop renders is computed
   in rb-slam-loop-samples.ts (the accepted D4/D5 pattern — the
   ONE clock both movers read), through ONE fixed view
   (70 px/m, origin (58, 254); room box 58,30→422,254 = 75.8 %
   width fill ≥ 55 %, L2 — the fill-law arithmetic lives in the
   samples header). 24 s, 4 beats:

     beat 1  EXPLORE   0.00–0.42  the rover drives the
             10-station patrol (constant linear speed,
             in-place waypoint turns) out through door A,
             east along BR, north through gap B, west into
             TR, and retraces back to S0. The 6 delta map
             layers (merged cell rects from GRID_STAGES after
             stations 0,2,4,5,7,9) fade in as it reaches each
             scan station and STAY; the true trail dash-
             reveals behind it in lockstep (same keys).
     beat 2  DRIFT     0.42–0.62  the believed geometry
             appears beside the truth: 9 odom chords draw in
             staggered (dash law), the ghost walls (the map
             as the drifting odometry built it) fade in amber,
             the true room outline fades in faint.
     beat 3  CLOSURE   0.62–0.82  the graph: 10 nodes pop on
             the believed chain, the AMBER DASHED loop edge
             S9→S0 closes it — then the 1.2 s pull-tight
             0.675–0.725: nodes and chords tween drifted →
             relaxed through the precomputed eased keyframes
             while the ghost walls crossfade out (post-closure
             the map is rebuilt from the relaxed poses; the
             true cells are already beneath).
     beat 4  CLEAR     0.82–1.00  everything fades (windows'
             end-fades), the chords and the trail un-draw, the
             parked rover turns in place from its arrival
             heading back to east — and only the empty
             unknown grid remains: the t=0 frame (L4 seam).

   WIRING LAWS (the samples header's L4 list): the 6 map
   layers, the true outline, the ghost walls, the nodes and the
   amber loop edge are opacity-gated windows carrying 0 at t=0
   AND t=1. The odom chords ride NO opacity gate — their seam
   is the dash law itself (draw 0.44→0.58 staggered, retract
   0.86→0.94, first == last "0 1"); the rover and the true
   trail never fade — their translate/rotate/dash strings are
   first == last (rover rotate lands exactly on its start
   heading "0.00"). The snap tweens hold their end states
   under opacity 0 — the wrap jump is invisible by
   construction. Nested-rotate law: the rover's translate
   lives on the parent <g>, its rotate on a bare child <g>.
   Captions: one per beat, ONE centred lane — x 240, y 15, the
   lane the fill law cleared (the room owns y 30..254, so no
   bottom lane fits at the maximal lawful scale), each ≥ 2.5 s
   at full contrast after Timed's 3 % fades (L3; windows =
   the samples' CAPS). prefers-reduced-motion: the shared Amb
   engine pauses this SVG's clock (the rb-kinematics pattern —
   no per-loop handling).
   ============================================================ */

import React from "react";
export { RB_SLAM_LOOP_LABELS } from "./rb-slam-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_SLAM_LOOP_TEXTS } from "./rb-slam-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  KT,
  ROVER_T,
  ROVER_R,
  ROVER,
  TRAIL_TRUE_PTS,
  TRAIL_DASH,
  TRAIL_DASH_KT,
  ROOM_RECT,
  CELL,
  GRID_LAYERS,
  WALL_LINES,
  OUTLINE_WIN,
  GHOST_D,
  GHOST_WIN,
  CHORD_DRAW,
  CHORD_SNAP,
  NODES,
  NODES_WIN,
  LOOP_EDGE,
  EDGE_WIN,
  SNAP_KT,
  CAPS,
} from "./rb-slam-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps
   THIS file for the duration declaration — keep it here, in
   lockstep with the samples module (whose DUR the CI test and
   the strip script read). 24 s: four 6 s beats on ONE clock,
   inside the §6 20–40 s rhythm. */
export const DUR = 24;

const ACC = "var(--mod-robotics)";
const AMBER = "var(--net-amber)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const INK = "var(--ink)";
const INK3 = "var(--ink-3)";
/* one caption colour per beat: mapping · drift · closure · reset */
const CAPTION_COLORS = [ACC, AMBER, GREEN, "var(--ink-2)"];

/* the ONE opacity gate: a windowed fade the samples module
   precomputed (6 keys, rests at 0 on both wrap ends) */
function Fade({ win }: { win: { values: string; keyTimes: string } }) {
  return (
    <animate
      attributeName="opacity"
      values={win.values}
      keyTimes={win.keyTimes}
      dur={`${DUR}s`}
      repeatCount="indefinite"
      calcMode="linear"
    />
  );
}

/* the ONE clock's snap tween: a precomputed 13-value string on
   the 13 SNAP keyTimes (hold drifted · 11 eased keyframes ·
   hold relaxed) — SMIL just plays the strings */
function SnapTween({ attr, values }: { attr: string; values: string }) {
  return (
    <animate
      attributeName={attr}
      values={values}
      keyTimes={SNAP_KT}
      dur={`${DUR}s`}
      repeatCount="indefinite"
      calcMode="linear"
    />
  );
}

/* the rover — the SAME 0.40 × 0.30 m top-down chassis as the
   kit's MobileRobotGlyph (construction mirrored through the
   samples' ROVER dims: chassis, two drive-wheel bars, caster,
   green heading notch, lidar puck with its 0° tick), drawn in
   the local frame (+x forward) inside the rotating child <g> */
function Rover() {
  return (
    <g>
      <rect
        x={-ROVER.L / 2}
        y={-ROVER.W / 2}
        width={ROVER.L}
        height={ROVER.W}
        rx={ROVER.rx}
        fill={ACC}
        stroke={INK}
        strokeWidth={1.6}
        opacity={0.95}
      />
      {[-1, 1].map((s) => (
        <rect
          key={`wheel${s}`}
          x={ROVER.wheelX}
          y={s > 0 ? ROVER.W / 2 : -ROVER.W / 2 - ROVER.wheelH}
          width={ROVER.wheelW}
          height={ROVER.wheelH}
          rx={2}
          fill={INK}
          opacity={0.9}
        />
      ))}
      <circle cx={ROVER.casterX} cy={0} r={ROVER.casterR} fill={INK} opacity={0.55} />
      <polygon
        points={`${ROVER.notchTip},0 ${ROVER.notchBase},${-ROVER.notchHalf} ${ROVER.notchBase},${ROVER.notchHalf}`}
        fill={GREEN}
        stroke={INK}
        strokeWidth={0.8}
      />
      <circle cx={ROVER.puckX} cy={0} r={ROVER.puckR} fill="var(--card)" stroke={INK} strokeWidth={1.2} />
      <line x1={ROVER.puckX} y1={0} x2={ROVER.puckTick} y2={0} stroke={INK} strokeWidth={1.4} />
    </g>
  );
}

export function RbSlamLoop({ lang }: AmbientSceneProps) {
  const L = RB_SLAM_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     captions land near 8 px — scale ×1.42 so they RENDER ≥ 12 px
     (the rb-ik / rb-kinematics law). */
  const small = useNarrowViewport(520);
  const fs = (u: number) => (small ? u * 1.42 : u);

  return (
    <Amb title={L.ariaTitle}>
      <defs>
        {/* the unknown substrate: a hairline cell lattice anchored at
            the room corner (cell = 7 px = res 0.1 m at the view scale).
            It never animates — when every window has faded, THIS is
            what remains: the t=0 frame (L4 seam). */}
        <pattern
          id="slam-unknown-cells"
          width={CELL}
          height={CELL}
          patternUnits="userSpaceOnUse"
          x={ROOM_RECT.x}
          y={ROOM_RECT.y}
        >
          <path d={`M${CELL} 0H0V${CELL}`} fill="none" stroke="var(--hairline)" strokeWidth={0.5} />
        </pattern>
      </defs>

      {/* the all-unknown grid (GRID_STAGES[0]): panel sheet + lattice */}
      <rect x={ROOM_RECT.x} y={ROOM_RECT.y} width={ROOM_RECT.w} height={ROOM_RECT.h} fill="var(--panel)" />
      <rect
        x={ROOM_RECT.x}
        y={ROOM_RECT.y}
        width={ROOM_RECT.w}
        height={ROOM_RECT.h}
        fill="url(#slam-unknown-cells)"
        opacity={0.9}
      />

      {/* beat 1 — the 6 delta map layers: known cells (free = card,
          occupied = ink at 0.82, the OccupancyGrid convention) fade in
          as the rover reaches each station and STAY (hold 1 until the
          beat-4 clear); merged-rect path data precomputed per layer */}
      {GRID_LAYERS.map((layer, i) => (
        <g key={`layer${i}`} opacity={0}>
          <Fade win={layer.fade} />
          <path d={layer.freeD} fill="var(--card)" stroke="var(--hairline)" strokeWidth={0.5} />
          <path d={layer.occupiedD} fill={INK} stroke="var(--hairline)" strokeWidth={0.5} opacity={0.82} />
        </g>
      ))}

      {/* beat 2 — the true room outline, faint reference
          (in 0.44–0.50, out 0.84–0.90) */}
      <g opacity={0}>
        <Fade win={OUTLINE_WIN} />
        {WALL_LINES.map((w, i) => (
          <line
            key={`wall${i}`}
            x1={w.a.x}
            y1={w.a.y}
            x2={w.b.x}
            y2={w.b.y}
            stroke={INK3}
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={0.55}
          />
        ))}
      </g>

      {/* beat 2 — the ghost walls: DRIFTED_GRID's occupied cells, one
          amber path (the map as the drifting odometry built it, offset
          from the true cells); in 0.46–0.52, crossfading out across
          the closure 0.685–0.715 */}
      <g opacity={0}>
        <Fade win={GHOST_WIN} />
        <path d={GHOST_D} fill={AMBER} fillOpacity={0.4} stroke={AMBER} strokeOpacity={0.55} strokeWidth={0.8} />
      </g>

      {/* the TRUE trail: faint ACC polyline, dash-revealed in lockstep
          with the rover (same motion keys — its leading edge IS the
          rover), held full while parked, retracted 0.94–0.98; first ==
          last value = the dash seam (L4) */}
      <polyline
        data-motion-map="trail:patrol-drive"
        points={TRAIL_TRUE_PTS}
        pathLength={1000}
        fill="none"
        stroke={ACC}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="0.00 1000.00"
        opacity={0.5}
      >
        <animate
          attributeName="stroke-dasharray"
          values={TRAIL_DASH}
          keyTimes={TRAIL_DASH_KT}
          dur={`${DUR}s`}
          repeatCount="indefinite"
          calcMode="linear"
        />
      </polyline>

      {/* the 9 believed odom chords (S_k→S_{k+1} as the odometry frame
          reports them): each draws in staggered across the drift beat
          (its own dash window — NO opacity gate; the dash law IS the
          seam), then every endpoint tweens drifted → relaxed on the
          SNAP clock (the pull-tight rides the endpoints) */}
      <g>
        {CHORD_SNAP.map((c, k) => (
          <line
            key={`chord${k}`}
            data-motion-map="chord:drift-bend+loop-snap"
            x1={NODES[k].drift.x}
            y1={NODES[k].drift.y}
            x2={NODES[k + 1].drift.x}
            y2={NODES[k + 1].drift.y}
            pathLength={1}
            stroke={VIOLET}
            strokeWidth={2}
            strokeLinecap="round"
            strokeDasharray="0 1"
            opacity={0.9}
          >
            <animate
              attributeName="stroke-dasharray"
              values={CHORD_DRAW[k].values}
              keyTimes={CHORD_DRAW[k].keyTimes}
              dur={`${DUR}s`}
              repeatCount="indefinite"
              calcMode="linear"
            />
            <SnapTween attr="x1" values={c.x1} />
            <SnapTween attr="y1" values={c.y1} />
            <SnapTween attr="x2" values={c.x2} />
            <SnapTween attr="y2" values={c.y2} />
          </line>
        ))}
      </g>

      {/* beat 3 — the AMBER DASHED loop edge S9→S0: the edge whose
          scan-match measurement contradicts the bent chain; its tail
          (node 9) tweens with the snap, its head (node 0, the gauge)
          is pinned (in 0.63–0.665, out 0.84–0.94) */}
      <g opacity={0}>
        <Fade win={EDGE_WIN} />
        <line
          x1={LOOP_EDGE.from.x}
          y1={LOOP_EDGE.from.y}
          x2={LOOP_EDGE.to.x}
          y2={LOOP_EDGE.to.y}
          stroke={AMBER}
          strokeWidth={2.4}
          strokeDasharray="6 4"
          strokeLinecap="round"
        >
          <SnapTween attr="x1" values={LOOP_EDGE.x1} />
          <SnapTween attr="y1" values={LOOP_EDGE.y1} />
        </line>
      </g>

      {/* beat 3 — the 10 graph nodes pop on the believed chain
          (in 0.62–0.655, out 0.84–0.94) and each tweens drifted →
          relaxed through the precomputed eased keyframes — the 1.2 s
          pull-tight; node 0 is the SLAM gauge (pinned, green) */}
      <g opacity={0}>
        <Fade win={NODES_WIN} />
        {NODES.map((n) => (
          <g key={`node${n.k}`} data-motion-map="node:loop-snap">
            <animateTransform
              attributeName="transform"
              type="translate"
              values={n.snap}
              keyTimes={SNAP_KT}
              dur={`${DUR}s`}
              repeatCount="indefinite"
              calcMode="linear"
            />
            <circle
              r={n.k === 0 ? 4.6 : 3.8}
              fill={n.k === 0 ? GREEN : "var(--card)"}
              stroke={n.k === 0 ? GREEN : VIOLET}
              strokeWidth={1.6}
            />
          </g>
        ))}
      </g>

      {/* the rover — never fades: translate on the parent <g>, the
          rotate on a bare child <g> (an animateTransform REPLACES its
          target's transform — the nested-rotate law). The 22-value
          strings encode the whole patrol AND the beat-4 re-orientation
          (first == last "0.00" — the rotate seam). */}
      <g data-motion-map="rover:patrol-drive">
        <animateTransform
          attributeName="transform"
          type="translate"
          values={ROVER_T}
          keyTimes={KT}
          dur={`${DUR}s`}
          repeatCount="indefinite"
          calcMode="linear"
        />
        <g data-motion-map="rover-rot:patrol-drive">
          <animateTransform
            attributeName="transform"
            type="rotate"
            values={ROVER_R}
            keyTimes={KT}
            dur={`${DUR}s`}
            repeatCount="indefinite"
            calcMode="linear"
          />
          <Rover />
        </g>
      </g>

      {/* one caption per beat, ONE centred lane (L3: every window
          ≥ 2.5 s full contrast after the 3 % fades; x 240, y 15 — the
          lane the fill law cleared above the room box) */}
      {CAPS.map(([s, e], i) => (
        <Timed key={`cap${i}`} start={s} end={e} dur={DUR}>
          <ALbl x={240} y={15} size={fs(12)} fill={CAPTION_COLORS[i]}>
            {i === 0 ? L.capExplore : i === 1 ? L.capDrift : i === 2 ? L.capClosure : L.capClear}
          </ALbl>
        </Timed>
      ))}
    </Amb>
  );
}
