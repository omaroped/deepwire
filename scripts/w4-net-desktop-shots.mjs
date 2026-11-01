/* W4 — the desktop fix-round evidence shooter (FINISH-LINE line 18 order:
   the http-https + tls desktop fix round, one scene per commit). Per
   concept + step + lang + width: ONE full page shot (before/after via
   DW_TAG) + a stage-coord zoom crop of the fixed region. Deep-links
   ?step=N, clicks the transport pause, waits for the settle budget.
   Adapted from scripts/w3b-fw-dns-shots.mjs (the Director-ACCEPTED
   5061a4bb evidence capture) — same capture contract: before = the
   pre-fix tree served by `next dev -p 3210`, after = the fix commit's
   tree; every frame read against its caption at capture time.
   Usage:
     DW_CONCEPT=http-https DW_STEPS=2 DW_WIDTHS=1440 DW_TAG=-s2desk-before \
     DW_CROP='{"2":{"x":330,"y":50,"w":360,"h":150,"name":"hint-server"}}' \
     bun scripts/w4-net-desktop-shots.mjs                                        */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const CONCEPT = process.env.DW_CONCEPT ?? "http-https";
const STEPS = (process.env.DW_STEPS ?? "2").split(",").map(Number);
const WIDTHS = (process.env.DW_WIDTHS ?? "1440").split(",").map(Number);
const TAG = process.env.DW_TAG ?? "";
const CROPS = process.env.DW_CROP ? JSON.parse(process.env.DW_CROP) : {};
const OUT = resolve(`docs/evidence/D/D14/net/${CONCEPT}/unroll`);
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const hashes = [];
for (const lang of ["ar", "en"]) {
  for (const W of WIDTHS) {
    const H = W === 1440 ? 900 : W === 360 ? 740 : 844;
    for (const step of STEPS) {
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
      /* frame the stage: bring the stage top back into view so the full
         frame is the evidence (the w3b capture contract) */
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
      const full = `${OUT}/w4-${CONCEPT}-${lang}-s${step}${TAG}-${W}.png`;
      await page.screenshot({ path: full });
      hashes.push(full);
      const c = CROPS[String(step)] ?? null;
      if (c) {
        let clip = { x: c.x, y: c.y, width: c.w, height: c.h };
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
        const crop = `${OUT}/w4-${CONCEPT}-${lang}-s${step}-zoom-${c.name}${TAG}-${W}.png`;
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
