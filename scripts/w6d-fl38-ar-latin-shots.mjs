/* w6d FINISH-LINE line 38 (Director IM ORDERS 22:30) — AR frames for 3
   fixed steps of the ar-latin-census slice: rb-sensors s2 (the Director's
   named «(Encoder)»/«(Odometry)» glosses), rb-pid s5 (Cascaded PID/P-only),
   vpn s5 (Remote Access/Site-to-Site quiz options Arabicized). One walk of
   the SERVED pages: AR only, 390×844 and 360×740 DPR2, deep-linked
   ?step=N, terms seeded, settle. Every frame is a full-viewport shot; a
   DOM probe dumps the stage <text> inventory per frame into
   frames-report.json so the VIEWED can quote the served strings literally.
   Env: DW_BASE (default http://127.0.0.1:3100).
   Output: docs/evidence/D/FL38-ar-latin/frames/ + MD5SUMS.txt. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve("docs/evidence/D/FL38-ar-latin/frames");
const SHOTS = [
  { course: "robotics", concept: "rb-sensors", step: 2 },
  { course: "robotics", concept: "rb-pid", step: 5 },
  { course: "networking", concept: "vpn", step: 5 },
].filter((s) => !process.env.DW_ONLY || `${s.concept}:s${s.step}` === process.env.DW_ONLY);
const WIDTHS = [390, 360];

mkdirSync(OUT, { recursive: true });

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({
    version: "beta-1",
    hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
    acceptedAt: "2026-10-30T00:00:00.000Z",
  }),
  "deepwire-settings-v1": JSON.stringify({
    state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true },
    version: 1,
  }),
};

const browser = await chromium.launch({
  executablePath:
    process.env.DW_CHROME ?? "/home/z/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome",
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});
const report = { generatedAt: new Date().toISOString(), base: BASE, frames: [] };
const md5 = [];
let failed = 0;

async function stageTexts(page) {
  return page.evaluate(() => {
    const svg = document.querySelector("svg");
    if (!svg) return null;
    const out = [];
    for (const t of svg.querySelectorAll("text")) {
      const s = (t.textContent ?? "").trim();
      if (s) out.push(s);
    }
    return out;
  }).catch(() => null);
}

for (const width of WIDTHS) {
  const H = width === 360 ? 740 : 844;
  await context.close().catch(() => {});
  const ctx = await browser.newContext({
    viewport: { width, height: H },
    deviceScaleFactor: 2,
  });
  for (const { course, concept, step } of SHOTS) {
    const page = await ctx.newPage();
    try {
      await page.goto(`${BASE}/ar/${course}/${concept}?step=${step}`, {
        waitUntil: "domcontentloaded",
        timeout: 180000,
      });
      await page.waitForSelector("h2", { timeout: 180000 });
      for (const [k, v] of Object.entries(SEEDS)) {
        await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]);
      }
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForSelector("h2", { timeout: 180000 });
      const accept = page.locator(".terms-accept");
      if (await accept.isVisible().catch(() => false)) {
        await accept.click().catch(() => {});
      }
      await page.waitForTimeout(2500);
      const texts = await stageTexts(page);
      const name = `fl38-${concept}-s${step}-ar-${width}.png`;
      const buf = await page.screenshot({ path: resolve(OUT, name) });
      md5.push(`${createHash("md5").update(buf).digest("hex")}  ${name}`);
      report.frames.push({ lang: "ar", course, concept, step, width, file: name, stageTexts: texts });
      console.log(`OK ${name} (${texts ? texts.length : 0} stage texts)`);
    } catch (e) {
      failed++;
      report.frames.push({ lang: "ar", course, concept, step, width, error: String(e).slice(0, 300) });
      console.log(`FAIL ${concept} s${step} ar ${width}: ${String(e).slice(0, 120)}`);
    } finally {
      await page.close().catch(() => {});
    }
  }
  await ctx.close().catch(() => {});
}
writeFileSync(resolve(OUT, "frames-report.json"), JSON.stringify(report, null, 2));
if (md5.length) writeFileSync(resolve(OUT, "MD5SUMS.txt"), md5.join("\n") + "\n");
await browser.close();
console.log(`done: ${report.frames.length - failed} ok, ${failed} failed`);
process.exit(failed ? 1 : 0);
