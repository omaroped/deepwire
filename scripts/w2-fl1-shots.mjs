/* W2 — FL1-box2 evidence (FINISH-LINE §1 box 2, ORDERS Oct 31 22:35).
   Per concept + step + lang + width: ONE full page shot (before/after via
   DW_TAG) + optional zoom crop of the offending region. Deep-links
   ?step=N, clicks the transport pause, waits for the settle budget.
   Crops are stage-coord (960×540 viewBox) or "vp" (raw viewport px).
   DW_ONLY=<lang>-w<width>-s<step> retakes one frame. No product changes.
   Usage: DW_CONCEPT=ports DW_STEPS=2 DW_WIDTHS=390,360 DW_TAG=-before bun scripts/w2-fl1-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const CONCEPT = process.env.DW_CONCEPT ?? "firewall";
const STEPS = (process.env.DW_STEPS ?? "1").split(",").map(Number);
const WIDTHS = (process.env.DW_WIDTHS ?? "390").split(",").map(Number);
const ONLY = process.env.DW_ONLY ?? "";
const TAG = process.env.DW_TAG ?? "";
const CROPS = process.env.DW_CROP ? JSON.parse(process.env.DW_CROP) : {};
const OUT = resolve(`docs/evidence/D/FL1-box2/${CONCEPT}`);
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const hashes = [];
for (const lang of ["ar", "en"]) {
  for (const W of WIDTHS) {
    const H = W === 1440 ? 900 : W === 360 ? 740 : 844;
    for (const step of STEPS) {
      if (ONLY && ONLY !== `${lang}-w${W}-s${step}`) continue;
      const page = await browser.newPage({
        viewport: { width: W, height: H },
        deviceScaleFactor: W === 1440 ? 1 : 2,
        isMobile: W !== 1440,
        hasTouch: W !== 1440,
      });
      await page.goto(`${BASE}/${lang}/networking/${CONCEPT}?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
      await page.waitForTimeout(2800);
      const accept = page.locator(".terms-accept");
      if (await accept.isVisible().catch(() => false)) { await accept.click().catch(() => {}); await page.waitForTimeout(250); }
      const pauseSel = lang === "ar" ? '[aria-label="إيقاف مؤقت"]' : '[aria-label="Pause"]';
      const pb = page.locator(pauseSel).first();
      if (await pb.isVisible().catch(() => false)) { await pb.click().catch(() => {}); await page.waitForTimeout(900); }
      /* frame the stage: the pause click auto-scrolls; bring the stage
         top back into view so the full frame is the evidence */
      await page.evaluate(() => {
        const svg = document.querySelector("svg.dw-stage-svg") ||
          [...document.querySelectorAll("svg")].find((s) => {
            const vb = s.viewBox && s.viewBox.baseVal;
            return vb && vb.width >= 400 && s.querySelector("text.svg-lbl");
          });
        if (!svg) return;
        const r = svg.getBoundingClientRect();
        if (r.top < 0 || r.top > 120) window.scrollTo(0, window.scrollY + r.top - 8);
      }).catch(() => {});
      await page.waitForTimeout(350);
      const full = `${OUT}/fl1-${CONCEPT}-${lang}-s${step}${TAG}-${W}.png`;
      await page.screenshot({ path: full });
      hashes.push(full);
      const c = CROPS[String(step)] ?? null;
      if (c) {
        let clip = { x: c.x, y: c.y, width: c.w, height: c.h };
        if (c.mode !== "vp") {
          const box = await page.evaluate(() => {
            const svg =
              document.querySelector("svg.dw-stage-svg") ||
              [...document.querySelectorAll("svg")].find((s) => {
                const vb = s.viewBox && s.viewBox.baseVal;
                return vb && vb.width >= 400 && s.querySelector("text.svg-lbl");
              });
            if (!svg) return null;
            return svg.getBoundingClientRect();
          });
          if (box) {
            const sx = box.width / 960;
            clip = {
              x: Math.max(0, box.x + c.x * sx),
              y: Math.max(0, box.y + c.y * (box.height / 540)),
              width: Math.min(c.w * sx, W * 2),
              height: Math.min(c.h * (box.height / 540), H * 2),
            };
          }
        }
        const crop = `${OUT}/fl1-${CONCEPT}-${lang}-s${step}-zoom-${c.name}${TAG}-${W}.png`;
        await page.screenshot({ path: crop, clip });
        hashes.push(crop);
      }
      await page.close();
      console.log(`shot ${lang} w${W} s${step}${TAG}`);
    }
  }
}
await browser.close();
const { readFile } = await import("node:fs/promises");
const lines = [];
for (const f of hashes) lines.push(`${createHash("md5").update(await readFile(f)).digest("hex")}  ${f.split("/").pop()}`);
writeFileSync(`${OUT}/MD5SUMS${TAG ? `-${TAG.replace(/^-/, "")}` : ""}.txt`, lines.join("\n") + "\n");
console.log(`done (${hashes.length} files)`);
