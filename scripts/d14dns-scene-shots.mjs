/* dns evidence — ORDERS 17:11 phone-scenes lane (w3): the L13
   phone composition shots. 10 full 390×844 page shots (s1–s5 en+ar,
   IHDR + md5 checked) of the MOBILE scene composition into
   docs/evidence/D/D14/net/dns/.
   DW_ONLY=<lang>-s<step> (e.g. ar-s4) retakes just that frame and,
   for s4, its dsf-3 zoom crop — the ORDERS 04:45 pixel proof that the
   return stroke breaks BEHIND the "93.184.216.34" pill. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const ONLY = process.env.DW_ONLY || "";
const OUT = resolve("docs/evidence/D/D14/net/dns");
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");
const failures = [];
const seen = new Map();

const browser = await chromium.launch();
const hashes = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    if (ONLY && ONLY !== `${lang}-s${step}`) continue;
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/dns?step=${step}`, { waitUntil: "networkidle" });
    /* UN-HIDE AUDIT (ORDERS 00:30): phoneHidden is false — the guided
       scene renders un-aided below md; the CSS-reversal instrument is
       removed (w3, same as d14ipa-scene-shots). */
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(1800);
    const file = `dns-s${step}-${lang}-390-after.png`;
    const path = resolve(OUT, file);
    await page.screenshot({ path });
    const buf = readFileSync(path);
    const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
    const hash = md5(buf);
    if (w !== 390 || h !== 844) failures.push(`${file}: IHDR ${w}x${h}`);
    if (seen.has(hash)) failures.push(`${file}: duplicate of ${seen.get(hash)}`);
    seen.set(hash, file);
    hashes.push(`${hash}  ${file}`);
    console.log(`${file}  ${w}x${h}  ${hash.slice(0, 8)}`);
    /* the s4 zoom (dsf ×3): the answer pill and its broken return
       stroke — stage x 180–780, y 270–530 covers the record card, both
       stroke segments, the arrowhead and the pill (ORDERS 04:45) */
    if (step === 4) {
      const zoomFile = `dns-s4-${lang}-zoom-authoritative.png`;
      const zoomPath = resolve(OUT, zoomFile);
      const zpage = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
      await zpage.goto(`${BASE}/${lang}/networking/dns?step=4`, { waitUntil: "networkidle" });
      await zpage.waitForTimeout(700);
      const zaccept = zpage.locator(".terms-accept");
      if (await zaccept.isVisible().catch(() => false)) { await zaccept.click(); await zpage.waitForTimeout(250); }
      await zpage.waitForTimeout(1800);
      const clip = await zpage.evaluate(({ cx, cy, cw, ch }) => {
        const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
        const b = svg.getBoundingClientRect();
        return { x: b.left + (cx / 960) * b.width, y: b.top + (cy / 540) * b.height, width: (cw / 960) * b.width, height: (ch / 540) * b.height };
      }, { cx: 180, cy: 270, cw: 600, ch: 260 });
      const pad = 6;
      await zpage.screenshot({ path: zoomPath, clip: { x: clip.x - pad, y: clip.y - pad, width: clip.width + 2 * pad, height: clip.height + 2 * pad } });
      const zbuf = readFileSync(zoomPath);
      const zhash = md5(zbuf);
      hashes.push(`${zhash}  ${zoomFile}`);
      console.log(`${zoomFile}  ${zbuf.readUInt32BE(16)}x${zbuf.readUInt32BE(20)}  ${zhash.slice(0, 8)}`);
      await zpage.close();
    }
    await page.close();
  }
}
/* merge MD5SUMS.md5: keep untouched frames' sums, replace retaken ones */
{
  const sumsPath = resolve(OUT, "MD5SUMS.md5");
  let oldLines = [];
  try { oldLines = readFileSync(sumsPath, "utf8").split("\n").filter((l) => l.trim()); } catch {}
  const retaken = new Set(hashes.map((h) => h.split("  ")[1]));
  const merged = [...oldLines.filter((l) => !retaken.has(l.split("  ").slice(1).join("  "))), ...hashes];
  (await import("node:fs")).writeFileSync(sumsPath, merged.sort((a, b) => a.split("  ")[1].localeCompare(b.split("  ")[1])).join("\n") + "\n");
}
await browser.close();
if (failures.length) { console.error("FAIL:\n" + failures.join("\n")); process.exit(1); }
console.log(`OK: ${seen.size} unique shots in ${OUT}`);
