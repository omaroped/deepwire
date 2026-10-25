/* D13-w5 evidence — ORDERS 09:35/09:48: full 390×844 before/after shots
   in AR and EN for rb-ros and rb-safety, docs/evidence/D/D13/{ros,safety}/.
   The accepted d16nat pattern: real page at the 390×844 viewport, settle
   wait, IHDR + md5 uniqueness checked, MD5SUMS written per phase.
   Usage:
     SHOT_BASE_URL=http://localhost:3100 node scripts/d13w5-evidence.mjs --concept=ros --phase=before
     SHOT_BASE_URL=http://localhost:3100 node scripts/d13w5-evidence.mjs --concept=safety --phase=after
*/
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3100";
const argv = process.argv.slice(2);
const val = (n, d) => { const f = argv.find((a) => a.startsWith(`--${n}=`)); return f ? f.split("=")[1] : d; };
const CONCEPT = val("concept", "ros");            // ros | safety
const PHASE = val("phase", "before");             // before | after
const SLUGS = { ros: "rb-ros", safety: "rb-safety", sta: "rb-see-think-act", vision: "rb-vision", ai: "rb-ai" };
const SLUG = SLUGS[CONCEPT] ?? "rb-ros";
const OUT = resolve("docs/evidence/D/D13", CONCEPT, PHASE === "before" ? "before" : "");
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");

const browser = await chromium.launch();
const seen = new Map();
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/robotics/${SLUG}?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(1600);
    /* L6 render-truth check: the EN page carries no Arabic-Indic digits
       in its SVG text (the arm's joint badges included) */
    const svgText = await page.evaluate(() =>
      [...document.querySelectorAll("svg")].map((s) => s.textContent ?? "").join(" "));
    if (lang === "en" && /[\u0660-\u0669]/.test(svgText)) {
      failures.push(`${SLUG} s${step} en: Arabic-Indic digits found in the SVG render (L6)`);
    }
    const file = `${SLUG}-s${step}-${lang}-390-full.png`;
    const path = resolve(OUT, file);
    await page.screenshot({ path });
    const buf = readFileSync(path);
    const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
    const hash = md5(buf);
    if (w !== 390 || h !== 844) failures.push(`${file}: IHDR ${w}x${h}`);
    if (seen.has(hash)) failures.push(`${file}: duplicate of ${seen.get(hash)}`);
    seen.set(hash, file);
    console.log(`${file}  ${w}x${h}  ${hash.slice(0, 8)}`);
    await page.close();
  }
}
await browser.close();

if (failures.length) {
  console.error("FAIL:\n" + failures.join("\n"));
  process.exit(1);
}
writeFileSync(resolve(OUT, "MD5SUMS-390.md5"), [...seen.entries()].map(([h, f]) => `${h}  ${f}`).join("\n") + "\n");
console.log(`OK: ${seen.size} unique 390x844 ${PHASE} shots in ${OUT}`);
