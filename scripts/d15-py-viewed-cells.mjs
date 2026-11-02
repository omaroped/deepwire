/* D15-py VIEWED (ORDERS 09:58) — the literal record of what the vars
   cells DRAW. Server-renders the REAL scene compositions (the same
   fixtures the cell-order law uses: py-lists m+d s1/s3/s4, py-tuples
   m+d s5, AR+EN) and, per list cell, rebuilds the VISUAL string by
   sorting each character on its measured x (getStartPositionOfChar —
   the render truth), then quotes it «…» in reading order. This is the
   Director's ask: a VIEWED that quotes each cell AS DRAWN, so a
   reviewer can compare the drawn glyphs against the code order without
   opening a browser.
   Output: docs/evidence/D/D15/census/viewed-cells-as-drawn.md
   Run: bun scripts/d15-py-viewed-cells.mjs
   ============================================================ */
import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chromium } from "playwright";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");

import { PyListsScene } from "../src/components/animations/python/py-lists-scene";
import { PyListsMobileScene } from "../src/components/animations/python/py-lists-scene-mobile";
import { PyTuplesScene } from "../src/components/animations/python/py-tuples-scene";
import { PyTuplesMobileScene } from "../src/components/animations/python/py-tuples-scene-mobile";
import { PyDictsScene } from "../src/components/animations/python/py-dicts-scene";
import { PyDictsMobileScene } from "../src/components/animations/python/py-dicts-scene-mobile";
import { PY_LISTS_SCENE_LABELS } from "../src/components/animations/python/py-lists-labels";
import { PY_TUPLES_SCENE_LABELS } from "../src/components/animations/python/py-tuples-labels";
import { PY_DICTS_SCENE_LABELS } from "../src/components/animations/python/py-dicts-labels";

const LIST_STEPS = [0, 2, 3]; /* s1 composed fruits, s3 grown/shrunk, s4 the slice part */

const sections = [];
for (const lang of ["ar", "en"]) {
  const LL = PY_LISTS_SCENE_LABELS[lang];
  const TL = PY_TUPLES_SCENE_LABELS[lang];
  for (const step of LIST_STEPS) {
    for (const [tag, Comp] of [
      [`lists-m-s${step + 1}`, PyListsMobileScene],
      [`lists-d-s${step + 1}`, PyListsScene],
    ]) {
      const html = renderToStaticMarkup(React.createElement(Comp, { step, stepT: 1, labels: LL }));
      sections.push(`<div data-scene="${tag}-${lang}">${html}</div>`);
    }
  }
  for (const [tag, Comp] of [
    ["tuples-m-s5", PyTuplesMobileScene],
    ["tuples-d-s5", PyTuplesScene],
  ]) {
    const html = renderToStaticMarkup(React.createElement(Comp, { step: 4, stepT: 1, labels: TL }));
    sections.push(`<div data-scene="${tag}-${lang}">${html}</div>`);
  }
  /* py-dicts: desktop s1 (the composed user pair) + s4 (the grown user
     table) carry the dict value cells; mobile renders code lines only */
  const DL = PY_DICTS_SCENE_LABELS[lang];
  for (const step of [0, 3]) {
    const html = renderToStaticMarkup(React.createElement(PyDictsScene, { step, stepT: 1, labels: DL }));
    sections.push(`<div data-scene="dicts-d-s${step + 1}-${lang}">${html}</div>`);
  }
}

const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;display:flex;flex-wrap:wrap}div{margin:2px}</style>${sections.join("\n")}`;

/* per cell: the DRAWN string in READING order — every Arabic run rides
   as ONE token keyed by its cluster's left edge (the run's chars stay in
   logical order, so the quote is READABLE — an Arabic word is read
   right-to-left inside its own block), every other char is its own
   token keyed by its x. Bidi control marks are dropped (no glyphs).
   This mirrors how the law measures item clusters. Logical text is
   kept for the diff against the drawn order. */
const probe = () => {
  const AR = /[\u0600-\u06FF]/;
  const CTRL = /[\u200E-\u200F\u202A-\u202E\u2066-\u2069]/;
  const out = [];
  for (const g of document.querySelectorAll('g[data-dw-vars="true"]')) {
    const scene = g.closest("div[data-scene]")?.getAttribute("data-scene") ?? "?";
    const gr = g.getBoundingClientRect();
    const texts = [...g.querySelectorAll("text")].map((t) => ({ t, r: t.getBoundingClientRect() }))
      .filter((x) => x.r.width >= 2 && x.r.height >= 2 && x.t.textContent.trim() !== "");
    for (const { t, r } of texts) {
      const cx = r.x + r.width / 2;
      if (cx < gr.x + gr.width / 2) continue; /* the name cell sits at the left edge */
      const raw = t.textContent;
      if (![...raw].some((ch) => AR.test(ch))) continue; /* the law governs Arabic-carrying value cells */
      const n = raw.length;
      const xs = [];
      for (let i = 0; i < n; i++) {
        try { xs.push(Math.min(t.getStartPositionOfChar(i).x, t.getEndPositionOfChar(i).x)); }
        catch { xs.push(NaN); }
      }
      /* contiguous Arabic runs (measurable chars only) become tokens */
      const tokens = [];
      let i = 0;
      while (i < n) {
        if (AR.test(raw[i]) && !Number.isNaN(xs[i])) {
          let j = i;
          while (j + 1 < n && AR.test(raw[j + 1]) && !Number.isNaN(xs[j + 1])) j++;
          tokens.push({ key: Math.min(...xs.slice(i, j + 1)), text: raw.slice(i, j + 1) });
          i = j + 1;
        } else {
          const ch = raw[i];
          if (!CTRL.test(ch) && !Number.isNaN(xs[i])) tokens.push({ key: xs[i], text: ch });
          i++;
        }
      }
      const drawn = tokens.sort((a, b) => a.key - b.key).map((c) => c.text).join("");
      out.push({ scene, logical: raw, drawn });
    }
  }
  return out;
};

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`, { waitUntil: "load", timeout: 60_000 });
  await page.waitForTimeout(400);
  const cells = await page.evaluate(probe);
  await ctx.close();

  const byScene = new Map();
  for (const c of cells) {
    if (!byScene.has(c.scene)) byScene.set(c.scene, []);
    byScene.get(c.scene).push(c);
  }
  let md = `# VIEWED — py-lists / py-tuples / py-dicts vars cells AS DRAWN (ORDERS 09:58 + 15:02)

Method: the REAL scene compositions server-rendered (the cell-order law
fixtures), then per value cell every character measured at its drawn x
(\`getStartPositionOfChar\`) and sorted by x — the string below each
«quote» IS the left-to-right reading order the learner sees. The
\`code:\` line is the logical (source) order for comparison. Fixed tree:
6fe94c75 (per-literal LTR isolate + per-item CodeTspan islands).
Generated: ${new Date().toISOString()} — bun scripts/d15-py-viewed-cells.mjs

`;
  for (const [scene, list] of byScene) {
    md += `## ${scene}\n\n`;
    for (const c of list) {
      md += `- «${c.drawn}»\n  code: ${c.logical}\n`;
    }
    md += "\n";
  }
  const out = resolve(root, "docs/evidence/D/D15/census/viewed-cells-as-drawn.md");
  writeFileSync(out, md);
  console.log(`wrote ${out} — ${cells.length} cells quoted`);
  for (const [scene, list] of byScene) {
    console.log(`  ${scene}: «${list[0].drawn.slice(0, 40)}»`);
  }
} finally {
  await browser.close().catch(() => {});
}
