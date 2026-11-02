/* ============================================================
   PY-LISTS/CELL-ORDER — the LIST-CELL law (Director ORDERS 08:08,
   reopened 07:20): every multi-literal list/tuple value cell in the
   py-lists + py-tuples variables tables must read `[` first, in CODE
   order, in BOTH locales — the left-to-right GLYPH order of the cell
   equals the code order.
   ============================================================
   The defect (born RED on tip 38dfd3b3): a vars cell that renders its
   list literal as ONE plain string under Lbl carries direction:rtl
   (textDir — any strong Arabic char flips the cell). The UBA then
   merges the quoted items into ONE RTL run (UAX#9 N1: the quotes and
   commas between two Arabic runs resolve RTL) and the cell prints the
   mirror: fruits = ['هيل', 'قهوة', 'تمر'] for code
   fruits = ["تمر", "قهوة", "هيل"]. A list literal that reads in the
   wrong element order is a false code line on stage.
   The treatment (proven by probe, scripts/dbg-d15-bidi-probe2.mjs):
   the cell is ONE LTR isolate (PyVarsTable's valueNode path —
   direction:ltr + unicode-bidi:isolate on the text element) and every
   quoted literal rides its own CodeTspan island (direction:ltr +
   unicode-bidi:isolate per tspan), so the UBA can never merge the
   items. Bare-string list cells cannot pass this law.
   How: server-render the REAL scene compositions (the py-code-ltr-render
   harness pattern) — py-lists mobile s1/s3/s4 + desktop s1/s3/s4,
   py-tuples mobile s5 + desktop s5, both locales — plus a MUST-FAIL
   control (the exact pre-fix mirror), then measure per-character x
   (getStartPositionOfChar — the render truth, not the source):
     (a) the cell's leftmost visible glyph is the opening bracket;
     (b) the Arabic item clusters' left-edge order == their logical
         (code) order.
   Run: bun tests/ci/py-lists-cell-order.test.mjs
   ============================================================ */
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chromium } from "playwright";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");

/* the real scenes, server-rendered exactly as the site renders them
   (SSR pins the desktop branch of useNarrowViewport; the mobile
   composition imports its scene directly) */
import { PyListsScene } from "../../src/components/animations/python/py-lists-scene";
import { PyListsMobileScene } from "../../src/components/animations/python/py-lists-scene-mobile";
import { PyTuplesScene } from "../../src/components/animations/python/py-tuples-scene";
import { PyTuplesMobileScene } from "../../src/components/animations/python/py-tuples-scene-mobile";
import { PY_LISTS_SCENE_LABELS } from "../../src/components/animations/python/py-lists-labels";
import { PY_TUPLES_SCENE_LABELS } from "../../src/components/animations/python/py-tuples-labels";

/* py-lists steps that ride a MULTI-literal list cell (0-based):
   s1 the composed fruits, s3 the grown/shrunk fruits, s4 the slice part */
const LIST_STEPS = [0, 2, 3];

const sections = [];
let tables = 0;

for (const lang of ["ar", "en"]) {
  const LL = PY_LISTS_SCENE_LABELS[lang];
  const TL = PY_TUPLES_SCENE_LABELS[lang];
  for (const step of LIST_STEPS) {
    for (const [tag, Comp] of [
      [`lists-m-s${step + 1}`, PyListsMobileScene],
      [`lists-d-s${step + 1}`, PyListsScene],
    ]) {
      const html = renderToStaticMarkup(React.createElement(Comp, { step, stepT: 1, labels: LL }));
      tables += (html.match(/data-dw-vars="true"/g) || []).length;
      /* dir matches the page truth: the AR site renders <html dir="rtl">
         — the fixture inherits it so the cells are measured in the same
         directional environment the learner sees (live-probed at 390) */
      sections.push(`<div data-scene="${tag}-${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">${html}</div>`);
    }
  }
  for (const [tag, Comp] of [
    ["tuples-m-s5", PyTuplesMobileScene],
    ["tuples-d-s5", PyTuplesScene],
  ]) {
    const html = renderToStaticMarkup(React.createElement(Comp, { step: 4, stepT: 1, labels: TL }));
    tables += (html.match(/data-dw-vars="true"/g) || []).length;
    sections.push(`<div data-scene="${tag}-${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">${html}</div>`);
  }
}
if (tables < 16) throw new Error(`the SSR carried only ${tables} data-dw-vars tables — the §8 tables are gone`);

/* the MUST-FAIL control: the exact pre-fix rendering — a list value
   rendered as one plain string under the Lbl style (direction:rtl).
   The probe MUST flag it, proving the check sees the mirror a learner
   sees (the in-run red-on-old-behaviour proof). */
const control = `<div data-scene="CONTROL"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 46" width="360" height="46">
  <rect width="360" height="46" fill="#fff"/>
  <g data-dw-vars="true"><rect x="0" y="0" width="360" height="46" fill="#eee"/>
  <text x="16" y="23" font-size="14" text-anchor="start" dominant-baseline="middle" fill="#111">part</text>
  <text x="344" y="23" font-size="16" text-anchor="end" dominant-baseline="middle" fill="#111" style="direction:rtl;unicode-bidi:isolate;white-space:pre">['قهوة', 'هيل']</text></g>
</svg></div>`;

const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;display:flex;flex-wrap:wrap}div{margin:2px}</style>${control}${sections.join("\n")}`;

const dir = mkdtempSync(join(tmpdir(), "dw-cellorder-"));
const file = join(dir, "fixture.html");
writeFileSync(file, html);

/* ---------- the in-page cell-order probe ---------- */
const probe = () => {
  const AR = /[\u0600-\u06FF]/;
  const CTRL = /[\u200E-\u200F\u202A-\u202E\u2066-\u2069]/;
  /* NOTE: no opacity gate — the static SSR fixture carries the
     framer-motion entrance styles (initial opacity 0); this law measures
     bidi GEOMETRY (per-character x), not paint visibility. The real-page
     visibility truth is the census's job (R3 walks the settled page). */
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width < 2 || r.height < 2 ? null : r;
  };
  const cells = [];
  for (const g of document.querySelectorAll('g[data-dw-vars="true"]')) {
    const scene = g.closest("div[data-scene]")?.getAttribute("data-scene") ?? "?";
    const gr = g.getBoundingClientRect();
    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, r: visible(t) }))
      .filter((x) => x.r && x.t.textContent.trim() !== "");
    for (const { t, r } of texts) {
      const cx = r.x + r.width / 2;
      if (cx < gr.x + gr.width / 2) continue; /* names live at the left edge */
      const raw = t.textContent;
      const n = raw.length;
      if (![...raw].some((ch) => AR.test(ch))) continue;
      const x = [];
      for (let i = 0; i < n; i++) {
        try { x.push(Math.min(t.getStartPositionOfChar(i).x, t.getEndPositionOfChar(i).x)); }
        catch { x.push(NaN); }
      }
      const vis = raw.split("").map((ch, i) => ({ ch, x: x[i] }))
        .filter((c) => !Number.isNaN(c.x) && !CTRL.test(c.ch));
      if (vis.length < 4) continue;
      const clusters = [];
      for (let i = 0; i < n; i++) {
        if (AR.test(raw[i]) && !Number.isNaN(x[i])) {
          if (clusters.length && clusters[clusters.length - 1].end === i - 1) clusters[clusters.length - 1].end = i;
          else clusters.push({ start: i, end: i });
        }
      }
      if (clusters.length < 2) continue; /* the law governs LIST cells */
      const lefts = clusters.map((c) => Math.min(...Array.from(
        { length: c.end - c.start + 1 }, (_, k) => x[c.start + k])));
      const order = clusters.map((_, k) => k).sort((a, b) => lefts[a] - lefts[b]);
      const firstGlyph = [...vis].sort((a, b) => a.x - b.x)[0].ch;
      cells.push({
        scene,
        text: raw.slice(0, 44),
        itemOrder: order.join("<"),
        firstGlyph,
        opens: firstGlyph === "[" || firstGlyph === "{",
        inOrder: order.every((v, k) => v === k),
      });
    }
  }
  return cells;
};

const browser = await chromium.launch();
let failures = 0;
const expect = (name, cond, det = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : ` — ${det}`}`);
  if (!cond) failures++;
};
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`file://${file}`, { waitUntil: "load", timeout: 60_000 });
  await page.waitForTimeout(400);
  const cells = await page.evaluate(probe);

  /* the control MUST be flagged — the probe is not vacuous */
  const ctl = cells.find((c) => c.scene === "CONTROL");
  expect("the MUST-FAIL control (the pre-fix plain-string cell) is flagged",
    !!ctl && !(ctl.opens && ctl.inOrder), JSON.stringify(ctl));

  /* every REAL list cell reads [ first, in code order */
  const real = cells.filter((c) => c.scene !== "CONTROL");
  expect(`the fixture yielded real list cells (${real.length} over ${tables} tables)`, real.length >= 10);
  const bad = real.filter((c) => !(c.opens && c.inOrder));
  for (const b of bad.slice(0, 12))
    console.log(`  ✗ ${b.scene}: "${b.text}" items ${b.itemOrder} first ${JSON.stringify(b.firstGlyph)}`);
  expect("every list cell reads [ first, in code order — AR+EN, both compositions",
    real.length > 0 && bad.length === 0, `${bad.length} mirrored cells`);
  await ctx.close();
} finally {
  await browser.close().catch(() => {});
  try { rmSync(dir, { recursive: true, force: true }); } catch { /* best effort */ }
}

console.log(failures === 0
  ? `py-lists cell-order: PASS (${tables} vars tables, every list cell in code order)`
  : `py-lists cell-order: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
