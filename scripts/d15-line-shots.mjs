/*
 * D15-line evidence shooter — before/after PNGs for the py-code-line
 * census fix rounds (w1b).
 *
 *   bun scripts/d15-line-shots.mjs <concept> <outDir> [steps like 1,3-5]
 *
 * Shoots the full R5.1 matrix for the given steps: 1440×900 + 390×844
 * (deviceScaleFactor 2 on the phone), AR + EN, deep-linked ?step=N and
 * settled through the same segmented-seek the census law uses, so the
 * frame the census judges IS the frame committed. Standalone server via
 * the shared harness (reuses the current build; rebuilds only if src/
 * is newer than BUILD_ID — run BEFORE shots with a clean tree, AFTER
 * shots with the fix in).
 */
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import { getContentRecord } from "../src/content/index.ts";

const [concept, outDirRaw, stepsArg] = process.argv.slice(2);
if (!concept || !outDirRaw) {
  console.error("usage: bun scripts/d15-line-shots.mjs <concept> <outDir> [steps 1,3-5]");
  process.exit(2);
}
const steps = [];
for (const part of (stepsArg || "1-5").split(",")) {
  const m = part.match(/^(\d+)(?:-(\d+))?$/);
  if (!m) continue;
  const a = Number(m[1]), b = m[2] ? Number(m[2]) : a;
  for (let i = a; i <= b; i++) steps.push(i);
}

const outDir = resolve(outDirRaw);
mkdirSync(outDir, { recursive: true });

/* duration-mapped seek — the segmented bar draws EQUAL segments while
   seekFraction works in DURATION space; map the click through the
   authored step lengths (see tests/ci/py-code-line.test.mjs) */
const rec = getContentRecord(concept);
if (!rec) { console.error(`✗ no content record for ${concept}`); process.exit(2); }
const DUR = { ar: rec.steps.ar.map((s) => s.duration), en: rec.steps.en.map((s) => s.duration) };

const server = await ensureStandaloneServer();
if (!server.up) { console.error("✗ the standalone server did not come up"); process.exit(1); }
const browser = await launchChromium();
if (!browser) { console.error("✗ chromium unavailable"); await server.stop(); process.exit(1); }

const VIEWPORTS = [
  { w: 1440, h: 900, tag: "1440", mobile: false },
  { w: 390, h: 844, tag: "390", mobile: true },
];

for (const step of steps) {
  for (const lang of ["ar", "en"]) {
    for (const { w, h, tag, mobile } of VIEWPORTS) {
      const ctx = await browser.newContext({
        viewport: { width: w, height: h },
        deviceScaleFactor: 1,
        isMobile: mobile, hasTouch: mobile,
      });
      const page = await ctx.newPage();
      await page.goto(`${server.base}/${lang}/python/${concept}?step=${step}`, { waitUntil: "load", timeout: 45_000 });
      await page.waitForSelector("svg.dw-stage-svg, .max-md\\:block, [role=dialog]", { timeout: 20_000 }).catch(() => {});
      /* the shell svg renders before the lazy SCENE mounts (cold chunk) —
         wait for the scene's own content, then settle (D18 budget) */
      await page.waitForSelector('g[data-dw-code="true"], g[data-dw-vars="true"]', { timeout: 25_000 }).catch(() => {});
      await page.waitForTimeout(3800);
      const segLabel = lang === "ar" ? `الخطوة ${step} من 5` : `Step ${step} of 5`;
      const seg = page.locator(`button[aria-label="${segLabel}"]`).first();
      const segBox = await seg.boundingBox().catch(() => null);
      if (segBox) {
        const durs = DUR[lang];
        const total = durs.reduce((a, b) => a + b, 0);
        const prefix = durs.slice(0, step - 1).reduce((a, b) => a + b, 0);
        const fTarget = (prefix + 0.99 * durs[step - 1]) / total;
        const fi = fTarget * 5;
        const i = Math.min(Math.floor(fi), 4);
        const local = Math.min(0.995, Math.max(0.005, fi - i));
        const btn = page.locator(`button[aria-label="${lang === "ar" ? `الخطوة ${i + 1} من 5` : `Step ${i + 1} of 5`}"]`).first();
        const box = (await btn.boundingBox().catch(() => null)) || segBox;
        const dir = await page.evaluate(() => document.documentElement.dir);
        const raw = dir === "rtl" ? 1 - local : local;
        await btn.click({ position: { x: Math.max(2, Math.round(box.width * raw)), y: Math.round(box.height / 2) }, timeout: 5000 }).catch(() => {});
        await page.waitForTimeout(150);
        const counter = await page.evaluate(() => {
          const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
          return el ? Number(el.textContent.trim().split("/")[0]) : -1;
        });
        if (counter !== step) {
          const f2 = (prefix + 0.965 * durs[step - 1]) / total;
          const fi2 = f2 * 5;
          const i2 = Math.min(Math.floor(fi2), 4);
          const local2 = Math.min(0.995, Math.max(0.005, fi2 - i2));
          const btn2 = page.locator(`button[aria-label="${lang === "ar" ? `الخطوة ${i2 + 1} من 5` : `Step ${i2 + 1} of 5`}"]`).first();
          const box2 = (await btn2.boundingBox().catch(() => null)) || segBox;
          const raw2 = dir === "rtl" ? 1 - local2 : local2;
          await btn2.click({ position: { x: Math.max(2, Math.round(box2.width * raw2)), y: Math.round(box2.height / 2) }, timeout: 5000 }).catch(() => {});
        }
        await page.waitForTimeout(450);
      }
      /* the seek's re-render re-runs the inline animate one-shots from
         their authored delays (measured: the slowest py scene settles
         ≤ 4.5 s post-seek) — wait them out, then scroll the click's
         scrollIntoView back up: the committed frame is the natural
         resting view of the settled state */
      await page.waitForTimeout(5000);
      await page.evaluate(() => {
        window.scrollTo(0, 0);
        const dlg = document.querySelector(".concept-overlay-dialog");
        if (dlg) dlg.scrollTop = 0;
      }).catch(() => {});
      await page.waitForTimeout(300);
      await page.screenshot({ path: join(outDir, `${concept}-s${step}-${lang}-${tag}.png`) });
      console.log(`✓ ${join(outDir, `${concept}-s${step}-${lang}-${tag}.png`)}`);
      await ctx.close();
    }
  }
}

await browser.close();
await server.stop();
console.log("done");
