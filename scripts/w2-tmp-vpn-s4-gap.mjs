/* W2 — measure the vpn s4 returning-packet ↔ reply-pill vertical gap in
   rendered DOM at phone widths (ORDERS 02:16: "the returning packet
   touches the «الرد يعود مغلّفًا» pill — give it 8 u of clearance").
   Reports, for AR+EN at 390 (and 360 with DW_WIDTH): the pill box, the
   wrapped-glyph box, and the pixel gap between glyph bottom and pill top.
   Scratch instrument — never lands in a commit. */
import { chromium } from "playwright";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const W = Number(process.env.DW_WIDTH ?? 390);
const H = W === 360 ? 740 : 844;

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.goto(`${BASE}/${lang}/networking/vpn?step=4`, { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(3500);
  const m = await page.evaluate(() => {
    const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 120);
    if (!svg) return { error: "no stage svg" };
    /* the reply pill: the rect inside the chip group whose text matches */
    let pill = null;
    for (const t of svg.querySelectorAll("text")) {
      const s = (t.textContent || "").trim();
      if (s.includes("الرد يعود") || /reply.*(wrapped|back)/i.test(s)) {
        let g = t.closest("g");
        while (g && !g.querySelector("rect[rx]")) g = g.parentElement;
        const r = g?.querySelector("rect[rx]");
        if (r) pill = { text: s.slice(0, 40), box: r.getBoundingClientRect() };
      }
    }
    /* the wrapped glyphs: groups scaled 1.7 with the 68×34 outer rect */
    const glyphs = [...svg.querySelectorAll("g")].filter((g) => {
      const t = g.getAttribute("transform") || "";
      return t.includes("scale(1.7)") && g.querySelector("rect");
    });
    const out = { pill, glyphs: [], scale: null };
    const vb = svg.getAttribute("viewBox");
    const stageBox = svg.getBoundingClientRect();
    out.viewBox = vb;
    out.stage = { x: stageBox.x, y: stageBox.y, w: stageBox.width, h: stageBox.height };
    for (const g of glyphs) {
      const b = g.getBoundingClientRect();
      out.glyphs.push({ x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height), bottom: Math.round(b.bottom), top: Math.round(b.top) });
    }
    return out;
  });
  if (m.pill && m.glyphs.length) {
    const pb = m.pill.box;
    const above = m.glyphs.filter((g) => g.bottom <= pb.y + 4).sort((a, b) => b.bottom - a.bottom)[0];
    const gapPx = above ? Math.round(pb.y - above.bottom) : null;
    const px2u = m.stage ? 960 / m.stage.w : null;
    console.log(`${lang} @${W}: pill top=${Math.round(pb.y)} h=${Math.round(pb.height)}`);
    console.log(`  glyphs:`, JSON.stringify(m.glyphs));
    console.log(`  nearest-above glyph bottom=${above?.bottom} gap=${gapPx}px = ${(gapPx / px2u).toFixed(1)}u (px→u=${px2u.toFixed(4)})`);
    if (above) {
      const u = (a, b) => Math.abs(a - b) / px2u;
      console.log(`  pill.top ${pb.y.toFixed(0)}px glyph.bottom ${above.bottom}px → clearance ${(pb.y - above.bottom) / px2u}u`);
    }
  } else {
    console.log(lang, JSON.stringify(m).slice(0, 400));
  }
  await page.close();
}
await browser.close();
