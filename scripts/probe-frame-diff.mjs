/* S111 triage step 2: capture the frame twice, produce a pixel diff image,
   and report WHERE the instability lives (bounding rows). */
import { chromium } from "playwright";
import fs from "node:fs";
import { createRequire } from "node:module";
import { launchOptions, contextOptions } from "./render-env.mjs";

const require = createRequire(import.meta.url);
const { PNG } = require("pngjs");
const pixelmatch = require("pixelmatch").default ?? require("pixelmatch");

const URL = process.argv[2] ?? "http://localhost:3100/audit?scene=py-loops&lang=en&theme=terminal&mode=guided&step=4&stepT=0.5";
const runner = (await import("../tests/audit/in-page-audit.js")).default ?? (await import("../tests/audit/in-page-audit.js"));

async function shot(idx) {
  const browser = await chromium.launch(launchOptions());
  const ctx = await browser.newContext(contextOptions());
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
  await page.evaluate(runner, { mode: "guided", phase: 0, tol: 2 });
  const el = page.locator("[data-audit-root] > svg").first();
  const buf = await el.screenshot({ type: "png", animations: "disabled" });
  fs.writeFileSync(`/tmp/probe-${idx}.png`, buf);
  await browser.close();
  return PNG.sync.read(buf);
}

const a = await shot(1);
const b = await shot(2);
const diff = new PNG({ width: a.width, height: a.height });
const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1, includeAA: false, alpha: 0.25 });
fs.writeFileSync("/tmp/probe-diff.png", PNG.sync.write(diff));

/* row profile: which horizontal bands hold the differing pixels */
const rows = new Map();
for (let y = 0; y < a.height; y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 4;
    const dr = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (dr > 30) rows.set(y, (rows.get(y) ?? 0) + 1);
  }
}
const bands = [...rows.entries()].sort((x, y) => y[1] - x[1]).slice(0, 12);
console.log(`diff pixels (raw ΔRGB>30): ${n} of ${a.width * a.height} = ${((n / (a.width * a.height)) * 100).toFixed(3)}%`);
console.log("hottest rows (y, count):", bands.map(([y, c]) => `${y}:${c}`).join("  "));
fs.writeFileSync("/tmp/probe-a.png", PNG.sync.write(a));
fs.writeFileSync("/tmp/probe-b.png", PNG.sync.write(b));
