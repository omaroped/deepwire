/* tcp-udp evidence — the ORDERS 04:45 un-hide-audit round (w3): the
   L13 phone composition is phone-VISIBLE (no phoneHidden flag) — these
   10 full 390×844 page shots (s1–s5 en+ar, IHDR + md5 checked) render
   UN-AIDED, same pattern as d14dns-scene-shots.
   DW_ONLY=<lang>-s<step> (e.g. ar-s2) retakes just that frame.
   SUPERSEDES the 54419573 version of this file (whose header wrongly
   said "ports evidence"): that version also produced the 2 ambient-loop
   after-shots — the loop scene is unchanged since, and its committed
   tcp-udp-loop-{ar,en}-390-after.png stay as the current evidence. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const ONLY = process.env.DW_ONLY || "";
const OUT = resolve("docs/evidence/D/D14/net/tcp-udp");
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");
const failures = [];
const seen = new Map();
const hashes = [];

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    if (ONLY && ONLY !== `${lang}-s${step}`) continue;
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/tcp-udp?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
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
    hashes.push(`${hash}  ${file}`);
    console.log(`${file}  ${w}x${h}  ${hash.slice(0, 8)}`);
    await page.close();
  }
}
/* merge MD5SUMS.txt: keep untouched frames' sums, replace retaken ones */
{
  const fs = await import("node:fs");
  const sumsPath = resolve(OUT, "MD5SUMS.txt");
  let oldLines = [];
  try { oldLines = fs.readFileSync(sumsPath, "utf8").split("\n").filter((l) => l.trim()); } catch {}
  const retaken = new Set(hashes.map((h) => h.split("  ")[1]));
  const merged = [...oldLines.filter((l) => !retaken.has(l.split("  ").slice(1).join("  "))), ...hashes];
  fs.writeFileSync(sumsPath, merged.sort((a, b) => a.split("  ")[1].localeCompare(b.split("  ")[1])).join("\n") + "\n");
}
await browser.close();
if (failures.length) { console.error("FAIL:\n" + failures.join("\n")); process.exit(1); }
console.log(`OK: ${seen.size} unique shots in ${OUT}`);
