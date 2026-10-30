/* W2 — OSI phone-scene evidence (L13, ORDERS 17:11 lane).
   10 full-viewport 390×844 PNGs (5 steps × AR/EN) + a zoom crop per
   frame (ORDERS 15:07 item 3: every VIEWED line cites the crop that
   proves its tightest label) into docs/evidence/D/D14/net/osi/.
   The concept is UN-HIDDEN since a5b12d5 (phoneHidden: false) — the
   same URL renders the scene natively; the style tag below stays as a
   no-op safety for any md-swap regression.
   INSTRUMENT NOTE (2026-10-30, ORDERS 03:05 re-shoot): the un-hidden
   player keeps a live connection, so waitUntil is "load" + an explicit
   stage-svg wait — networkidle never settles on the live page.
   DW_ONLY=<lang>-s<step> (e.g. en-s2) retakes just that frame + crop.
   Usage: DW_BASE=http://localhost:3210 bun scripts/w2-osi-scene-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const ONLY = process.env.DW_ONLY ?? "";
const OUT = resolve("docs/evidence/D/D14/net/osi");
mkdirSync(OUT, { recursive: true });

/* the zoom-crop window per step, in stage coords of the 960×540
   viewBox — each one frames the frame's tightest label pair */
const CROPS = {
  1: { x: 300, y: 90, w: 360, h: 130, name: "tower-top" },
  2: { x: 300, y: 40, w: 360, h: 180, name: "upper-world" },
  3: { x: 300, y: 220, w: 360, h: 290, name: "lower-world" },
  4: { x: 330, y: 130, w: 420, h: 250, name: "onion-tags" },
  5: { x: 74, y: 140, w: 846, h: 220, name: "bare-message" }, /* widened (ORDERS 03:05): now frames the card AND the s5 tower rows — row 6 is the defect site */
};

const browser = await chromium.launch();
const hashes = [];
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    if (ONLY && ONLY !== `${lang}-s${step}`) continue;
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/osi?step=${step}`, { waitUntil: "load", timeout: 90000 });
    /* the stage svg is the measurement target — wait for it explicitly */
    await page.waitForSelector("svg", { timeout: 30000 }).catch(() => {});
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
    const f = resolve(OUT, `w2-osi-m-${lang}-s${step}-390.png`);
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
    const crop = resolve(OUT, `w2-osi-m-${lang}-s${step}-zoom-${c.name}.png`);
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
