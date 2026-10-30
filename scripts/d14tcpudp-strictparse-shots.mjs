/* P0b-unroll round 2 (w4): tcp-udp s5 AFTER shots — the use-case badge was
   content-sized (100×40 → 150×56) after the parseAttrs strict fix measured
   the 40u labels poking 6.8u past the stale badge's bottom. BEFORE reference
   = the accepted unroll set (tcp-udp-s5-*-390-unroll.png). 2 shots. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3100";
const OUT = resolve("docs/evidence/D/D14/net/tcp-udp/unroll");
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");
const failures = [];

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  const file = `tcp-udp-s5-${lang}-390-strictparse.png`;
  const path = resolve(OUT, file);
  for (let attempt = 1; attempt <= 3; attempt++) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
      await page.goto(`${BASE}/${lang}/networking/tcp-udp?step=5`, { waitUntil: "networkidle", timeout: 60000 });
      await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
      await page.waitForTimeout(700);
      const accept = page.locator(".terms-accept");
      if (await accept.isVisible().catch(() => false)) { await accept.click({ force: true }); await page.waitForTimeout(250); }
      await page.waitForTimeout(1800);
      await page.screenshot({ path });
      const buf = readFileSync(path);
      const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
      if (w !== 390 || h !== 844) throw new Error(`${w}x${h}`);
      console.log(`${file} ${w}x${h} md5=${md5(buf)}`);
      break;
    } catch (e) {
      if (attempt === 3) failures.push(`${file}: ${e.message.split("\n")[0]}`);
      else console.log(`${file} attempt ${attempt} failed, retrying`);
    } finally {
      await page.close().catch(() => {});
    }
  }
}
await browser.close();
if (failures.length) { console.error(`FAIL: ${failures.join("; ")}`); process.exit(1); }
console.log("tcp-udp s5 strictparse shots: 2/2 at 390×844");
