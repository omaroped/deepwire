"use client";

/* ============================================================
   Rb-frames scene — MOBILE composition (FL63 phone-fit redo,
   Director IM 00:26). The old 390×680 portrait svg (stage band
   y 100..428 + panels y 446..636) rendered ~624 css px tall
   inside the ~240/184 px bounded .dw-stage-frame window — the
   rb-frames-phone-fit law was born 20/20 RED on it (svgOver
   352.8 @390 / 356.5 @360; w5b's FL88 frame caught s3's
   «العالم» chip sitting at the AR 360 fold). REBUILT on the
   ACCEPTED rb-fsm phone pattern (84dff843):

   - the stage keeps a 960×540 viewBox rendered full-width
     (≈ 338 px at 390 → scale ≈ 0.352, ≈ 312 px at 360 →
     ≈ 0.325): in-svg text is authored ≥ 38 u so it renders
     ≥ 12 css px at BOTH widths (12/0.325 = 36.9 → 38);
   - the teaching panel is a real HTML card (MPanel, the shared
     rb-mobile-stage primitive) that PORTALS to the end of the
     overlay's narration card — outside the bounded window, so
     the stage svg OWNS the first view and nothing inside the
     frame scrolls (the law's no-rest-overflow clause);
   - the title is sr-only (MFramesStage h3) and the DWG tag
     lives in the panel head (FCapHead in -mobile-panels — the
     accepted rb-fsm FCapHead pattern).

   The stage is the SAME room/rover/frames truth as the desktop:
   MVIEW = fitView(WORLD_BOUNDS, 960, 540, 28) — the SAME
   WORLD_BOUNDS as the kit VIEW, fitted to the WHOLE phone box
   (D2b: fitView arithmetic, no hand-placed origins; the phone
   box needs no header-band reserve — the title/panel chrome
   moved to HTML). Every world glyph routes through it; the
   lanes are small px offsets off DERIVED points, pinned by law
   E of rb-frames.test.mjs at the new scale. Layout, never a
   text shrink: every authored unit above is ≥ 38 u.
   One importer: rb-frames-scene.tsx (useNarrowViewport(640)).
   File-size ratchet: the five MStep* compositions live in
   rb-frames-mobile-panels.tsx (re-exported below).
   ============================================================ */

import React from "react";
import { Aura, Lbl } from "../shared";
import type { ReactNode } from "react";
import { fitView, Room, MobileRobotGlyph, type WorldPt } from "./rb-kit";
import {
  ACC, AMBER, CYAN, VIOLET,
  BallGlyph, CamGlyph, RotTriad,
} from "./rb-frames-kit";
import {
  DRIVE_PATH, P_WORLD, ROOM_WALLS, WORLD_BOUNDS,
  type SE2,
} from "./rb-frames-poses";
import type { RbFramesLabels } from "./rb-frames-scene-labels";

/* ---------- the phone stage view (D2b: fitView, no hand placement) ---------- */

/** the phone twin of the kit VIEW — the SAME WORLD_BOUNDS fitted to
 *  the WHOLE 960×540 phone box (no header-band reserve: the chrome
 *  lives in HTML). Law E1 recomputes exactly this. */
export const MVIEW = fitView(WORLD_BOUNDS, 960, 540, 28);

/* law-facing authored text sizes: ≥ 38 u renders ≥ 12 css px at the
   360 scale (≈ 0.325); stage labels and captions both ride 38 u */
export const M_TXT_U = 38;
export const M_CAP_U = 38;

/** the phone twin of arcPathW (rb-frames-kit): that helper is pinned
 *  to the kit's module VIEW, the phone box maps through MVIEW */
export function arcPathM(c: WorldPt, rM: number, a0: number, a1: number): string {
  const p = (a: number) => MVIEW.toScreen({ x: c.x + rM * Math.cos(a), y: c.y + rM * Math.sin(a) });
  const p0 = p(a0);
  const p1 = p(a1);
  const r = (rM * MVIEW.pxPerM).toFixed(2);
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
   Small px offsets off DERIVED points (D2b, never hand-placed absolute
   px), pinned by law E of rb-frames.test.mjs at the 960×540 phone scale
   (both locales, both drive ends): every frame-label + s4 caption bbox
   stays inside the room's inner rect, clear of the rover chassis bbox
   across the swept drive A→B and of both sight lines. Lanes sit on the
   FREE side of each glyph: world inside the room's lower-left corner
   (the drive hugs the south wall — the corner's inner side is the
   free zone), base below the rover's tail, camera below-right of the
   mast head (off the chassis and both sight lines), P up-right of
   the ball. */

export interface ScreenPt {
  x: number;
  y: number;
}

export function mStageLanes(baseS: ScreenPt, camS: ScreenPt, pS: ScreenPt, wS: ScreenPt) {
  /* LABELX fix (the probe's first real measurements, ORDERS 01:42 round):
     at the s4 parked-B pose the old cam lane (+89,-86) put «camera» ON
     the P label (6 u apart) and the camera→P sight line's last metres
     clipped the label's bottom-left corner. The cam lane LIFTS 12 u so
     its rendered box bottom clears the sight line's end at P (the line
     tops out at y 202.2; the box bottom now reaches 200.2), P drops
     BELOW-RIGHT of the ball — a cell both sight lines approach from the
     LEFT, so their end segments never enter it (they end AT P) — and
     the s4 note slides left to keep the up-right band to the camera
     label alone. The world/base lanes and the y letter are untouched. */
  return {
    world: { x: wS.x + 74, y: wS.y - 34 },
    base: { x: baseS.x + 76, y: baseS.y + 60 },
    cam: { x: camS.x + 89, y: camS.y - 110 }, /* phone sweep 2026-12-05: -98 put the AR label's descenders on the ball ring at the s4 pose; 12 u higher clears it */
    p: { x: pS.x + 56, y: pS.y + 44 },
  } as const;
}

/** the s4 frozen-truth note: its RIGHT (reading-start) edge hangs
 *  above-LEFT of the ball — the camera label's lane rides the same
 *  up-right band at y -98, so the note yields the horizontal lane
 *  (its right edge clears the label's left edge by ~34 u in the law's
 *  wider width model); clear of both sight lines (they end AT P, well
 *  below), the pan rail, the north hatches and the rover (law E). */
export function mRotateNote(pS: ScreenPt) {
  /* LABELX: the -68 lane moved to (-85,-64) — the up-right corner is
     the camera label's only ride-safe cell (the sweeping base→P sight
     line owns the mid band, the rot chip the left), and the note is
     the s4-only occupant that can slide left without a hide */
  return { x: pS.x - 85, y: pS.y - 64 } as const;
}

/** the s4 pan readout, up-left of the camera, off the yaw rail */
export function mRotLabel(camS: ScreenPt) {
  return { x: camS.x - 170, y: camS.y - 56 } as const;
}

/* ---------- the phone chrome (one importer line) ---------- */

/** Phone chrome for the rb-frames scene: the stage svg OWNS the
 *  first-view band (rb-frames-phone-fit); the title is sr-only for
 *  a11y and the DWG tag moved into the teaching panel head (FCapHead,
 *  authored in -mobile-panels — the accepted rb-fsm pattern). */
export function MFramesStage({ labels: L, children }: { labels: RbFramesLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}

/* ---------- the persistent phone stage (steps: frames/transform/rotate) ----------
   The desktop stage's twin on MVIEW: room + sight lines + the rb-kit
   rover over its planned drive, the mast mount, the tree's frame
   triads in the shared colour code, the ball that never moves and the
   frame-name labels. The live P readouts are NOT here — on the phone
   they are HTML rows in the teaching panel (the teaching point reads
   at full size, never over the drawing). */

export function MStageFrames({ labels: L, base, cam }: {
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

      {/* the rigid mount: the mast run, base → camera; the camera body
          rides 2.2× so it reads at the phone scale (glyph, not text) */}
      <line x1={baseS.x} y1={baseS.y} x2={camS.x} y2={camS.y} stroke={ACC} strokeWidth={1.5} opacity={0.8} />
      <g transform={`translate(${camS.x} ${camS.y}) scale(2.2) translate(${-camS.x} ${-camS.y})`}>
        <CamGlyph p={camS} th={cam.th} />
      </g>

      {/* the tree's frame triads — the one shared colour code (R5);
          the ball node is the cyan point itself */}
      <RotTriad p={wS} th={0} identity="world" len={36} labelSize={M_TXT_U} />
      {/* LABELX: the world axis letters ride the SCENE at the walls'´
          mid-spans — the kit's corner offsets put a 38 u letter ON the
          floor wall + its inside hatches and ON the left wall's (and
          both grazed the law-E world label). x sits below the floor
          (the hatches point up), y right of the left wall's hatches. */}
      {/* LABELX fix (ORDERS 22:37 REOPENED 1 — a hide is not a fix): the
          x letter rides PAST the x arrowhead (len 36), BELOW the floor
          wall — the hatches point up (into the room) so the under-wall
          band is bare svg, and the DWG tag lives in the panel head
          (FCapHead), never here: the old "no clear cell" claim is
          retired. The y letter keeps its beside-the-left-wall spot.
          BOTH letters are asserted present by the labelx law's
          xLetter probe (rb-frames, every width, both locales). */}
      <g className="svg-lbl" fontSize={M_TXT_U} fill="var(--ink-3)" textAnchor="middle" aria-hidden="true">
        <text x={wS.x + 54} y={wS.y + 34} dominantBaseline="central">x</text>
        <text x={wS.x + 26} y={wS.y - 182} dominantBaseline="central">y</text>
      </g>
      <RotTriad p={baseS} th={base.th} identity="base" len={40} />
      <RotTriad p={camS} th={cam.th} identity="camera" len={22} />

      {/* the one point — it never moves */}
      <Aura x={pS.x} y={pS.y} r={44} color={CYAN} pulse={false} />
      <BallGlyph x={pS.x} y={pS.y} r={14} />

      {/* the frame-name labels, one lane each (40 u — ≥ 12 px rendered) */}
      <Lbl x={lanes.world.x} y={lanes.world.y} size={M_TXT_U} weight={700} fill={AMBER}>{L.nWorld}</Lbl>
      <Lbl x={lanes.base.x} y={lanes.base.y} size={M_TXT_U} weight={700} fill={ACC}>{L.nBase}</Lbl>
      <Lbl x={lanes.cam.x} y={lanes.cam.y} size={M_TXT_U} weight={700} fill={VIOLET}>{L.nCamera}</Lbl>
      <Lbl x={lanes.p.x} y={lanes.p.y} size={M_TXT_U} weight={800} fill={CYAN}>{L.pName}</Lbl>
    </g>
  );
}

export {
  MStepFrames, MStepTransform, MStepTree, MStepRotate, MStepEverywhere,
} from "./rb-frames-mobile-panels";
