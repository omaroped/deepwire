/* D4l evidence — the MOBILE composition (viewBox 390×680) at AR 390:
   all five steps + the s4 hole drag, plus one EN step for the locale
   proof. The drag calibration reads the ring's DOM r/cx/cy — no magic
   constants. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D4");
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const VP = { width: 390, height: 844 };

async function shoot(locale, tag, withHoleDrag) {
  const ctx = await browser.newContext({ viewport: VP });
  const page = await ctx.newPage();
  for (const step of [1, 2, 3, 4, 5]) {
    await page.goto(`${BASE}/${locale}/robotics/rb-ik?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(step === 2 ? 3400 : 1600);
    const svg = page.locator('svg[viewBox="0 0 390 680"]').first();
    const title = await svg.locator("text").first().textContent();
    console.log(`  ${tag} s${step} title: ${title?.trim()}`);
    if (withHoleDrag && step === 4) {
      await svg.screenshot({ path: resolve(OUT, `rb-ik-s4-${tag}.png`) });
      console.log(`  rb-ik-s4-${tag}.png (outside default)`);
      await page.evaluate(() => {
        const svg = document.querySelector('svg[viewBox="0 0 390 680"]');
        const ring = [...svg.querySelectorAll("circle")].find(
          (c) => c.getAttribute("stroke-dasharray") && parseFloat(c.getAttribute("r") ?? "0") > 100
        );
        const S = parseFloat(ring.getAttribute("r")) / 0.9;
        const BX = parseFloat(ring.getAttribute("cx"));
        const BY = parseFloat(ring.getAttribute("cy"));
        const r = svg.getBoundingClientRect();
        const px = (w) => ({
          x: r.left + ((BX + w.x * S) / 390) * r.width,
          y: r.top + ((BY - w.y * S) / 680) * r.height,
        });
        const g = [...svg.querySelectorAll("g")].find((el) => (el.getAttribute("style") ?? "").includes("grab"));
        const a = px({ x: 1.02, y: 0.3 });
        const b = px({ x: 0.035, y: 0.02 });
        const ev = (type, p) =>
          new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 7, isPrimary: true, clientX: p.x, clientY: p.y, pointerType: "mouse" });
        g.dispatchEvent(ev("pointerdown", a));
        for (let k = 1; k <= 10; k++) {
          g.dispatchEvent(ev("pointermove", { x: a.x + ((b.x - a.x) * k) / 10, y: a.y + ((b.y - a.y) * k) / 10 }));
        }
        g.dispatchEvent(ev("pointerup", b));
      });
      await page.waitForTimeout(500);
    }
    const name = withHoleDrag && step === 4 ? `rb-ik-s4-${tag}-hole.png` : `rb-ik-s${step}-${tag}.png`;
    await svg.screenshot({ path: resolve(OUT, name) });
    console.log(`  ${name}`);
  }
  await ctx.close();
}

await shoot("ar", "ar-390m", true);
await shoot("en", "en-390m", false);
await browser.close();
console.log("mobile battery done");
