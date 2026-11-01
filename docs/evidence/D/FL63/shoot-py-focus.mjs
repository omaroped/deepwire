import { ensureStandaloneServer, launchChromium } from "/home/z/deepwire/tests/ci/standalone-server.mjs";
import fs from "node:fs"; import path from "node:path";
const outDir = "/home/z/deepwire/docs/evidence/D/FL63/r2";
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;
const SHOTS = [
  { id: "py-dicts", course: "python", step: 3, lang: "ar", label: "ملء الشاشة", needle: "بديل" },
  { id: "py-dicts", course: "python", step: 3, lang: "en", label: "Fullscreen", needle: "fallback" },
];
const browser = await launchChromium();
const server = await ensureStandaloneServer();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.addInitScript(SEED);
const page = await ctx.newPage();
for (const s of SHOTS) {
  await page.goto(`${server.base}/${s.lang}/${s.course}/${s.id}?step=${s.step}`, { waitUntil: "load", timeout: 30000 });
  await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
  await page.waitForTimeout(4000);
  const btn = await page.$(`[aria-label="${s.label}"]`);
  if (!btn) { console.log("✗ no focus button", s.lang); continue; }
  await btn.click();
  await page.waitForTimeout(2500);
  const found = await page.evaluate((needle) => {
    const el = [...document.querySelectorAll('svg text')].find((t) => (t.textContent || "").includes(needle));
    if (!el) return "miss";
    el.scrollIntoView({ block: "center" });
    return "ok";
  }, s.needle);
  await page.waitForTimeout(350);
  const file = path.join(outDir, `${s.id}-s${s.step}-390-${s.lang}-focus.png`);
  await page.screenshot({ path: file });
  console.log("shot", file, found);
}
await ctx.close(); await browser.close(); await server.stop();
console.log("done");
