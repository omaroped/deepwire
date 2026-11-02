/*
 * FL63 w6d — round 3 re-shoot (ORDERS 23:45, Director IM 00:20): the
 * dns AR stage rows now render Arabic-Indic numerals (the R6 idiom,
 * qNum boundary) and the AR panel readout is ٣ ← ٢ ← ١. Re-shoot the
 * one rejected row's frame (r2/dns-s2-390-ar.png) with the same scroll-
 * the-readout-into-view driver as round 2, needle updated to the new
 * Arabic-Indic panel truth. The r2 file is OVERWRITTEN in place so the
 * VIEWED row keeps one canonical path.
 *
 * Run: bun docs/evidence/D/FL63/reshoot-dns-s2-ar.mjs
 * Out: docs/evidence/D/FL63/r2/dns-s2-390-ar.png (overwritten)
 */
import { ensureStandaloneServer, launchChromium } from "../../../../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(import.meta.dirname, "r2");
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const browser = await launchChromium();
if (!browser) { console.log("✗ chromium unavailable"); process.exit(1); }
const server = await ensureStandaloneServer();
if (!server.up) { console.log("✗ standalone server did not come up"); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.addInitScript(SEED);
const page = await ctx.newPage();
await page.goto(`${server.base}/ar/networking/dns?step=2`, { waitUntil: "load", timeout: 30000 });
await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
await page.waitForTimeout(6000);
/* needle = the Arabic-Indic panel readout (٢ ← ١, logical substring of
   ٣ ← ٢ ← ١) — falls back to the stage svg text like round 2. */
const needle = "١ ← ٢"; /* the read-first logical chain (renders ٣ ← ٢ ← ١) */
const found = await page.evaluate((needle) => {
  let el = null;
  const cap = document.querySelector(".dw-scene-cap");
  if (cap) el = [...cap.querySelectorAll("span, p")].filter((e) => e.childElementCount === 0).find((e) => (e.textContent || "").includes(needle));
  if (!el) el = [...document.querySelectorAll('[role="dialog"] svg text')].find((t) => (t.textContent || "").includes(needle));
  if (!el) return "miss";
  el.scrollIntoView({ block: "center" });
  return "ok";
}, needle);
if (found !== "ok") console.log("✗ needle not found:", JSON.stringify(needle));
await page.waitForTimeout(350);
const file = path.join(outDir, "dns-s2-390-ar.png");
await page.screenshot({ path: file });
console.log("shot", file, found);
await ctx.close();
await browser.close();
await server.stop();
process.exit(found === "ok" ? 0 : 2);
