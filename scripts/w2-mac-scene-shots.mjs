/* W2 — mac-address phone-scene evidence (L13, ORDERS 17:11 lane).
   10 full-viewport 390×844 PNGs (5 steps × AR/EN) into
   docs/evidence/D/D14/net/mac-address/. The concept is phoneHidden
   (meta.yaml) per Omar 17:13 — the guided scene is in the DOM but
   CSS-swapped for the phone note below md. These shots measure the
   SCENE ITSELF at 390 (the P1 re-walk bar), so this script reverses
   the pure-CSS swap for the capture only (w3's documented
   instrument, same as w3-nat-scene-shots.mjs / w2-httpssh…). No
   product code changes; once the P1 row passes the flag comes off.
   Usage: DW_BASE=http://localhost:3210 bun scripts/w2-mac-scene-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const OUT = resolve("docs/evidence/D/D14/net/mac-address");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const hashes = [];
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/mac-address?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
    /* MEASUREMENT INSTRUMENT (documented) — see header. */
    await page.addStyleTag({
      content: "@media (max-width: 767px) { .max-md\\:hidden { display: block !important; } .md\\:hidden { display: none !important; } }",
    });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    /* step-static authored fades — settle, then verify the stage svg */
    await page.waitForTimeout(3400);
    const stageOk = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().height > 150);
      return svgs.length > 0;
    });
    if (!stageOk) failures.push(`s${step} ${lang}: stage svg not visible`);
    const f = resolve(OUT, `w2-mac-m-${lang}-s${step}-390.png`);
    await page.screenshot({ path: f, fullPage: true });
    hashes.push(`${createHash("md5").update(await readFile(f)).digest("hex")}  ${f.split("/").pop()}`);
    console.log(`shot ${lang} s${step}${stageOk ? "" : "  (STAGE MISSING)"}`);
    await page.close();
  }
}
writeFileSync(resolve(OUT, "MD5SUMS.txt"), hashes.join("\n") + "\n");
await browser.close();
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("done");
