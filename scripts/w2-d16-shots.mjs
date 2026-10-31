/* W2 — D16 header/table truth evidence (FINISH-LINE D16, ORDERS 02:16).
   Per concept + step + lang: ONE full 390×844 page shot + ONE zoom crop
   of the offending header/table region. The capture reuses the house
   gates: mobile frames pass by default (the mobile composition is
   step-static), desktop widths would need the marker gate (not used in
   this lane — all shots are 390).
   Crops are stage-coord (960×540 viewBox) or "panel" (the HTML panel
   box under the stage, for MRow values that live outside the SVG).
   DW_ONLY=<lang>-s<step> retakes one frame. DW_TAG=<tag> suffixes the
   filenames (before/after rounds). No product code changes.
   Usage: DW_CONCEPT=firewall DW_STEPS=2 DW_CROP='{"2":{"x":40,"y":90,"w":640,"h":360,"name":"rules-table"}}' bun scripts/w2-d16-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const CONCEPT = process.env.DW_CONCEPT ?? "firewall";
const STEPS = (process.env.DW_STEPS ?? "1").split(",").map(Number);
const ONLY = process.env.DW_ONLY ?? "";
const TAG = process.env.DW_TAG ?? "";
const W = Number(process.env.DW_WIDTH ?? 390);
const H = W === 360 ? 740 : 844;
const CROPS = process.env.DW_CROP ? JSON.parse(process.env.DW_CROP) : {};
const OUT = resolve(`docs/evidence/D/D16/${CONCEPT}`);
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const hashes = [];
for (const lang of ["ar", "en"]) {
  for (const step of STEPS) {
    if (ONLY && ONLY !== `${lang}-s${step}`) continue;
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    await page.goto(`${BASE}/${lang}/networking/${CONCEPT}?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
    await page.waitForTimeout(2800);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click().catch(() => {}); await page.waitForTimeout(250); }
    const pauseSel = lang === "ar" ? '[aria-label="إيقاف مؤقت"]' : '[aria-label="Pause"]';
    const pb = page.locator(pauseSel).first();
    if (await pb.isVisible().catch(() => false)) { await pb.click().catch(() => {}); await page.waitForTimeout(900); }
    const full = `${OUT}/d16-${CONCEPT}-${lang}-s${step}${TAG}-${W}.png`;
    await page.screenshot({ path: full });
    hashes.push(full);
    /* the crop: "vp" = raw viewport px; stage coords map through the live
       SVG box; panel crops use the teaching-panel element box directly */
    const c = CROPS[String(step)];
    if (c) {
      let clip = { x: c.x, y: c.y, width: c.w, height: c.h };
      if (c.mode !== "vp") {
        const box = await page.evaluate((mode) => {
          if (mode === "panel") {
            const p = [...document.querySelectorAll("div")].find((d) => d.getAttribute("class")?.includes("panel") || d.querySelector("svg.dw-stage-svg"));
            const svg = document.querySelector("svg.dw-stage-svg");
            const card = svg?.closest("div")?.parentElement;
            const r = (card || document.body).getBoundingClientRect();
            return { x: r.x, y: r.bottom - Math.min(220, r.height * 0.4), width: r.width, height: Math.min(220, r.height * 0.4) };
          }
          const svg = document.querySelector("svg.dw-stage-svg") || [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 120);
          const r = svg.getBoundingClientRect();
          return { x: r.x, y: r.y, width: r.width, height: r.height };
        }, c.mode);
        const sx = box.width / 960;
        clip = {
          x: Math.max(0, box.x + c.x * sx),
          y: Math.max(0, box.y + (c.mode === "panel" ? 0 : c.y * (box.height / 540))),
          width: Math.min(c.w * sx, W * 2),
          height: Math.min(c.h * (c.mode === "panel" ? 1 : box.height / 540), H * 2),
        };
      }
      const crop = `${OUT}/d16-${CONCEPT}-${lang}-s${step}-zoom-${c.name}${TAG}.png`;
      await page.screenshot({ path: crop, clip });
      hashes.push(crop);
    }
    await page.close();
    console.log(`shot ${lang} s${step}${TAG}`);
  }
}
await browser.close();
const { readFile } = await import("node:fs/promises");
const lines = [];
for (const f of hashes) lines.push(`${createHash("md5").update(await readFile(f)).digest("hex")}  ${f.split("/").pop()}`);
writeFileSync(`${OUT}/MD5SUMS${TAG ? `-${TAG.replace(/^-/, "")}` : ""}.txt`, lines.join("\n") + "\n");
console.log(`done (${hashes.length} files)`);
