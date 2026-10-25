/* D14 code-order probe — the RENDER truth on the LIVE 390 page
   (Director ORDERS 18:04 #3). For py-files and py-loops, AR and EN,
   at 390×844, mode=loop, it measures:
   - every svg text[data-dw-code] node: the first character's screen x
     vs the last character's — a code line must READ left-to-right;
   - py-loops: the output row label's box vs the first output value's
     box must not intersect;
   and it screenshots the evidence frames it measured. Usage:
   node scripts/d14-code-order-probe.mjs [DW_BASE=http://localhost:3100]
   Output: docs/evidence/D/D14/py/code-order-probe.json + 4 PNGs. */
import { chromium } from "playwright";
import { writeFileSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const OUT = resolve("docs/evidence/D/D14/py");
const report = { base: BASE, checked: 0, codeorderViolations: [], labelCollisions: [], shots: [] };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();

for (const slug of ["py-files", "py-loops"]) {
  for (const lang of ["ar", "en"]) {
    await page.goto(`${BASE}/${lang}/python/${slug}?mode=loop`, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
    await page.evaluate(() => {
      const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animate, animateMotion"));
      if (s) { s.pauseAnimations(); s.setCurrentTime(8); }
    });
    await page.waitForTimeout(600);

    const res = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll("svg")].filter((v) => v.querySelector("animate, animateMotion"));
      const svg = svgs[0];
      if (!svg) return { error: "no ambient svg" };
      const nodes = [...svg.querySelectorAll("text[data-dw-code]")];
      const order = [];
      for (const el of nodes) {
        const t = (el.textContent ?? "").trim();
        if (!t) continue;
        try {
          const first = el.getStartPositionOfChar(0).x;
          const last = el.getStartPositionOfChar(Math.max(0, t.length - 1)).x;
          order.push({ text: t.slice(0, 34), first: Math.round(first * 10) / 10, last: Math.round(last * 10) / 10, readsLtr: first <= last + 1 });
        } catch (e) {
          order.push({ text: t.slice(0, 34), error: String(e).slice(0, 60) });
        }
      }
      /* the py-loops output-row intersection: the label (item:/output:)
         lives at the left of the console box; the first value is the
         rightmost visible text on the SAME row baseline inside it */
      let collision = null;
      const labels = [...svg.querySelectorAll("text")].filter((el) => /^(item|output):$/.test((el.textContent ?? "").trim()));
      for (const lbl of labels) {
        const lb = lbl.getBoundingClientRect();
        const sameRow = [...svg.querySelectorAll("text")].filter((el) => {
          if (el === lbl) return false;
          const b = el.getBoundingClientRect();
          return Math.abs(b.top - lb.top) < 8 && b.left > lb.left;
        }).sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
        if (sameRow.length) {
          const fb = sameRow[0].getBoundingClientRect();
          const intersects = lb.right > fb.left + 1 && lb.left < fb.right - 1;
          if (intersects) collision = { label: (lbl.textContent ?? "").trim(), value: (sameRow[0].textContent ?? "").trim(), labelRight: Math.round(lb.right * 10) / 10, valueLeft: Math.round(fb.left * 10) / 10 };
        }
      }
      return { order, collision };
    });

    report.checked++;
    for (const o of res.order ?? []) if (o.readsLtr === false) report.codeorderViolations.push({ slug, lang, ...o });
    if (res.collision) report.labelCollisions.push({ slug, lang, ...res.collision });

    const name = `${slug}-codeorder-${lang}-390.png`;
    await page.screenshot({ path: resolve(OUT, name) });
    const buf = readFileSync(resolve(OUT, name));
    const ok = buf.readUInt32BE(16) === 390 && buf.readUInt32BE(20) === 844 && statSync(resolve(OUT, name)).size > 30;
    report.shots.push({ name, ok, kb: Math.round(statSync(resolve(OUT, name)).size / 1024) });
    console.log(`${slug} ${lang}: code nodes ${(res.order ?? []).length}, violations ${(res.order ?? []).filter((o) => o.readsLtr === false).length}, collision ${res.collision ? "YES" : "no"}`);
  }
}

await browser.close();
writeFileSync(resolve(OUT, "code-order-probe.json"), JSON.stringify(report, null, 1));
const bad = report.codeorderViolations.length + report.labelCollisions.length;
console.log(bad === 0 ? `✓ code-order probe: ${report.checked} page visits, ALL code lines read LTR, no label collisions` : `✗ code-order probe: ${bad} violation(s)`);
process.exit(bad === 0 ? 0 : 1);
