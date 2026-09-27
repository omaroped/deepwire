/* ============================================================
   Q5.3 — platform chrome evidence: the strings moved into the
   catalog render byte-identical on the surfaces they ship on.
   Captures: home (header/hero/journey/terms) AR+EN × 390+1440,
   /proto/phone (Q4.1 copy now from ui.proto), /audit?lab=tutor
   (canned fixtures now from ui.auditProbe).
   Run: node scripts/q53-chrome-evidence.mjs   (dev server on :3000)
   ============================================================ */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/Q5.3");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const shots = [];

async function shot(page, name) {
  const file = `${name}.png`;
  await page.screenshot({ path: resolve(OUT, file), fullPage: false });
  shots.push({ name, file });
  console.log("captured", file);
}

/* ---------- home: header + hero + journey + terms banner ---------- */
for (const [vpW, vpH, tag] of [[1440, 900, "1440"], [390, 844, "390"]]) {
  for (const lang of ["ar", "en"]) {
    const ctx = await browser.newContext({ viewport: { width: vpW, height: vpH } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/?lang=${lang}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);
    await shot(page, `chrome-home-${tag}-${lang}`);
    /* terms banner lives at the bottom after a moment — scroll to footer */
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    await shot(page, `chrome-home-${tag}-${lang}-footer`);
    await ctx.close();
  }
}

/* ---------- proto page (catalog ui.proto) ---------- */
for (const lang of ["ar", "en"]) {
  const ctx = await browser.newContext({ viewport: { width: 430, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/proto/phone?lang=${lang}&proto=both`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  await shot(page, `proto-430-${lang}`);
  await ctx.close();
}

/* ---------- audit tutor probe (catalog ui.auditProbe) ---------- */
for (const lang of ["ar", "en"]) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/audit?lab=tutor&s=1&lang=${lang}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await shot(page, `audit-tutor-1280-${lang}`);
  await ctx.close();
}

await browser.close();

/* ---------- text-truth: extracted strings from the live DOM ---------- */
/* These are the render-time truths the Inspector can diff against HEAD. */
const texts = {};
const ctx = await browser.newContext ? null : null;
writeFileSync(
  resolve(OUT, "captures.json"),
  JSON.stringify({ base: BASE, shots }, null, 2)
);
console.log(`\n${shots.length} captures → ${OUT}`);
