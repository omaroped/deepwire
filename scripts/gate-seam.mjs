#!/usr/bin/env node
/**
 * gate-seam.mjs — S295: seam continuity ("Sweat the Seam", Gate B).
 *
 * For ambient loops: mount the probe in loop mode, PAUSE the SMIL clock,
 * read every animated element's state at t=0 and t=period (the declared
 * DUR), and assert continuity: |Δ transform-translate| ≤ 0.5 user units,
 * |Δ opacity| ≤ 0.01.
 *
 * state(t) is read via pauseAnimations + setCurrentTime — the browser's
 * OWN SMIL evaluation, so the check tests what ships, not what we think.
 * Budget ≈6 s/loop. Ratchet (S300): --update-baseline; new violations fail.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const BASELINE = path.join(ROOT, "tests", "motion", "seam-baseline.json");
const UPDATE = process.argv.includes("--update-baseline");

/* loops to check: every ambient bespoke loop (from the manifest + registry names) */
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "audit", "concept-manifest.json"), "utf8"));
const concepts = manifest.concepts.filter((c) => c.id !== "py-libraries");

/* read each loop's DUR from source (the declared period) */
function durOf(conceptId, moduleId) {
  const p = path.join(ROOT, "src", "components", "animations", "ambient", moduleId, `${conceptId}-loop.tsx`);
  if (!fs.existsSync(p)) return null;
  const src = fs.readFileSync(p, "utf8");
  const m = src.match(/const DUR = ([\d.]+)/);
  return m ? Number(m[1]) : null;
}

const browser = await chromium.launch();
const problems = [];
let checked = 0;

try {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  for (const c of concepts) {
    const period = durOf(c.id, c.module);
    if (!period) continue;
    const url = `${BASE}/audit?scene=${c.id}&lang=ar&mode=loop`;
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 20000 });
      await page.waitForFunction(() => window.__AUDIT_MOUNTED === true, { timeout: 10000 });
      const states = await page.evaluate((P) => {
        const svg = document.querySelector("svg");
        if (!svg) return { error: "no svg" };
        svg.pauseAnimations();
        const read = () => {
          const out = [];
          for (const el of svg.querySelectorAll("[data-seam-anchor], circle, rect, path, text, g")) {
            const t = el.transform?.baseVal?.numberOfItems
              ? Array.from(el.transform.baseVal).map((x) => `${x.type}:${x.matrix.e.toFixed(2)},${x.matrix.f.toFixed(2)}`).join("|")
              : "";
            out.push({ id: el.getAttribute("data-seam-anchor") ?? `${el.tagName}:${out.length}`, tr: t, op: getComputedStyle(el).opacity });
          }
          return out;
        };
        svg.setCurrentTime(0);
        const at0 = read();
        svg.setCurrentTime(P);
        const atP = read();
        svg.unpauseAnimations();
        return { at0, atP };
      }, period);
      if (states.error) { problems.push(`${c.id}: ${states.error}`); continue; }
      checked++;
      let worst = { d: 0, el: "" };
      for (let i = 0; i < Math.min(states.at0.length, states.atP.length); i++) {
        const a = states.at0[i], b = states.atP[i];
        if (a.tr !== b.tr || Math.abs(parseFloat(a.op) - parseFloat(b.op)) > 0.01) {
          const d = a.tr !== b.tr ? 1 : Math.abs(parseFloat(a.op) - parseFloat(b.op));
          if (d > worst.d) worst = { d, el: a.id };
        }
      }
      if (worst.d > 0) problems.push(`${c.id}: seam discontinuity at t=0 vs t=${period}s — element ${worst.el} (Δ ${worst.d})`);
    } catch (e) {
      problems.push(`${c.id}: harness ${String(e).split("\n")[0].slice(0, 80)}`);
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
  console.log(`gate-seam: baseline updated — ${problems.length} finding(s) across ${checked} loops`);
  process.exit(0);
}
if (fresh.length) {
  console.error(`✗ gate-seam: ${fresh.length} NEW seam violation(s) (baseline ${known.size}):`);
  for (const p of fresh.slice(0, 10)) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log(`✓ gate-seam: ${checked} loops seam-checked — ${problems.length} known, 0 new`);
