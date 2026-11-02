/* FL17 w5c — rb-kinematics §5 audit: ONE scene per call.
   Usage: STEP=<1..6|loop> SCENE=<name> AUDIT_BASE_URL=http://127.0.0.1:3100 \
          OUT=docs/evidence/FL17-rb-kinematics bun shoot-scene.mjs
   Plain + focused (the stage's own fullscreen affordance) AR+EN 390×844 DPR2,
   plus scene-texts-<scene>.txt: every visible SVG text + narration card text
   as drawn, for the literal VIEWED quotes. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
const BASE = (process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3100").replace(/\/+$/, "");
const OUT = process.env.OUT ?? ".";
const STEP = process.env.STEP ?? "1";
const SCENE = process.env.SCENE ?? `s${STEP}`;
mkdirSync(OUT, { recursive: true });
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const url = STEP === "loop" ? (loc) => `${BASE}/${loc}/robotics/rb-kinematics?mode=loop`
                            : (loc) => `${BASE}/${loc}/robotics/rb-kinematics?step=${STEP}`;
const b = await chromium.launch();
const texts = [];
for (const loc of ["ar", "en"]) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
  const p = await ctx.newPage();
  await p.goto(url(loc), { waitUntil: "load", timeout: 30000 });
  await p.waitForSelector("[role=dialog]", { timeout: 20000 });
  await p.waitForTimeout(STEP === "loop" ? 9000 : 3000); // the loop needs a full beat on film
  await p.screenshot({ path: `${OUT}/rb-kinematics-${SCENE}-${loc}-390.png` });
  if (STEP !== "loop") {
    const focusAria = loc === "ar" ? "ملء الشاشة" : "Fullscreen";
    try { await p.locator(`[aria-label="${focusAria}"]`).first().click(); await p.waitForTimeout(3500);
      await p.screenshot({ path: `${OUT}/rb-kinematics-${SCENE}-${loc}-390-focus.png` }); } catch (e) { texts.push(`${loc}: FOCUS FAILED ${e.message.split("\n")[0]}`); }
  }
  const dump = await p.evaluate(() => {
    const out = [];
    for (const t of document.querySelectorAll("svg text")) { const s = (t.textContent || "").trim(); if (s) out.push("svg: " + s); }
    for (const el of document.querySelectorAll("[class*=narr] p, [class*=narr] li, [data-dw-narr] p")) { const s = (el.textContent || "").trim(); if (s) out.push("narr: " + s); }
    return out;
  });
  texts.push(`### ${loc} (${new Date().toISOString()})`, ...dump, "");
  await ctx.close();
}
await b.close();
writeFileSync(`${OUT}/scene-texts-${SCENE}.txt`, texts.join("\n") + "\n");
console.log(`${SCENE}: shot ar+en, texts:`, texts.filter((l) => l.startsWith("svg:") || l.startsWith("narr:")).length);
