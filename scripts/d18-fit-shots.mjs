#!/usr/bin/env node
/* D18-fit after-shots — the portrait one-screen layout (FINISH-LINE §5
 * box 2) at 390×844, AR. The law (tests/ci/d18-fit.test.mjs) is the
 * gate; these frames are the human-readable proof. Shot AFTER the lazy
 * scene chunk mounts (4 s) so the bounded stage shows its final state.
 * Run: bun scripts/d18-fit-shots.mjs
 */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));

const OUT = "docs/evidence/D/D18-fit";
fs.mkdirSync(OUT, { recursive: true });
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const SHOTS = ["router-switch", "py-functions", "ip-address"];

const browser = await launchChromium();
if (!browser) { console.log("chromium unavailable — environment, not code"); process.exit(1); }
const server = await ensureStandaloneServer();
if (!server.up) { console.log("standalone server did not come up — environment, not code"); process.exit(1); }

const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
await ctx.addInitScript(SEED);
const page = await ctx.newPage();
for (const id of SHOTS) {
  const course = CONCEPT_SEEDS[id].module;
  await page.goto(`${server.base}/ar/${course}/${id}?step=3`, { waitUntil: "load", timeout: 60000 });
  await page.waitForSelector('[role="dialog"]', { timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(4000);
  const f = `${OUT}/fit-after-390-ar-${id}.png`;
  await page.screenshot({ path: f });
  console.log("shot", f);
}
await ctx.close();
await browser.close();
await server.stop();
