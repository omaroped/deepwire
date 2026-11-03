/* w6d FINISH-LINE line 38 (Director IM ORDERS 00:20) — AR frames for the
   THREE touched dhcp step titles of the ar-latin-census scope-3 slice:
   s2 «الاكتشاف: نداء في البهو», s3 «العرض: غرفة متاحة» (the Director's
   named offender), s4 «الطلب ثم الإقرار». One driver call: production
   standalone build (stale → rebuild), serve, shoot AR-only at 390×844 and
   360×740 DPR2 deep-linked ?step=N, terms seeded BEFORE paint, settle.
   A DOM probe dumps the served h1/h2 title strings + stage <text> inventory
   per frame into frames-report.json so the VIEWED can quote the SERVED
   strings literally. Output: docs/evidence/D/FL38-titles-quiz/frames/ +
   MD5SUMS.txt. */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer } from "../tests/ci/standalone-server.mjs";
import { chromium } from "playwright";

const OUT = resolve("docs/evidence/D/FL38-titles-quiz/frames");
const SHOTS = [
  { course: "networking", concept: "dhcp", step: 2 },
  { course: "networking", concept: "dhcp", step: 3 },
  { course: "networking", concept: "dhcp", step: 4 },
];
const WIDTHS = [390, 360];

mkdirSync(OUT, { recursive: true });

const server = await ensureStandaloneServer();
if (!server.up) {
  console.log("✗ the standalone server never came up");
  console.log(server.logs.join("\n").split("\n").slice(-25).join("\n"));
  process.exit(1);
}
console.log(`serving ${server.base}`);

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
const report = { generatedAt: new Date().toISOString(), frames: [] };
const md5 = [];
let failed = 0;

async function pageProbe(page) {
  return page.evaluate(() => {
    const pick = (sel) =>
      [...document.querySelectorAll(sel)].map((e) => (e.textContent ?? "").trim()).filter(Boolean);
    const svg = document.querySelector("svg");
    const stage = svg
      ? [...svg.querySelectorAll("text")].map((t) => (t.textContent ?? "").trim()).filter(Boolean)
      : null;
    return { h1: pick("h1").slice(0, 2), h2: pick("h2").slice(0, 3), stageTexts: stage };
  }).catch(() => null);
}

try {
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
        await page.goto(`${server.base}/ar/${course}/${concept}?step=${step}`, {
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
        const probe = await pageProbe(page);
        const name = `fl38t-dhcp-s${step}-ar-${width}.png`;
        const buf = await page.screenshot({ path: resolve(OUT, name) });
        md5.push(`${createHash("md5").update(buf).digest("hex")}  ${name}`);
        report.frames.push({ lang: "ar", course, concept, step, width, file: name, ...probe });
        console.log(`OK ${name} (h2="${(probe?.h2 ?? []).join(" | ")}" · ${(probe?.stageTexts ?? []).length} stage texts)`);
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
} finally {
  writeFileSync(resolve(OUT, "frames-report.json"), JSON.stringify(report, null, 2));
  if (md5.length) writeFileSync(resolve(OUT, "MD5SUMS.txt"), md5.join("\n") + "\n");
  await browser.close().catch(() => {});
  await server.stop();
}
console.log(`done: ${report.frames.length - failed} ok, ${failed} failed`);
process.exit(failed ? 1 : 0);
