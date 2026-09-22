#!/usr/bin/env node
/**
 * gate-contrast.mjs — S298: measured contrast AT RUNTIME.
 *
 * Opens each guided scene (one representative state per concept, both
 * themes) and resolves every TEXT node's computed fill/color against its
 * effective background (walks up ancestors until a non-transparent
 * fill/backdrop), then computes WCAG contrast. FAIL on any text < 4.5:1
 * (large text < 3:1) — the #5 defect class (ink-3, chosen by eye) becomes
 * a machine gate. Ratchet (S300): --update-baseline.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const BASELINE = path.join(ROOT, "tests", "motion", "contrast-baseline.json");
const UPDATE = process.argv.includes("--update-baseline");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "audit", "concept-manifest.json"), "utf8"));
const THEMES = process.env.CONTRAST_THEMES ? process.env.CONTRAST_THEMES.split(",") : ["paper", "terminal"];

function lum(r, g, b) {
  const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrast(c1, c2) {
  const L1 = lum(...c1), L2 = lum(...c2);
  return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
}

const browser = await chromium.launch();
const problems = [];
let checked = 0;
try {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  for (const c of manifest.concepts) {
    for (const theme of THEMES) {
      const url = `${BASE}/audit?scene=${c.id}&lang=ar&mode=guided&step=0&theme=${theme}`;
      try {
        await page.goto(url, { waitUntil: "networkidle", timeout: 20000 });
        await page.waitForFunction(() => window.__AUDIT_MOUNTED === true, { timeout: 8000 });
        const ratios = await page.evaluate(() => {
          /* helpers must live IN the browser context */
          function lum(r, g, b) {
            const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
            return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
          }
          function contrast(c1, c2) {
            const L1 = lum(...c1), L2 = lum(...c2);
            return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
          }
          function parse(c) { const m = c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/); return m ? [+m[1], +m[2], +m[3]] : null; }
          function bgOf(el) {
            let cur = el;
            while (cur && cur !== document.documentElement) {
              const bg = parse(getComputedStyle(cur).backgroundColor ?? "");
              if (bg && !(bg[3] === 0)) return bg.slice(0, 3);
              cur = cur.parentElement;
            }
            return [255, 255, 255];
          }
          const out = [];
          for (const el of document.querySelectorAll("svg text, [data-audit-html-root] *, svg tspan")) {
            if (!el.textContent?.trim() || el.children.length > 3) continue;
            /* WCAG exemption: decorative text (aria-hidden / data-decorative)
             * — the blueprint watermark (DWG frame labels) is texture, not copy */
            if (el.closest('[aria-hidden="true"], [data-decorative]')) continue;
            const cs = getComputedStyle(el);
            const fg = parse(cs.color ?? cs.fill ?? "");
            if (!fg) continue;
            const size = parseFloat(cs.fontSize ?? "14");
            out.push({ ratio: contrast(fg, bgOf(el)), size, text: el.textContent.trim().slice(0, 24) });
          }
          return out;
        });
        checked++;
        for (const r of ratios) {
          const threshold = r.size >= 24 ? 3.0 : 4.5;
          if (r.ratio < threshold) {
            problems.push(`${c.id}/${theme}: "${r.text}" contrast ${r.ratio.toFixed(2)}:1 < ${threshold}:1 (size ${Math.round(r.size)}px)`);
          }
        }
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
  console.log(`gate-contrast: baseline updated — ${problems.length} finding(s) across ${checked} page-states`);
  process.exit(0);
}
if (fresh.length) {
  console.error(`✗ gate-contrast: ${fresh.length} NEW below-AA text(s) (baseline ${known.size}):`);
  for (const p of fresh.slice(0, 10)) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log(`✓ gate-contrast: ${checked} page-states — ${problems.length} known, 0 new`);
