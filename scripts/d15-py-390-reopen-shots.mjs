/* D15-py REOPEN 390 frames (ORDERS 09:58) — py-lists s4 (the [1:3]
   shelf) + py-tuples s5 (the distances dict cell), AR+EN, on the FIXED
   tree (standalone build via the shared harness — rebuilds when src/ is
   newer than BUILD_ID, so the served page IS tip). Phone surface
   390×844: the learner frame the reopens name.
   ?step=N is 1-based (concept-player parseStepParam). entry pins the
   step start (stepT=0); rest pauses then seeks to stepT≈0.99 through
   the DURATION-mapped segmented click (the bar draws EQUAL segments
   while seekFraction works in DURATION space — d15-line-shots' proven
   mapping), with the N/5 counter verified after the click: for
   py-lists s4 that is the frame where the [1:3] shelf lights indexes
   1 and 2.
   Output docs/evidence/D/D15/<concept>/<concept>-s<step>-<lang>-390-<variant>-after.png
   Run: bun scripts/d15-py-390-reopen-shots.mjs
   ============================================================ */
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import { getContentRecord } from "../src/content/index.ts";

const OUT_ROOT = resolve("docs/evidence/D/D15");
const SHOTS = [
  { concept: "py-lists", step: 4 },
  { concept: "py-tuples", step: 5 },
  { concept: "py-dicts", step: 1 },
  { concept: "py-dicts", step: 4 },
];
/* DW_CONCEPT=py-dicts DW_STEPS="1,4" — shoot a slice without re-shooting
   the settled concepts */
const WC = process.env.DW_CONCEPT;
const WS = process.env.DW_STEPS ? process.env.DW_STEPS.split(",").map(Number) : null;
const SHOTS_ = SHOTS.filter((s) => (!WC || s.concept === WC) && (!WS || WS.includes(s.step)));

const server = await ensureStandaloneServer();
if (!server.up) { console.error("✗ the standalone server did not come up"); process.exit(1); }
const BASE = server.base;
console.log("server", BASE);
const browser = await launchChromium();
if (!browser) { console.error("✗ chromium unavailable"); await server.stop(); process.exit(1); }

let fail = 0;
for (const { concept, step } of SHOTS_) {
  const rec = getContentRecord(concept);
  if (!rec) { console.error(`✗ no content record for ${concept}`); process.exit(2); }
  const DUR = { ar: rec.steps.ar.map((s) => s.duration), en: rec.steps.en.map((s) => s.duration) };
  const outDir = resolve(OUT_ROOT, concept);
  mkdirSync(outDir, { recursive: true });
  for (const lang of ["ar", "en"]) {
    for (const variant of ["entry", "rest"]) {
      const name = `${concept}-s${step}-${lang}-390-${variant}-after.png`;
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
      const page = await ctx.newPage();
      try {
        await page.goto(`${BASE}/${lang}/python/${concept}?step=${step}`, { waitUntil: "load", timeout: 120000 });
        await page.waitForSelector("svg.dw-stage-svg", { timeout: 60000 });
        const accept = page.locator(".terms-accept");
        if (await accept.isVisible().catch(() => false)) {
          await accept.click();
          await page.waitForTimeout(300);
        }
        await page.waitForTimeout(2500); // fonts + framer entrance settle

        /* pause FIRST — the pinned player may auto-play; the toggle's
           aria-label says what clicking DOES: «إيقاف مؤقت»/pause means
           currently playing → click it. */
        await page.evaluate(() => {
          const toggle = document.querySelector('button[aria-label="إيقاف مؤقت"], button[aria-label="Pause"], button[aria-label*="pause" i]');
          if (toggle) toggle.click();
        });
        await page.waitForTimeout(250);

        if (variant === "rest") {
          /* duration-mapped seek deep into THIS step: fraction =
             (prefix + 0.99·dur) / total → ×5 equal segments → click the
             right segment at the right local x (RTL mirrors raw). */
          const durs = DUR[lang];
          const total = durs.reduce((a, b) => a + b, 0);
          const prefix = durs.slice(0, step - 1).reduce((a, b) => a + b, 0);
          const fTarget = (prefix + 0.99 * durs[step - 1]) / total;
          const fi = fTarget * 5;
          const i = Math.min(Math.floor(fi), 4);
          const local = Math.min(0.995, Math.max(0.005, fi - i));
          const segLabel = (n) => (lang === "ar" ? `الخطوة ${n} من 5` : `Step ${n} of 5`);
          const btn = page.locator(`button[aria-label="${segLabel(i + 1)}"]`).first();
          const box = await btn.boundingBox();
          if (!box) throw new Error("no segment box");
          const dir = await page.evaluate(() => document.documentElement.dir);
          const raw = dir === "rtl" ? 1 - local : local;
          await btn.click({ position: { x: Math.max(2, Math.round(box.width * raw)), y: Math.round(box.height / 2) }, timeout: 5000 });
          await page.waitForTimeout(150);
          /* verify the N/5 counter — the click MUST have landed in step */
          const counter = await page.evaluate(() => {
            const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
            return el ? Number(el.textContent.trim().split("/")[0]) : -1;
          });
          if (counter !== step) {
            const f2 = (prefix + 0.965 * durs[step - 1]) / total;
            const fi2 = f2 * 5;
            const i2 = Math.min(Math.floor(fi2), 4);
            const local2 = Math.min(0.995, Math.max(0.005, fi2 - i2));
            const btn2 = page.locator(`button[aria-label="${segLabel(i2 + 1)}"]`).first();
            const box2 = (await btn2.boundingBox()) || box;
            const raw2 = dir === "rtl" ? 1 - local2 : local2;
            await btn2.click({ position: { x: Math.max(2, Math.round(box2.width * raw2)), y: Math.round(box2.height / 2) }, timeout: 5000 });
            await page.waitForTimeout(300);
            const c2 = await page.evaluate(() => {
              const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
              return el ? Number(el.textContent.trim().split("/")[0]) : -1;
            });
            if (c2 !== step) throw new Error(`counter ${c2} != step ${step} after retry`);
          }
          /* the seek's re-render re-runs the inline animate one-shots —
             wait them out (d15-line-shots measured ≤ 4.5 s) */
          await page.waitForTimeout(5000);
        } else {
          /* entry: the counter must still read this step */
          const counter = await page.evaluate(() => {
            const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
            return el ? Number(el.textContent.trim().split("/")[0]) : -1;
          });
          if (counter !== step) throw new Error(`entry counter ${counter} != step ${step} (drifted)`);
        }

        /* scroll the stage card into view, then full viewport (L21 framing) */
        await page.evaluate(() => {
          const svg = document.querySelector("svg.dw-stage-svg");
          if (svg) { const c = svg.closest("section, div"); (c ?? svg).scrollIntoView({ block: "start", behavior: "instant" }); }
          if (svg) window.scrollBy(0, -70); // sticky header clearance
        });
        await page.waitForTimeout(400);
        await page.screenshot({ path: resolve(outDir, name), timeout: 30000 });
        console.log("ok", name);
      } catch (e) {
        fail++;
        console.log("FAIL", name, String(e).slice(0, 160));
      }
      await ctx.close();
    }
  }
}
await browser.close();
await server.stop();
console.log(fail === 0 ? "all shots ok" : `${fail} shots FAILED`);
process.exit(fail === 0 ? 0 : 1);
