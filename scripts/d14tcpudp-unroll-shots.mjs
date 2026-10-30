/* P0b-unroll scene-1 evidence (ORDERS 2026-10-30 02:50, w4): the gate now
   CHECKS all 23 previously-skipped tcp-udp sites — the scene file itself is
   UNTOUCHED (the unrolled gate found zero defects), so this set re-shoots
   the accepted landing geometry post-unroll into unroll/ as the AFTER set;
   the BEFORE reference is the accepted landing set (../tcp-udp-s*-390-after.png).
   10 full 390×844 page shots (s1–s5 en+ar, IHDR + md5 checked). */
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D14/net/tcp-udp/unroll");
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");
const failures = [];

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/tcp-udp?step=${step}`, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" }); /* the dev overlay intercepts pointer events */
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click({ force: true }); await page.waitForTimeout(250); }
    await page.waitForTimeout(1800);
    const file = `tcp-udp-s${step}-${lang}-390-unroll.png`;
    const path = resolve(OUT, file);
    await page.screenshot({ path });
    const buf = readFileSync(path);
    const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
    if (w !== 390 || h !== 844) failures.push(`${file}: ${w}x${h}`);
    console.log(`${file} ${w}x${h} md5=${md5(buf)}`);
    await page.close();
  }
}
await browser.close();
if (failures.length) { console.error(`FAIL: ${failures.join("; ")}`); process.exit(1); }
console.log("unroll shots: 10/10 at 390×844");
