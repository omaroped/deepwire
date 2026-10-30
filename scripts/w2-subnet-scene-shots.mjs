/* W2 — Subnetting phone-scene evidence (L13, ORDERS 17:11 lane).
   10 full-viewport 390×844 PNGs (5 steps × AR/EN) + a zoom crop per
   frame (ORDERS 15:07 item 3: every VIEWED line cites the crop that
   proves its tightest label) into docs/evidence/D/D14/net/subnetting/.
   The concept is phoneHidden (meta.yaml) per Omar 17:13 — the guided
   scene is in the DOM but CSS-swapped for the phone note below md.
   These shots measure the SCENE ITSELF at 390 (the P1 re-walk bar),
   so this script reverses the pure-CSS swap for the capture only
   (w3's documented instrument, same as w2-vpn-scene-shots.mjs). No
   product code changes; once the P1 row passes the flag comes off
   and the same URL renders this un-aided.
   DW_ONLY=<lang>-s<step> (e.g. en-s2) retakes just that frame + crop.
   Usage: DW_BASE=http://localhost:3210 bun scripts/w2-subnet-scene-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const ONLY = process.env.DW_ONLY ?? "";
/* DW_VW/DW_VH + DW_OUT: the un-hide audit bar reads 390 AND 360 (firewall
   precedent) — the 360 set is a read-only audit, pointed at /tmp via DW_OUT
   so it is not committed; the committed evidence stays the 390 set. */
const VW = Number(process.env.DW_VW ?? 390);
const VH = Number(process.env.DW_VH ?? 844);
const OUT = process.env.DW_OUT ? resolve(process.env.DW_OUT) : resolve("docs/evidence/D/D14/net/subnetting");
mkdirSync(OUT, { recursive: true });

/* the zoom-crop window per step, in stage coords of the 960×540
   viewBox — each one frames the frame's tightest label pair */
const CROPS = {
  1: { x: 60, y: 125, w: 880, h: 100, name: "zone-header" },
  2: { x: 60, y: 280, w: 880, h: 180, name: "borrowed-chips" },
  3: { x: 140, y: 150, w: 680, h: 250, name: "math-panel" },
  4: { x: 70, y: 240, w: 820, h: 250, name: "reserved-cards" },
  5: { x: 400, y: 50, w: 500, h: 100, name: "router-label" },
};

const browser = await chromium.launch();
const hashes = [];
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    if (ONLY && ONLY !== `${lang}-s${step}`) continue;
    const page = await browser.newPage({ viewport: { width: VW, height: VH } });
    await page.goto(`${BASE}/${lang}/networking/subnetting?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
    /* MEASUREMENT INSTRUMENT (documented) — see header. */
    await page.addStyleTag({
      content: "@media (max-width: 767px) { .max-md\\:hidden { display: block !important; } .md\\:hidden { display: none !important; } }",
    });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    /* the mobile composition is step-static (authored fades) — wait for
       the settle, then verify the stage svg is actually visible */
    await page.waitForTimeout(3400);
    const stageOk = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().height > 150);
      return svgs.length > 0;
    });
    if (!stageOk) failures.push(`s${step} ${lang}: stage svg not visible`);
    const f = resolve(OUT, `w2-subnet-m-${lang}-s${step}-${VW}.png`);
    await page.screenshot({ path: f, fullPage: true });
    hashes.push(`${createHash("md5").update(await (await import("node:fs/promises")).readFile(f)).digest("hex")}  ${f.split("/").pop()}`);
    console.log(`shot ${lang} s${step}${stageOk ? "" : "  (STAGE MISSING)"}`);
    /* the zoom crop proves the tightest label (ORDERS 15:07 item 3) */
    const c = CROPS[step];
    const clip = await page.evaluate(({ cx, cy, cw, ch }) => {
      const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
      const b = svg.getBoundingClientRect();
      return { x: b.left + (cx / 960) * b.width, y: b.top + (cy / 540) * b.height, width: (cw / 960) * b.width, height: (ch / 540) * b.height };
    }, { cx: c.x, cy: c.y, cw: c.w, ch: c.h });
    const pad = 6;
    const crop = resolve(OUT, `w2-subnet-m-${lang}-s${step}-zoom-${c.name}.png`);
    await page.screenshot({
      path: crop,
      clip: { x: clip.x - pad, y: clip.y - pad, width: clip.width + 2 * pad, height: clip.height + 2 * pad },
    });
    hashes.push(`${createHash("md5").update(await (await import("node:fs/promises")).readFile(crop)).digest("hex")}  ${crop.split("/").pop()}`);
    console.log(`shot ${lang} s${step} zoom ${c.name}`);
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
