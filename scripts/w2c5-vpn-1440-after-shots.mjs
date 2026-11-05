/* after-frames for the vpn s1 router-pill paint-order fix (FL1 class 15):
   the same page grammar the law scans — /{lang}/networking/vpn?step=1 at
   1440×900, consent seeded, settled, STAGE-ONLY screenshot so the pill and
   the broken-behind-it rays are legible; AR+EN. Output: the evidence dir. */
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve("docs/evidence/D/FL1/vpn-1440-pill");
const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({
    version: "beta-1",
    hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
    acceptedAt: "2026-10-30T00:00:00.000Z",
  }),
  "deepwire-settings-v1": JSON.stringify({
    state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true },
    version: 1,
  }),
};

const browser = await chromium.launch({
  executablePath:
    process.env.DW_CHROME ?? "/home/z/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome",
});
const md5 = [];
for (const lang of ["ar", "en"]) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/${lang}/networking/vpn?step=1`, { waitUntil: "domcontentloaded", timeout: 180000 });
  await page.waitForSelector("h1", { timeout: 180000 });
  for (const [k, v] of Object.entries(SEEDS)) {
    await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]);
  }
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector("h1", { timeout: 180000 });
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) await accept.click().catch(() => {});
  await page.waitForTimeout(4000);
  const stage = page.locator("svg.dw-stage-svg").first();
  await stage.screenshot({ path: resolve(OUT, `vpn-s1-${lang}-1440-after.png`) });
  const buf = createHash("md5").update(await readFile(resolve(OUT, `vpn-s1-${lang}-1440-after.png`))).digest("hex");
  md5.push(`${buf}  vpn-s1-${lang}-1440-after.png`);
  console.log(`OK vpn-s1-${lang}-1440-after.png`);
  await ctx.close();
}
writeFileSync(resolve(OUT, "MD5SUMS-after.txt"), md5.join("\n") + "\n");
await browser.close();
console.log("after frames done");
