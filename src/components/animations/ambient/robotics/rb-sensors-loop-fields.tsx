"use client";

/* split from rb-sensors-loop.tsx (file-size ratchet) — verbatim move, no behavior change */

import { ALbl } from "../shared";
import {
  BRACKET,
  CONE_ECHO,
  CONE_EDGE_L,
  CONE_EDGE_R,
  CONE_FILL,
  DET_BOX,
  DUR,
  KT,
  LM,
  RAYS,
  READOUT,
  ROVER_X,
  ROVER_Y,
  WEDGE_D,
} from "./rb-sensors-loop-samples";
import { AMBER, CYAN, GREEN, VIOLET, first } from "./rb-sensors-loop-rover";

/* the ONE clock's value animation: a precomputed 24-value string
   on the 24 master keyTimes (linear — the drawn geometry is
   piecewise-linear in the clock) */
function Vals({
  attr,
  values,
  calc = "linear",
}: {
  attr: string;
  values: string;
  calc?: "linear" | "discrete";
}) {
  return (
    <animate
      attributeName={attr}
      values={values}
      keyTimes={KT}
      dur={`${DUR}s`}
      repeatCount="indefinite"
      calcMode={calc}
    />
  );
}

/* the ONE opacity gate for windowed groups (the samples'
   6-key windows rest at 0 on both wrap ends — the L4 law) */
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

export function Bracket() {
  return (
    <>
      {/* the gap bracket — the lidar countdown's ANALOG voice: its
          length IS the reading (shrinks 1.60 m → 0.40 m through the
          approach, grows back through the reverse); wall tick
          static, rover tick rides x1 */}
      <line
        data-motion-map="bracket:lidar-countdown"
        x1={first(BRACKET.x1)}
        y1={BRACKET.y}
        x2={BRACKET.xWall}
        y2={BRACKET.y}
        stroke={CYAN}
        strokeWidth={1.6}
        strokeDasharray="5 4"
        opacity={0.8}
      >
        <Vals attr="x1" values={BRACKET.x1} />
        <animate attributeName="x1" values={BRACKET.x1} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
      </line>
      <line
        data-motion-map="bracket-tick:lidar-countdown"
        x1={first(BRACKET.x1)}
        y1={BRACKET.y - BRACKET.tick}
        x2={first(BRACKET.x1)}
        y2={BRACKET.y + BRACKET.tick}
        stroke={CYAN}
        strokeWidth={1.6}
        opacity={0.8}
      >
        <Vals attr="x1" values={BRACKET.x1} />
        <Vals attr="x2" values={BRACKET.x1} />
        <animate attributeName="x1" values={BRACKET.x1} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
      </line>
      <line
        x1={BRACKET.xWall}
        y1={BRACKET.y - BRACKET.tick}
        x2={BRACKET.xWall}
        y2={BRACKET.y + BRACKET.tick}
        stroke={CYAN}
        strokeWidth={1.6}
        opacity={0.8}
      />
    </>
  );
}

export function Readout({ fs, lang }: { fs: (u: number) => number; lang: "ar" | "en" }) {
  /* L6 (Director 14:05): lang is REQUIRED — no silent "ar" fallback. */
  return (
    <>
      {/* the lidar READOUT — the countdown's DIGITAL voice: the
          module's own lidarAt at 7 drive keys, sample-and-hold
          (~1.9 s cadence), metres 2 decimals through the kit's
          digit rules, counting DOWN to 0.40 m (that step holds
          through the stop beat). Short 0.006 rises (Timed's 3 %
          fades would swamp a 1.87 s window); every window rests
          at 0 on both wrap ends (L4). No motion-map claim — the
          countdown idea is claimed on the bracket above. */}
      {READOUT.map((r, i) => (
        <g key={`read${i}`} opacity={0}>
          <Fade win={r.fade} />
          <ALbl x={r.x} y={r.y} size={fs(11)} fill={CYAN} weight={600}>
            {r.text[lang]}
          </ALbl>
        </g>
      ))}
    </>
  );
}

export function LidarFan() {
  return (
    <>
      {/* the lidar fan: 5 world-space rays, each endpoint the TRUE
          corridor hit per key (no return → max range inside the
          box); the hit dot rides the endpoint, visible exactly on
          a real return */}
      {RAYS.map((r, i) => (
        <g key={`ray${i}`}>
          <line
            data-motion-map="ray:lidar-sweep"
            x1={first(r.x1)}
            y1={first(r.y1)}
            x2={first(r.x2)}
            y2={first(r.y2)}
            stroke={CYAN}
            strokeWidth={1}
            strokeLinecap="round"
            opacity={0.5}
          >
        <animate attributeName="cx" values={r.x2} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
            <Vals attr="x1" values={r.x1} />
            <Vals attr="y1" values={r.y1} />
            <Vals attr="x2" values={r.x2} />
            <Vals attr="y2" values={r.y2} />
          </line>
          <circle
            data-motion-map="ray-hit:lidar-sweep"
            cx={first(r.x2)}
            cy={first(r.y2)}
            r={2.2}
            fill={CYAN}
            opacity={0}
          >
        <animate attributeName="cx" values={r.x2} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
            <Vals attr="cx" values={r.x2} />
            <Vals attr="cy" values={r.y2} />
            <Vals attr="opacity" values={r.dotO} />
          </circle>
        </g>
      ))}
    </>
  );
}

export function UltraCone() {
  return (
    <>
      {/* the ultrasonic cone: edges always at the 0.60 m max, the
          green fill breathing at the LIVE ultraAt reading, the
          echo dot popping on the wall when the reading returns */}
      <line
        data-motion-map="cone-edge:ultra-breathe"
        x1={first(ROVER_X)}
        y1={first(ROVER_Y)}
        x2={first(CONE_EDGE_L.x2)}
        y2={first(CONE_EDGE_L.y2)}
        stroke={GREEN}
        strokeWidth={1.2}
        strokeLinecap="round"
        opacity={0.5}
      >
        <Vals attr="x1" values={ROVER_X} />
        <Vals attr="y1" values={ROVER_Y} />
        <Vals attr="x2" values={CONE_EDGE_L.x2} />
        <Vals attr="y2" values={CONE_EDGE_L.y2} />
        <animate attributeName="x1" values={ROVER_X} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
      </line>
      <line
        data-motion-map="cone-edge:ultra-breathe"
        x1={first(ROVER_X)}
        y1={first(ROVER_Y)}
        x2={first(CONE_EDGE_R.x2)}
        y2={first(CONE_EDGE_R.y2)}
        stroke={GREEN}
        strokeWidth={1.2}
        strokeLinecap="round"
        opacity={0.5}
      >
        <Vals attr="x1" values={ROVER_X} />
        <Vals attr="y1" values={ROVER_Y} />
        <Vals attr="x2" values={CONE_EDGE_R.x2} />
        <Vals attr="y2" values={CONE_EDGE_R.y2} />
        <animate attributeName="x1" values={ROVER_X} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
      </line>
      <path data-motion-map="cone:ultra-breathe" d={first(CONE_FILL.d)} fill={GREEN} stroke="none">
        <animate attributeName="d" values={CONE_FILL.d} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <Vals attr="d" values={CONE_FILL.d} />
        <Vals attr="opacity" values={CONE_FILL.o} />
      </path>
      <circle data-motion-map="cone-echo:ultra-breathe" cx={first(CONE_ECHO.cx)} cy={first(CONE_ECHO.cy)} r={2.4} fill={GREEN} opacity={0}>
        <animate attributeName="cx" values={CONE_ECHO.cx} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <Vals attr="cx" values={CONE_ECHO.cx} />
        <Vals attr="cy" values={CONE_ECHO.cy} />
        <Vals attr="opacity" values={CONE_ECHO.o} />
      </circle>
    </>
  );
}

export function CamWedge() {
  return (
    <>
      {/* the camera wedge: the kit glyph's 60° FOV at r = 0.55 m,
          gliding with the rover (ONE path, its d on the clock) */}
      <path data-motion-map="wedge:cam-glide" d={first(WEDGE_D)} fill={AMBER} fillOpacity={0.18} stroke={AMBER} strokeOpacity={0.5} strokeWidth={1}>
        <animate attributeName="d" values={WEDGE_D} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <Vals attr="d" values={WEDGE_D} />
      </path>
    </>
  );
}

export function CamLock() {
  return (
    <>
      {/* the landmark + its detection box: ON exactly while
          camSees (discrete swap — a detection is binary), popping
          OFF as the landmark leaves the FOV */}
      <circle cx={LM.x} cy={LM.y} r={6.5} fill="none" stroke={VIOLET} strokeWidth={1.2} opacity={0.5} />
      <circle cx={LM.x} cy={LM.y} r={3} fill={VIOLET} opacity={0.9} />
      <rect
        data-motion-map="det-box:cam-lock"
        x={DET_BOX.x}
        y={DET_BOX.y}
        width={DET_BOX.w}
        height={DET_BOX.h}
        rx={4}
        fill="none"
        stroke={AMBER}
        strokeWidth={1.6}
        strokeDasharray="4 3"
        opacity={0}
      >
        <animate attributeName="opacity" values={DET_BOX.o} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <Vals attr="opacity" values={DET_BOX.o} calc="discrete" />
      </rect>
    </>
  );
}
