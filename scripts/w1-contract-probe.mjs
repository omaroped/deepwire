#!/usr/bin/env node
/* ============================================================
   w1-contract-probe.mjs — measure the step→text surface of the
   13 rb concepts that still lack W1 contracts, so the clauses are
   authored from LIVE DOM truth (same freeze discipline as the
   contract runner: __AUDIT_MOUNTED + framer freeze).

   Output: scripts/w1-probe-dump.json
     { concept: { guided: { "<lang>:<step>:<stepT>": [elements] },
                  loop:   { "<lang>": [ {t, elements} × 25 ] } } }

   Elements are trimmed (tag, cls, txt, o) — geometry dropped.
   Usage:
     node scripts/w1-contract-probe.mjs [--langs=ar,en] [--steps=0,1,2,3,4]
   Env: AUDIT_BASE_URL (default http://localhost:3100)
   ============================================================ */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";

const argv = process.argv.slice(2);
const flag = (n) => argv.find((a) => a.startsWith(`--${n}=`));
const val = (n, d) => (flag(n) ? flag(n).split("=").slice(1).join("=") : d);
const LANGS = val("langs", "ar,en").split(",");
const STEPS = val("steps", "0,1,2,3,4").split(",").map(Number);
const STEPT_SAMPLES = val("stepTs", "1").split(",").map(Number); /* end-state by default */
const LOOP_SAMPLES = Number(val("loopSamples", "24"));
const LOOP_PERIOD = Number(val("loopPeriod", "12")); /* ambient loops are 12s */

const CONCEPTS = process.env.RB_CONCEPTS
  ? process.env.RB_CONCEPTS.split(",")
  : ["rb-actuators", "rb-sensors", "rb-pid", "rb-fsm", "rb-frames", "rb-kinematics", "rb-ik", "rb-slam", "rb-planning", "rb-vision", "rb-ros", "rb-ai", "rb-safety"];
const OUT = process.env.RB_OUT || "w1-probe-dump.json";

/* same in-page collector as tests/contracts/run-contracts.mjs (trimmed) */
const probeFn = function probe({ phase, guided }) {
  const svg = document.querySelector("svg[data-dw-scene], svg");
  if (!svg) return { fatal: "no svg" };
  const r0 = svg.getBoundingClientRect();
  const scale = r0.width ? r0.width / (svg.viewBox.baseVal.width || 960) : 1;
  const out = [];
  for (const el of svg.querySelectorAll("text, tspan")) {
    const tag = el.tagName.toLowerCase();
    let opacity = 1, node = el, hidden = false;
    while (node && node.nodeType === 1) {
      const cs = node.ownerDocument.defaultView.getComputedStyle(node);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse") { hidden = true; break; }
      const op = parseFloat(cs.opacity);
      if (!Number.isNaN(op)) opacity *= op;
      node = node.parentElement;
    }
    if (hidden) opacity = 0;
    if (opacity < 0.05) continue;
    const txt = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 72);
    if (!txt) continue;
    const r = el.getBoundingClientRect();
    el.__x = Math.round(r.left - r0.left);
    el.__y = Math.round(r.top - r0.top);
    out.push({ tag, o: Math.round(opacity * 1000) / 1000, txt, x: el.__x, y: el.__y });
  }
  return { phase, elements: out };
};

async function main() {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const dump = {};
  for (const concept of CONCEPTS) {
    dump[concept] = { guided: {}, loop: {} };
    /* health check */
    const res = await fetch(`${BASE_URL}/audit?scene=${concept}&lang=ar&mode=guided&step=0&stepT=1`);
    if (!res.ok) { dump[concept].fatal = `HTTP ${res.status}`; console.error(`✗ ${concept}: HTTP ${res.status}`); continue; }
    for (const lang of LANGS) {
      for (const step of STEPS) {
        for (const stepT of STEPT_SAMPLES) {
          const url = `${BASE_URL}/audit?scene=${concept}&lang=${lang}&mode=guided&step=${step}&stepT=${stepT}`;
          await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
          await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 }).catch(() => {});
          await page.waitForTimeout(350);
          const snap = await page.evaluate(probeFn, { phase: 0, guided: true });
          if (snap.fatal) { dump[concept].fatal = snap.fatal; continue; }
          dump[concept].guided[`${lang}:${step}:${stepT}`] = snap.elements;
        }
      }
      /* loop timeline */
      const url = `${BASE_URL}/audit?scene=${concept}&lang=${lang}&mode=loop`;
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 }).catch(() => {});
      await page.waitForTimeout(350);
      const timeline = [];
      for (let i = 0; i <= LOOP_SAMPLES; i++) {
        const t = Math.round((LOOP_PERIOD * i) / LOOP_SAMPLES * 100) / 100;
        const snap = await page.evaluate(probeFn, { phase: t, guided: false });
        if (snap.fatal) { dump[concept].fatal ??= snap.fatal; break; }
        timeline.push({ t, texts: snap.elements.map((e) => e.txt) });
      }
      dump[concept].loop[lang] = timeline;
    }
    console.error(`✓ ${concept} (${Object.keys(dump[concept].guided).length} guided states, ${dump[concept].loop.ar?.length ?? 0} loop samples)`);
  }
  await browser.close();
  const out = path.join(__dirname, OUT);
  fs.writeFileSync(out, JSON.stringify(dump, null, 1));
  console.error(`→ wrote ${out}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
