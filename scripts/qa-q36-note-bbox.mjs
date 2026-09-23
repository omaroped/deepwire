// Q3.6 verification: note card vs row bboxes on dns s2 AR
import { chromium } from "playwright";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/?m=networking&c=dns&mode=guided&step=2", {
  waitUntil: "networkidle",
  timeout: 60_000,
});
await page.waitForTimeout(2500);
const info = await page.evaluate(() => {
  const root = document.querySelector('[role="dialog"]');
  const svg = root.querySelector("svg");
  const ctm = (el) => {
    try {
      const m = el.getScreenCTM();
      return { a: Math.hypot(m.a, m.b) };
    } catch {
      return { a: 1 };
    }
  };
  const out = { cards: [], rows: [] };
  // note cards: rects with rx=10 inside the guided stage
  for (const r of root.querySelectorAll("svg rect")) {
    const w = Number(r.getAttribute("width"));
    if (w > 200 && w < 320 && Number(r.getAttribute("height")) > 80) {
      const b = r.getBBox();
      const s = ctm(r).a;
      out.cards.push({ x: +(b.x).toFixed(1), y: +(b.y).toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), scale: +s.toFixed(2) });
    }
  }
  for (const t of root.querySelectorAll("svg text")) {
    if (!/يعرف|متتالية|عنوانه/.test(t.textContent ?? "")) continue;
    if (Number(getComputedStyle(t).opacity) < 0.35) continue;
    const b = t.getBBox();
    const anchor = t.getAttribute("text-anchor") ?? getComputedStyle(t).textAlign;
    out.rows.push({
      text: t.textContent?.slice(0, 24),
      x: +(b.x).toFixed(1), w: +b.width.toFixed(1),
      anchor: t.getAttribute("text-anchor"),
      dir: getComputedStyle(t).direction,
      svgAnchorCSS: anchor,
    });
  }
  return out;
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
