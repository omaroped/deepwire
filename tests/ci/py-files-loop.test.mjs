/*
 * PY-FILES LOOP — the §6 loop laws as a test (D14-py-g).
 *
 *   Run: bun tests/ci/py-files-loop.test.mjs
 *
 * The loop shows ONE real file lifecycle per 24 s cycle. The schedule
 * comes from src/lib/python/files-clock.ts — the SAME pure module the
 * component renders. This test re-derives every number independently
 * and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the beats ARE the real lifecycle: idle → open → write →
 *         hold → read → held → close → reset, contiguous, the read
 *         strictly after the write lands, close after the read;
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after its edge fades;
 *   - L4  the outro closes before the wrap: every window is closed,
 *         the handle is home and the file is empty again — the last
 *         frame equals the first by construction;
 *   - the component file states the period, rides the SAME DUR
 *         (declared-vs-actual, gate A), keeps the SMIL inventory
 *         (3 animate + 1 animateMotion + 0 animateTransform, same
 *         relative order) and invents no motion-map ids (content.yaml
 *         declares none);
 *   - the font law (Director 08:42): every authored label ≥ 16 u and
 *         every 16 u label stays inside its container (estimator
 *         bbox law: ~0.55 u/char latin, ~0.52 u/char arabic);
 *   - the text-vs-cursor clearance law (ORDERS 2026-10-25 12:45 #2):
 *         the handle cursor's box, sampled along its WHOLE ride,
 *         keeps ≥ 2 u of real clearance from EVERY label band in
 *         BOTH languages — the old ride drove the glyph straight
 *         through the written line in slot 0 (vt compares text vs
 *         text and cannot see a glyph crossing a label; this law
 *         can, and it is proven red on the reverted old path).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS,
  OPEN_AT, WRITE_AT, LAND_AT, READ_AT, READ_UNTIL, RETURN_AT, CLOSE_AT, OUTRO_AT,
  FILES_WINDOWS, CURSOR_BEATS, cursorKeyPoints, filesCursorPath, fileBeats, minFilesPlateau,
} from "../../src/lib/python/files-clock.ts";
import { readFileSync } from "node:fs";
import {
  PY_FILES_LOOP_TEXTS, LINES, PY_FILES_LOOP_WITH, PY_FILES_LOOP_WRITE,
  PY_FILES_LOOP_READ, PY_FILES_LOOP_RETURN, PY_FILES_LOOP_FILE,
} from "../../src/components/animations/ambient/python/py-files-loop-texts.ts";

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);

/* ---------- L5: the beats ARE the file lifecycle ---------- */
const beats = fileBeats();
strictEq("the lifecycle has its eight real beats", beats.length, 8);
strictEq(
  "the beats run in the real lifecycle order",
  beats.map((b) => b.name).join(">"),
  "idle>open>write>hold>read>held>close>reset",
);
ok("the sequence opens at t=0 (the bare stage)", beats[0].at === 0);
beats.forEach((b, i) => {
  if (i > 0) {
    ok(
      `beat ${b.name} opens when ${beats[i - 1].name} closes (contiguous)`,
      Math.abs(b.at - beats[i - 1].until) < 1e-9,
    );
  }
});
ok("the sequence closes exactly at the 24 s wrap", Math.abs(beats[beats.length - 1].until - PY_LOOP_DUR) < 1e-9);
ok("open precedes the write (the handle is held first)", OPEN_AT < WRITE_AT);
ok("the read starts strictly AFTER the write lands (cause → effect)", LAND_AT > WRITE_AT && READ_AT > LAND_AT);
ok("the return lands inside the read window (the read returns it)", READ_AT < RETURN_AT && RETURN_AT < READ_UNTIL);
ok("close comes strictly after the read", CLOSE_AT > READ_UNTIL);
ok("the cursor's beat sheet is strictly increasing", CURSOR_BEATS.every((t, i) => i === 0 || t > CURSOR_BEATS[i - 1]));
ok(
  "the cursor's beat sheet spans exactly one clock",
  CURSOR_BEATS[0] === 0 && CURSOR_BEATS[CURSOR_BEATS.length - 1] === PY_LOOP_DUR,
);

/* ---------- L3: full-contrast plateaus ---------- */
for (const w of FILES_WINDOWS) {
  const p = plateauS(w.at, w.until, FADE_S);
  ok(
    `the ${w.id} window (${w.what}) holds ${p.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`,
    p >= PLATEAU_FLOOR_S,
  );
}
ok(
  `the smallest caption plateau ${minFilesPlateau().toFixed(2)} s clears the floor`,
  minFilesPlateau() >= PLATEAU_FLOOR_S,
);
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
ok("the outro closes strictly before the 24 s wrap", OUTRO_AT < PY_LOOP_DUR);
ok("every caption window is closed by the outro", FILES_WINDOWS.every((w) => w.until <= OUTRO_AT + 1e-9));
/* the cursor's authored ride — the law's own literals (the module's
   CURSOR_WAYPOINTS mirrored independently: the module must equal
   this, the component must render the module — a three-way pin).
   park at the f.write call → dive under the panel (the 16 u rows
   leave no 20 u corridor between them) → run right below it → climb
   just inside the file card's left edge → the read rail ABOVE the
   written line → the line's left edge → its right edge. */
const WAYPOINTS = [
  { x: 24, y: 114 },
  { x: 24, y: 168 },
  { x: 270, y: 168 },
  { x: 270, y: 81 },
  { x: 280, y: 81 },
  { x: 460, y: 81 },
];
const expectedCursorPath = WAYPOINTS.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
strictEq(
  "the module's cursor path is the authored polyline (park → under-panel → card edge → read rail → line)",
  filesCursorPath(),
  expectedCursorPath,
);
const cum = [0];
for (let i = 1; i < WAYPOINTS.length; i++) {
  cum.push(cum[i - 1] + Math.hypot(WAYPOINTS[i].x - WAYPOINTS[i - 1].x, WAYPOINTS[i].y - WAYPOINTS[i - 1].y));
}
const fb = cum[4] / cum[cum.length - 1]; /* the SLOT_L vertex's distance share (≈ 0.6880) */
const kp = cursorKeyPoints();
ok("the cursor's keyPoints start and end at the park (L4 seam)", kp[0] === 0 && kp[kp.length - 1] === 0);
ok("the cursor lands at the slot (fb) and sweeps to the slot's end (1)", kp[2] === kp[3] && kp[4] === 1 && kp[5] === 1);
ok(
  `the cursor's landing fraction is the SLOT_L vertex's distance share (${fb.toFixed(4)})`,
  Math.abs(kp[2] - fb) < 1e-12,
);
ok(
  "the handle is home before the wrap — the last frame equals the first",
  CLOSE_AT < OUTRO_AT && OUTRO_AT <= PY_LOOP_DUR,
);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(
  new URL("../../src/components/animations/ambient/python/py-files-loop.tsx", import.meta.url),
  "utf8",
);
ok(
  "the loop file states the 24 s period in its header (L6)",
  /DUR = PY_LOOP_DUR/.test(loopSrc) && /DUR = 24 s/.test(loopSrc),
);
ok(
  "the loop renders the pure module (no ad-hoc schedule)",
  loopSrc.includes("@/lib/python/files-clock") &&
    loopSrc.includes("CURSOR_BEATS") &&
    loopSrc.includes("cursorKeyPoints"),
);
ok(
  "the caption windows are the module's FILES_WINDOWS beats, verbatim",
  loopSrc.includes("holdAnim(OPEN_AT, CLOSE_AT)") &&
    loopSrc.includes("holdAnim(LAND_AT, OUTRO_AT)") &&
    loopSrc.includes("holdAnim(RETURN_AT, OUTRO_AT)"),
);
ok(
  "every SMIL element rides the ONE 24 s clock",
  !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")),
);
strictEq("the SMIL inventory is preserved: 3 <animate>", (loopSrc.match(/<animate[ >]/g) ?? []).length, 3);
strictEq("the SMIL inventory is preserved: 1 <animateMotion>", (loopSrc.match(/<animateMotion/g) ?? []).length, 1);
strictEq(
  "the SMIL inventory is preserved: 0 <animateTransform>",
  (loopSrc.match(/<animateTransform/g) ?? []).length,
  0,
);
ok(
  "the SMIL tag order is preserved (animate → animateMotion → animate → animate)",
  /<animate[ >][\s\S]*<animateMotion[\s\S]*<animate[ >][\s\S]*<animate[ >]/.test(loopSrc),
);
ok(
  "no motion-map ids are invented (content.yaml declares none for py-files)",
  !loopSrc.includes("data-motion-map"),
);
ok(
  "no user-visible literals in the component (labels live in the texts file)",
  !/[\u0600-\u06FF]/.test(loopSrc) && loopSrc.includes("PY_FILES_LOOP_TEXTS[lang"),
);
ok(
  "the cursor's authored geometry rides the module's polyline (no ad-hoc path in the component)",
  /path=\{filesCursorPath\(\)\}/.test(loopSrc) &&
    !/path=\{`/.test(loopSrc) &&
    /keyPoints=\{cursorKps\}/.test(loopSrc) &&
    /x=\{-10\} y=\{-8\} width=\{20\} height=\{16\}/.test(loopSrc),
);

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px wide inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const sizes = [...loopSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`every authored label size ≥ ${MIN_U} u (${sizes.length} labels found)`, sizes.length >= 4 && sizes.every((s) => s >= MIN_U));

/* ---------- the no-overlap law (estimator style, Director 08:42) ----------
   bbox law: ~0.55 u/char latin, ~0.52 u/char arabic at the authored
   size; half-height = u/2. The STRINGS come from the texts module —
   the same source the component renders; the COORDS are the authored
   geometry, regex-pinned below against drift. */
const W = (s, u = 16) =>
  [...s].reduce(
    (w, ch) => w + (ch.codePointAt(0) >= 0x0600 && ch.codePointAt(0) <= 0x06ff ? 0.52 : 0.55),
    0,
  ) * u;
const PANEL = { x: 8, y: 48, w: 252, h: 114 };
const CARD = { x: 268, y: 48, w: 204, h: 146 };
const SLOT = { x: 276, w: 188 };
const OUT = { x: 16, y: 202, w: 448 };
const CHIP_W = 124;
const PANEL_CX = PANEL.x + PANEL.w / 2; /* 134 */
ok(
  "the law's geometry is the component's authored geometry (D14-py-font-2)",
  /const PANEL = \{ x: 8, y: 48, w: 252, h: 114 \};/.test(loopSrc) &&
    /const CARD = \{ x: 268, y: 48, w: 204, h: 146 \};/.test(loopSrc) &&
    /const SLOT = \{ x: 276, w: 188, h: 28, dy: 34 \};/.test(loopSrc) &&
    /const OUT = \{ x: 16, y: 202, w: 448, h: 42 \};/.test(loopSrc) &&
    /<rect x=\{308\} y=\{20\} width=\{124\} height=\{20\}/.test(loopSrc) &&
    /y=\{PANEL\.y \+ 18\}/.test(loopSrc) &&
    /y=\{PANEL\.y \+ 42\}/.test(loopSrc) &&
    /y=\{PANEL\.y \+ 66\}/.test(loopSrc) &&
    /y=\{PANEL\.y \+ 90\}/.test(loopSrc) &&
    /y=\{CARD\.y \+ 14\}/.test(loopSrc) &&
    /x=\{370\} y=\{100\}/.test(loopSrc) &&
    /x=\{240\} y=\{258\}/.test(loopSrc),
);

/* the program panel's rows stay inside the panel — both languages */
const panelRows = [
  ["with", PY_FILES_LOOP_WITH],
  ["write", PY_FILES_LOOP_WRITE],
  ["read", PY_FILES_LOOP_READ],
];
for (const lang of ["ar", "en"]) {
  const T = PY_FILES_LOOP_TEXTS[lang];
  for (const [name, s] of [...panelRows, ["prog", T.prog]]) {
    ok(`panel row "${name}" (${lang}) fits the panel (w ${W(s).toFixed(0)} ≤ ${PANEL.w - 12})`, W(s) <= PANEL.w - 12);
  }
  ok(`the handle chip label (${lang}) fits its chip (w ${W(T.handle).toFixed(0)} ≤ ${CHIP_W - 12})`, W(T.handle) <= CHIP_W - 12);
  ok(
    `the out caption (${lang}) clears the returned value (gap ${(300 - W(PY_FILES_LOOP_RETURN) / 2 - (90 + W(T.out) / 2)).toFixed(0)} u)`,
    300 - W(PY_FILES_LOOP_RETURN) / 2 - (90 + W(T.out) / 2) >= 8,
  );
  ok(`the story caption (${lang}) fits the stage (w ${W(T.story).toFixed(0)} ≤ 468)`, W(T.story) <= 480 - 12);
}
ok(`the file title fits the card (w ${W(PY_FILES_LOOP_FILE).toFixed(0)} ≤ ${CARD.w - 12})`, W(PY_FILES_LOOP_FILE) <= CARD.w - 12);
ok(`the written line fits its slot (w ${W(LINES[0]).toFixed(0)} ≤ ${SLOT.w - 12})`, W(LINES[0]) <= SLOT.w - 12);
ok(
  `the returned value stays inside the output box (right edge ${(300 + W(PY_FILES_LOOP_RETURN) / 2).toFixed(0)} ≤ ${OUT.x + OUT.w - 6})`,
  300 + W(PY_FILES_LOOP_RETURN) / 2 <= OUT.x + OUT.w - 6,
);
/* the cursor's box, captured from the component (the rendered truth):
   an animated glyph is a box of half-extents (w/2, h/2) around the
   ride's centre — captured, not assumed, so a reverted scene fails
   the clearance law on its OWN geometry */
const RECT = /x=\{-(\d+)\} y=\{-(\d+)\} width=\{(\d+)\} height=\{(\d+)\}/.exec(loopSrc);
const CURSOR_HW = RECT ? Number(RECT[3]) / 2 : NaN; /* box half-width */
const CURSOR_HH = RECT ? Number(RECT[4]) / 2 : NaN; /* box half-height */
ok(
  `the parked cursor clears the f.write text (gap ${(PANEL_CX - W(PY_FILES_LOOP_WRITE) / 2 - (24 + CURSOR_HW)).toFixed(1)} u)`,
  PANEL_CX - W(PY_FILES_LOOP_WRITE) / 2 - (24 + CURSOR_HW) >= 4,
);
ok(
  "the story caption sits below the output box",
  258 - 8 >= OUT.y + 42 + 4,
);

/* the panel's four rows clear one another vertically (24 u pitch = 16 u box + 8 u gap) */
const ROWS = [18, 42, 66, 90];
for (let i = 1; i < ROWS.length; i++) {
  ok(`panel rows ${i - 1}→${i} clear vertically (gap ${ROWS[i] - ROWS[i - 1] - 16} u)`, ROWS[i] - ROWS[i - 1] >= 16 + 8);
}

/* ---------- the text-vs-cursor clearance law (ORDERS 2026-10-25 12:45 #2) ----------
   The Director rejected the old ride: the handle glyph drove straight
   through the written line in slot 0. vt only compares text-vs-text —
   it cannot see a glyph crossing a label — so the law does it here.
   The cursor's box (captured above) is sampled along the FULL ride —
   ≥ 120 steps per leg, corners included — and must keep ≥ 2 u of real
   clearance from EVERY label band, in BOTH languages. Bands are the
   sibling estimator's conservative bands: width = Σ per-char
   0.55 u (latin) / 0.52 u (arabic) × size, half-height = size/2,
   centred on the authored label y (ALbl renders dominant-baseline:
   middle). The band positions are CAPTURED from the component source,
   and the ride is the module's rendered path — a reverted scene fails
   HERE, not just in the mirror pins. */
const CAP = (re) => loopSrc.match(re)?.[1];
const PANEL_ROW_DY = [...loopSrc.matchAll(/y=\{PANEL\.y \+ (\d+)\}/g)].map((m) => Number(m[1]));
const CARD_TITLE_DY = Number(CAP(/<ALbl x=\{CARD\.x \+ CARD\.w \/ 2\} y=\{CARD\.y \+ (\d+)\}/));
const LINE_Y = Number(CAP(/<ALbl x=\{370\} y=\{(\d+)\} size=\{16\} fill="var\(--ink-2\)">/));
const OUT_DY = Number(CAP(/y=\{OUT\.y \+ (\d+)\}/));
const STORY_Y = Number(CAP(/<ALbl x=\{240\} y=\{(\d+)\}/));
const CHIP_Y = 30; /* regex-pinned above: <ALbl x={370} y={30} … fill={VIOLET}> */
ok(
  "the captured ride inputs are all finite (component capture: rows, title dy, line y, out dy, story y, box)",
  PANEL_ROW_DY.length === 4 &&
    [CARD_TITLE_DY, LINE_Y, OUT_DY, STORY_Y, CURSOR_HW, CURSOR_HH].every(Number.isFinite),
);
const HH = 8; /* a 16 u label's band half-height — the estimator's size/2 */
const band = (name, cx, cy, s) => ({
  name,
  x0: cx - W(s) / 2,
  x1: cx + W(s) / 2,
  y0: cy - HH,
  y1: cy + HH,
});
const bands = [];
for (const lang of ["ar", "en"]) {
  const T = PY_FILES_LOOP_TEXTS[lang];
  bands.push(band(`panel title (${lang})`, PANEL_CX, PANEL.y + PANEL_ROW_DY[0], T.prog));
  bands.push(band(`with row (${lang})`, PANEL_CX, PANEL.y + PANEL_ROW_DY[1], PY_FILES_LOOP_WITH));
  bands.push(band(`write row (${lang})`, PANEL_CX, PANEL.y + PANEL_ROW_DY[2], PY_FILES_LOOP_WRITE));
  bands.push(band(`read row (${lang})`, PANEL_CX, PANEL.y + PANEL_ROW_DY[3], PY_FILES_LOOP_READ));
  bands.push(band(`card title (${lang})`, CARD.x + CARD.w / 2, CARD.y + CARD_TITLE_DY, PY_FILES_LOOP_FILE));
  bands.push(band(`written line (${lang})`, 370, LINE_Y, LINES[0]));
  bands.push(band(`out label (${lang})`, 90, OUT.y + OUT_DY, T.out));
  bands.push(band(`returned value (${lang})`, 300, OUT.y + OUT_DY, PY_FILES_LOOP_RETURN));
  bands.push(band(`handle chip (${lang})`, 370, CHIP_Y, T.handle));
  bands.push(band(`story (${lang})`, 240, STORY_Y, T.story));
}
strictEq("the clearance law's band census (10 labels × 2 languages)", bands.length, 20);
/* the ride, parsed from the module — the SAME string the component renders */
const ridePts = [...filesCursorPath().matchAll(/([ML]) (-?\d+) (-?\d+)/g)].map((m) => ({
  x: Number(m[2]),
  y: Number(m[3]),
}));
ok(
  "the ride parses to the authored vertices (M first, then 5 L legs)",
  ridePts.length === 6 && filesCursorPath().startsWith("M "),
);
const STEPS = 120; /* samples per leg — corners included (i = 0..STEPS) */
const CLEAR_U = 2;
let worst = { gap: Infinity, name: "", at: "" };
for (const b of bands) {
  for (let s = 0; s + 1 < ridePts.length; s++) {
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS;
      const cx = ridePts[s].x + (ridePts[s + 1].x - ridePts[s].x) * t;
      const cy = ridePts[s].y + (ridePts[s + 1].y - ridePts[s].y) * t;
      const dx = Math.max(b.x0 - (cx + CURSOR_HW), cx - CURSOR_HW - b.x1, 0);
      const dy = Math.max(b.y0 - (cy + CURSOR_HH), cy - CURSOR_HH - b.y1, 0);
      const gap = Math.hypot(dx, dy);
      if (gap < worst.gap) worst = { gap, name: b.name, at: `(${cx.toFixed(1)},${cy.toFixed(1)})` };
    }
  }
}
const samples = bands.length * (ridePts.length - 1) * (STEPS + 1);
ok(
  `the cursor's box clears every label band by ≥ ${CLEAR_U} u along the whole ride (${samples} box×band samples; worst ${worst.gap.toFixed(1)} u at ${worst.at} vs ${worst.name})`,
  worst.gap >= CLEAR_U,
);

/* ---------- the pinned schedule the evidence strip shoots at ---------- */
strictEq("the handle lights up at 0.8 s", OPEN_AT, 0.8);
strictEq("the write fires at 3 s", WRITE_AT, 3);
strictEq("the line lands at 5.8 s", LAND_AT, 5.8);
strictEq("the read sweep starts at 10 s", READ_AT, 10);
strictEq("the read returns the line at 11.2 s", RETURN_AT, 11.2);
strictEq("the sweep ends at 14.4 s", READ_UNTIL, 14.4);
strictEq("the with-block exits at 16.6 s", CLOSE_AT, 16.6);
strictEq("the handle is home at 20.2 s (the outro)", OUTRO_AT, 20.2);

const f = failures();
if (f) {
  console.error(`✗ py-files-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-files-loop: all §6 loop laws green");
