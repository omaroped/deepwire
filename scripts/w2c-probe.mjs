/* w2c geometry probe — dump chip-pill bodies vs open strokes (viewBox units).
 * Env: DW_URL, DW_BASE. Prints per-step intersections in authored units. */
import { chromium } from "playwright";

const url = process.env.DW_URL;
const SEED = `(function(){
  try { localStorage.setItem("deepwire-terms-v1", '{"state":{"accepted":true},"version":1}'); } catch {}
  localStorage.setItem("deepwire-settings-v1", '{"state":{"paused":true,"cameraHintDismissed":true,"tiltHintDismissed":true},"version":1}');
})();`;

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.addInitScript(SEED);
const page = await ctx.newPage();
await page.goto(url, { waitUntil: "load", timeout: 45000 });
await page.waitForSelector("svg.dw-stage-svg, svg[viewBox='0 0 960 540']", { timeout: 20000 }).catch(() => {});
await page.evaluate(() => document.fonts.ready).catch(() => {});

const probe = () => {
  const svgs = [...document.querySelectorAll("svg")].filter((s) => {
    const vb = s.viewBox && s.viewBox.baseVal;
    return vb && vb.width >= 400 && vb.height >= 300;
  });
  const stage = svgs.sort((a, b) => b.querySelectorAll("text").length - a.querySelectorAll("text").length)[0];
  if (!stage) return { stage: false };
  // map screen → viewBox
  const ctm = stage.getScreenCTM();
  const inv = ctm.inverse();
  const toVB = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(inv); return [p.x, p.y]; };
  const inDefs = (el) => { for (let n = el.parentElement; n && n !== stage; n = n.parentElement) if (n.tagName.toLowerCase() === "defs") return true; return false; };
  const effOp = (el) => { let o = 1, n = el; for (let i = 0; i < 12 && n && o >= 0.05; i++) { o *= parseFloat(getComputedStyle(n).opacity || "1"); n = n.parentElement; } return o; };

  const strokes = [];
  for (const el of stage.querySelectorAll("path, line, polyline")) {
    if (inDefs(el)) continue;
    const cs = getComputedStyle(el);
    if (!cs.stroke || cs.stroke === "none" || cs.stroke === "rgba(0, 0, 0, 0)") continue;
    const tag0 = el.tagName.toLowerCase();
    if (cs.fill && cs.fill !== "none" && tag0 !== "line") continue; /* fill paints nothing on <line> */
    if ((parseFloat(cs.strokeWidth) || 0) <= 0) continue;
    if (effOp(el) < 0.05) continue;
    let pts = [];
    const tag = tag0;
    try {
      if (tag === "line") {
        pts = [[el.getAttribute("x1"), el.getAttribute("y1")], [el.getAttribute("x2"), el.getAttribute("y2")]].map(([x, y]) => [Number(x), Number(y)]);
      } else {
        const total = el.getTotalLength();
        const n = Math.min(Math.max(Math.ceil(total / 3), 8), 300);
        for (let i = 0; i < n; i++) { const p = el.getPointAtLength((i * total) / (n - 1)); pts.push([p.x, p.y]); }
      }
    } catch { continue; }
    strokes.push({ tag, d: (el.getAttribute("d") || "").slice(0, 40), sw: parseFloat(cs.strokeWidth), pts });
  }

  const pills = [];
  for (const r of stage.querySelectorAll("rect")) {
    if (inDefs(r)) continue;
    const cs = getComputedStyle(r);
    if (!cs.stroke || cs.stroke === "none") continue;
    if (effOp(r) < 0.05) continue;
    const x = Number(r.getAttribute("x")), y = Number(r.getAttribute("y"));
    const w = Number(r.getAttribute("width")), h = Number(r.getAttribute("height"));
    const rx = Number(r.getAttribute("rx") || 0);
    const label = r.parentElement.querySelector("text")?.textContent || "";
    if (!label) continue; // only chip pills (pill body + label pairing)
    if (rx * 2 !== h) continue; // chip pills are fully rounded; cards are not
    pills.push({ label: label.slice(0, 30), x, y, w, h });
  }

  const segRect = (p, q, R, pad) => {
    const x0 = R.x - pad, y0 = R.y - pad, x1 = R.x + R.w + pad, y1 = R.y + R.h + pad;
    let t0 = 0, t1 = 1; const dx = q[0] - p[0], dy = q[1] - p[1];
    const clip = (den, num) => { if (Math.abs(den) < 1e-12) return num >= 0; const t = num / den; if (den < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; } return true; };
    return clip(-dx, p[0] - x0) && clip(dx, x1 - p[0]) && clip(-dy, p[1] - y0) && clip(dy, y1 - p[1]);
  };

  const hits = [];
  for (const P of pills) {
    for (const S of strokes) {
      const pad = S.sw / 2;
      let hit = false, depth = 0;
      for (let i = 1; i < S.pts.length && !hit; i++) hit = segRect(S.pts[i - 1], S.pts[i], P, pad);
      if (!hit) continue;
      // penetration depth: how far the stroke's bbox reach goes inside the pill
      const ix = Math.min(P.x + P.w, Math.max(...S.pts.map(p => p[0]))) - Math.max(P.x, Math.min(...S.pts.map(p => p[0])));
      const iy = Math.min(P.y + P.h, Math.max(...S.pts.map(p => p[1]))) - Math.max(P.y, Math.min(...S.pts.map(p => p[1])));
      hits.push({ pill: P.label, stroke: `${S.tag} ${S.d}`, sw: S.sw, reach: `${Math.round(Math.max(0, ix))}x${Math.round(Math.max(0, iy))}` });
    }
  }
  const texts = [...stage.querySelectorAll("text")].map(t => (t.textContent || "").trim()).filter(Boolean);
  return { stage: true, pills, strokes: strokes.length, hits, texts };
};

// walk steps
const total = await page.evaluate(() => {
  const el = [...document.querySelectorAll("span")].find((s) => /^\d+\/\d+$/.test((s.textContent || "").trim()));
  return el ? Number(el.textContent.trim().split("/")[1]) : 1;
});
console.log(`steps: ${total}`);
for (let s = 1; s <= total; s++) {
  await page.waitForTimeout(1800);
  const r = await page.evaluate(probe);
  console.log(`--- step ${s} ---`);
  if (r.stage) {
    console.log(`  pills: ${JSON.stringify(r.pills)}`);
    console.log(`  strokes: ${r.strokes}`);
    for (const h of r.hits) console.log(`  ✗ PILL×STROKE: «${h.pill}» × ${h.stroke} sw=${h.sw} reach=${h.reach}`);
  }
  if (s >= total) break;
  const btn = page.locator('button[aria-label="الخطوة التالية"], button[aria-label="Next step"]').first();
  const clicked = await btn.click({ timeout: 5000 }).then(() => true).catch(() => false);
  if (!clicked) { console.log("  (walk ended)"); break; }
}
await browser.close();
