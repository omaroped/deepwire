/* ============================================================
   D1 — chrome fixes evidence (Director R2).
   Captures home (AR 1440+390, EN 1440), the journey card
   skeleton state (chunk delay holds the loading state), the
   terms/cookie banner (element shot + innerText probe), and a
   deep-link 300 ms shot of /ar/robotics/rb-ik (ghosting check).
   Usage: node scripts/d1-chrome-evidence.mjs <before|after>
   Output: docs/evidence/D/D1/<name>-<tag>.png   (prod server :3000)
   ============================================================ */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const TAG = process.argv[2] ?? "before";
const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D1");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const shots = [];
const probes = {};

async function shot(page, name) {
  const file = `${name}-${TAG}.png`;
  await page.screenshot({ path: resolve(OUT, file), fullPage: false });
  shots.push(file);
  console.log("captured", file);
}

/* hold the lazy-chunk loading state so the card slot / overlay
   backdrop is visible in the capture (localhost loads too fast) */
async function delayChunks(page, ms = 1500) {
  await page.route("**/_next/static/chunks/**", async (route) => {
    await new Promise((r) => setTimeout(r, ms));
    await route.continue();
  });
}

/* ---------- home top + terms banner (fresh context = banner up) ---------- */
for (const [vpW, vpH, tag] of [[1440, 900, "1440"], [390, 844, "390"]]) {
  const ctx = await browser.newContext({ viewport: { width: vpW, height: vpH } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/ar`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await shot(page, `home-s1-ar-${vpW}`);
  /* banner element shot + text probe (D1a) */
  const region = page.locator('[role="region"][data-dw-terms], div[role="region"]').first();
  try {
    probes[`banner-ar-${vpW}`] = (await region.innerText({ timeout: 2000 })).replace(/\n/g, " | ");
    await region.screenshot({ path: resolve(OUT, `terms-s3-ar-${vpW}-${TAG}.png`) });
    shots.push(`terms-s3-ar-${vpW}-${TAG}.png`);
    console.log("captured", `terms-s3-ar-${vpW}-${TAG}.png`, "text:", probes[`banner-ar-${vpW}`]);
  } catch {
    probes[`banner-ar-${vpW}`] = "NOT VISIBLE";
    console.log("banner not visible on /ar", vpW);
  }
  await ctx.close();
}

/* EN home 1440 (once per task, R2) */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/en`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await shot(page, "home-s1-en-1440");
  await ctx.close();
}

/* ---------- journey cards: skeleton state while ambient chunks load ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await delayChunks(page);
  await page.goto(`${BASE}/ar`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500); /* hydration + CSS mount animation done */
  await page.evaluate(() => document.getElementById("journey")?.scrollIntoView({ block: "start" }));
  await page.waitForTimeout(900); /* slots enter view, chunks still delayed */
  await shot(page, "home-s2-ar-1440-journey");
  await ctx.close();
}

/* ---------- deep link 300 ms (T6 ghosting) + settled overlay ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/ar/robotics/rb-ik`, { waitUntil: "commit" });
  await page.waitForTimeout(300);
  await shot(page, "rb-ik-s4-ar-1440-deeplink-300ms");
  await ctx.close();

  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page2 = await ctx2.newPage();
  await page2.goto(`${BASE}/ar/robotics/rb-ik`, { waitUntil: "networkidle" });
  await page2.waitForTimeout(1800);
  await shot(page2, "rb-ik-s4-ar-1440-deeplink-settled");
  await ctx2.close();
}

await browser.close();
writeFileSync(resolve(OUT, `captures-${TAG}.json`), JSON.stringify({ base: BASE, tag: TAG, shots, probes }, null, 2));
console.log(`\n${shots.length} captures → ${OUT}`);
