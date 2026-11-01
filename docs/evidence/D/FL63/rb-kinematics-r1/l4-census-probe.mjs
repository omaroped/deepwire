/* FL63 w5c — the L4 AR text-arrow census, NEEDLE form for ONE concept
   (rb-kinematics): the full law sweeps 44 concepts × 6 steps × 2 phones
   and cannot fit one synchronous turn on this disk, so this probe runs
   the law's EXACT L4 scan (same glyph ratchet, same data-dw-code
   exemption, same dialog text walk) for rb-kinematics over every step ×
   both phone viewports, against a running server (AUDIT_BASE_URL).
   Rows are the law's own expect() rows, one per step per viewport. */
import { chromium } from "playwright";

const BASE = (process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3100").replace(/\/+$/, "");
const CONCEPT = process.env.L4_ID ?? "rb-kinematics";
const STEPS = +(process.env.L4_STEPS ?? 6);
const LTR_GLYPHS = "→⇒⇨⇢▸▹▶";
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

let failures = 0;
const rows = [];
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

const browser = await chromium.launch();
for (const vp of [{ width: 390, height: 844 }, { width: 360, height: 740 }]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  for (let st = 1; st <= STEPS; st++) {
    await page.goto(`${BASE}/ar/robotics/${CONCEPT}?step=${st}`, { waitUntil: "load", timeout: 30000 });
    await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
    await page.waitForTimeout(700);
    const hits = await page.evaluate((GLYPHS) => {
      const dlg = document.querySelector('[role="dialog"]');
      const walker = document.createTreeWalker(dlg, NodeFilter.SHOW_TEXT);
      const out = [];
      while (walker.nextNode()) {
        const s = walker.currentNode.textContent || "";
        const glyph = [...s].find((ch) => GLYPHS.includes(ch));
        if (!glyph) continue;
        const el = walker.currentNode.parentElement;
        if (el && el.closest("[data-dw-code]")) continue;
        out.push({ glyph, text: s.trim().slice(0, 60) });
      }
      return out;
    }, LTR_GLYPHS);
    rows.push({ vp: vp.width, step: st, hits });
    expect(`L4 ${vp.width} ${CONCEPT}@${st}: no LTR arrow glyph in AR text outside a code island`, hits.length === 0, JSON.stringify(hits.slice(0, 3)));
  }
  await ctx.close();
}
await browser.close();
console.log(`\nl4-census-probe(${CONCEPT}): ${failures} red row(s)`);
process.exit(failures === 0 ? 0 : 1);
