"use client";

/* ============================================================
   Rb-frames scene — MOBILE composition (D8 phone, 390).
   Below 640 px the 960×540 stage fell under the 12 px law.
   This composition is authored AT the phone width (viewBox
   390×680, rendered ≈ 358 px): the stage band on top
   (y 100..428), the step's readout panel stacked UNDER it
   (y 446..636) — the accepted D5 stacked pattern
   (rb-kinematics-scene-mobile). Body text 14 u (≈ 12.9 px
   rendered), readout values 14.5 u (≈ 13.3 px), the scene
   title 18 u (≈ 16.5 px) — nothing authored under 13.5 u.
   Same room, same rover, same truth, zero copied drawing:
   the stage is the ONE rb-kit Room + MobileRobotGlyph plus
   the frames kit's RotTriad/BallGlyph/CamGlyph/MountDot (all
   view-parametric, rendered here on MVIEW — a fitView
   derivation of the SAME WORLD_BOUNDS as the desktop VIEW,
   fitted to the phone band, D2b: no hand-placed origin); the
   poses come from rb-frames-poses; the arcs map through
   arcPathM, the phone twin of the kit's arcPathW (that helper
   is pinned to the kit's module VIEW). The two live P
   readouts — the teaching point — live in the panel under
   the stage (frames + rotate steps), the chaining equation
   and its worked numbers in the tree step's panel, and the
   rotate step shows the camera row flipping while the world
   row holds. One importer: rb-frames-scene.tsx
   (useNarrowViewport(640), the SSR-safe D4l pattern).
   File-size ratchet (W6-P6.1 barrel pattern): the five
   MStep* step panels live verbatim in
   rb-frames-mobile-panels.tsx (imported back through the
   barrel re-export below); THIS module keeps the phone
   MVIEW, arcPathM/arcEndM and the shared phone furniture
   (Hint / NoteLines / Panel / Row) plus the persistent MStage.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Aura, Lbl } from "../shared";
import { SCENE_EASE as EASE } from "../motion";
import { fitView, makeView, q2, Room, MobileRobotGlyph, type WorldPt } from "./rb-kit";
import {
  ACC, AMBER, CYAN, VIOLET,
  BallGlyph, CamGlyph, RotTriad,
} from "./rb-frames-kit";
import {
  DRIVE_PATH, P_WORLD, ROOM_WALLS, WORLD_BOUNDS,
  type SE2,
} from "./rb-frames-poses";
import type { RbFramesLabels } from "./rb-frames-scene-labels";

/* ---------- the phone band view (D2b: fitView, no hand placement) ---------- */

const M_AREA_Y = 100; /* the stage band of the 390×680 composition … */
const M_AREA_H = 328; /* … 428 − 100: below the hint, above the panel */
const _mfit = fitView(WORLD_BOUNDS, 390, M_AREA_H, 12);
/** the mobile twin of the kit VIEW — the SAME WORLD_BOUNDS as the
 *  desktop VIEW, fitted to the phone band (fitView arithmetic, not
 *  hand placement); every world glyph on the phone maps through it */
export const MVIEW = makeView({ x: _mfit.origin.x, y: _mfit.origin.y + M_AREA_Y }, _mfit.pxPerM);

/** the phone twin of arcPathW (rb-frames-kit): that helper is pinned
 *  to the kit's module VIEW, the phone band maps through MVIEW */
export function arcPathM(c: WorldPt, rM: number, a0: number, a1: number): string {
  const p = (a: number) => MVIEW.toScreen({ x: c.x + rM * Math.cos(a), y: c.y + rM * Math.sin(a) });
  const p0 = p(a0);
  const p1 = p(a1);
  const r = q2(rM * MVIEW.pxPerM);
  const sweepFlag = a1 > a0 ? 0 : 1; /* the screen sweep inverts with y */
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 ${sweepFlag} ${p1.x} ${p1.y}`;
}

/** the screen point + tangent of an arc's end (for its arrowhead) —
 *  the phone twin of the desktop scene's arcEnd (VIEW → MVIEW) */
export function arcEndM(c: WorldPt, rM: number, a1: number): [number, number, number] {
  const p = MVIEW.toScreen({ x: c.x + rM * Math.cos(a1), y: c.y + rM * Math.sin(a1) });
  return [p.x, p.y, -(a1 * 180) / Math.PI - 90];
}

/* ---------- the stage label lanes (pure — ONE source with the CI law) ----------
   The frame-name lanes are small px offsets off DERIVED points (D2b,
   never hand-placed absolute px). They are pinned by the CI 390 bbox
   law (ORDERS 08:30, group E of rb-frames.test.mjs): at the 390 layout,
   in ar and en, every frame-label and s4 caption bbox lies inside the
   room's inner rect (≥ 4 px clearance past the 5 px wall stroke) and
   never intersects the rover chassis bbox across the whole swept drive
   A→B — nor either sight line. Lanes sit on the FREE side of each
   glyph: world up-right of its corner triad, base below-right of the
   rover centre, camera right of the rover's front edge (the old
   left-side lane touched the chassis), P up-right of the ball. */

export interface ScreenPt {
  x: number;
  y: number;
}

export function mStageLanes(baseS: ScreenPt, camS: ScreenPt, pS: ScreenPt, wS: ScreenPt) {
  return {
    world: { x: wS.x + 46, y: wS.y - 16 },
    base: { x: baseS.x + 24, y: baseS.y + 28 },
    cam: { x: camS.x + 40, y: camS.y + 24 },
    p: { x: pS.x + 16, y: pS.y - 15 },
  } as const;
}

/** the s4 frozen-truth note: its RIGHT (reading-start) edge hangs left
 *  of the ball's aura, one 13.5 u line inside the room's upper band —
 *  clear of both sight lines, the pan arc and the rover (CI law E). */
export function mRotateNote(pS: ScreenPt) {
  return { x: pS.x - 36, y: pS.y - 32 } as const;
}

/** the s4 pan readout, up-left of the camera, off the yaw arc */
export function mRotLabel(camS: ScreenPt) {
  return { x: camS.x - 60, y: camS.y - 36 } as const;
}

/* ---------- shared phone furniture ---------- */

/* greedy wrap at 52 chars after the authored separators — every
   line stays ≥ 13.5 u; the five authored hints yield ≤ 3 lines */
const wrapLines = (s: string): string[] => {
  if (s.length <= 52) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 52 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

/* the hint lane above the stage band (≤ 3 lines, y 48..90) */
export function Hint({ text }: { text: string }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 3);
  const ys = lines.length >= 3 ? [48, 69, 90] : lines.length === 2 ? [54, 76] : [58];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={14.5} fill="var(--ink-2)">{ln}</Lbl>
      ))}
    </>
  );
}

/* a centred note inside a panel: ≤ 2 wrapped lines from y down */
export function NoteLines({ text, y, size = 14.5, color = "var(--ink-2)" }: {
  text: string; y: number; size?: number; color?: string;
}) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 2);
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={y + i * 20} size={size} fill={color}>{ln}</Lbl>
      ))}
    </>
  );
}

/* the stacked card: y 446..636 — always clear of the DWG block (642) */
export function Panel({ children, h = 190 }: { children: React.ReactNode; h?: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={h} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* a readout row: label left, value right (the D4 Readout grammar) */
export function Row({ y, label, value, valueColor = "var(--ink)", labelColor = "var(--ink-2)" }: {
  y: number; label: string; value: string; valueColor?: string; labelColor?: string;
}) {
  return (
    <g>
      <Lbl x={36} y={y} size={14.5} anchor="start" fill={labelColor}>{label}</Lbl>
      <Lbl x={354} y={y} size={14.5} weight={700} anchor="end" fill={valueColor}>{value}</Lbl>
    </g>
  );
}

/* ---------- the persistent phone stage (steps: frames/transform/rotate) ----------
   The desktop stage's twin on MVIEW: room + sight lines + the rb-kit
   rover over its planned drive, the mast mount, the tree's frame
   triads in the shared colour code, the ball that never moves and the
   frame-name labels. The two live P readout chips are NOT here —
   on the phone they are the panel under the stage (the teaching point
   reads at full size, never over the drawing). Lanes are small px
   offsets off DERIVED points, checked against the swept sight lines at
   both drive ends so no label crosses a line. */

export function MStage({ labels: L, base, cam }: {
  labels: RbFramesLabels; base: SE2; cam: SE2;
}) {
  const baseS = MVIEW.toScreen(base);
  const camS = MVIEW.toScreen(cam);
  const pS = MVIEW.toScreen(P_WORLD);
  const wS = MVIEW.toScreen({ x: 0, y: 0 });
  const lanes = mStageLanes(baseS, camS, pS, wS);
  return (
    <g>
      {/* the room — rb-kit walls, hatches outside */}
      <Room walls={ROOM_WALLS} view={MVIEW} />

      {/* the two live sight lines: base→P and camera→P */}
      <g strokeDasharray="3 6" strokeWidth={1.3} fill="none" opacity={0.55}>
        <line x1={baseS.x} y1={baseS.y} x2={pS.x} y2={pS.y} stroke={ACC} />
        <line x1={camS.x} y1={camS.y} x2={pS.x} y2={pS.y} stroke={VIOLET} />
      </g>

      {/* the rover: the shared rb-kit robot over its planned drive */}
      <MobileRobotGlyph pose={base} view={MVIEW} trail={DRIVE_PATH} />

      {/* the rigid mount: the mast run, base → camera */}
      <line x1={baseS.x} y1={baseS.y} x2={camS.x} y2={camS.y} stroke={ACC} strokeWidth={1.5} opacity={0.8} />
      <CamGlyph p={camS} th={cam.th} />

      {/* the tree's frame triads — the one shared colour code (R5);
          the ball node is the cyan point itself */}
      <RotTriad p={wS} th={0} identity="world" len={18} labels labelSize={14.5} />
      <RotTriad p={baseS} th={base.th} identity="base" len={20} />
      <RotTriad p={camS} th={cam.th} identity="camera" len={15} />

      {/* the one point — it never moves */}
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, ...EASE }}
        style={{ transformOrigin: `${pS.x}px ${pS.y}px` }}
      >
        <Aura x={pS.x} y={pS.y} r={24} color={CYAN} pulse={false} />
        <BallGlyph x={pS.x} y={pS.y} r={9} />
      </motion.g>

      {/* the frame-name labels, one lane each */}
      <Lbl x={lanes.world.x} y={lanes.world.y} size={14.5} weight={700} fill={AMBER}>{L.nWorld}</Lbl>
      <Lbl x={lanes.base.x} y={lanes.base.y} size={14.5} weight={700} fill={ACC}>{L.nBase}</Lbl>
      <Lbl x={lanes.cam.x} y={lanes.cam.y} size={14.5} weight={700} fill={VIOLET}>{L.nCamera}</Lbl>
      <Lbl x={lanes.p.x} y={lanes.p.y} size={14.5} weight={800} fill={CYAN}>{L.pName}</Lbl>
    </g>
  );
}

export {
  MStepFrames, MStepTransform, MStepTree, MStepRotate, MStepEverywhere,
} from "./rb-frames-mobile-panels";
