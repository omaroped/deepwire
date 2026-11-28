/*
 * FL63-r9 s5 follow-up (w5c, Director 19:40) — the s5 rover's three
 * actuator-family labels (DC wheels / servo camera joint / stepper mast
 * axis), AFTER frames: AR+EN × 390/360 at ?step=5, the same contract
 * the 20-frame shooter pins (first view, stage clip ≤1 ∧ svgOver ≤0.5,
 * DPR2 isMobile hasTouch SW-blocked, terms seeded pre-paint, settled).
 * 4 frames + their own MD5SUMS (the accepted 20-line MD5SUMS.txt stays
 * byte-untouched). The law (rb-actuators-s5-labels.test.mjs) owns the
 * on-stage label assertions; this shooter owns the pixels.
 *
 * Run: AUDIT_BASE_URL=http://localhost:4311 PLAYWRIGHT_BROWSERS_PATH=<repo>/.pw-browsers bun docs/evidence/D/FL63-ACT/shoot-act-s5-labels.mjs
 * Out: docs/evidence/D/FL63-ACT/after/rbact-s5-<loc>-<vw>-labels.png + after/s5-labels-MD5SUMS.txt
 */
import { launchChromium } from "../../../../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const BASE = (process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:4311").replace(/\/+$/, "");
const outDir = path.resolve(import.meta.dirname, "after");
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VPS = [
  { w: 390, h: 844 },
  { w: 360, h: 740 },
];
const LOCS = ["ar", "en"];

const browser = await launchChromium();
if (!browser) { console.log("✗ chromium unavailable"); process.exit(1); }

const shots = [];
for (const vp of VPS) {
  for (const loc of LOCS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 2,
      isMobile: true, hasTouch: true, serviceWorkers: "block",
    });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    await page.goto(`${BASE}/${loc}/robotics/rb-actuators?step=5`, { waitUntil: "load", timeout: 45000 });
    await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2600);
    /* the law's own first-view contract, pinned per frame like the 20 */
    const m = await page.evaluate(() => {
      const frame = document.querySelector(".dw-stage-frame");
      const svg = frame?.querySelector("svg");
      if (!frame || !svg) return null;
      const fr = frame.getBoundingClientRect();
      const sr = svg.getBoundingClientRect();
      return { clip: +(frame.scrollHeight - frame.clientHeight).toFixed(1), svgOver: +(sr.bottom - fr.bottom).toFixed(1), svgH: +sr.height.toFixed(1) };
    });
    if (!m || m.clip > 1 || m.svgOver > 0.5) {
      console.log(`✗ s5-${loc}-${vp.w}: first view broken`, m);
      process.exit(1);
    }
    const file = path.join(outDir, `rbact-s5-${loc}-${vp.w}-labels.png`);
    await page.screenshot({ path: file });
    shots.push(`${path.basename(file)}  ${m.svgH} css svg, clip ${m.clip}, svgOver ${m.svgOver}`);
    console.log("shot", path.basename(file), JSON.stringify(m));
    await ctx.close();
  }
}
await browser.close();
const lines = shots.map((s) => {
  const [name, note] = s.split("  ");
  const md5 = createHash("md5").update(fs.readFileSync(path.join(outDir, name))).digest("hex");
  return `${md5}  ${name}  ${note}`;
});
fs.writeFileSync(path.join(outDir, "s5-labels-MD5SUMS.txt"), lines.join("\n") + "\n");
console.log(`s5-labels-MD5SUMS: ${lines.length} lines`);
if (lines.length !== 4) { console.log("✗ expected 4 frames"); process.exit(1); }
console.log("ALL 4 S5 LABEL FRAMES SHOT");
