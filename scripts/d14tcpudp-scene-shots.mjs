/* ports evidence — ORDERS 12:05: the L13 phone composition shots.
   10 full 390×844 page shots (s1–s5 en+ar, IHDR + md5 checked) of the
   MOBILE scene composition + the 2 loop after-shots, into
   docs/evidence/D/D14/net/tcp-udp/. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D14/net/tcp-udp");
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");
const failures = [];
const seen = new Map();

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/tcp-udp?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(1800);
    const file = `tcp-udp-s${step}-${lang}-390-after.png`;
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
  // the loop after-shot
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${BASE}/${lang}/networking/tcp-udp?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
  await page.waitForTimeout(1800);
  const file = `tcp-udp-loop-${lang}-390-after.png`;
  const path = resolve(OUT, file);
  await page.screenshot({ path });
  const buf = readFileSync(path);
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  if (w !== 390 || h !== 844) failures.push(`${file}: IHDR ${w}x${h}`);
  seen.set(md5(buf), file);
  console.log(`${file}  ${w}x${h}`);
  await page.close();
}
await browser.close();
if (failures.length) { console.error("FAIL:\n" + failures.join("\n")); process.exit(1); }
console.log(`OK: ${seen.size} unique shots in ${OUT}`);
