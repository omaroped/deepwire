// Q6.4 axe-core audit — home / overlay / lab × ar/en; prints serious+critical
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const axe = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const BASE = "http://localhost:3000";
const browser = await chromium.launch();
const targets = [
  ["home", BASE + "/ar", "ar"], ["home", BASE + "/en", "en"],
  ["overlay", BASE + "/ar/python/py-sets", "ar"], ["overlay", BASE + "/en/python/py-sets", "en"],
  ["lab", BASE + "/ar?m=python", "ar"], ["lab", BASE + "/en?m=python", "en"],
];
let total = 0;
for (const [name, url, lang] of targets) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 } });
  await ctx.addInitScript(([l]) => {
    localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: l }, version: 1 }));
    document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
  }, [lang]);
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(2500);
    await page.evaluate(axe);
    const res = await page.evaluate(async () => {
      const r = await window.axe.run(document, { resultTypes: ["violations"] });
      return r.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, fix: (v.nodes[0]?.failureSummary || "").slice(0, 140) }));
    });
    const sc = res.filter(v => v.impact === "serious" || v.impact === "critical");
    console.log(`\n=== ${name}/${lang}: ${sc.length} serious/critical (${res.length} total)`);
    for (const v of res) console.log(`  [${v.impact}] ${v.id} ×${v.nodes} — ${v.fix}`);
    total += sc.length;
  } catch (e) {
    console.log(`\n=== ${name}/${lang}: ERROR ${String(e).slice(0, 120)}`);
  }
  await ctx.close();
}
await browser.close();
console.log(`\nAXE_DONE serious/critical total = ${total}`);
