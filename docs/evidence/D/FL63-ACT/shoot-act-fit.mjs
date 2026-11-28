/*
 * FL63-r9 (w5c) — the rb-actuators phone-fit frames (ORDERS: AR+EN 390/360
 * frames opened, VIEWED). 20 frames: steps 1..5 × AR/EN × 390×844 / 360×740,
 * production standalone, DPR2 isMobile hasTouch SW-blocked, terms seeded
 * pre-paint, deep-linked ?step=N, settled at first view (scrollTop 0 — the
 * law's contract IS the first view). MD5SUMS written last (20 lines — the
 * script exits 1 otherwise).
 *
 * Run: PLAYWRIGHT_BROWSERS_PATH=<repo>/.pw-browsers bun docs/evidence/D/FL63-ACT/shoot-act-fit.mjs
 * Out: docs/evidence/D/FL63-ACT/after/rbact-<step>-<loc>-<vw>.png + MD5SUMS
 */
import { ensureStandaloneServer, launchChromium } from "../../../../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const outDir = path.resolve(import.meta.dirname, "after");
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VPS = [
  { w: 390, h: 844 },
  { w: 360, h: 740 },
];
const LOCS = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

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
    for (const step of STEPS) {
      await page.goto(`${server.base}/${loc}/robotics/rb-actuators?step=${step}`, { waitUntil: "load", timeout: 45000 });
      await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(2600);
      /* the first view IS the subject — assert the law's own contract holds
         in the shooter too, and pin the visible-band numbers per frame */
      const m = await page.evaluate(() => {
        const frame = document.querySelector(".dw-stage-frame");
        const svg = frame?.querySelector("svg");
        if (!frame || !svg) return null;
        const fr = frame.getBoundingClientRect();
        const sr = svg.getBoundingClientRect();
        return { clip: +(frame.scrollHeight - frame.clientHeight).toFixed(1), svgOver: +(sr.bottom - fr.bottom).toFixed(1), svgH: +sr.height.toFixed(1) };
      });
      if (!m || m.clip > 1 || m.svgOver > 0.5) {
        console.log(`✗ ${step}-${loc}-${vp.w}: first view broken`, m);
        process.exit(1);
      }
      const file = path.join(outDir, `rbact-s${step}-${loc}-${vp.w}.png`);
      await page.screenshot({ path: file });
      shots.push(`${path.basename(file)}  ${m.svgH} css svg, clip ${m.clip}, svgOver ${m.svgOver}`);
      console.log("shot", path.basename(file), JSON.stringify(m));
    }
    await ctx.close();
  }
}
await browser.close();
const lines = shots.map((s) => {
  const [name, note] = s.split("  ");
  const md5 = createHash("md5").update(fs.readFileSync(path.join(outDir, name))).digest("hex");
  return `${md5}  ${name}  ${note}`;
});
fs.writeFileSync(path.join(outDir, "..", "MD5SUMS.txt"), lines.join("\n") + "\n");
console.log(`MD5SUMS: ${lines.length} lines`);
if (lines.length !== 20) { console.log("✗ expected 20 frames"); process.exit(1); }
console.log("ALL 20 FRAMES SHOT");
