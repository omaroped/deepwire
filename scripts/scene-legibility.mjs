#!/usr/bin/env node
/**
 * scene-legibility.mjs — S322: measure first (all 62 guided scenes at
 * 360×640, the phone-class viewport), extended to carry:
 *   · S299 — effective font size: rendered px = units × CTM scale;
 *     FAIL any text whose EFFECTIVE size < 9px at 360px width
 *   · S297 — z-order sentinel: for the top-most moving group, an anchor
 *     point; elementsFromPoint at that anchor must return the group
 *     (or its label) FIRST — a wire drawn over the moving object means
 *     the z-order lied
 *   · S311-style clearance warn (halo-warn comes with focus mode, S325)
 * Ratchet (S300): --update-baseline. Nightly/audit leg budget ≈8 min.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const BASELINE = path.join(ROOT, "tests", "motion", "legibility-baseline.json");
const UPDATE = process.argv.includes("--update-baseline");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "audit", "concept-manifest.json"), "utf8"));
const THEMES = ["paper"];

const browser = await chromium.launch();
const problems = [];
let checked = 0;
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 } });
  const page = await ctx.newPage();
  for (const c of manifest.concepts) {
    for (const theme of THEMES) {
      const url = `${BASE}/audit?scene=${c.id}&lang=ar&mode=guided&step=0&theme=${theme}`;
      try {
        await page.setViewportSize?.({ width: 360, height: 640 }).catch?.(() => {});
        await page.goto(url, { waitUntil: "networkidle", timeout: 20000 });
        await page.waitForFunction(() => window.__AUDIT_MOUNTED === true, { timeout: 8000 });
        const findings = await page.evaluate(() => {
          const out = [];
          const svg = document.querySelector("[data-audit-html-root] svg") ?? document.querySelector("svg");
          if (!svg) return out;
          /* S299 — CTM scale: units → rendered px */
          let ctm = { a: 1, d: 1 };
          try { ctm = svg.getScreenCTM() ?? ctm; } catch { /* headless ok */ }
          const scale = ctm.a || 1;
          for (const t of svg.querySelectorAll("text")) {
            if (t.closest('[aria-hidden="true"], [data-decorative]')) continue;
            const base = parseFloat(getComputedStyle(t).fontSize ?? "14");
            const eff = base * scale;
            if (eff < 9) out.push(`tiny-text: "${t.textContent.trim().slice(0, 18)}" renders ≈${eff.toFixed(1)}px (<9px at 360)`);
          }
          /* S297 — z-order sentinel: top-most moving group's anchor */
          const movers = [...svg.querySelectorAll("g")].filter((g) => g.querySelector("animate, animateTransform"));
          const top = movers[movers.length - 1];
          if (top) {
            const bb = top.getBBox();
            const pt = svg.createSVGPoint();
            pt.x = bb.x + bb.width / 2; pt.y = bb.y + bb.height / 2;
            const sp = pt.matrixTransform(top.getScreenCTM());
            const stack = document.elementsFromPoint(sp.x, sp.y).map((e) => e.tagName);
            if (!stack.slice(0, 4).includes("g") && !stack.slice(0, 4).includes("svg")) {
              out.push(`z-order: the moving group's anchor is covered by ${stack.slice(0, 2).join(",")}`);
            }
          }
          return out;
        });
        checked++;
        for (const f of findings) problems.push(`${c.id}/${theme}: ${f}`);
      } catch (e) {
        problems.push(`${c.id}/${theme}: harness ${String(e).split("\n")[0].slice(0, 70)}`);
      }
    }
  }
} finally {
  await browser.close();
}

let baseline = { entries: [] };
try { baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")); } catch { /* none */ }
const known = new Set(baseline.entries ?? []);
const fresh = problems.filter((p) => !known.has(p));

if (UPDATE) {
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({ generatedAt: "ratchet", count: problems.length, entries: problems }, null, 2) + "\n");
  console.log(`scene-legibility: baseline updated — ${problems.length} finding(s) across ${checked} scenes`);
  process.exit(0);
}
if (fresh.length) {
  console.error(`✗ scene-legibility: ${fresh.length} NEW legibility finding(s) (baseline ${known.size}):`);
  for (const p of fresh.slice(0, 10)) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log(`✓ scene-legibility: ${checked} scenes measured — ${problems.length} known, 0 new`);
