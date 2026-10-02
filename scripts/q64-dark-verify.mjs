// P10-B1 one-off: axe on the TERMINAL theme (data-theme flip) to verify the
// dark counterparts of the changed tokens (ink-3 / accent-deep / mod-*-text).
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const axe = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const BASE = "http://localhost:3000";
const browser = await chromium.launch();
const targets = [["home", BASE + "/en"], ["overlay", BASE + "/en/python/py-sets"]];
let cc = 0;
for (const [name, url] of targets) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 } });
  await ctx.addInitScript(() => {
    localStorage.setItem("deepwire-theme-v1", JSON.stringify({ state: { theme: "terminal" }, version: 1 }));
  });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "terminal"));
  await page.waitForTimeout(2000);
  await page.evaluate(axe);
  const res = await page.evaluate(async () => {
    const r = await window.axe.run(document, { resultTypes: ["violations"] });
    return r.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, fix: (v.nodes[0]?.failureSummary || "").slice(0, 130) }));
  });
  console.log(`\n=== terminal/${name}: ${res.length} violations`);
  for (const v of res) console.log(`  [${v.impact}] ${v.id} ×${v.nodes} — ${v.fix}`);
  cc += res.filter(v => v.impact === "serious" || v.impact === "critical").length;
  await ctx.close();
}
await browser.close();
console.log(`\nDARK_VERIFY serious/critical = ${cc}`);
