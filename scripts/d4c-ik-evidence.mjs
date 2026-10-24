/* D4c evidence — rb-ik: AR 1440 (5 steps) + s4 hole-state (dragged) +
   EN 1440 + AR 390. The s4 hole shot DRAGS the handle into the hole —
   the interaction itself is part of the proof. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D4");
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();

async function shoot(locale, vp, tag, withHoleDrag) {
  /* a FRESH context per locale: the lang cookie from one visit poisoned
     the next (the EN shots were byte-identical to AR — Director 23:50 #2) */
  const ctx = await browser.newContext({ viewport: vp });
  const page = await ctx.newPage();
  for (const step of [1, 2, 3, 4, 5]) {
    await page.goto(`${BASE}/${locale}/robotics/rb-ik?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(step === 2 ? 3600 : 1800);
    /* prove the locale honestly: the scene title must match it */
    const title = await page.locator('svg[viewBox="0 0 960 540"] text').first().textContent();
    console.log(`  ${tag} s${step} title: ${title?.trim()}`);
    if (withHoleDrag && step === 4) {
      /* the OUTSIDE state first (the default) — then drag into the hole */
      await page.locator('svg[viewBox="0 0 960 540"]').first().screenshot({ path: resolve(OUT, `rb-ik-s4-${tag}.png`) });
      console.log(`  rb-ik-s4-${tag}.png (outside default)`);
      /* drag the handle from the outside default INTO the inner hole.
         The world→page map is CALIBRATED from the DOM: the outer ring's
         r = 0.9·S and cx/cy = the base — no magic constants. */
      await page.evaluate(() => {
        const svg = document.querySelector('svg[viewBox="0 0 960 540"]');
        const ring = [...svg.querySelectorAll("circle")].find(
          (c) => c.getAttribute("stroke-dasharray") && parseFloat(c.getAttribute("r") ?? "0") > 100
        );
        const S = parseFloat(ring.getAttribute("r")) / 0.9;
        const BX = parseFloat(ring.getAttribute("cx"));
        const BY = parseFloat(ring.getAttribute("cy"));
        const r = svg.getBoundingClientRect();
        const px = (w) => ({
          x: r.left + ((BX + w.x * S) / 960) * r.width,
          y: r.top + ((BY - w.y * S) / 540) * r.height,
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
    await page.locator('svg[viewBox="0 0 960 540"]').first().screenshot({ path: resolve(OUT, name) });
    console.log(`  ${name}`);
  }
  await ctx.close();
}

await shoot("ar", { width: 1440, height: 900 }, "ar-1440", true);
await shoot("en", { width: 1440, height: 900 }, "en-1440", false);
/* the 390 pass lives in d4l-390-evidence.mjs — the D4l mobile composition
   renders a 390×680 viewBox at phone widths, not this 960×540 stage */
await browser.close();
