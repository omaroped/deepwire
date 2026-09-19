#!/usr/bin/env node
/* Deterministic probe: freeze rb-architectures AR loop at 7s, dump every
   visible circle/label geometry to judge the "green dot" question exactly. */
import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
await page.goto(`${BASE}/audit?scene=rb-architectures&lang=ar&mode=loop`, { waitUntil: "domcontentloaded" });
await page.waitForFunction(() => window.__AUDIT_MOUNTED === true, null, { timeout: 30000 });

const dump = await page.evaluate(() => {
  const svg = document.querySelector("svg");
  svg.pauseAnimations();
  svg.setCurrentTime(7);
  const out = [];
  for (const el of svg.querySelectorAll("circle, text, rect, line")) {
    let bb;
    try {
      bb = el.getBBox();
    } catch {
      continue;
    }
    const cs = getComputedStyle(el);
    const op = Number(cs.opacity);
    if (op < 0.05) continue; // invisible
    // effective opacity incl. ancestors
    let vis = op;
    let p = el.parentElement;
    while (p && p.tagName !== "svg") {
      vis *= Number(getComputedStyle(p).opacity);
      p = p.parentElement;
    }
    if (vis < 0.05) continue;
    const label = (el.textContent || "").trim().slice(0, 24);
    out.push({
      kind: el.tagName,
      fill: cs.fill,
      x: Math.round(bb.x),
      y: Math.round(bb.y),
      w: Math.round(bb.width),
      h: Math.round(bb.height),
      vis: Math.round(vis * 100) / 100,
      label,
    });
  }
  return out;
});

console.log("=== visible elements at SMIL t=7s (AR loop) ===");
for (const e of dump) {
  const greenish = /76,\s*175|green|143|80/i.test(e.fill || "");
  console.log(
    `${e.kind.padEnd(6)} x=${String(e.x).padStart(4)} y=${String(e.y).padStart(4)} w=${String(e.w).padStart(3)} h=${String(e.h).padStart(3)} vis=${e.vis}${e.label ? ` "${e.label}"` : ""}${greenish ? "  ← GREEN?" : ""}`
  );
}
await browser.close();
