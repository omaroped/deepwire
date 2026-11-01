/* w8b — probe the rb-ros loop's topic-chip geometry against the
   /driver drop line (x=396 in the 480x270 viewBox) and the node
   chips, so the clearance fix is measured, not guessed (Q3.6).
   Run: bun scripts/w8b-rb-ros-chip-probe.mjs */
import { chromium } from "playwright";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true } });
const page = await ctx.newPage();
await page.goto(`${BASE}/en/robotics/rb-ros?mode=loop`, { waitUntil: "networkidle", timeout: 45000 });
await page.waitForTimeout(2500);

const data = await page.evaluate(() => {
  const svg = document.querySelector(".dw-stage-frame svg");
  const out = { texts: [], rects: [], lines: [] };
  if (!svg) return out;
  const vb = svg.viewBox.baseVal;
  out.viewBox = { w: vb.width, h: vb.height };
  for (const t of svg.querySelectorAll("text")) {
    const s = (t.textContent ?? "").trim();
    if (s.includes("cmd_vel") || s.includes("image")) {
      const b = t.getBBox();
      out.texts.push({ s: s.slice(0, 40), x: +b.x.toFixed(2), y: +b.y.toFixed(2), w: +b.width.toFixed(2), h: +b.height.toFixed(2) });
    }
  }
  for (const r of svg.querySelectorAll("rect")) {
    const b = r.getBBox();
    // chips are pill rects (rx = h/2) near the topic-chip band
    if (b.y > 60 && b.y < 190 && b.height <= 30 && b.width > 60) {
      out.rects.push({ x: +b.x.toFixed(2), y: +b.y.toFixed(2), w: +b.width.toFixed(2), h: +b.height.toFixed(2) });
    }
  }
  for (const l of svg.querySelectorAll("line")) {
    if (Math.abs(l.x1.baseVal.value - 396) < 1 && Math.abs(l.x2.baseVal.value - 396) < 1) {
      out.lines.push({ x: l.x1.baseVal.value, y1: l.y1.baseVal.value, y2: l.y2.baseVal.value, dash: l.getAttribute("stroke-dasharray") });
    }
  }
  return out;
});
console.log(JSON.stringify(data, null, 2));
await browser.close();
