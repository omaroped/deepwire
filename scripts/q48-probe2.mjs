/* Q4.8 probe — screen bboxes of two py-types loop texts at 390 vs 1440 */
import { chromium } from "playwright";

const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const browser = await chromium.launch();
for (const vp of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: vp, height: vp <= 500 ? 844 : 900 }, hasTouch: vp <= 500, isMobile: vp <= 500 });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
  });
  await page.goto(`${BASE}/?m=python&c=py-types&mode=loop`, { waitUntil: "networkidle", timeout: 60_000 });
  await page.waitForTimeout(2500);
  const out = await page.evaluate(() => {
    const dlg = document.querySelector('[role="dialog"]');
    const svgs = [...(dlg?.querySelectorAll("svg") ?? [])];
    const vbs = svgs.map((s) => s.getAttribute("viewBox")).slice(0, 8);
    const svg = svgs.find((s) => (s.getAttribute("viewBox") ?? "").includes("480")) ?? svgs[0];
    const r = svg?.getBoundingClientRect();
    const res = { vbs, svgRect: r ? { w: +r.width.toFixed(1), h: +r.height.toFixed(1) } : null, texts: [] };
    for (const el of svg?.querySelectorAll("text") ?? []) {
      const t = (el.textContent ?? "").trim();
      if (!t) continue;
      const b = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      res.texts.push({ t: t.slice(0, 30), anchor: cs.textAnchor ?? el.getAttribute("text-anchor"), x: +b.x.toFixed(0), y: +b.y.toFixed(0), w: +b.width.toFixed(0), h: +b.height.toFixed(0) });
    }
    res.texts = res.texts.filter((x) => ["x", "the name owns no badge", "values", "onward"].some((k) => x.t.includes(k)));
    return res;
  });
  console.log(vp, JSON.stringify(out, null, 1));
  await ctx.close();
}
await browser.close();
