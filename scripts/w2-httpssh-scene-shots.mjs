/* W2 / g1 — http-https phone-scene evidence (L13, ORDERS 17:11 & 17:55).
   10 full-viewport 390×844 PNGs (5 steps × AR/EN) + 10 zoom crops into
   docs/evidence/D/D14/net/http-https/, plus 390 px and 360 px rendered
   font-size verification (≥ 12 px). http-https is now phoneHidden: false
   in meta.yaml so no CSS override is required.
   Usage: DW_BASE=http://localhost:3210 bun scripts/w2-httpssh-scene-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const OUT = resolve("docs/evidence/D/D14/net/http-https");
mkdirSync(OUT, { recursive: true });

/* Per-step zoom regions in the 960×540 SVG viewBox:
   s1: browser URL bar + request headers card (x: 30..815, y: 80..535)
   s2: weather browser card + bodyLabel (x: 200..760, y: 310..535)
   s3: 2x2 verb cards incl. DELETE & articles/7 (x: 30..930, y: 105..510)
   s4: 2x2 status stamps + 380u family pills (x: 30..930, y: 65..490)
   s5: padlock URL bar + TLS tunnel + GET /weather chip (x: 25..760, y: 110..365) */
const ZOOMS = {
  1: { name: "request-headers", vx: 30, vy: 80, vw: 785, vh: 455 },
  2: { name: "weather-body", vx: 200, vy: 310, vw: 560, vh: 225 },
  3: { name: "verbs-grid", vx: 30, vy: 105, vw: 900, vh: 405 },
  4: { name: "family-pills", vx: 30, vy: 65, vw: 900, vh: 425 },
  5: { name: "https-tunnel", vx: 25, vy: 110, vw: 735, vh: 255 },
};

const browser = await chromium.launch();
const hashes = [];
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto(`${BASE}/${lang}/networking/http-https?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(3400);

    const metrics390 = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().height > 150);
      if (svgs.length === 0) return { ok: false };
      const svg = svgs[0];
      const r = svg.getBoundingClientRect();
      const texts = [...svg.querySelectorAll("text")].map((t) => ({
        text: (t.textContent || "").trim(),
        h: t.getBoundingClientRect().height,
      })).filter((t) => t.text.length > 0);
      const minTextPx = Math.min(...texts.map((t) => t.h));
      return { ok: true, rect: { x: r.x, y: r.y, w: r.width, h: r.height }, minTextPx };
    });
    if (!metrics390.ok) failures.push(`s${step} ${lang}: stage svg not visible at 390`);
    if (metrics390.ok && metrics390.minTextPx < 12) {
      failures.push(`s${step} ${lang} @390: min text height ${metrics390.minTextPx.toFixed(2)}px < 12px`);
    }

    const f = resolve(OUT, `w2-https-m-${lang}-s${step}-390.png`);
    await page.screenshot({ path: f, fullPage: false });
    hashes.push(`${createHash("md5").update(await readFile(f)).digest("hex")}  ${f.split("/").pop()}`);

    if (metrics390.ok) {
      const z = ZOOMS[step];
      const { x, y, w, h } = metrics390.rect;
      const clip = {
        x: Math.max(0, Math.floor(x + (z.vx / 960) * w)),
        y: Math.max(0, Math.floor(y + (z.vy / 540) * h)),
        width: Math.ceil((z.vw / 960) * w),
        height: Math.ceil((z.vh / 540) * h),
      };
      const zf = resolve(OUT, `w2-https-m-${lang}-s${step}-zoom-${z.name}.png`);
      await page.screenshot({ path: zf, clip });
      hashes.push(`${createHash("md5").update(await readFile(zf)).digest("hex")}  ${zf.split("/").pop()}`);
    }

    await page.setViewportSize({ width: 360, height: 800 });
    await page.waitForTimeout(300);
    const metrics360 = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().height > 150);
      if (svgs.length === 0) return { ok: false };
      const svg = svgs[0];
      const texts = [...svg.querySelectorAll("text")].map((t) => ({
        text: (t.textContent || "").trim(),
        h: t.getBoundingClientRect().height,
      })).filter((t) => t.text.length > 0);
      return { ok: true, minTextPx: Math.min(...texts.map((t) => t.h)) };
    });
    if (!metrics360.ok || metrics360.minTextPx < 12) {
      failures.push(`s${step} ${lang} @360: min text height ${metrics360.minTextPx?.toFixed(2)}px < 12px`);
    }

    console.log(`shot ${lang} s${step} + zoom ${ZOOMS[step].name} (min390=${metrics390.minTextPx?.toFixed(2)}px, min360=${metrics360.minTextPx?.toFixed(2)}px)`);
    await context.close();
  }
}
writeFileSync(resolve(OUT, "MD5SUMS.txt"), hashes.join("\n") + "\n");
await browser.close();
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("done");
