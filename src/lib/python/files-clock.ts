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
   the wrap. Shared constants come from iteration.ts — one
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

/** path fractions for the cursor's polyline (call → slot-left →
 *  slot-right), `fb` = the slot-left fraction of the path length:
 *  park at the call (0), land at the slot's left (fb), sweep to the
 *  slot's right (1), then retrace home — the FIRST fraction EQUALS
 *  the LAST, so the seam closes by construction (L4) */
export function cursorKeyPoints(fb: number): number[] {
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
