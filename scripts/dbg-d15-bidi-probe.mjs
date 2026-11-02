/* D15 reopen probe (w1i, 08:08) — WHY does the part cell mirror?
   Renders 4 SVG variants of the exact part value string and measures
   the per-character x (getStartPositionOfChar) to recover the VISUAL
   left-to-right glyph order of each cell:
     A) Lbl-as-is:    direction:rtl + unicode-bidi:isolate  (what ships)
     B) + LRI/PDI:    same style, content carries the isolates (a35a6f23)
     C) Director fix: direction:ltr + unicode-bidi:isolate (cell-level)
     D) bare text:    no style at all (UBA with page base)
   Each inside a dir=rtl page (AR locale) and a dir=ltr page (EN).
   Expected code order of the items: coffee (قهوة) FIRST, then hay (هيل).
*/
import { chromium } from "playwright";

const LRI = "\u2066", PDI = "\u2069";
const item1 = `'قهوة'`, item2 = `'هيل'`;
const plain = `[{${item1}}, {${item2}}]`.replace(/\{/g, "").replace(/\}/g, "");
const isolated = `${LRI}[${LRI}${item1}${PDI}, ${LRI}${item2}${PDI}]${PDI}`;

const cell = (style, content) => `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="46" viewBox="0 0 360 46">
  <rect width="360" height="46" fill="#fff"/>
  <text x="344" y="23" font-size="16" text-anchor="end" dominant-baseline="middle" fill="#111" style="${style}">${content}</text>
</svg>`;

const variants = {
  "A-lbl-rtl-isolate": cell("direction:rtl;unicode-bidi:isolate;white-space:pre", plain),
  "B-lbl-plus-LRI": cell("direction:rtl;unicode-bidi:isolate;white-space:pre", isolated),
  "C-cell-ltr-isolate": cell("direction:ltr;unicode-bidi:isolate;white-space:pre", plain),
  "D-bare": cell("", plain),
};

const page = (dir) => `<!doctype html><html dir="${dir}"><meta charset="utf-8">
<body style="margin:0">${Object.entries(variants).map(([k, v]) => `<div data-v="${k}">${v}</div>`).join("")}</body></html>`;

const browser = await chromium.launch();
for (const dir of ["rtl", "ltr"]) {
  const ctx = await browser.newContext({ viewport: { width: 380, height: 300 } });
  const p = await ctx.newPage();
  await p.setContent(page(dir), { waitUntil: "load" });
  await p.waitForTimeout(300);
  const out = await p.evaluate(() => {
    const rows = [];
    for (const div of document.querySelectorAll("div[data-v]")) {
      const t = div.querySelector("text");
      const raw = t.textContent;
      const n = raw.length;
      const pos = [];
      for (let i = 0; i < n; i++) {
        try {
          const s = t.getStartPositionOfChar(i).x;
          const e = t.getEndPositionOfChar(i).x;
          pos.push({ i, ch: raw[i], x: Math.min(s, e) });
        } catch { pos.push({ i, ch: raw[i], x: NaN }); }
      }
      /* visual order = sort by x, drop zero-advance control chars (NaN or duplicated x keep as-is) */
      const visible = pos.filter((c) => c.ch !== "\u2066" && c.ch !== "\u2069" && !Number.isNaN(c.x));
      const order = [...visible].sort((a, b) => a.x - b.x).map((c) => c.ch).join("");
      rows.push({ v: div.getAttribute("data-v"), order });
    }
    return rows;
  });
  console.log(`--- page dir=${dir} (code order: قهوة then هيل) ---`);
  for (const r of out) console.log(`${r.v.padEnd(22)} visual: ${r.order}`);
  await ctx.close();
}
await browser.close();
