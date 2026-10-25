/* D16-nat desktop 1440 re-shots — the boxAttrs fix (commit 445b2b2)
   PAINTS the S3/S4 lane boxes that were 0×0 since the D16 rebuild
   (w=/h= are not SVG attributes). The committed 1440 evidence shows
   the tables WITHOUT their cards; this re-shoot makes the evidence
   match the code. Same form as the accepted Wave-2 1440 set:
   svg[viewBox="0 0 960 540"] element crop at viewport 1440×900.
   Run with bun, server on SHOT_BASE_URL (default :3001). */
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3001";
const OUT = resolve(process.cwd(), "docs/evidence/D/D16");
const md5 = (buf) => createHash("md5").update(buf).digest("hex");

const browser = await chromium.launch();
const seen = new Map();
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`${BASE}/${lang}/networking/nat?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(1800);
    const svg = page.locator('svg[viewBox="0 0 960 540"]').first();
    const file = `nat-s${step}-${lang}-1440.png`;
    const path = resolve(OUT, file);
    await svg.screenshot({ path });
    const buf = readFileSync(path);
    const hash = md5(buf);
    if (seen.has(hash)) failures.push(`${file}: duplicate of ${seen.get(hash)}`);
    seen.set(hash, file);
    console.log(`${file}  ${hash.slice(0, 8)}`);
    await page.close();
  }
}
await browser.close();
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
writeFileSync(resolve(OUT, "MD5SUMS-1440.md5"), [...seen.entries()].map(([h, f]) => `${h}  ${f}`).join("\n") + "\n");
console.log(`OK: ${seen.size} unique 1440 shots in ${OUT}`);
