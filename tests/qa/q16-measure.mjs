/*
 * Q1.6 — measured-defect bbox check for the four audited states.
 * Reimplements the audit's text/text rule: intersection > 20% of the
 * smaller box, ignoring ancestor/descendant pairs and elements with
 * effective opacity < 0.35.
 * Usage: node tests/qa/q16-measure.mjs [--all]   (writes JSON to stdout)
 */
import { chromium } from "playwright";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const STATES = [
  ["robotics", "rb-origins", 3], // s3 EN: pillar clip; robot under THINK
  ["python", "py-lists", 3], // s3 AR: caption vs append chip
  ["networking", "ports", 5], // s5: port numbers on arrows
  ["drones", "dr-sky-conditions", 5], // s5 EN: PLA label vs caption
];

const browser = await chromium.launch();
const report = [];

for (const lang of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  if (lang === "en") {
    await page.addInitScript(() => {
      localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
    });
  }
  for (const [m, c, step] of STATES) {
    await page.goto(`${BASE}/?m=${m}&c=${c}&mode=guided&step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(2600);
    const result = await page.evaluate(() => {
      const root = document.querySelector('[role="dialog"]');
      if (!root) return { overlaps: [], clips: [], scope: "no-dialog" };
      const txt = (el) => (el.textContent ?? "").trim().slice(0, 40);
      const nodes = [...root.querySelectorAll("svg text, svg foreignObject > div")]
        .map((el) => {
          const r =
            el instanceof SVGElement
              ? el.getBoundingClientRect()
              : (() => {
                  const b = el.getBoundingClientRect();
                  return b;
                })();
          // effective opacity chain
          let op = 1,
            n = el;
          while (n && n.nodeType === 1) {
            op *= Number(getComputedStyle(n).opacity);
            n = n.parentElement;
          }
          return { tag: el.tagName.toLowerCase(), text: txt(el), box: { x: r.x, y: r.y, w: r.width, h: r.height }, op, area: r.width * r.height };
        })
        .filter((n) => n.area > 0 && n.op >= 0.35 && n.text.length > 0);

      // foreignObject clip check: content scroll size vs foreignObject box
      const clips = [...root.querySelectorAll("svg foreignObject")]
        .map((fo) => {
          const div = fo.querySelector("div");
          if (!div) return null;
          const foBox = fo.getBoundingClientRect();
          const cBox = div.getBoundingClientRect();
          const clipped =
            cBox.height > foBox.height + 1 ||
            cBox.width > foBox.width + 1 ||
            getComputedStyle(div).overflow !== "visible" && cBox.height > foBox.height + 1;
          return clipped
            ? { text: (div.textContent ?? "").trim().slice(0, 40), fo: { w: foBox.width, h: foBox.height }, content: { w: cBox.width, h: cBox.height } }
            : null;
        })
        .filter(Boolean);

      const overlaps = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i],
            b = nodes[j];
          const ax2 = a.box.x + a.box.w,
            ay2 = a.box.y + a.box.h,
            bx2 = b.box.x + b.box.w,
            by2 = b.box.y + b.box.h;
          const ix = Math.max(0, Math.min(ax2, bx2) - Math.max(a.box.x, b.box.x));
          const iy = Math.max(0, Math.min(ay2, by2) - Math.max(a.box.y, b.box.y));
          const inter = ix * iy;
          if (inter <= 0) continue;
          const frac = inter / Math.min(a.area, b.area);
          if (frac > 0.2) {
            overlaps.push({ a: { t: a.text, tag: a.tag }, b: { t: b.text, tag: b.tag }, frac: Number(frac.toFixed(2)) });
          }
        }
      }
      return { overlaps, clips };
    });
    report.push({ lang, concept: c, step, ...result });
    const tag = `${lang}/${c}/s${step + 1}`;
    console.log(`${tag}: ${result.overlaps.length} overlaps, ${result.clips.length} clips`);
    for (const o of result.overlaps) console.log(`   OVERLAP ${(o.frac * 100).toFixed(0)}%  [${o.a.t}] × [${o.b.t}]`);
    for (const cl of result.clips) console.log(`   CLIP fo=${cl.fo.w}x${cl.fo.h} content=${cl.content.w}x${cl.content.h} [${cl.text}]`);
  }
  await page.close();
}

await browser.close();
console.log("\nDONE");
