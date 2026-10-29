/* W2 / g1 — DHCP phone-scene evidence (L13, ORDERS 17:11 / 17:55 lane).
   10 full-viewport 390×844 PNGs (5 steps × AR/EN) + 10 zoom crops
   (ORDERS 15:07 item 3: every VIEWED line cites the crop that proves
   its tightest label) into docs/evidence/D/D14/net/dhcp/. Also audits
   rendered font sizes at both 390 px and 360 px (every visible text
   node ≥ 12 px).
   Usage: DW_BASE=http://localhost:3210 bun scripts/w2-dhcp-scene-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const OUT = resolve("docs/evidence/D/D14/net/dhcp");
mkdirSync(OUT, { recursive: true });

/* the zoom-crop window per step, in stage coords of the 960×540
   viewBox — each one frames the frame's tightest label pair */
const CROPS = {
  1: { x: 450, y: 76, w: 480, h: 326, name: "id-card" },
  2: { x: 130, y: 320, w: 700, h: 200, name: "broadcast-header" },
  3: { x: 100, y: 250, w: 760, h: 280, name: "offer-bundle" },
  4: { x: 120, y: 210, w: 720, h: 330, name: "dora-stamp" },
  5: { x: 90, y: 270, w: 780, h: 245, name: "lease-renewal" },
};

const browser = await chromium.launch();
const hashes = [];
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/dhcp?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    /* the mobile composition is step-static (authored fades) — wait for
       the settle, then verify the MDhcpStage svg is actually visible */
    await page.waitForTimeout(3400);
    const stageOk = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().height > 150);
      return svgs.length > 0;
    });
    if (!stageOk) failures.push(`s${step} ${lang}: stage svg not visible`);
    /* verify rendered text ≥ 12 px at 390 px */
    const min390 = await page.evaluate(() => {
      const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
      if (!svg) return 0;
      const scale = svg.getBoundingClientRect().width / 960;
      const texts = [...svg.querySelectorAll("text")].filter((t) => {
        const st = getComputedStyle(t);
        return st.opacity !== "0" && st.visibility !== "hidden" && t.getBoundingClientRect().width > 0;
      });
      return Math.min(...texts.map((t) => parseFloat(getComputedStyle(t).fontSize) * scale));
    });
    if (min390 < 12) failures.push(`s${step} ${lang} @390: min text ${min390.toFixed(2)}px < 12px`);
    const f = resolve(OUT, `w2-dhcp-m-${lang}-s${step}-390.png`);
    await page.screenshot({ path: f, fullPage: false });
    hashes.push(`${createHash("md5").update(await (await import("node:fs/promises")).readFile(f)).digest("hex")}  ${f.split("/").pop()}`);
    /* the zoom crop proves the tightest label (ORDERS 15:07 item 3) */
    const c = CROPS[step];
    const clip = await page.evaluate(({ cx, cy, cw, ch }) => {
      const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
      const b = svg.getBoundingClientRect();
      return { x: b.left + (cx / 960) * b.width, y: b.top + (cy / 540) * b.height, width: (cw / 960) * b.width, height: (ch / 540) * b.height };
    }, { cx: c.x, cy: c.y, cw: c.w, ch: c.h });
    const pad = 6;
    const crop = resolve(OUT, `w2-dhcp-m-${lang}-s${step}-zoom-${c.name}.png`);
    await page.screenshot({
      path: crop,
      clip: { x: Math.max(0, clip.x - pad), y: Math.max(0, clip.y - pad), width: clip.width + 2 * pad, height: clip.height + 2 * pad },
    });
    hashes.push(`${createHash("md5").update(await (await import("node:fs/promises")).readFile(crop)).digest("hex")}  ${crop.split("/").pop()}`);
    /* verify rendered text ≥ 12 px at 360 px */
    await page.setViewportSize({ width: 360, height: 800 });
    await page.waitForTimeout(200);
    const min360 = await page.evaluate(() => {
      const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 140);
      if (!svg) return 0;
      const scale = svg.getBoundingClientRect().width / 960;
      const texts = [...svg.querySelectorAll("text")].filter((t) => {
        const st = getComputedStyle(t);
        return st.opacity !== "0" && st.visibility !== "hidden" && t.getBoundingClientRect().width > 0;
      });
      return Math.min(...texts.map((t) => parseFloat(getComputedStyle(t).fontSize) * scale));
    });
    if (min360 < 12) failures.push(`s${step} ${lang} @360: min text ${min360.toFixed(2)}px < 12px`);
    console.log(`shot ${lang} s${step} + zoom ${c.name} (min390=${min390.toFixed(2)}px, min360=${min360.toFixed(2)}px)`);
    await page.close();
  }
}
writeFileSync(resolve(OUT, "MD5SUMS.txt"), hashes.join("\n") + "\n");
await browser.close();
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("done");
