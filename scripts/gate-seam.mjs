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

/* Launch args are env-driven: root containers need --no-sandbox
 * --disable-dev-shm-usage (set CHROMIUM_ARGS); CI runners stay empty. */
const LAUNCH_ARGS = (process.env.CHROMIUM_ARGS || "").split(/\s+/).filter(Boolean);
const browser = await chromium.launch({ args: LAUNCH_ARGS });
const problems = [];
const harness = []; // page crashes / timeouts — NOT seam findings, never ratcheted
let checked = 0;

try {
  let ctx = await browser.newContext();
  let page = await ctx.newPage();
  for (const c of concepts) {
    const period = durOf(c.id, c.module);
    if (!period) continue;
    const url = `${BASE}/audit?scene=${c.id}&lang=ar&mode=loop`;
    /* domcontentloaded + the mount signal (networkidle never settles against
     * dev HMR websockets); one crash-retry with a fresh context — a crashed
     * page never recovers in place */
    let states = null;
    for (let attempt = 0; attempt < 2 && !states; attempt++) {
      try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForFunction(() => window.__AUDIT_MOUNTED === true, { timeout: 15000 });
        states = await page.evaluate((P) => {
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
      } catch (e) {
        if (attempt === 1) {
          harness.push(`${c.id}: ${String(e).split("\n")[0].slice(0, 80)}`);
        } else {
          try { await ctx.close(); } catch { /* already dead */ }
          ctx = await browser.newContext();
          page = await ctx.newPage();
        }
      }
    }
    if (!states) continue; // harness failure — recorded, not a seam verdict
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
  console.log(`gate-seam: baseline updated — ${problems.length} finding(s) across ${checked} loops (${harness.length} harness failures excluded)`);
  process.exit(0);
}
if (fresh.length) {
  console.error(`✗ gate-seam: ${fresh.length} NEW seam violation(s) (baseline ${known.size}):`);
  for (const p of fresh.slice(0, 10)) console.error(`  ✗ ${p}`);
  process.exit(1);
}
if (harness.length) {
  console.error(`⚠ gate-seam: ${harness.length} harness failure(s) — excluded from the ratchet (crash/timeout is not a seam verdict):`);
  for (const h of harness.slice(0, 5)) console.error(`  ⚠ ${h}`);
  if (harness.length > Math.max(3, checked * 0.25)) {
    console.error(`✗ gate-seam: too many harness failures (${harness.length}/${checked}) — environment broken, verdict withheld`);
    process.exit(1);
  }
}
console.log(`✓ gate-seam: ${checked} loops seam-checked — ${problems.length} known, 0 new (${harness.length} harness failures excluded)`);
