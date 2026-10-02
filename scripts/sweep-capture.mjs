#!/usr/bin/env node
/* Sweep capture: screenshots one concept page (EN+AR, desktop+mobile+fullpage)
   Usage: node scripts/sweep-capture.mjs <concept-id> [outDir]
   Output: <out>/<id>-{en,ar}-{1440,390,full}.png (6 shots) */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";

const id = process.argv[2];
const out = process.argv[3] || `/home/z/my-project/upload/peers/sweep/shots-${id}`;
if (!id) { console.error("usage: node scripts/sweep-capture.mjs <concept-id> [outDir]"); process.exit(1); }
mkdirSync(out, { recursive: true });
const BASE = "http://localhost:3000";

const browser = await chromium.launch();
async function shot(lang, w, h, file) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  await ctx.addCookies([{ name: "lang", value: lang, url: "http://localhost:3000/" }]);
  await ctx.addInitScript(([l]) => {
    localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: l }, version: 1 })); document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
  }, [lang]);
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/concept/${id}`, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(4000); // let scene animate through states
    await page.screenshot({ path: path.join(out, file), fullPage: false });
    console.log("ok", file);
  } catch (e) {
    console.log("FAIL", file, String(e).slice(0, 100));
  }
  await ctx.close();
}
async function shotFull(lang, file) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 } });
  await ctx.addCookies([{ name: "lang", value: lang, url: "http://localhost:3000/" }]);
  await ctx.addInitScript(([l]) => {
    localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: l }, version: 1 })); document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
  }, [lang]);
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/concept/${id}`, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(4000);
    await page.screenshot({ path: path.join(out, file), fullPage: true });
    console.log("ok", file);
  } catch (e) {
    console.log("FAIL", file, String(e).slice(0, 100));
  }
  await ctx.close();
}
await shot("en", 1440, 810, `${id}-en-1440.png`);
await shot("ar", 1440, 810, `${id}-ar-1440.png`);
await shot("en", 390, 700, `${id}-en-390.png`);
await shot("ar", 390, 700, `${id}-ar-390.png`);
await shotFull("en", `${id}-en-full.png`);
await shotFull("ar", `${id}-ar-full.png`);
await browser.close();
console.log("done", id);
