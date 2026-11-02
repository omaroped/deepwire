/* FL17-r2 w5c — ORDERS 06:58 item 1: the s4 ledger must be filmed AFTER
   the accumulation beat (the r1 deep-link frames held stepT 0, where every
   row still draws «( — , — )»). This harness presses the player's own
   Play (aria تشغيل / Play), waits until ALL THREE ledger sums are in the
   svg text with effective opacity ≥ 0.9 AND on-stage rects (the w5b r3
   lesson: textContent alone false-positives on opacity-0 nodes), then
   pauses (aria إيقاف مؤقت / Pause) on the landed frame and films
   plain + focused. Usage:
   STEP=4 SCENE=s4 AUDIT_BASE_URL=http://127.0.0.1:3100 \
   EXPECT_AR="(٠.٣٣، ٠.٢٦) م|(٠.٣٢، ٠.٦٠) م|(٠.٣٧، ٠.٨٢) م" \
   EXPECT_EN="(0.33, 0.26) m|(0.32, 0.60) m|(0.37, 0.82) m" \
   OUT=docs/evidence/FL17-rb-kinematics bun shoot-scene-landed.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
const BASE = (process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3100").replace(/\/+$/, "");
const OUT = process.env.OUT ?? ".";
const STEP = process.env.STEP ?? "4";
const SCENE = process.env.SCENE ?? `s${STEP}`;
const EXPECT = {
  ar: (process.env.EXPECT_AR ?? "").split("|").filter(Boolean),
  en: (process.env.EXPECT_EN ?? "").split("|").filter(Boolean),
};
mkdirSync(OUT, { recursive: true });
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const url = (loc) => `${BASE}/${loc}/robotics/rb-kinematics?step=${STEP}`;
const b = await chromium.launch();
const texts = [];
for (const loc of ["ar", "en"]) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
  const p = await ctx.newPage();
  await p.goto(url(loc), { waitUntil: "load", timeout: 30000 });
  await p.waitForSelector("[role=dialog]", { timeout: 20000 });
  await p.waitForTimeout(3000); // the step intro + the ledger panel mount
  /* press the player's own Play */
  const playAria = loc === "ar" ? "تشغيل" : "Play";
  const pauseAria = loc === "ar" ? "إيقاف مؤقت" : "Pause";
  await p.locator(`[aria-label="${playAria}"]`).first().click();
  /* wait until every expected ledger value is DRAWN: present in svg text,
     effective opacity (el + ancestors) ≥ 0.9, rect inside the svg box */
  const exp = EXPECT[loc];
  await p.waitForFunction((wanted) => {
    const eff = (el) => {
      let op = 1;
      for (let n = el; n && n.tagName.toLowerCase() !== "svg"; n = n.parentElement) {
        const o = parseFloat(getComputedStyle(n).opacity);
        if (Number.isFinite(o)) op = Math.min(op, o);
      }
      return op;
    };
    const svgs = [...document.querySelectorAll("svg")];
    const drawn = wanted.map((w) => svgs.some((s) => {
      const box = s.getBoundingClientRect();
      return [...s.querySelectorAll("text")].some((t) => {
        const sTxt = (t.textContent || "").trim();
        if (!sTxt.includes(w)) return false;
        const r = t.getBoundingClientRect();
        return eff(t) >= 0.9 && r.width > 0 && r.height > 0 && r.bottom > box.top && r.top < box.bottom;
      });
    }));
    return drawn.every(Boolean);
  }, exp, { timeout: 45000, polling: 120 });
  await p.waitForTimeout(950); // the stamp + row fades (delay .35/.4 + .35/.38) settle
  await p.locator(`[aria-label="${pauseAria}"]`).first().click();
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${OUT}/rb-kinematics-${SCENE}-${loc}-390.png` });
  const focusAria = loc === "ar" ? "ملء الشاشة" : "Fullscreen";
  try {
    await p.locator(`[aria-label="${focusAria}"]`).first().click();
    await p.waitForTimeout(3500);
    await p.screenshot({ path: `${OUT}/rb-kinematics-${SCENE}-${loc}-390-focus.png` });
  } catch (e) { texts.push(`${loc}: FOCUS FAILED ${e.message.split("\n")[0]}`); }
  texts.push(`### ${loc} landedAtCapture:true (paused after the third ledger stamp; expected ${exp.length} values)`);
  const dump = await p.evaluate(() => {
    const out = [];
    for (const t of document.querySelectorAll("svg text")) { const s = (t.textContent || "").trim(); if (s) out.push("svg: " + s); }
    for (const el of document.querySelectorAll("[class*=narr] p, [class*=narr] li, [data-dw-narr] p")) { const s = (el.textContent || "").trim(); if (s) out.push("narr: " + s); }
    return out;
  });
  texts.push(...dump, "");
  await ctx.close();
}
await b.close();
writeFileSync(`${OUT}/scene-texts-${SCENE}.txt`, texts.join("\n") + "\n");
console.log(`${SCENE}: landed shots ar+en, texts:`, texts.filter((l) => l.startsWith("svg:") || l.startsWith("narr:")).length);
