"use client";

/* ============================================================
   Rb-sensors ambient loop (480×270, pure SMIL, 28 s — §6 L6)
   The sensors breath over the REAL corridor approach
   (src/lib/sensors/sensors.ts — L5): every SMIL string the loop
   renders is computed in rb-sensors-loop-samples.ts (the
   accepted D4/D5/D7 pattern — the ONE clock every mover reads;
   the module's drive clock is SECONDS, so the samples map each
   master key to module time and BISECT the stop so the rover
   halts at the design 0.40 m gap under either honest module
   reading), through ONE fixed view derived from the corridor
   box (190 px/m, origin (50, 258); corridor 50,30→430,258 =
   79.2 % width fill ≥ 55 %, L2 — the fill-law arithmetic lives
   in the samples header). 28 s, 3 beats:

     beat 1  APPROACH    0.00–0.40  the rover drives the
             corridor toward the wall (poseAlong at constant
             ground speed, the module's gentle heading wander
             folded in — the whole sensor fan sweeps with it).
             Lidar: 5 body-fixed fan rays whose endpoints are
             the TRUE rayHits hits against the corridor per key
             (the fan closes in as the wall nears); the cyan
             gap bracket is the ANALOG countdown (1.60 m →
             0.40 m) and the small readout under the bracket
             is its DIGITAL voice — the module's own lidarAt at
             7 drive keys, sample-and-hold, metres 2 decimals,
             counting DOWN to 0.40 m (that step holds through
             the stop); the ultrasonic 20° cone breathes at the
             live ultraAt reading (echo dot pops when the wall
             enters cone range), the camera's 60° wedge glides
             and the landmark's detection box is ON exactly
             while camSees (a discrete swap — it pops OFF as
             the landmark leaves the FOV).
     beat 2  STOP+READ   0.40–0.68  the rover holds at the
             0.40 m gap; the violet true-distance line fades
             in and 8 of the 20 seeded noise samples pop one
             by one (≈ 0.3 s stagger) around it — each dot's x
             IS its sample, so the few-pixel cluster IS the
             honest σ. One reading is never the truth.
     beat 3  BACK+RESTART 0.68–1.00  the rover reverses to the
             start pose (a diff drive backing up holds its
             heading — the reverse leg is the straight line
             home), the scatter + line fade 0.70–0.76, the
             rover settles at START and re-orients onto the
             start heading — and only the empty corridor, the
             dotted drive guide and the start-value sensors
             remain: the t=0 frame (L4 seam).

   WIRING LAWS (the samples header's L4 list): the true line,
   the 8 dots and the 7 readout steps are opacity-gated windows
   resting at 0 on both wrap ends; the rover and every sensor
   field NEVER fade — their 24-value translate/rotate/geometry
   strings are first == last (key 0 and key 23 evaluate the
   same start pose), so the readings land on their start values
   exactly. Nested-rotate law: the rover's translate lives on
   the parent <g>, its rotate on a bare child <g>. Captions:
   one per beat, ONE centred lane — x 240, y 15, the lane the
   fill law cleared (the corridor owns y 30..258), each ≥ 2.5 s
   at full contrast after Timed's 3 % fades (L3; windows = the
   samples' CAPS). prefers-reduced-motion: the shared Amb
   engine pauses this SVG's clock (the rb-kinematics pattern —
   no per-loop handling).

   Motion-map claims (idea ids w2 declares in content.yaml):
   approach-drive (rover translate + rotate) · lidar-sweep
   (rays + hit dots) · lidar-countdown (bracket + its tick) ·
   ultra-breathe (cone edges, fill, echo) · cam-glide (wedge) ·
   cam-lock (detection box) · noise-scatter (true line + dots).
   The readout steps carry NO claim (no direct SMIL child of
   their own — the countdown idea is claimed on the bracket).
   ============================================================ */

import React from "react";
export { RB_SENSORS_LOOP_LABELS } from "./rb-sensors-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_SENSORS_LOOP_TEXTS } from "./rb-sensors-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  KT,
  ROVER_T,
  ROVER_R,
  ROVER,
  CORRIDOR_RECT,
  CORRIDOR_LINES,
  TRAIL_PTS,
  RAYS,
  ROVER_X,
  ROVER_Y,
  CONE_EDGE_L,
  CONE_EDGE_R,
  CONE_FILL,
  CONE_ECHO,
  WEDGE_D,
  LM,
  DET_BOX,
  BRACKET,
  READOUT,
  TRUE_LINE,
  DOTS,
  CAPS,
} from "./rb-sensors-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps
   THIS file for the duration declaration — keep it here, in
   lockstep with the samples module (whose DUR the CI test
   reads). Twenty-eight seconds: three beats on ONE clock,
   inside the §6 rhythm window. */
export const DUR = 28;

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK = "var(--ink)";
/* one caption colour per beat: approach · read · restart */
const CAPTION_COLORS = [ACC, VIOLET, GREEN];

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

/* the rover — the SAME 0.40 × 0.30 m top-down chassis as the
   kit's MobileRobotGlyph (construction mirrored through the
   samples' ROVER dims: chassis, two drive-wheel bars, caster,
   green heading notch, lidar puck with its tick), drawn in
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
      <line
        x1={ROVER.puckX}
        y1={0}
        x2={ROVER.puckX + ROVER.puckR + ROVER.puckTickPad}
        y2={0}
        stroke={INK}
        strokeWidth={1.4}
      />
    </g>
  );
}

const first = (s: string) => s.split(";")[0];

export function RbSensorsLoop({ lang }: AmbientSceneProps) {
  const L = RB_SENSORS_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     captions land near 8 px — scale ×1.42 so they RENDER ≥ 12 px
     (the rb-ik / rb-kinematics / rb-slam law). */
  const small = useNarrowViewport(520);
  const fs = (u: number) => (small ? u * 1.42 : u);

  return (
    <Amb title={L.ariaTitle}>
      {/* the corridor floor: panel sheet under the wall box — part
          of the static substrate (never animates) */}
      <rect
        x={CORRIDOR_RECT.x}
        y={CORRIDOR_RECT.y}
        width={CORRIDOR_RECT.w}
        height={CORRIDOR_RECT.h}
        fill="var(--panel)"
      />

      {/* the drive guide: the module's forward path, dotted — the
          lane the rover drives in beat 1 and backs off in beat 3;
          static substrate (the t=0 frame keeps it) */}
      <polyline
        points={TRAIL_PTS}
        fill="none"
        stroke={ACC}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeDasharray="2 5"
        opacity={0.35}
      />

      {/* the corridor walls (the module's segments, static ink) */}
      {CORRIDOR_LINES.map(([x1, y1, x2, y2], i) => (
        <line
          key={`wall${i}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={INK}
          strokeWidth={2}
          strokeLinecap="round"
          opacity={0.9}
        />
      ))}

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
            {r.text[lang ?? "ar"]}
          </ALbl>
        </g>
      ))}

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

      {/* the camera wedge: the kit glyph's 60° FOV at r = 0.55 m,
          gliding with the rover (ONE path, its d on the clock) */}
      <path data-motion-map="wedge:cam-glide" d={first(WEDGE_D)} fill={AMBER} fillOpacity={0.18} stroke={AMBER} strokeOpacity={0.5} strokeWidth={1}>
        <animate attributeName="d" values={WEDGE_D} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <Vals attr="d" values={WEDGE_D} />
      </path>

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

      {/* the true-distance line (beat 2): the 0.40 m gap the dots
          cluster around — gated 0 at both wrap ends (L4) */}
      <line
        data-motion-map="true-line:noise-scatter"
        x1={TRUE_LINE.x}
        y1={TRUE_LINE.y1}
        x2={TRUE_LINE.x}
        y2={TRUE_LINE.y2}
        stroke={VIOLET}
        strokeWidth={1.6}
        strokeDasharray="3 4"
        opacity={0}
      >
        <animate attributeName="opacity" values={TRUE_LINE.win.values} keyTimes={TRUE_LINE.win.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
      </line>

      {/* the 8 noise dots: each x IS its seeded sample (the honest
          few-pixel σ), popping one by one ≈ 0.3 s apart (L4: every
          window rests at 0 on both wrap ends) */}
      {DOTS.map((d, i) => (
        <circle
          key={`dot${i}`}
          data-motion-map="dot:noise-scatter"
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={VIOLET}
          opacity={0}
        >
          <animate attributeName="opacity" values={d.fade.values} keyTimes={d.fade.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        </circle>
      ))}

      {/* the rover — never fades: translate on the parent <g>, the
          rotate on a bare child <g> (an animateTransform REPLACES
          its target's transform — the nested-rotate law). The
          24-value strings encode the drive, the hold, the reverse
          and the re-orientation (first == last — the L4 seam). */}
      <g data-motion-map="rover:approach-drive">
        <animateTransform
          attributeName="transform"
          type="translate"
          values={ROVER_T}
          keyTimes={KT}
          dur={`${DUR}s`}
          repeatCount="indefinite"
          calcMode="linear"
        />
        <g data-motion-map="rover-rot:approach-drive">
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
          ≥ 2.5 s full contrast after the 3 % fades; x 240, y 15 —
          the lane the fill-law arithmetic cleared above the
          corridor box) */}
      {CAPS.map(([s, e], i) => (
        <Timed key={`cap${i}`} start={s} end={e} dur={DUR}>
          <ALbl x={240} y={15} size={fs(12)} fill={CAPTION_COLORS[i]}>
            {i === 0 ? L.capApproach : i === 1 ? L.capRead : L.capBack}
          </ALbl>
        </Timed>
      ))}
    </Amb>
  );
}
