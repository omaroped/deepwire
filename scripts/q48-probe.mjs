/* Q4.8 probe — measure stage geometry + textsize distribution at 1440.
 * Usage: DW_BASE=http://localhost:3100 bun scripts/q48-probe.mjs [concept] [lang]
 */
import { chromium } from "playwright";

const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const concept = process.argv[2] ?? "py-lists";
const lang = process.argv[3] ?? "ar";
const step = process.argv[4] ?? "3";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
if (lang === "en") {
  await page.addInitScript(() => {
    localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
  });
}
const url = `${BASE}/?m=python&c=${concept}&mode=guided&step=${step}`;
await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
await page.waitForTimeout(2500);

const info = await page.evaluate(() => {
  const dlg = document.querySelector('[role="dialog"]');
  const svgs = [...(dlg?.querySelectorAll("svg") ?? [])];
  const svg = svgs.find((s) => (s.getAttribute("viewBox") ?? "").includes("960")) ?? svgs[0];
  const r = svg?.getBoundingClientRect();
  const vb = svg?.getAttribute("viewBox");
  // sample every visible svg text: computed size, ctm scale, eff
  const out = [];
  for (const el of svg?.querySelectorAll("text") ?? []) {
    const t = (el.textContent ?? "").trim();
    if (!t) continue;
    const cs = getComputedStyle(el);
    const fs = Number(cs.fontSize.replace("px", ""));
    let scale = 1;
    try { const ctm = el.getScreenCTM(); if (ctm) scale = Math.hypot(ctm.a, ctm.b); } catch {}
    const eff = Number((fs * scale).toFixed(2));
    if (eff < 12.2) out.push({ t: t.slice(0, 40), fs, scale: Number(scale.toFixed(4)), eff });
  }
  return {
    dlgRect: dlg?.getBoundingClientRect().toJSON(),
    svgRect: r ? { w: Number(r.width.toFixed(1)), h: Number(r.height.toFixed(1)) } : null,
    viewBox: vb,
    sample: out.slice(0, 40),
    nSmall: out.length,
    nTotal: svg?.querySelectorAll("text").length,
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
