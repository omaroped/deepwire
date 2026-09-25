/* Q4.7a design probe — dump per-element effective text sizes for a
   concept step at a viewport: which tokens fail the 12px law and by how
   much. Usage: bun scripts/q47-probe.mjs <concept> <vp> [step] */
import { chromium } from "playwright";

const [concept = "dr-four-forces", vp = "390", step = "1"] = process.argv.slice(2);
const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const mod = "drones";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(vp), height: 844 } });
await page.goto(`${BASE}/?m=${mod}&c=${concept}&mode=guided&step=${step}`, {
  waitUntil: "networkidle",
  timeout: 60_000,
});
await page.waitForTimeout(2200);

const rows = await page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll("svg text")) {
    const t = (el.textContent || "").trim();
    if (!t) continue;
    const op = Number(getComputedStyle(el).opacity);
    if (op < 0.35) continue;
    const fs = Number(getComputedStyle(el).fontSize.replace("px", ""));
    let scale = 1;
    try {
      const ctm = el.getScreenCTM();
      if (ctm) scale = Math.hypot(ctm.a, ctm.b);
    } catch {}
    const eff = fs * scale;
    const r = el.getBoundingClientRect();
    out.push({ t: t.slice(0, 34), fs: +fs.toFixed(1), eff: +eff.toFixed(1), x: Math.round(r.x), y: Math.round(r.y), vis: r.width > 0 });
  }
  return out;
});

const fail = rows.filter((r) => r.eff < 12);
console.log(`== ${concept} @${vp} step${step}: ${rows.length} text nodes, ${fail.length} below 12px`);
const byFs = {};
for (const r of fail) (byFs[r.fs] ??= []).push(r);
for (const fs of Object.keys(byFs).sort((a, b) => a - b)) {
  const g = byFs[fs];
  console.log(`  fs=${fs}  eff~${g[0].eff}  n=${g.length}  e.g. ${g.slice(0, 3).map((r) => JSON.stringify(r.t)).join(" | ")}`);
}
// union of ALL text bboxes (stage units not needed — screen px fine)
const xs = rows.map((r) => r.x), ys = rows.map((r) => r.y);
console.log(`  text-union screen bbox: x ${Math.min(...xs)}..${Math.max(...xs)}  y ${Math.min(...ys)}..${Math.max(...ys)}`);
await browser.close();
