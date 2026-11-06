/*
 * CHROME TOOLBAR BOUNDS — the before/after frame shooter (Director IM
 * 20:00 order: "Frames before/after opened literally"). w5c's
 * shoot-act-fit.mjs phone pattern: production standalone, DPR2 isMobile
 * hasTouch SW-blocked, terms seeded pre-paint, deep-linked ?step=1,
 * settled at FIRST view. 8 frames per phase on rb-actuators (the
 * FL63-ACT defect witness): {ar,en} x {360,390} x (full page + titlebar
 * crop) — 8 frames per phase. The law's own contract is asserted per frame and pinned into
 * MD5SUMS.txt: titlebar scroll/client overflow + the fullscreen
 * button's right edge vs the card's clip edge.
 *
 * Run: PLAYWRIGHT_BROWSERS_PATH=<browsers> bun docs/evidence/D/CHROME-TOOLBAR/shoot-chrome-toolbar.mjs before
 *      (phase arg: "before" | "after" — output dir and MD5SUMS.txt)
 */
import { ensureStandaloneServer, launchChromium } from "../../../../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const phase = process.argv[2] || "before";
if (!["before", "after"].includes(phase)) { console.log("✗ phase arg must be before|after"); process.exit(1); }
const outDir = path.resolve(import.meta.dirname, phase);

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VPS = [
  { w: 360, h: 740 },
  { w: 390, h: 844 },
];
const LOCS = ["ar", "en"];

const browser = await launchChromium();
if (!browser) { console.log("✗ chromium unavailable"); process.exit(1); }
const server = await ensureStandaloneServer();
if (!server.up) { console.log("✗ standalone server did not come up"); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });

const shots = [];
for (const vp of VPS) {
  for (const loc of LOCS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 2,
      isMobile: true, hasTouch: true, serviceWorkers: "block",
    });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    await page.goto(`${server.base}/${loc}/robotics/rb-actuators?step=1`, { waitUntil: "load", timeout: 45000 });
    await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2600);
    /* the law's own numbers, pinned per frame: the titlebar row's
       overflow and the fullscreen button vs the card's clip edge */
    const m = await page.evaluate(() => {
      const tb = document.querySelector(".dw-land-titlebar");
      const card = document.querySelector(".dw-stage-card");
      if (!tb || !card) return null;
      const tbr = tb.getBoundingClientRect();
      const fsBtn = [...tb.querySelectorAll("button")].find((b) =>
        (b.getAttribute("aria-label") || "").toLowerCase().includes("شاشة") ||
        (b.getAttribute("aria-label") || "").toLowerCase().includes("fullscreen"));
      const fbr = fsBtn ? fsBtn.getBoundingClientRect() : null;
      const cr = card.getBoundingClientRect();
      return {
        over: +(tb.scrollWidth - tb.clientWidth).toFixed(1),
        fsRight: fbr ? +fbr.right.toFixed(1) : -1,
        cardRight: +cr.right.toFixed(1),
        fsCut: fbr ? +(fbr.right - cr.right).toFixed(1) : -99,
        vw: document.documentElement.clientWidth,
      };
    });
    if (!m) { console.log(`✗ ${loc}-${vp.w}: chrome rows not found`); process.exit(1); }
    const full = path.join(outDir, `chrome-${loc}-${vp.w}-full.png`);
    await page.screenshot({ path: full });
    const cropRect = await page.evaluate(() => {
      const tb = document.querySelector(".dw-land-titlebar").getBoundingClientRect();
      return { x: 0, y: Math.max(0, Math.round(tb.y) - 10), width: document.documentElement.clientWidth, height: Math.round(tb.height) + 22 };
    });
    const crop = path.join(outDir, `chrome-${loc}-${vp.w}-titlebar.png`);
    await page.screenshot({ path: crop, clip: cropRect });
    const note = `over ${m.over}, fsRight ${m.fsRight} vs cardRight ${m.cardRight} (fsCut ${m.fsCut}) @vw ${m.vw}`;
    for (const f of [full, crop]) {
      const md5 = createHash("md5").update(fs.readFileSync(f)).digest("hex");
      shots.push(`${md5}  ${path.basename(f)}  ${note}`);
    }
    console.log("shot", `${loc}-${vp.w}`, note);
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync(path.join(outDir, "MD5SUMS.txt"), shots.join("\n") + "\n");
if (shots.length !== 8) { console.log(`✗ expected 8 frames, got ${shots.length}`); process.exit(1); }
console.log(`ALL 8 ${phase.toUpperCase()} FRAMES SHOT → ${outDir}`);
