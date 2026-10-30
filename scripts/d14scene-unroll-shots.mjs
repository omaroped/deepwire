/* P0b-unroll per-scene evidence (ORDERS 2026-10-30 02:50, w4): BEFORE set —
   the pre-unroll rendering (gate skips 8 of ports' 16 sites; the Dispatch map
   and the s3 row dots still in their landed state). 10 full 390×844 page shots
   (s1–s5 en+ar, IHDR + md5 checked). The AFTER set re-shoots the same 10 after
   the unroll lands (Dispatch static unroll + s3 dot removal per law 6). */
import { chromium } from "playwright";
import { mkdirSync, readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3100";
const TAG = process.env.SHOT_TAG || "before";
const SHOT_CONCEPT = process.env.SHOT_CONCEPT || "ports";
const OUT = resolve(`docs/evidence/D/D14/net/${SHOT_CONCEPT}/unroll`);
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");
const failures = [];

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const file = `${SHOT_CONCEPT}-s${step}-${lang}-390-unroll-${TAG}.png`;
    const path = resolve(OUT, file);
    if (existsSync(path)) { console.log(`${file} exists, skipping`); continue; }
    for (let attempt = 1; attempt <= 3; attempt++) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      try {
        await page.goto(`${BASE}/${lang}/networking/${SHOT_CONCEPT}?step=${step}`, { waitUntil: "networkidle", timeout: 60000 });
        await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" }); /* the dev overlay intercepts pointer events */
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
        else console.log(`${file} attempt ${attempt} failed (${e.message.split("\n")[0]}), retrying`);
      } finally {
        await page.close().catch(() => {});
      }
    }
  }
}
await browser.close();
if (failures.length) { console.error(`FAIL: ${failures.join("; ")}`); process.exit(1); }
console.log(`${SHOT_CONCEPT} ${TAG} shots: 10/10 at 390×844`);
