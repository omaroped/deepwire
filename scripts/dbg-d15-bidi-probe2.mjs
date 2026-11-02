/* D15 reopen probe 2 — pick the valueNode treatment for list cells.
   Measures the VISUAL left-to-right ITEM order (per-literal cluster
   leftmost-x) for four cell renderings in dir=rtl and dir=ltr pages:
     E) cell direction:ltr+isolate; per-item <tspan> with CSS
        direction:ltr+unicodeBidi:isolate (the desktop valueNode style)
     F) E + LRI/PDI INSIDE each item tspan (belt + braces)
     G) bare cell (no cell style), per-item isolated tspans
     H) the old plain string under Lbl style (the mirror control)
   Code order: قهوة first, then هيل. The law wants the leftmost ITEM
   cluster == قهوة (i.e. cluster logical index 0 leftmost) and the
   cell's leftmost visible glyph == '['.
*/
import { chromium } from "playwright";

const LRI = "\u2066", PDI = "\u2069";
const i1 = `'قهوة'`, i2 = `'هيل'`;

const cellOf = (inner, cellStyle) => `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="46" viewBox="0 0 360 46">
  <rect width="360" height="46" fill="#fff"/>
  <text x="344" y="23" font-size="16" text-anchor="end" dominant-baseline="middle" fill="#111" style="${cellStyle}">${inner}</text>
</svg>`;

const tspanIsland = (txt, extra) => `<tspan style="direction:ltr;unicode-bidi:isolate;${extra ?? ""}">${txt}</tspan>`;

const variants = {
  "E-node-css": cellOf(`[${tspanIsland(i1)}, ${tspanIsland(i2)}]`, "direction:ltr;unicode-bidi:isolate;white-space:pre"),
  "F-node-css-plus-LRI": cellOf(`[${tspanIsland(LRI + i1 + PDI)}, ${tspanIsland(LRI + i2 + PDI)}]`, "direction:ltr;unicode-bidi:isolate;white-space:pre"),
  "G-node-css-ltr-page-only": cellOf(`[${tspanIsland(i1)}, ${tspanIsland(i2)}]`, ""),
  "H-plain-Lbl-style": cellOf(`[${i1}, ${i2}]`, "direction:rtl;unicode-bidi:isolate;white-space:pre"),
};

const page = (dir) => `<!doctype html><html dir="${dir}"><meta charset="utf-8">
<body style="margin:0">${Object.entries(variants).map(([k, v]) => `<div data-v="${k}">${v}</div>`).join("")}</body></html>`;

const browser = await chromium.launch();
for (const dir of ["rtl", "ltr"]) {
  const ctx = await browser.newContext({ viewport: { width: 380, height: 300 } });
  const p = await ctx.newPage();
  await p.setContent(page(dir), { waitUntil: "load" });
  await p.waitForTimeout(250);
  const out = await p.evaluate(() => {
    const AR = /[\u0600-\u06FF]/;
    const rows = [];
    for (const div of document.querySelectorAll("div[data-v]")) {
      const t = div.querySelector("text");
      const raw = t.textContent;
      const n = raw.length;
      const x = [];
      for (let i = 0; i < n; i++) {
        try {
          const s = t.getStartPositionOfChar(i).x, e = t.getEndPositionOfChar(i).x;
          x.push(Math.min(s, e));
        } catch { x.push(NaN); }
      }
      /* item clusters = maximal runs of Arabic chars (logical order) */
      const clusters = [];
      for (let i = 0; i < n; i++) {
        if (AR.test(raw[i])) {
          if (clusters.length && clusters[clusters.length - 1].end === i - 1) clusters[clusters.length - 1].end = i;
          else clusters.push({ start: i, end: i });
        }
      }
      const lefts = clusters.map((c) => {
        let m = Infinity;
        for (let i = c.start; i <= c.end; i++) if (!Number.isNaN(x[i])) m = Math.min(m, x[i]);
        return m;
      });
      /* visual item order = clusters sorted by left edge; report which
         logical cluster is leftmost + the leftmost visible glyph */
      const order = clusters.map((_, k) => k).sort((a, b) => lefts[a] - lefts[b]);
      const vis = raw.split("").map((ch, i) => ({ ch, x: x[i] }))
        .filter((c) => !Number.isNaN(c.x) && c.ch !== "\u2066" && c.ch !== "\u2069")
        .sort((a, b) => a.x - b.x);
      rows.push({ v: div.getAttribute("data-v"), itemOrder: order.join("<"), firstGlyph: vis[0]?.ch ?? "?" });
    }
    return rows;
  });
  console.log(`--- page dir=${dir} (law: itemOrder 0<1, firstGlyph '[') ---`);
  for (const r of out) console.log(`${r.v.padEnd(26)} items: ${r.itemOrder}  first: ${r.firstGlyph}`);
  await ctx.close();
}
await browser.close();
