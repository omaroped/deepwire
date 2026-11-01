/* w2c one-shot frame shooter — deep-link a concept step, settle, crop the stage.
 * Env: DW_URL (full url), DW_OUT (png path), DW_W/DW_H, DW_DPR.
 */
import { chromium } from "playwright";

const url = process.env.DW_URL || "http://localhost:4173/ar/networking/router-switch?step=0";
const out = process.env.DW_OUT || "/tmp/w2c-shot.png";
const W = Number(process.env.DW_W || 390);
const H = Number(process.env.DW_H || 844);
const DPR = Number(process.env.DW_DPR || 2);
const BASE = process.env.DW_BASE || new URL(url).origin;

const SEED = `(function(){
  try { localStorage.setItem("deepwire-terms-v1", '{"state":{"accepted":true},"version":1}'); } catch {}
  localStorage.setItem("deepwire-settings-v1", '{"state":{"paused":true,"cameraHintDismissed":true,"tiltHintDismissed":true},"version":1}');
})();`;

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true });
await ctx.addInitScript(SEED);
const page = await ctx.newPage();
await page.goto(url, { waitUntil: "load", timeout: 45000 });
await page.waitForSelector("svg.dw-stage-svg, svg[viewBox='0 0 960 540']", { timeout: 20000 }).catch(() => {});
await page.evaluate(() => document.fonts.ready).catch(() => {});
await page.waitForTimeout(2500);
await page.screenshot({ path: out });
console.log("shot:", out, "base:", BASE);
await browser.close();
