/*
 * FL63 w6d — the before/after AR phone shots of the two rowed
 * concepts at their rowed steps: nat s3 (the mapping table) and
 * router-switch s2 (the MAC table), at 390×844 AND 360×740, DSF 2.
 * Reuses the law's standalone-server harness (same build policy,
 * same terms seed as rtl-arrows). The pause button is clicked ~9 s
 * in and the shot is taken 0.9 s later, so the frame holds the
 * fully-tabled step state (nat s3's rows fade in at flowPhase > 0.55
 * of its 12 s step — at 9 s the three rows are fully opaque and the
 * step has not advanced).
 *
 * Run: bun docs/evidence/D/FL63/shoot-ar.mjs <before|after>
 * Out: docs/evidence/D/FL63/<before|after>/<id>-<w>-ar.png
 */
import { ensureStandaloneServer, launchChromium } from "../../../../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(import.meta.dirname, process.argv[2] || "before");
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;
const SHOTS = [
  { id: "router-switch", course: "networking", step: 2 },
  { id: "subnetting", course: "networking", step: 2 },
  { id: "mac-address", course: "networking", step: 4 },
  { id: "dns", course: "networking", step: 2 },
  { id: "py-dicts", course: "python", step: 3 },
];

const browser = await launchChromium();
if (!browser) { console.log("✗ chromium unavailable"); process.exit(1); }
const server = await ensureStandaloneServer();
if (!server.up) { console.log("✗ standalone server did not come up"); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
for (const vp of [{ w: 390, h: 844 }, { w: 360, h: 740 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  for (const s of SHOTS) {
    await page.goto(`${server.base}/ar/${s.course}/${s.id}?step=${s.step}`, { waitUntil: "load", timeout: 30000 });
    await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
    await page.waitForTimeout(9000);
    const pause = await page.$('[aria-label="إيقاف مؤقت"]');
    if (pause) { await pause.click(); await page.waitForTimeout(900); }
    const file = path.join(outDir, `${s.id}-${vp.w}-ar.png`);
    await page.screenshot({ path: file });
    console.log("shot", file);
  }
  await ctx.close();
}
await browser.close();
await server.stop();
console.log("done");
