/*
 * FL63 w6d — round 2, the REOPENED frames (ORDERS 22:00, Director IM
 * 22:57): the subnetting / dns / py-dicts readout rows were below the
 * fold in round 1, so those frames proved nothing. This runner shoots
 * AR 390 AND EN 390 with the readout row SCROLLED INTO the pixels
 * (scrollIntoView on the measured row — the docked .dw-scene-cap panel
 * row, or the in-stage svg text), then screenshots the viewport.
 *
 *   AR 390: subnetting s2 («/26 ← /24»), dns s2 («3 ← 2 ← 1»), dns s4
 *           («93.184.216.34 ← example.com»), py-dicts s3 («غير موجود ←
 *           بديل»)
 *   EN 390 (all five it covers): router-switch s2 ("address → port" MAC
 *           table), mac-address s4 ("frame: phone MAC → laptop MAC"),
 *           subnetting s2 ("/24 → /26"), dns s2 ("1 → 2 → 3"), dns s4
 *           ("example.com → 93.184.216.34"), py-dicts s3 ("missing →
 *           fallback")
 *
 * The player is BORN PAUSED on a ?step=N deep link (usePlayer
 * playing=false, stepT=0) and every Fade/Motion delay here is < 4.5 s,
 * so a 6 s settle is enough; no pause click exists to make.
 *
 * Run: bun docs/evidence/D/FL63/shoot-r2.mjs
 * Out: docs/evidence/D/FL63/r2/<id>-s<step>-390-<lang>.png
 */
import { ensureStandaloneServer, launchChromium } from "../../../../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(import.meta.dirname, "r2");
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

/* scope "panel" = the docked teaching-panel row (.dw-scene-cap, portal
 * target of MPanel); "stage" = an svg text inside the stage. */
const SHOTS = [
  { id: "subnetting", course: "networking", step: 2, lang: "ar", scope: "panel", needle: "/26" },
  { id: "dns", course: "networking", step: 2, lang: "ar", scope: "panel", needle: "2 ← 1" },
  { id: "dns", course: "networking", step: 4, lang: "ar", scope: "panel", needle: "216.34" },
  { id: "py-dicts", course: "python", step: 3, lang: "ar", scope: "stage", needle: "بديل" },
  { id: "router-switch", course: "networking", step: 2, lang: "en", scope: "stage", needle: "address → port" },
  { id: "mac-address", course: "networking", step: 4, lang: "en", scope: "stage", needle: "phone MAC → laptop MAC" },
  { id: "subnetting", course: "networking", step: 2, lang: "en", scope: "panel", needle: "/26" },
  { id: "dns", course: "networking", step: 2, lang: "en", scope: "panel", needle: "2 → 3" },
  { id: "dns", course: "networking", step: 4, lang: "en", scope: "panel", needle: "216.34" },
  { id: "py-dicts", course: "python", step: 3, lang: "en", scope: "stage", needle: "fallback" },
];

const browser = await launchChromium();
if (!browser) { console.log("✗ chromium unavailable"); process.exit(1); }
const server = await ensureStandaloneServer();
if (!server.up) { console.log("✗ standalone server did not come up"); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.addInitScript(SEED);
const page = await ctx.newPage();
let missed = 0;
for (const s of SHOTS) {
  await page.goto(`${server.base}/${s.lang}/${s.course}/${s.id}?step=${s.step}`, { waitUntil: "load", timeout: 30000 });
  await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
  await page.waitForTimeout(6000);
  const found = await page.evaluate(({ needle, scope }) => {
    let el = null;
    if (scope === "panel") {
      const cap = document.querySelector(".dw-scene-cap");
      if (cap) el = [...cap.querySelectorAll("span, p")].filter((e) => e.childElementCount === 0).find((e) => (e.textContent || "").includes(needle));
    }
    if (!el) el = [...document.querySelectorAll('[role="dialog"] svg text')].find((t) => (t.textContent || "").includes(needle));
    if (!el) return "miss";
    el.scrollIntoView({ block: "center" });
    return "ok";
  }, { needle: s.needle, scope: s.scope });
  if (found !== "ok") { missed++; console.log("✗ needle not found:", s.id, s.step, s.lang, JSON.stringify(s.needle)); }
  await page.waitForTimeout(350);
  const file = path.join(outDir, `${s.id}-s${s.step}-390-${s.lang}.png`);
  await page.screenshot({ path: file });
  console.log("shot", file, found);
}
await ctx.close();
await browser.close();
await server.stop();
console.log(missed === 0 ? "done — 10/10 needles found" : `done — ${missed} MISSED needles`);
process.exit(missed === 0 ? 0 : 2);
