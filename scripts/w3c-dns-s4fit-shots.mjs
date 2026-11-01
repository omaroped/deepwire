/* W3C — the dns s4 fit re-shoot per ORDERS 09:18: the after-frames must be
   shot FROM A PUSHED HASH (the 02fab50e rejection: the frames proved nothing
   about dev). This runner is pointed at a production standalone server built
   from the pushed tip; it records the git hash it was run on into the log.
   Per lang × width at ?step=4: ONE full-page shot + a stage-coord zoom crop
   of the lifted band (the A-record card 232..360 + the return pill row 404).
   Same capture contract as scripts/w3b-fw-dns-shots.mjs (itself adapted from
   scripts/w2-fl1-shots.mjs). OUT is the s4fit after2 dir — append-only, the
   rejected round's before/ and after/ are never touched.
   Usage:
     DW_BASE=http://localhost:3210 bun scripts/w3c-dns-s4fit-shots.mjs       */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const CONCEPT = process.env.DW_CONCEPT ?? "dns";
const STEPS = (process.env.DW_STEPS ?? "4").split(",").map(Number);
const WIDTHS = (process.env.DW_WIDTHS ?? "1440,390,360").split(",").map(Number);
const TAG = process.env.DW_TAG ?? "-after2";
const CROPS = process.env.DW_CROP
  ? JSON.parse(process.env.DW_CROP)
  : { 4: { x: 40, y: 170, w: 880, h: 350, name: "band" } };
const OUT = resolve("docs/evidence/D/FL1/dns/s4fit/after2");
mkdirSync(OUT, { recursive: true });

const HASH = execSync("git rev-parse --short=8 HEAD").toString().trim();
const stamp = `# shot from pushed hash ${HASH} at ${new Date().toISOString()}`;
console.log(stamp);

const browser = await chromium.launch();
const hashes = [];
const log = [stamp];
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
         frame is the evidence (same as the FL1 shooter) */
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
      const full = `${OUT}/fl1-${CONCEPT}-s${step}-${lang}${TAG}-${W}.png`;
      await page.screenshot({ path: full });
      hashes.push(full);
      log.push(`${lang} w${W} s${step}: ${full}`);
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
        const crop = `${OUT}/fl1-${CONCEPT}-s${step}-${lang}-zoom-${c.name}${TAG}-${W}.png`;
        await page.screenshot({ path: crop, clip });
        hashes.push(crop);
        log.push(`${lang} w${W} s${step} zoom: ${crop}`);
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
writeFileSync(`${OUT}/MD5SUMS${TAG}.txt`, lines.join("\n") + "\n");
writeFileSync(`${OUT}/SHOT-LOG${TAG}.txt`, log.join("\n") + "\n");
console.log(`done (${hashes.length} files) from ${HASH}`);
