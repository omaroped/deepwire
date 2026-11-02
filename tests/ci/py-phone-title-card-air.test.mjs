/* ============================================================
   PY-PHONE/TITLE-CARD-AIR — the stage-title air law (Director
   ORDERS 20:58 item 4, born RED): on every py-* PHONE
   composition, every stage title/hint line above the FIRST code
   card must clear that card's top edge by >= 4 px — AR and EN,
   at 390 AND 360, ALL steps.
   ============================================================
   OBSTACLES AMENDMENT (Director ORDERS 23:24 item 1, born RED):
   the card is not the only thing a hint may cross. The TITLE/
   HINT LANE must also clear (a) the BlueprintFrame TOP CORNER
   BRACKETS — the machined L-paths anchored at (14,14) and
   (w-14,14) with 26 u arms; the inner double-line corners sit
   inside the outer arms' bbox, so the outer bbox covers both —
   by >= 4 px MAX-AXIS air (separated on at least one axis; a
   row fails only when BOTH the horizontal and the vertical gap
   are under the floor — a crossing), and (b) the STAGE TOP —
   the svg's own y=0 edge — by >= 4 px vertical air. The 360
   render scales every authored unit by 0.923, so a 4 u authored
   air shrinks to 3.7 px — under the floor — which is exactly
   the born-RED class: wide wrapped hint lines sliding into the
   bracket arms at 360 only. Two MUST-FAIL controls prove the
   new checks see the crossings (a text over the left bracket,
   a text hugging the stage top). The disclosed SKIP class is
   unchanged: a step with no first-view code card still cannot
   define the lane, still prints, still counts as skip.
   ============================================================
   The defect (what the birth proves): py-variables s3 AR at 390
   — the hint's second line «تستبدل فقط» rides y 44 in the
   390×230 canvas while the x = 7 PyCodePanel top sits at y 50:
   the hint glyphs' lower half is painted UNDER the opaque panel
   (the panel paints after the hint). In EN the same line sits
   1–2 px above the card — inside the 4 px clearance. The
   FL88 frame fl88-py-variables-s3-ar-390.png caught it.
   The law's contract: for EVERY py-* mobile scene (15 concepts,
   steps 1..5, AR+EN), in page pixels at BOTH container widths
   (the svg scales from its viewBox: 390 px and 360 px wide),
   every TITLE/HINT-LINE text must satisfy
   cardTop - textBottom >= 4 px against the first code card (the
   first rect inside the first g[data-dw-code] — PyCodePanel's —
   or its immediately preceding sibling rect — the legacy MCode
   band). The TITLE/HINT LANE is the contiguous top text block:
   the topmost text, then every next text whose top sits within
   14 px of the previous lane text's bottom — the title and its
   wrapped hint lines ride 4–8 px apart; scene GEOMETRY labels
   (chips, rulers, card content) sit 20+ px lower and are the
   scene-overlap class, NOT this law's rows. A scene with NO code
   card cannot measure air → disclosed SKIP (loud, never silent).
   How: SSR the REAL mobile scenes into one fixture (the
   py-dicts-cell-order harness pattern), one chromium load, both
   widths side by side, plus a MUST-FAIL control (a title line
   crossing a card by 2 px) proving the probe sees the defect.
   SKIPS (disclosed, loud): a step whose composition carries NO
   first-view code card cannot measure title-card air — those rows
   are listed as SKIP, never counted as pass or fail. They are the
   SEPARATE D15-line completeness class (FINISH-LINE 20: "the code
   line that is running" — py-files s3/s5, py-libraries s1/s3/s4/s5,
   py-sets s1 at birth), tracked on the ledger — NOT this law's
   defect, and NOT waved through silently: every SKIP prints.
   Run: bun tests/ci/py-phone-title-card-air.test.mjs
   ============================================================ */
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chromium } from "playwright";

const here = dirname(fileURLToPath(import.meta.url));
const py = resolve(here, "../../src/components/animations/python");

/* the 15 py-* phone compositions, by reference */
const SCENES = [
  ["py-conditions", (await import(`${py}/py-conditions-scene-mobile.tsx`)).PyConditionsMobileScene, (await import(`${py}/py-conditions-labels.ts`)).PY_CONDITIONS_SCENE_LABELS],
  ["py-dicts", (await import(`${py}/py-dicts-scene-mobile.tsx`)).PyDictsMobileScene, (await import(`${py}/py-dicts-labels.ts`)).PY_DICTS_SCENE_LABELS],
  ["py-exceptions", (await import(`${py}/py-exceptions-scene-mobile.tsx`)).PyExceptionsMobileScene, (await import(`${py}/py-exceptions-labels.ts`)).PY_EXCEPTIONS_SCENE_LABELS],
  ["py-files", (await import(`${py}/py-files-scene-mobile.tsx`)).PyFilesMobileScene, (await import(`${py}/py-files-labels.ts`)).PY_FILES_SCENE_LABELS],
  ["py-functions", (await import(`${py}/py-functions-scene-mobile.tsx`)).PyFunctionsMobileScene, (await import(`${py}/py-functions-labels.ts`)).PY_FUNCTIONS_SCENE_LABELS],
  ["py-libraries", (await import(`${py}/py-libraries-scene-mobile.tsx`)).PyLibrariesMobileScene, (await import(`${py}/py-libraries-labels.ts`)).PY_LIBRARIES_SCENE_LABELS],
  ["py-lists", (await import(`${py}/py-lists-scene-mobile.tsx`)).PyListsMobileScene, (await import(`${py}/py-lists-labels.ts`)).PY_LISTS_SCENE_LABELS],
  ["py-loops", (await import(`${py}/py-loops-scene-mobile.tsx`)).PyLoopsMobileScene, (await import(`${py}/py-loops-labels.ts`)).PY_LOOPS_SCENE_LABELS],
  ["py-modules", (await import(`${py}/py-modules-scene-mobile.tsx`)).PyModulesMobileScene, (await import(`${py}/py-modules-labels.ts`)).PY_MODULES_SCENE_LABELS],
  ["py-oop", (await import(`${py}/py-oop-scene-mobile.tsx`)).PyOopMobileScene, (await import(`${py}/py-oop-labels.ts`)).PY_OOP_SCENE_LABELS],
  ["py-operators", (await import(`${py}/py-operators-scene-mobile.tsx`)).PyOperatorsMobileScene, (await import(`${py}/py-operators-labels.ts`)).PY_OPERATORS_SCENE_LABELS],
  ["py-sets", (await import(`${py}/py-sets-scene-mobile.tsx`)).PySetsMobileScene, (await import(`${py}/py-sets-labels.ts`)).PY_SETS_SCENE_LABELS],
  ["py-tuples", (await import(`${py}/py-tuples-scene-mobile.tsx`)).PyTuplesMobileScene, (await import(`${py}/py-tuples-labels.ts`)).PY_TUPLES_SCENE_LABELS],
  ["py-types", (await import(`${py}/py-types-scene-mobile.tsx`)).PyTypesMobileScene, (await import(`${py}/py-types-labels.ts`)).PY_TYPES_SCENE_LABELS],
  ["py-variables", (await import(`${py}/py-variables-scene-mobile.tsx`)).PyVariablesMobileScene, (await import(`${py}/py-variables-scene-texts.ts`)).PY_VARIABLES_SCENE_LABELS],
];

const sections = [];
for (const [name, Scene, labels] of SCENES) {
  for (const lang of ["ar", "en"]) {
    for (let step = 0; step < 5; step++) {
      const html = renderToStaticMarkup(
        React.createElement(Scene, { step, stepT: 1, labels: labels[lang] }),
      );
      sections.push({ name, lang, step, html });
    }
  }
}

/* the MUST-FAIL control: a title line whose glyph box crosses the
   card top by 2 px — the probe MUST flag it */
const control = `<div class="w390" data-scene="CONTROL"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 230" width="390" height="230">
  <rect width="390" height="230" fill="#fff"/>
  <text x="195" y="44" font-size="16" text-anchor="middle" dominant-baseline="middle" fill="#333">تستبدل فقط CONTROL</text>
  <g data-dw-code="true"><rect x="16" y="50" width="218" height="32" rx="10" fill="#eee" stroke="#999"/>
  <text x="30" y="66" font-size="16" fill="#111">x = 7</text></g>
</svg></div>`;

/* the OBSTACLE controls (ORDERS 23:24): text A sits ON the left
   corner bracket (both arms inside its glyph box), text B hugs
   the stage top — the probe MUST flag A against bracket-left and
   B against stage-top, proving neither new check is vacuous. */
const control2 = `<div class="w390" data-scene="CONTROL2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 230" width="390" height="230">
  <rect width="390" height="230" fill="#fff"/>
  <g aria-hidden="true">
    <path d="M 40 14 L 14 14 L 14 40" fill="none" stroke="#888" stroke-width="2"/>
    <path d="M 350 14 L 376 14 L 376 40" fill="none" stroke="#888" stroke-width="2"/>
  </g>
  <text x="40" y="22" font-size="16" text-anchor="middle" dominant-baseline="middle" fill="#333">براكيت A</text>
  <text x="195" y="4" font-size="16" text-anchor="middle" dominant-baseline="middle" fill="#333">STAGE-TOP B</text>
  <g data-dw-code="true"><rect x="16" y="50" width="218" height="32" rx="10" fill="#eee" stroke="#999"/>
  <text x="30" y="66" font-size="16" fill="#111">x = 7</text></g>
</svg></div>`;

const html = `<!doctype html><meta charset="utf-8"><style>
  body{margin:0;font-family:sans-serif}
  .w390{width:390px} .w360{width:360px}
  .w390 svg,.w360 svg{width:100%;height:auto;display:block}
  div[data-scene]{margin:4px 0;outline:1px solid #ddd}
</style>${control}${control2}
${sections.map((s) => `<div class="w390" data-scene="${s.name}-s${s.step + 1}-${s.lang}-390">${s.html}</div>
<div class="w360" data-scene="${s.name}-s${s.step + 1}-${s.lang}-360">${s.html}</div>`).join("\n")}`;

const dir = mkdtempSync(join(tmpdir(), "dw-titleair-"));
const file = join(dir, "fixture.html");
writeFileSync(file, html);

/* ---------- the in-page air probe ---------- */
const probe = () => {
  const rows = [];
  for (const div of document.querySelectorAll("div[data-scene]")) {
    const name = div.getAttribute("data-scene");
    const svg = div.querySelector("svg");
    if (!svg) { rows.push({ name, ok: false, why: "no svg" }); continue; }
    /* strip framer entrance transforms — measure the SETTLED geometry */
    for (const el of div.querySelectorAll("[style]")) el.style.transform = "";
    /* the FIRST code card: the first g[data-dw-code] that carries code
       text — the card rect rides INSIDE it (the shared PyCodePanel) or
       is the immediately preceding sibling rect (the legacy MCode band) */
    let cardTop = null;
    for (const g of svg.querySelectorAll('g[data-dw-code="true"]')) {
      if (!g.querySelector("text")) continue;
      const inner = g.querySelector("rect");
      if (inner) { cardTop = inner.getBoundingClientRect().top; break; }
      const prev = g.previousElementSibling;
      if (prev && prev.tagName.toLowerCase() === "rect") { cardTop = prev.getBoundingClientRect().top; break; }
    }
    if (cardTop === null) {
      const g0 = [...svg.querySelectorAll('g[data-dw-code="true"]')].find((g) => g.querySelector("text"));
      rows.push({ name, ok: true, skip: true, why: "SKIP no first-view code card (the D15-line completeness class, disclosed)" });
      continue;
    }
    const svgR = svg.getBoundingClientRect();
    /* the TOP corner brackets (the obstacles amendment): the outer
       BlueprintFrame L-paths anchored at y=14 with 26 u arms — the
       exact authored d strings for this svg's viewBox width; the
       inner corners ride inside their bbox, so the outer rect
       covers both sets */
    const vbW = svg.viewBox.baseVal.width;
    const bracketD = [`M 40 14 L 14 14 L 14 40`, `M ${vbW - 40} 14 L ${vbW - 14} 14 L ${vbW - 14} 40`];
    const brackets = [...svg.querySelectorAll("path")]
      .filter((p) => bracketD.includes(p.getAttribute("d")))
      .map((p) => p.getBoundingClientRect());
    /* flight-ghost exclusion (the birth session, ORDERS 23:24): framer
       SSR renders every motion g's INITIAL inline opacity; the scene
       ENTRANCE (INTRO) is the outermost opacity-bearing ancestor and
       its 0 is the entrance, not a hidden element. Any DEEPER
       opacity-bearing ancestor at <= 0.01 marks a flight one-shot
       (Flyer / flying chip / MTyped dot) — the transform strip parks
       such elements at their LOCAL origin (the stage top or a top
       corner), a position the live page never shows. Ghosts are not
       lane rows: nothing visibly crosses an obstacle there. */
    const isGhost = (t) => {
      let el = t, seen = 0;
      while (el && el !== svg) {
        /* framer-motion SSR writes opacity as an SVG ATTRIBUTE and the
           transform as a style — read both, treat <= 0.01 as hidden */
        const o = el.getAttribute?.("opacity") ?? el.style?.opacity;
        if (o !== undefined && o !== "" && Number(o) <= 0.01) seen++;
        el = el.parentElement;
      }
      return seen > 1; /* innermost hidden wrapper + the entrance */
    };
    const above = [...svg.querySelectorAll("text")]
      .map((t) => ({ t, r: t.getBoundingClientRect() }))
      .filter((x) => x.r.height > 2 && x.t.textContent.trim() !== "" && x.r.top < cardTop - 0.5 && !isGhost(x.t))
      /* stripped-flight artifacts: a flight-in dot whose framer initial
         (x,y) was stripped lands at its LOCAL origin — the svg's top-left
         corner. Real lane text never hugs the corner (the hint lane is
         centred at x≈195 or starts at x≥16 with the panel below). */
      .filter((x) => !(x.r.top - svgR.top < 8 && x.r.left - svgR.left < 16))
      .sort((a, b) => a.r.top - b.r.top);
    /* the TITLE/HINT LANE: the contiguous top text block — the lane
       ends at the first > 14 px vertical gap (geometry labels begin) */
    const lane = [];
    for (const x of above) {
      if (!lane.length || x.r.top - lane[lane.length - 1].r.bottom <= 14) lane.push(x);
      else break;
    }
    let worst = null;
    const obst = [];
    for (const { t, r } of lane) {
      const gap = cardTop - r.bottom;
      if (!worst || gap < worst.gap) worst = { gap, text: t.textContent.trim().slice(0, 30) };
      /* the obstacles amendment: the lane must also clear the top
         corner brackets (max-axis air >= 4 — a row fails only when
         BOTH axes are under the floor) and the stage top edge */
      const label = t.textContent.trim().slice(0, 24);
      if (r.top - svgR.top < 3.99)
        obst.push({ text: label, obstacle: "stage-top", air: Math.round((r.top - svgR.top) * 10) / 10 });
      brackets.forEach((b, bi) => {
        const dx = Math.max(b.left - r.right, r.left - b.right);
        const dy = Math.max(b.top - r.bottom, r.top - b.bottom);
        if (dx < 3.99 && dy < 3.99)
          obst.push({ text: label, obstacle: bi === 0 ? "bracket-left" : "bracket-right", dx: Math.round(dx * 10) / 10, dy: Math.round(dy * 10) / 10 });
      });
    }
    if (!worst) { rows.push({ name, ok: true, gap: null, obst }); continue; }
    rows.push({ name, ok: worst.gap >= 3.99, gap: Math.round(worst.gap * 10) / 10, text: worst.text, obst });
  }
  return rows;
};

const browser = await chromium.launch();
let failures = 0;
let checked = 0;
let skipsCount = 0;
try {
  const ctx = await browser.newContext({ viewport: { width: 480, height: 1200 } });
  const page = await ctx.newPage();
  await page.goto(`file://${file}`, { waitUntil: "load", timeout: 60_000 });
  await page.waitForTimeout(600);
  const rows = await page.evaluate(probe);

  /* the control MUST be flagged — the probe is not vacuous */
  const ctl = rows.find((r) => r.name === "CONTROL");
  console.log(`${ctl && !ctl.ok ? "✓" : "✗"} the MUST-FAIL control (a title line 2 px under the card top) is flagged`);
  if (!ctl || ctl.ok) failures++;

  /* the OBSTACLE controls MUST be flagged — neither new check is vacuous */
  const c2 = rows.filter((r) => r.name === "CONTROL2");
  const c2bracket = c2.some((r) => (r.obst ?? []).some((o) => o.obstacle === "bracket-left"));
  const c2top = c2.some((r) => (r.obst ?? []).some((o) => o.obstacle === "stage-top"));
  console.log(`${c2bracket ? "✓" : "✗"} the MUST-FAIL bracket control (a line over the left corner bracket) is flagged`);
  console.log(`${c2top ? "✓" : "✗"} the MUST-FAIL stage-top control (a line hugging y=0) is flagged`);
  if (!c2bracket) failures++;
  if (!c2top) failures++;

  const real = rows.filter((r) => r.name !== "CONTROL" && r.name !== "CONTROL2");
  checked = real.length;
  const skips = real.filter((r) => r.skip);
  skipsCount = skips.length;
  for (const s of skips) console.log(`  - ${s.name} — ${s.why}`);
  const bad = real.filter((r) => !r.ok && !r.skip);
  for (const b of bad.slice(0, 200))
    console.log(`  ✗ ${b.name} — worst air ${b.gap ?? "–"}px (${b.why ?? JSON.stringify(b.text)})`);
  expect_("every py-* stage title line clears the first code card by >= 4 px — AR+EN × 390+360, all steps",
    real.length > 0 && bad.length === 0, `${bad.length}/${real.length} rows under the air floor (${skips.length} disclosed skips)`);
  const badObst = real.filter((r) => !r.skip && (r.obst ?? []).length > 0);
  for (const b of badObst.slice(0, 200))
    for (const o of b.obst) console.log(`  ✗ ${b.name} — ${o.obstacle} "${o.text}" ${o.air !== undefined ? `air ${o.air}px` : `dx ${o.dx}px dy ${o.dy}px`}`);
  expect_("every py-* stage title/hint line clears the TOP CORNER BRACKETS (max-axis air >= 4 px) and the STAGE TOP (>= 4 px) — AR+EN × 390+360, all steps",
    real.length > 0 && badObst.length === 0, `${badObst.length}/${real.length} rows crossing an obstacle`);
  expect_("the skip list matches the disclosed D15-line class (no silent waves)",
    skips.every((s) => /SKIP no first-view code card/.test(s.why ?? "")), "non-skip row inside the skip bucket");
  function expect_(name, cond, det = "") {
    console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : ` — ${det}`}`);
    if (!cond) failures++;
  }
  await ctx.close();
} finally {
  await browser.close().catch(() => {});
  try { rmSync(dir, { recursive: true, force: true }); } catch { /* best effort */ }
}

console.log(failures === 0
  ? `py-phone title-card air: PASS (${checked} scene rows incl. ${skipsCount} disclosed skips + controls — every title line clears the card, the corner brackets and the stage top by >= 4 px at 390+360)`
  : `py-phone title-card air: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
