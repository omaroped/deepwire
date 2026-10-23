"use client";

/* ============================================================
   RB-KIT specimen (Director §4.5 — the review gate).
   One page that renders the shared kit at a glance:
   A · ArmGlyph at 6 authored poses (one full-dress with
       workspace + arcs + frames, open + closed grippers)
   B · MobileRobotGlyph in a Room with real lidar rays, a FOV
       wedge, a footprint trail and the 1σ ellipse
   C · Room + OccupancyGrid + numbered Landmarks
   D · MobileRobotSide + the unit formatters at work
   Labels are bilingual-lite (dev/review surface). The poses
   come from SPECIMEN_ARM_POSES — the unit-test fixture.
   ============================================================ */

import React from "react";
import {
  ArmGlyph,
  Landmark,
  MobileRobotGlyph,
  MobileRobotSide,
  OccupancyGrid,
  Room,
  SPECIMEN_ARM_POSES,
  fmtAngle,
  fmtLen,
  makeView,
  squareRoomWalls,
  type View,
} from "@/components/animations/robotics/rb-kit";
import { SPECIMEN_TEXTS } from "./rb-kit-specimen-texts";

const armView = (y: number): View => makeView({ x: 110, y }, 140);
const ARM_LINKS: [number, number, number] = [0.5, 0.4, 0.28];

function ArmCell({ index, lang, show }: { index: number; lang: "ar" | "en"; show?: { arcs?: boolean; workspace?: boolean; frames?: boolean } }) {
  const pose = SPECIMEN_ARM_POSES[index];
  return (
    <svg viewBox="0 0 300 250" className="w-full" role="img" aria-label={`arm pose ${index + 1}`}>
      <rect x={0} y={0} width={300} height={250} fill="var(--stage-bg)" />
      <ArmGlyph
        q={pose.q}
        links={pose.links ?? ARM_LINKS}
        gripper={index % 2 === 0 ? "open" : "closed"}
        show={show}
        view={armView(205)}
        lang={lang}
      />
    </svg>
  );
}

export function RbKitSpecimen({ locale }: { locale: "ar" | "en" }) {
  const T = SPECIMEN_TEXTS[locale];
  /* room 3.6 × 1.8 m; robot drives inside */
  const walls = squareRoomWalls(0, 0, 3.6, 1.8);
  const roomView = makeView({ x: 360, y: 290 }, 115);
  /* a small apartment footprint: 10 × 7 cells at 0.3 m */
  const cols = 10;
  const rows = 7;
  const gridCells: Array<0 | 1 | 2> = Array.from({ length: cols * rows }, (_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const wallCol = col === 6 && row >= 3;
    const border = col === 0 || row === 0 || col === cols - 1 || row === rows - 1;
    return border || wallCol ? 2 : row < 2 && col < 4 ? 0 : 1;
  });
  const gridView = makeView({ x: 205, y: 300 }, 100);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8" dir={locale === "ar" ? "rtl" : "ltr"}>
      <header>
        <h1 className="font-serif text-2xl font-bold text-[var(--ink)]">{T.title}</h1>
        <p className="mt-1 text-sm text-[var(--ink-2)]">{T.sub}</p>
      </header>

      {/* A — the arm at 6 poses */}
      <section>
        <h2 className="mb-2 text-sm font-bold text-[var(--ink-2)]">{T.a}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <ArmCell index={0} lang={locale} />
          <ArmCell index={1} lang={locale} />
          <ArmCell index={2} lang={locale} />
          <ArmCell index={3} lang={locale} show={{ arcs: true }} />
          <ArmCell index={4} lang={locale} show={{ workspace: true, frames: true }} />
          <ArmCell index={5} lang={locale} show={{ arcs: true, workspace: true, frames: true }} />
        </div>
      </section>

      {/* B — the robot in a room */}
      <section>
        <h2 className="mb-2 text-sm font-bold text-[var(--ink-2)]">{T.b}</h2>
        <svg viewBox="0 0 710 400" className="w-full" role="img" aria-label="mobile robot in a room">
          <rect x={0} y={0} width={710} height={400} fill="var(--stage-bg)" />
          <Room walls={walls} view={roomView} />
          <Landmark id={1} pos={{ x: -1.35, y: 0.62 }} view={roomView} />
          <Landmark id={2} pos={{ x: 0.1, y: 0.62 }} view={roomView} />
          <Landmark id={3} pos={{ x: 1.5, y: 0.62 }} view={roomView} />
          <MobileRobotGlyph
            pose={{ x: -0.9, y: -0.35, th: 0.35 }}
            view={roomView}
            rays={{ walls, count: 21, fov: 260, range: 1.6 }}
            fov={70}
            trail={[
              { x: -1.55, y: -0.6 },
              { x: -1.2, y: -0.55 },
              { x: -0.9, y: -0.35 },
            ]}
            covariance={{ sxx: 0.028, syy: 0.011, sxy: 0.009 }}
          />
        </svg>
      </section>

      {/* C — the world primitives */}
      <section>
        <h2 className="mb-2 text-sm font-bold text-[var(--ink-2)]">{T.c}</h2>
        <svg viewBox="0 0 560 330" className="w-full" role="img" aria-label="occupancy grid room">
          <rect x={0} y={0} width={560} height={330} fill="var(--stage-bg)" />
          <OccupancyGrid cells={gridCells} cols={cols} rows={rows} res={0.3} origin={{ x: -1.5, y: -1.05 }} view={gridView} />
          <Room walls={squareRoomWalls(0, 0, 3.0, 2.1)} view={gridView} />
          <Landmark id={1} pos={{ x: -1.2, y: 0.8 }} view={gridView} />
          <Landmark id={2} pos={{ x: 1.2, y: 0.8 }} view={gridView} />
          <MobileRobotGlyph pose={{ x: 0.3, y: -0.1, th: 1.2 }} view={gridView} />
        </svg>
      </section>

      {/* D — side view + the formatters */}
      <section>
        <h2 className="mb-2 text-sm font-bold text-[var(--ink-2)]">{T.d}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <svg viewBox="0 0 300 160" className="w-full" role="img" aria-label="robot side view">
            <rect x={0} y={0} width={300} height={160} fill="var(--stage-bg)" />
            <MobileRobotSide view={makeView({ x: 60, y: 120 }, 320)} />
          </svg>
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4 font-mono text-sm leading-7" dir="ltr">
            <div>fmtLen(0.42, &quot;en&quot;) = {fmtLen(0.42, "en")}</div>
            <div>fmtLen(0.42, &quot;ar&quot;) = {fmtLen(0.42, "ar")}</div>
            <div>fmtLen(1.5, &quot;ar&quot;) = {fmtLen(1.5, "ar")}</div>
            <div>fmtAngle(π/2, &quot;en&quot;) = {fmtAngle(Math.PI / 2, "en")}</div>
            <div>fmtAngle(π/2, &quot;ar&quot;) = {fmtAngle(Math.PI / 2, "ar")}</div>
            <div>fmtAngle(-1.05, &quot;ar&quot;) = {fmtAngle(-1.05, "ar")}</div>
          </div>
        </div>
      </section>
    </div>
  );
}
