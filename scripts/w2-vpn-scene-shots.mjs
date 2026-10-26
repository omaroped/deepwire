/* W2 — VPN phone-scene evidence (L13, ORDERS 17:11 lane).
   10 full-viewport 390×844 PNGs (5 steps × AR/EN) into
   docs/evidence/D/D14/net/vpn/. The concept is phoneHidden
   (meta.yaml) per Omar 17:13 — the guided scene is in the DOM but
   CSS-swapped for the phone note below md. These shots measure the
   SCENE ITSELF at 390 (the P1 re-walk bar), so this script reverses
   the pure-CSS swap for the capture only (w3's documented
   instrument, same as w3-nat-scene-shots.mjs). No product code
   changes; once the P1 row passes the flag comes off and the same
   URL renders this un-aided.
   DW_ONLY=<lang>-<step> (e.g. en-s4) retakes just that frame and its
   zoom crop (ORDERS 15:07 item 3: VIEWED lines cite zoom crops).
   Usage: DW_BASE=http://localhost:3210 bun scripts/w2-vpn-scene-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const ONLY = process.env.DW_ONLY ?? "";
const OUT = resolve("docs/evidence/D/D14/net/vpn");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const hashes = [];
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    if (ONLY && ONLY !== `${lang}-s${step}`) continue;
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/vpn?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
    /* MEASUREMENT INSTRUMENT (documented) — see header. */
    await page.addStyleTag({
      content: "@media (max-width: 767px) { .max-md\\:hidden { display: block !important; } .md\\:hidden { display: none !important; } }",
    });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    /* the mobile composition is step-static (authored fades) — wait for
       the settle, then verify the MHttpStage svg is actually visible */
    await page.waitForTimeout(3400);
    const stageOk = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().height > 150);
      return svgs.length > 0;
    });
    if (!stageOk) failures.push(`s${step} ${lang}: stage svg not visible`);
    const f = resolve(OUT, `w2-vpn-m-${lang}-s${step}-390.png`);
    await page.screenshot({ path: f, fullPage: true });
    hashes.push(`${createHash("md5").update(await (await import("node:fs/promises")).readFile(f)).digest("hex")}  ${f.split("/").pop()}`);
    console.log(`shot ${lang} s${step}${stageOk ? "" : "  (STAGE MISSING)"}`);
    /* the zoom crop proves the tightest label (ORDERS 15:07 item 3):
       the s4 unwrap card (stage coords 554,136 398×72 of 960×540) at 2× */
    if (step === 4) {
      const clip = await page.evaluate(() => {
        const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
        const b = svg.getBoundingClientRect();
        return { x: b.left + (554 / 960) * b.width, y: b.top + (136 / 540) * b.height, width: (398 / 960) * b.width, height: (72 / 540) * b.height };
      });
      const pad = 6;
      const crop = resolve(OUT, `w2-vpn-m-${lang}-s4-zoom-unwrap-card.png`);
      await page.screenshot({
        path: crop,
        clip: { x: clip.x - pad, y: clip.y - pad, width: clip.width + 2 * pad, height: clip.height + 2 * pad },
      });
      hashes.push(`${createHash("md5").update(await (await import("node:fs/promises")).readFile(crop)).digest("hex")}  ${crop.split("/").pop()}`);
      console.log(`shot ${lang} s4 zoom crop`);
    }
    await page.close();
  }
}
/* merge: keep the untouched frames' sums, replace only the retaken ones */
const sumsPath = resolve(OUT, "MD5SUMS.txt");
const keep = (await import("node:fs/promises")).readFile;
let oldLines = [];
try { oldLines = (await keep(sumsPath, "utf8")).split("\n").filter((l) => l.trim()); } catch {}
const retaken = new Set(hashes.map((h) => h.split("  ")[1]));
const merged = [...oldLines.filter((l) => !retaken.has(l.split("  ").slice(1).join("  "))), ...hashes];
writeFileSync(sumsPath, merged.join("\n") + "\n");
await browser.close();
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("done");
