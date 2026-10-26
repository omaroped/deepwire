/* ip-address evidence — ORDERS 17:11 phone-scenes lane (w3): the L13
   phone composition shots. 10 full 390×844 page shots (s1–s5 en+ar,
   IHDR + md5 checked) of the MOBILE scene composition into
   docs/evidence/D/D14/net/ip-address/. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D14/net/ip-address");
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");
const failures = [];
const seen = new Map();

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/ip-address?step=${step}`, { waitUntil: "networkidle" });
    /* MEASUREMENT INSTRUMENT (documented, same as w3-nat-scene-shots):
       ip-address is phoneHidden (meta.yaml, Omar 17:13) — below md the
       guided scene is CSS-swapped for the phone note. The scene IS in
       the DOM, so this script reverses the pure-CSS swap for the
       capture only; no product code changes. Once the P1 row passes,
       the flag comes off and the same URL renders un-aided. */
    await page.addStyleTag({
      content: "@media (max-width: 767px) { .max-md\\:hidden { display: block !important; } .md\\:hidden { display: none !important; } }",
    });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(1800);
    const file = `ip-address-s${step}-${lang}-390-after.png`;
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
if (failures.length) { console.error("FAIL:\n" + failures.join("\n")); process.exit(1); }
console.log(`OK: ${seen.size} unique shots in ${OUT}`);
