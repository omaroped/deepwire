/* w2c label-width measurement — dump every stage label's user-unit advance width.
 * Env: DW_URL. Prints [locale] "text" width_u (getComputedTextLength = user units). */
import { chromium } from "playwright";

const url = process.env.DW_URL;
const SEED = `(function(){
  try { localStorage.setItem("deepwire-terms-v1", '{"state":{"accepted":true},"version":1}'); } catch {}
  localStorage.setItem("deepwire-settings-v1", '{"state":{"paused":true,"cameraHintDismissed":true,"tiltHintDismissed":true},"version":1}');
})();`;

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  const langUrl = url.replace(/\/(ar|en)\//, `/${lang}/`);
  await page.goto(langUrl, { waitUntil: "load", timeout: 45000 });
  console.log(`== ${lang} == ${langUrl}`);
  await page.waitForSelector("svg.dw-stage-svg, svg[viewBox='0 0 960 540']", { timeout: 20000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  const total = await page.evaluate(() => {
    const el = [...document.querySelectorAll("span")].find((s) => /^\d+\/\d+$/.test((s.textContent || "").trim()));
    return el ? Number(el.textContent.trim().split("/")[1]) : 1;
  });
  console.log(`steps ${total}`);
  for (let s = 1; s <= total; s++) {
    await page.waitForTimeout(1700);
    const rows = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll("svg")].filter((v) => {
        const vb = v.viewBox && v.viewBox.baseVal;
        return vb && vb.width >= 400 && v.querySelector("text.svg-lbl");
      });
      const stage = svgs.sort((a, b) => b.querySelectorAll("text.svg-lbl").length - a.querySelectorAll("text.svg-lbl").length)[0];
      if (!stage) return [];
      return [...stage.querySelectorAll("text.svg-lbl")].map((t) => {
        let w = 0;
        try { w = t.getComputedTextLength(); } catch {}
        return { txt: (t.textContent || "").trim().slice(0, 34), w: Math.round(w * 10) / 10 };
      });
    });
    for (const r of rows) console.log(`  s${s} "${r.txt}" ${r.w}u`);
    if (s >= total) break;
    const btn = page.locator('button[aria-label="الخطوة التالية"], button[aria-label="Next step"]').first();
    if (!(await btn.click({ timeout: 5000 }).then(() => true).catch(() => false))) break;
  }
  await ctx.close();
}
await browser.close();
