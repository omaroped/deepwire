/* w1 — py-functions s3 settled check (Director: "the vars and call boxes
   must show «أهلاً سارة»"). Shoots the RETURN step (1-based s3) SETTLED:
   - 1440×900 audit probe at stepT=1 (0-based step=2), ar+en;
   - 390×844 real learner page ?step=3, entry + rest (pause → segment seek
     to local 0.87 → stepT≈0.99 → the vars table docked), ar+en.
   Output docs/evidence/D/D17/py-functions/s3-check-*.png */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3200";
const OUT = resolve("docs/evidence/D/D17/py-functions");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
let fail = 0;

async function probe(lang) {
  const name = `s3-check-${lang}-1440-rest.png`;
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/ar/audit?scene=py-functions&lang=${lang}&mode=guided&step=2&stepT=1`,
      { waitUntil: "networkidle", timeout: 60000 });
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
    await page.waitForSelector("svg.dw-stage-svg", { timeout: 20000 });
    await page.waitForTimeout(2800); // entrance + the 2.9 s dock choreography settle
    await page.locator("svg.dw-stage-svg").first().screenshot({ path: resolve(OUT, name) });
    console.log("ok", name);
  } catch (e) { fail++; console.log("FAIL", name, String(e).slice(0, 140)); }
  await ctx.close();
}

async function phone(lang, variant) {
  const name = `s3-check-${lang}-390-${variant}.png`;
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/${lang}/python/py-functions?step=3`, { waitUntil: "domcontentloaded", timeout: 120000 });
    await page.waitForSelector("svg.dw-stage-svg", { timeout: 60000 });
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
    await page.waitForTimeout(2500);
    if (variant === "rest") {
      await page.evaluate(() => {
        const toggle = document.querySelector('button[aria-label="إيقاف مؤقت"], button[aria-label="Pause"], button[aria-label*="pause" i]');
        if (toggle) toggle.click();
      });
      await page.waitForTimeout(250);
      const done = await page.evaluate(() => {
        const groups = [...document.querySelectorAll('[role="group"]')].filter((g) => g.querySelectorAll("button").length >= 5);
        const btn = groups[0]?.querySelectorAll("button")[2];
        if (!btn) return "no-btn";
        const r = btn.getBoundingClientRect();
        const rtl = document.documentElement.dir === "rtl";
        const local = 0.87;
        const x = r.left + (rtl ? 1 - local : local) * r.width;
        btn.dispatchEvent(new MouseEvent("click", { clientX: x, clientY: r.top + r.height / 2, bubbles: true }));
        return "clicked";
      });
      if (done !== "clicked") console.log(`rest-seek: ${done}`);
      await page.waitForTimeout(1400); // the ribbon docks at s≈0.36..0.5
    }
    await page.evaluate(() => {
      const svg = document.querySelector("svg.dw-stage-svg");
      if (svg) { const c = svg.closest("section, div"); (c ?? svg).scrollIntoView({ block: "start", behavior: "instant" }); }
      if (svg) window.scrollBy(0, -70);
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: resolve(OUT, name), timeout: 30000 });
    console.log("ok", name);
  } catch (e) { fail++; console.log("FAIL", name, String(e).slice(0, 140)); }
  await ctx.close();
}

for (const lang of ["ar", "en"]) {
  await probe(lang);
  await phone(lang, "entry");
  await phone(lang, "rest");
}
await browser.close();
console.log(fail === 0 ? "all shots ok" : `${fail} shots FAILED`);
process.exit(fail === 0 ? 0 : 1);
