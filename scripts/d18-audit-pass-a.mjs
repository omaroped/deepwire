/* D18 sweep — audit pass A (claim item 3): render every concept route
   at 390×844 (coarse, like a real phone) and flag DESKTOP-ONLY scene
   compositions: a scene svg authored at 960×540 scaled into ~352 px
   paints its 12–16 u labels at ~4.9–6.5 px — the unreadable class the
   Director rejected on fsm/sta (ORDERS 10:17/11:13). Metric per
   concept: the scene svg's rendered scale (rendered width / viewBox
   width) × the largest authored font-size in the svg = best-case
   rendered text px at 390. Output: worst-first table (JSON) to
   docs/evidence/D/D18/audit-pass-a.json + stdout. Server on :3000. */
import { chromium, devices } from "playwright";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const LANG = process.env.AUDIT_LANG || "en";

const browser = await chromium.launch();
const iphone = devices["iPhone 13"];
const page = await browser.newPage({ ...iphone, viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });

/* concept routes from the generated manifest (course → phases → ids) */
const { GENERATED_COURSES } = await import("../src/generated/manifest.ts");
const routes = [];
for (const c of GENERATED_COURSES ?? []) {
  for (const p of c.phases ?? []) {
    for (const id of p.conceptIds ?? []) routes.push({ course: c.id, id });
  }
}

const rows = [];
for (const r of routes) {
  const url = `${BASE}/${LANG}/${r.course}/${r.id}?step=0`;
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1400);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(200); }
    /* lazy scenes settle late — wait for a viewBox-carrying svg, up to 8 s */
    await page.waitForFunction(
      () => [...document.querySelectorAll("svg")].some((s) => s.getAttribute("viewBox")),
      { timeout: 8000 },
    ).catch(() => {});
    await page.waitForTimeout(900);
    const m = await page.evaluate(() => {
      /* the biggest scene svg on the page (the guided stage's scene) */
      const svgs = [...document.querySelectorAll("svg")].filter((s) => {
        const vb = s.getAttribute("viewBox");
        return vb && !s.closest("[data-dw-dock-row]") ;
      });
      let best = null;
      for (const s of svgs) {
        const [, , vw, vh] = (s.getAttribute("viewBox") || "").split(/\s+/).map(Number);
        const rect = s.getBoundingClientRect();
        if (!vw || !rect.width) continue;
        const scale = rect.width / vw;
        /* largest authored font-size in user units */
        let maxFs = 0;
        for (const t of s.querySelectorAll("text, tspan")) {
          const fs = parseFloat(getComputedStyle(t).fontSize) || 0;
          if (fs > maxFs) maxFs = fs;
        }
        const renderedMax = maxFs * scale;
        if (!best || renderedMax > best.renderedMax) best = { vw, vh, scale, maxFs, renderedMax };
      }
      return best;
    });
    rows.push({ ...r, url: `/${LANG}/${r.course}/${r.id}`, ...(m ?? { vw: null, scale: null, maxFs: null, renderedMax: null }) });
  } catch (e) {
    rows.push({ ...r, url: `/${LANG}/${r.course}/${r.id}`, error: String(e).slice(0, 80) });
  }
}
await browser.close();

rows.sort((a, b) => (a.renderedMax ?? 999) - (b.renderedMax ?? 999));
const flagged = rows.filter((r) => r.renderedMax != null && r.renderedMax < 8);
console.log("=== D18 audit pass A — worst-first (best-case rendered text px at 390) ===");
for (const r of rows) {
  const tag = r.renderedMax == null ? "  n/a" : r.renderedMax < 8 ? "  FLAG" : "  ok  ";
  console.log(`${tag} ${String(r.renderedMax ?? "—").slice(0, 5).padStart(5)}px  ${r.url}  (viewBox ${r.vw ?? "?"}, scale ${r.scale ? r.scale.toFixed(3) : "?"})`);
}
console.log(`\n${flagged.length}/${rows.length} concepts below the 8 px readability floor at 390`);
const { writeFileSync } = await import("node:fs");
writeFileSync("docs/evidence/D/D18/audit-pass-a.json", JSON.stringify({ generatedAt: new Date().toISOString(), lang: LANG, floor: 8, rows }, null, 1));
console.log("written: docs/evidence/D/D18/audit-pass-a.json");
