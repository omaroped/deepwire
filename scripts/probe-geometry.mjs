#!/usr/bin/env node

/* ============================================================
   Step 9 — Geometry probe (VLM claim verification utility).
   Dumps per-phase leaf-element geometry (tag/class/text/bbox/
   opacity) for a concept's loop or guided step, so any VLM
   claim ("packet vanishes mid-path", "wrist passes through
   the table") can be DISPROVEN or CONFIRMED with numbers.

   Usage:
     node scripts/probe-geometry.mjs dns --mode=loop
     node scripts/probe-geometry.mjs rb-industrial --mode=guided --step=2
     node scripts/probe-geometry.mjs dns --mode=loop --match=flow
   Env: AUDIT_BASE_URL (default http://localhost:3100)
   ============================================================ */

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";

const argv = process.argv.slice(2);
const concept = argv[0];
if (!concept) {
  console.error("usage: node scripts/probe-geometry.mjs <concept> [--mode=loop|guided] [--step=N] [--match=str]");
  process.exit(2);
}
const flag = (n) => argv.find((a) => a.startsWith(`--${n}=`));
const val = (n, d) => (flag(n) ? flag(n).split("=").slice(1).join("=") : d);
const MODE = val("mode", "loop");
const STEP = Number(val("step", "0"));
const MATCH = val("match", "").toLowerCase();
const LANG = val("lang", "ar");
const THEME = val("theme", "paper");
const PHASE_STEP = Number(val("phaseStep", "0.25"));
const PHASE_MAX = Number(val("phaseMax", "6"));

/* in-page extraction — self-contained */
async function __probe(phase) {
  const root = document.querySelector("[data-audit-root]");
  const stage = root && root.querySelector(":scope > svg");
  if (!stage) return { fatal: "no stage" };
  await document.fonts.ready;
  try { stage.pauseAnimations(); stage.setCurrentTime(phase); } catch {}
  const vb = stage.viewBox.baseVal;
  const W = vb && vb.width ? vb.width : 960;
  const svgRect = stage.getBoundingClientRect();
  const scale = svgRect.width / W;

  const NON = new Set(["defs","pattern","marker","clippath","mask","symbol","lineargradient","radialgradient","filter"]);
  const out = [];
  for (const el of stage.querySelectorAll("*")) {
    const tag = el.tagName.toLowerCase();
    if (!["rect","circle","ellipse","line","polyline","polygon","path","text","image","use"].includes(tag)) continue;
    let bad = false, node = el.parentElement;
    while (node && node !== stage) { if (NON.has(node.tagName.toLowerCase())) { bad = true; break; } node = node.parentElement; }
    if (bad) continue;
    let opacity = 1, node2 = el;
    while (node2 && node2.nodeType === 1) {
      const cs = node2.ownerDocument.defaultView.getComputedStyle(node2);
      if (cs.display === "none" || cs.visibility === "hidden") { opacity = 0; break; }
      const op = parseFloat(cs.opacity); if (!Number.isNaN(op)) opacity *= op;
      node2 = node2.parentElement;
    }
    const r = el.getBoundingClientRect();
    if (r.width < 0.5 && r.height < 0.5 && opacity <= 0) continue;
    out.push({
      tag,
      cls: (el.getAttribute("class") || "").split(/\s+/).filter(Boolean).join("."),
      txt: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 24),
      x: Math.round((r.left - svgRect.left) / scale * 10) / 10,
      y: Math.round((r.top - svgRect.top) / scale * 10) / 10,
      w: Math.round(r.width / scale * 10) / 10,
      h: Math.round(r.height / scale * 10) / 10,
      o: Math.round(opacity * 1000) / 1000,
    });
  }
  return { phase, elements: out };
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1100, height: 800 } });
const page = await ctx.newPage();
const url =
  MODE === "guided"
    ? `${BASE_URL}/audit?scene=${concept}&lang=${LANG}&theme=${THEME}&mode=guided&step=${STEP}&stepT=0.5`
    : `${BASE_URL}/audit?scene=${concept}&lang=${LANG}&theme=${THEME}&mode=loop`;
await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });

const dump = [];
if (MODE === "guided") {
  dump.push(await page.evaluate(__probe, 0));
} else {
  for (let t = 0; t <= PHASE_MAX + 1e-9; t += PHASE_STEP) {
    dump.push(await page.evaluate(__probe, Math.round(t * 100) / 100));
  }
}
await browser.close();

/* filter + print compact table */
for (const snap of dump) {
  if (snap.fatal) { console.log(`phase ${snap.phase}: FATAL ${snap.fatal}`); continue; }
  const els = snap.elements.filter((e) => {
    if (!MATCH) return e.o > 0.02 && (e.tag === "text" || e.w + e.h > 4);
    const hay = `${e.tag} ${e.cls} ${e.txt}`.toLowerCase();
    return hay.includes(MATCH);
  });
  console.log(`\n== phase ${snap.phase}s ==  (${els.length} matched of ${snap.elements.length})`);
  for (const e of els.slice(0, 40)) {
    console.log(`  ${e.tag}${e.cls ? "." + e.cls : ""}${e.txt ? ` "${e.txt}"` : ""}  x=${e.x} y=${e.y} w=${e.w} h=${e.h} o=${e.o}`);
  }
}
