/* S111 triage step 3: sample the unstable region's geometry over 2s.
   If geometry oscillates < 0.05px perpetually, it passes the settle
   check (0.1px quantization) while still perturbing rasterization AA. */
import { chromium } from "playwright";
import { launchOptions, contextOptions } from "./render-env.mjs";

const URL = process.argv[2] ?? "http://localhost:3100/audit?scene=py-loops&lang=en&theme=terminal&mode=guided&step=4&stepT=0.5";
const runner = (await import("../tests/audit/in-page-audit.js")).default ?? (await import("../tests/audit/in-page-audit.js"));

const browser = await chromium.launch(launchOptions());
const ctx = await browser.newContext(contextOptions());
const page = await ctx.newPage();
await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
await page.evaluate(runner, { mode: "guided", phase: 0, tol: 2 });

/* find elements whose bounding rect intersects the hot region (x 210-245, y 330-395 in CSS px — the svg is 960×540 at DPR 1) */
const samples = await page.evaluate(async () => {
  const stage = document.querySelector("[data-audit-root] > svg");
  const all = stage.querySelectorAll("*");
  const hot = [];
  for (const el of all) {
    const r = el.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    const x = r.left - sr.left, y = r.top - sr.top;
    if (x < 250 && x + r.width > 210 && y < 400 && y + r.height > 330 && r.width < 200 && r.height < 100) {
      hot.push(el);
    }
  }
  /* sample geometry of the first few hot elements over 2 seconds */
  const out = [];
  for (const el of hot.slice(0, 4)) {
    const tag = el.tagName + "." + String(el.getAttribute("class") ?? "").split(" ")[0];
    const xs = [], ys = [];
    for (let i = 0; i < 40; i++) {
      const r = el.getBoundingClientRect();
      xs.push(r.left); ys.push(r.top);
      await new Promise((res) => setTimeout(res, 50));
    }
    const spread = (arr) => (Math.max(...arr) - Math.min(...arr)).toFixed(4);
    out.push(`${tag}: x-spread ${spread(xs)}px · y-spread ${spread(ys)}px · x=${xs[0].toFixed(2)}`);
  }
  return out;
});
console.log(samples.join("\n"));
await browser.close();
