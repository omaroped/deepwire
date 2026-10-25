/* ============================================================
   The Python file-lifecycle standard (D14-py-g) — the pure,
   JSX-free clock of the py-files ambient loop rebuild. The
   loop shows ONE full file lifecycle per cycle (L5), in real
   with-statement semantics: open (the handle is held) →
   write (the line streams into the file and EXISTS) → read
   (the cursor sweeps the line back and the output returns
   it) → close (the with-block exits, the handle releases and
   returns home) → the outro clears the stage so the LAST
   FRAME EQUALS THE FIRST (L4 by construction, not a cut).

   The same schedule math is what tests/ci/py-files-loop
   .test.mjs asserts against: the beats are contiguous and
   ordered like the real lifecycle, the read runs strictly
   after the write lands, close after the read, every caption
   plateau clears the L3 floor, and the outro closes before
   the wrap. The cursor's ride geometry (CURSOR_WAYPOINTS)
   lives here too — the law samples it against every label
   band (text-vs-glyph clearance, ORDERS 2026-10-25 #2).
   Shared constants come from iteration.ts — one
   §6 clock for the whole python module. No stochastic
   source — same inputs → same numbers, everywhere (the
   seeded truth).
   ============================================================ */

import { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS } from "./iteration";

/** L6: the stated period, inside the 20–40 s band (one §6 clock) */
export { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS };

/** snap to the 0.05 s grid — derived windows stay free of float dust,
 *  so the CI law's strict equalities hold bit-for-bit */
const snap = (t: number) => Math.round(t * 20) / 20;

/** the with-block is entered: the handle chip lights up over the file */
export const OPEN_AT = 0.8;

/** f.write fires: the cursor leaves the call and streams to the file */
export const WRITE_AT = 3;

/** the stream's crossing (the f.write call → the line's slot) */
export const TRAVEL_S = 2.8;

/** the line EXISTS in the file — write's effect (cause → effect) */
export const LAND_AT = snap(WRITE_AT + TRAVEL_S);

/** f.read(): the cursor sweeps back along the written line */
export const READ_AT = 10;

/** the read's sweep along the line */
export const SWEEP_S = 4.4;

/** the sweep ends — the whole line has been read back */
export const READ_UNTIL = snap(READ_AT + SWEEP_S);

/** the read RETURNS the line — the output shows it, mid-sweep */
export const RETURN_AT = 11.2;

/** the with-block exits: the handle releases and glides home */
export const CLOSE_AT = 16.6;

/** the handle's return glide — mirrors the iteration standard's
 *  outro glide (one §6 homecoming rhythm across the python loops) */
export const HOME_GLIDE_S = 3.6;

/** the handle is home — the outro anchor: every window closes here */
export const HOME_AT = snap(CLOSE_AT + HOME_GLIDE_S);

/** outro alias: the reset beat opens here (== HOME_AT) */
export const OUTRO_AT = HOME_AT;

/* ---------- the handle cursor's beat sheet ---------- */

/** the cursor's beats: park at f.write → stream → land → sweep →
 *  held → release → home → hold — strictly increasing, [0, DUR] */
export const CURSOR_BEATS: number[] = [
  0, WRITE_AT, LAND_AT, READ_AT, READ_UNTIL, CLOSE_AT, HOME_AT, PY_LOOP_DUR,
];

/* ---------- the handle cursor's ride (geometry — never time) ---------- */

/** One authored vertex of the handle cursor's polyline. */
export interface CursorWaypoint {
  x: number;
  y: number;
}

/**
 * The cursor's ride as authored vertices (D14-py defect fix — ORDERS
 * 2026-10-25 12:45 #2: the old park → slot-left → slot-right ride sent
 * its glyph straight through the with-row's band on the exit diagonal
 * and its slot-leg drove right through the written line in slot 0).
 * The ride is now an orthogonal detour that clears EVERY label band by
 * ≥ 2 u — the CI law samples the whole polyline against every band:
 *   - park at the f.write call (the panel's third row), left of the
 *     row's text (the box runs x [14,34] vs the text's x [39.6,…]);
 *   - dive straight down — the panel's 16 u rows leave no 20 u
 *     corridor between them, so the only band-clean exit leads UNDER
 *     the panel (past the f.read row with an x-margin of 34 u);
 *   - run right below the panel, under the f.read row's band (y-gap 14);
 *   - climb just inside the file card's left edge — right of the
 *     with-line band's end (x-gap 7.2), left of the written line's band;
 *   - step onto the read rail ABOVE the written line — clear of the
 *     card title's band above (y-gap 3) and the line's band below (3);
 *   - the line's left edge → its right edge (the read sweep), then the
 *     homecoming retraces the same polyline — the seam closes (L4).
 */
export const CURSOR_WAYPOINTS: CursorWaypoint[] = [
  { x: 24, y: 114 }, /* PARK — the f.write call */
  { x: 24, y: 168 }, /* under the panel — below the f.read row's band */
  { x: 270, y: 168 }, /* the run's end, just inside the file card's left edge */
  { x: 270, y: 81 }, /* the read rail — above the written line's band */
  { x: 280, y: 81 }, /* SLOT_L — the written line's left edge */
  { x: 460, y: 81 }, /* SLOT_R — the written line's right edge */
];

/** the cursor's animateMotion path — the authored polyline, M → L… */
export function filesCursorPath(): string {
  return CURSOR_WAYPOINTS.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
}

/** cumulative path length at every vertex of the ride */
function cursorCumLengths(): number[] {
  const cum = [0];
  for (let i = 1; i < CURSOR_WAYPOINTS.length; i++) {
    const a = CURSOR_WAYPOINTS[i - 1];
    const b = CURSOR_WAYPOINTS[i];
    cum.push(cum[i - 1] + Math.hypot(b.x - a.x, b.y - a.y));
  }
  return cum;
}

/** path fractions for the cursor's beat sheet: park at the call (0) →
 *  the write streams the line to the slot's left edge (fb) → sweep to
 *  the slot's right edge (1) → retrace home (0) — the FIRST fraction
 *  EQUALS the LAST, so the seam closes by construction (L4). fb is the
 *  SLOT_L vertex's share of the PATH LENGTH (distance-proportional —
 *  exactly what animateMotion's keyPoints address). */
export function cursorKeyPoints(): number[] {
  const cum = cursorCumLengths();
  const total = cum[cum.length - 1];
  const fb = cum[4] / total; /* the SLOT_L vertex (index 4) */
  return [0, 0, fb, fb, 1, 1, 0, 0];
}

/* ---------- the caption windows (L3) ---------- */

export interface FilesWindow {
  id: "handle" | "line" | "output";
  what: string;
  /** the window opens (the 0.2 s edge fade follows) */
  at: number;
  /** the window closes (the 0.2 s edge fade precedes) */
  until: number;
}

/** every windowed caption of the loop, derived from the pure beats —
 *  the component renders ONLY these windows (no ad-hoc times) */
export const FILES_WINDOWS: FilesWindow[] = [
  { id: "handle", what: "the open-handle chip", at: OPEN_AT, until: CLOSE_AT },
  { id: "line", what: "the written line", at: LAND_AT, until: OUTRO_AT },
  { id: "output", what: "the returned line", at: RETURN_AT, until: OUTRO_AT },
];

/** the smallest full-contrast plateau across the caption windows (L3) */
export function minFilesPlateau(): number {
  return Math.min(...FILES_WINDOWS.map((w) => plateauS(w.at, w.until, FADE_S)));
}

/* ---------- the lifecycle as contiguous beats (L5) ---------- */

export interface FilesBeat {
  name: "idle" | "open" | "write" | "hold" | "read" | "held" | "close" | "reset";
  /** the beat opens */
  at: number;
  /** the beat closes (the next one opens at the same instant) */
  until: number;
}

/** the real file lifecycle as contiguous windows covering [0, DUR] */
export function fileBeats(): FilesBeat[] {
  return [
    { name: "idle", at: 0, until: OPEN_AT }, /* the bare stage == the seam frame */
    { name: "open", at: OPEN_AT, until: WRITE_AT }, /* with entered, the handle is held */
    { name: "write", at: WRITE_AT, until: LAND_AT }, /* the line streams into the file */
    { name: "hold", at: LAND_AT, until: READ_AT }, /* the line exists; the handle keeps it */
    { name: "read", at: READ_AT, until: READ_UNTIL }, /* the sweep reads it back (RETURN_AT inside) */
    { name: "held", at: READ_UNTIL, until: CLOSE_AT }, /* read done, still held */
    { name: "close", at: CLOSE_AT, until: OUTRO_AT }, /* with exits, the handle returns home */
    { name: "reset", at: OUTRO_AT, until: PY_LOOP_DUR }, /* the bare stage == the first frame */
  ];
}
