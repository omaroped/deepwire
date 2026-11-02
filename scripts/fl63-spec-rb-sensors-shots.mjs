/* FL17 §5 spec half (w8b, ORDERS 06:37 + Director 07:38) — rb-ik, the
   worst concept first (DIRECTOR.md §5 marks it "highest priority, it is
   visibly broken"). One walk of the SERVED pages: 5 steps × AR+EN at
   390×844 DPR2, deep-linked ?step=N (same pinned-step flow as fl27-rb),
   terms seeded, settle. Every frame is a full-viewport shot — no crops.
   A DOM probe dumps every SVG <text> of the stage per frame into
   rb-sensors-frames.json so the VIEWED can quote the served digits
   literally (m/° readouts, the law-panel lines, the «لا حلّ» chip).
   Env: DW_BASE (default http://127.0.0.1:3100), DW_CONCEPT (default rb-ik).
   Output: docs/evidence/D/FL17/spec-rb-frames/ + MD5SUMS.txt. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/FL17/spec-rb-frames");
const COURSE = "robotics";
const CONCEPT = process.env.DW_CONCEPT ?? "rb-frames";
const W = Number(process.env.DW_WIDTH ?? 390);
const H = W === 360 ? 740 : 844;
const PREFIX = process.env.DW_PREFIX ?? "rb-frames";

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
  viewport: { width: W, height: H },
  deviceScaleFactor: 2,
});
const report = { generatedAt: new Date().toISOString(), base: BASE, concept: CONCEPT, frames: [] };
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

const LANGS = (process.env.DW_LANGS ?? "ar,en").split(",");
const STEPS_ENV = (process.env.DW_STEPS ?? "1,2,3,4,5").split(",").map(Number);
for (const lang of LANGS) {
  for (const step of STEPS_ENV) {
    const page = await context.newPage();
    try {
      await page.goto(`${BASE}/${lang}/${COURSE}/${CONCEPT}?step=${step}`, {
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
      const name = `${PREFIX}-s${step}-${lang}-${W}.png`;
      await page.screenshot({ path: resolve(OUT, name) });
      const buf = await page.screenshot();
      md5.push(`${createHash("md5").update(buf).digest("hex")}  ${name}`);
      report.frames.push({ lang, step, file: name, stageTexts: texts });
      console.log(`OK ${name} (${texts ? texts.length : 0} stage texts)`);
    } catch (e) {
      failed++;
      report.frames.push({ lang, step, error: String(e).slice(0, 300) });
      console.log(`FAIL s${step} ${lang}: ${String(e).slice(0, 120)}`);
    } finally {
      await page.close().catch(() => {});
    }
  }
}

writeFileSync(resolve(OUT, "rb-sensors-frames.json"), JSON.stringify(report, null, 2));
if (md5.length) writeFileSync(resolve(OUT, "MD5SUMS.txt"), md5.join("\n") + "\n");
await browser.close();
console.log(`done: ${report.frames.length - failed} ok, ${failed} failed`);
process.exit(failed ? 1 : 0);
