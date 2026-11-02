/*
 * FL63 w6d — line 77 steppers leg: the py-variables s5 sandbox AFTER
 * the RTL mirror, the four demanded frames (AR+EN × 390×844 / 360×740).
 * Needle = the ±5 stepper button (the lang-correct Arabic-Indic /
 * Western label), scrolled to center; the sandbox row sits at y 136..184
 * of the 230 u stage.
 *
 * Run: bun docs/evidence/D/FL63/l77-steppers/shoot-steppers.mjs
 * Out: docs/evidence/D/FL63/l77-steppers/py-variables-s5-{lang}-{390,360}.png
 */
import { ensureStandaloneServer, launchChromium } from "../../../../../tests/ci/standalone-server.mjs";
import path from "node:path";

const outDir = import.meta.dirname;
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const CELLS = [
  { lang: "ar", w: 390, h: 844, five: "+٥" },
  { lang: "en", w: 390, h: 844, five: "+5" },
  { lang: "ar", w: 360, h: 740, five: "+٥" },
  { lang: "en", w: 360, h: 740, five: "+5" },
];

const browser = await launchChromium();
if (!browser) { console.log("✗ chromium unavailable"); process.exit(1); }
const server = await ensureStandaloneServer();
if (!server.up) { console.log("✗ standalone server did not come up"); process.exit(1); }

let bad = 0;
for (const c of CELLS) {
  const ctx = await browser.newContext({
    viewport: { width: c.w, height: c.h }, deviceScaleFactor: 2,
    isMobile: true, hasTouch: true,
  });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  await page.goto(`${server.base}/${c.lang}/python/py-variables?step=5`, { waitUntil: "load", timeout: 30000 });
  await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
  await page.waitForTimeout(3000);
  const found = await page.evaluate((five) => {
    const el = document.querySelector(`[role="dialog"] [role="button"][aria-label="${five}"]`);
    if (!el) return "miss";
    el.scrollIntoView({ block: "center" });
    return "ok";
  }, c.five);
  if (found !== "ok") { console.log(`✗ ${c.lang} ${c.w}: needle ${JSON.stringify(c.five)} not found`); bad++; }
  await page.waitForTimeout(400);
  const file = path.join(outDir, `py-variables-s5-${c.lang}-${c.w}.png`);
  await page.screenshot({ path: file });
  console.log("shot", file, found);
  await ctx.close();
}
await browser.close();
await server.stop();
process.exit(bad === 0 ? 0 : 2);
