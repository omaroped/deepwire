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
const ONLY = process.env.DW_ONLY ?? ""; /* e.g. en-s2 — retakes just that frame + its zoom crop */
const OUT = resolve("docs/evidence/D/D14/net/mac-address");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const hashes = [];
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    if (ONLY && ONLY !== `${lang}-s${step}`) continue;
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/mac-address?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
    /* UN-HIDE AUDIT (ORDERS 00:30): phoneHidden is false — the guided
       scene renders un-aided below md; the CSS-reversal instrument is
       removed (w3, same as d14ipa-scene-shots). */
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
    /* the zoom crop proves the tightest label (ORDERS 15:07 item 3):
       s2 = the OUI/NIC chips row (the serial chip is the frame's
       tightest fit: window 420,120 540×380 covers both chips + braces) */
    if (step === 3) { /* MStepOui — the URL step is 1-indexed over the five exports */
      const c = { x: 420, y: 120, w: 540, h: 380, name: "oui-nic-chips" };
      const clip = await page.evaluate(({ cx, cy, cw, ch }) => {
        const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
        const b = svg.getBoundingClientRect();
        return { x: b.left + (cx / 960) * b.width, y: b.top + (cy / 540) * b.height, width: (cw / 960) * b.width, height: (ch / 540) * b.height };
      }, { cx: c.x, cy: c.y, cw: c.w, ch: c.h });
      const pad = 6;
      const crop = resolve(OUT, `w2-mac-m-${lang}-s3-zoom-${c.name}.png`);
      await page.screenshot({
        path: crop,
        clip: { x: clip.x - pad, y: clip.y - pad, width: clip.width + 2 * pad, height: clip.height + 2 * pad },
      });
      hashes.push(`${createHash("md5").update(await readFile(crop)).digest("hex")}  ${crop.split("/").pop()}`);
      console.log(`shot ${lang} s3 zoom ${c.name}`);
    }
    /* the s4 zoom (ORDERS 04:45, dsf ×3): the re-routed member wires and
       the switch-table card — stage 36,90 888×260 covers the LAN box,
       the card, both wire corridors and the lifts to the switch */
    if (step === 4) {
      const zpage = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
      await zpage.goto(`${BASE}/${lang}/networking/mac-address?step=4`, { waitUntil: "networkidle", timeout: 90000 });
      await zpage.waitForTimeout(700);
      const zaccept = zpage.locator(".terms-accept");
      if (await zaccept.isVisible().catch(() => false)) { await zaccept.click(); await zpage.waitForTimeout(250); }
      await zpage.waitForTimeout(3400);
      const zclip = await zpage.evaluate(({ cx, cy, cw, ch }) => {
        const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
        const b = svg.getBoundingClientRect();
        return { x: b.left + (cx / 960) * b.width, y: b.top + (cy / 540) * b.height, width: (cw / 960) * b.width, height: (ch / 540) * b.height };
      }, { cx: 36, cy: 90, cw: 888, ch: 260 });
      const zpad = 6;
      const crop = resolve(OUT, `w2-mac-m-${lang}-s4-zoom-switch-table.png`);
      await zpage.screenshot({
        path: crop,
        clip: { x: zclip.x - zpad, y: zclip.y - zpad, width: zclip.width + 2 * zpad, height: zclip.height + 2 * zpad },
      });
      hashes.push(`${createHash("md5").update(await readFile(crop)).digest("hex")}  ${crop.split("/").pop()}`);
      console.log(`shot ${lang} s4 zoom switch-table`);
      await zpage.close();
    }
    await page.close();
  }
}
/* merge: keep the untouched frames' sums, replace only the retaken ones */
const sumsPath = resolve(OUT, "MD5SUMS.txt");
let oldLines = [];
try { oldLines = (await (await import("node:fs/promises")).readFile(sumsPath, "utf8")).split("\n").filter((l) => l.trim()); } catch {}
const retaken = new Set(hashes.map((h) => h.split("  ")[1]));
const merged = [...oldLines.filter((l) => !retaken.has(l.split("  ").slice(1).join("  "))), ...hashes];
writeFileSync(sumsPath, merged.join("\n") + "\n");
await browser.close();
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("done");
