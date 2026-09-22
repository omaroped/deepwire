#!/usr/bin/env node
/**
 * S309 — determinism self-test: 12 random states × 3 runs → the measured
 * geometry hash must be IDENTICAL across runs (the audit's claim, tested
 * nightly instead of trusted). Any drift = a nondeterministic render in
 * the product. Reuses the probe page's __AUDIT_MOUNTED + DOM geometry.
 */
import { chromium } from "playwright";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
const ROOT = process.cwd();
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "audit", "concept-manifest.json"), "utf8"));
const RNG = (() => { let s = 42; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; })();
const picks = [];
for (let i = 0; i < 12; i++) picks.push(manifest.concepts[Math.floor(RNG() * manifest.concepts.length)]);
const browser = await chromium.launch();
const hashes = [];
try {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  for (let run = 0; run < 3; run++) {
    const runHashes = [];
    for (const c of picks) {
      const url = `${BASE}/audit?scene=${c.id}&lang=ar&mode=guided&step=1&stepT=0.5`;
      await page.goto(url, { waitUntil: "networkidle", timeout: 20000 });
      await page.waitForFunction(() => window.__AUDIT_MOUNTED === true, { timeout: 8000 });
      const geom = await page.evaluate(async () => {
        const svg = document.querySelector("[data-audit-html-root] svg") ?? document.querySelector("svg");
        if (!svg) return "no-svg";
        /* FREEZE the SMIL clock — measuring an animating scene measures time, not geometry */
        try { svg.pauseAnimations(); svg.setCurrentTime(0); } catch {}
        /* fonts settle geometry: the S103 prelude law applies to ANY measurement */
        try { await document.fonts.ready; } catch {}
        /* S313 settle budget: JS-driven (rAF) motion does not answer to
         * pauseAnimations — wait until bounding boxes stabilize (≤1.5s). */
        await new Promise((resolve) => {
          let last = "";
          let stable = 0;
          const t0 = Date.now();
          const tick = () => {
            const sig = [...svg.querySelectorAll("circle, rect, path")].slice(0, 40).map((el) => { try { const b = el.getBBox(); return `${b.x.toFixed(1)},${b.y.toFixed(1)}`; } catch { return ""; } }).join("");
            if (sig === last || Date.now() - t0 > 1500) { stable++; if (stable >= 2 || Date.now() - t0 > 1500) return resolve(); }
            else { stable = 0; last = sig; }
            setTimeout(tick, 50);
          };
          tick();
        });
        const out = [];
        for (const el of svg.querySelectorAll("circle, rect, path, text")) {
          try { const b = el.getBBox(); out.push(`${el.tagName}:${b.x.toFixed(2)},${b.y.toFixed(2)},${b.width.toFixed(2)},${b.height.toFixed(2)}`); } catch {}
        }
        return out.join("|");
      });
      runHashes.push(crypto.createHash("sha256").update(geom).digest("hex").slice(0, 12));
    }
    hashes.push(runHashes.join(","));
  }
} finally { await browser.close(); }
const unique = new Set(hashes);
if (unique.size !== 1) {
  
}
if (unique.size !== 1) {
  console.error(`✗ determinism-selftest: ${unique.size} distinct geometry hashes across 3 runs — nondeterministic render!`);
  process.exit(1);
}
console.log(`✓ determinism-selftest: 12 states × 3 runs identical (${hashes[0].slice(0, 24)}…)`);
