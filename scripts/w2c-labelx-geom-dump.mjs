/*
 * w2c GEOM DUMP — the fix-round measuring stick for the labelx lanes.
 * Not a law: a read-only dump of the SAME surfaces the rb/net labelx
 * probe judges, in STAGE UNITS (the coordinates the scene sources are
 * authored in), so a fix seat can be computed against measured truth
 * instead of derived guesses.
 *
 *   CONCEPT=rb-sensors STEP=1 VW=390 LANG=en bun scripts/w2c-labelx-geom-dump.mjs
 *
 * Dumps, per page:
 *   text  — every visible stage <text>: bbox css, bbox stage units,
 *           content (trimmed), font-size
 *   line  — every stroked path/line/polyline/polygon/circle: sw, bbox
 *           stage units, endpoints (or extremes) in stage units
 * Crossings are NOT re-judged here — the law owns the verdict; this
 * tool only measures. read-only: zero src bytes.
 */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const CONCEPT = process.env.CONCEPT || "rb-sensors";
const STEP = parseInt(process.env.STEP || "1", 10);
const VW = parseInt(process.env.VW || "390", 10);
const LANG = process.env.LANG || "en";
const HEIGHT = VW === 1440 ? 900 : VW === 390 ? 844 : 740;

const server = await ensureStandaloneServer();
if (!server.up) {
  console.log("✗ no standalone server");
  process.exit(1);
}
const browser = await launchChromium();
if (!browser) {
  console.log("✗ no chromium");
  process.exit(1);
}
const ctx = await browser.newContext({ viewport: { width: VW, height: HEIGHT }, reducedMotion: "reduce" });
const page = await ctx.newPage();
const url = `${server.base}/${LANG}/robotics/${CONCEPT}?step=${STEP}`;
await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
await page.evaluate(() => Promise.race([
  document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none"),
  new Promise((r) => setTimeout(() => r("capped"), 6000)),
])).catch(() => null);
await page.waitForTimeout(1200);

const dump = await page.evaluate(() => {
  const VB = new Set(["0 0 960 540", "0 0 390 680", "0 0 390 228"]);
  const stages = [...document.querySelectorAll("svg")].filter((s) => VB.has((s.getAttribute("viewBox") || "").replace(/\s+/g, " ")));
  const stage = stages.find((s) => (s.getBoundingClientRect().width || 0) > 80);
  if (!stage) return { err: "stage-missing" };
  const inv = stage.getScreenCTM().inverse();
  const toStage = (x, y) => {
    const p = new DOMPoint(x, y).matrixTransform(inv);
    return { x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 };
  };
  const vis = (el, minBox = 1.5) => {
    let eff = 1, node = el;
    for (let i = 0; i < 12 && node && eff >= 0.05; i++) {
      const cs = getComputedStyle(node);
      if (cs.display === "none" || cs.visibility === "hidden") return null;
      eff *= parseFloat(cs.opacity || "1");
      node = node.parentElement;
    }
    if (eff < 0.05) return null;
    const r = el.getBoundingClientRect();
    if (r.width < minBox && r.height < minBox) return null;
    return r;
  };
  const texts = [];
  for (const t of stage.querySelectorAll("text")) {
    const r = vis(t);
    if (!r) continue;
    const str = (t.textContent || "").trim();
    if (!str) continue;
    const a = toStage(r.x, r.y);
    const b = toStage(r.right, r.bottom);
    texts.push({ str: str.slice(0, 34), fs: getComputedStyle(t).fontSize, css: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)], u: [a.x, a.y, Math.round((b.x - a.x) * 10) / 10, Math.round((b.y - a.y) * 10) / 10] });
  }
  const lines = [];
  for (const el of stage.querySelectorAll("path, line, polyline, polygon, circle, ellipse")) {
    if (el.closest("defs")) continue;
    const cs = getComputedStyle(el);
    const sw = parseFloat(cs.strokeWidth || "0");
    if (!cs.stroke || cs.stroke === "none" || !(sw > 0)) continue;
    if ((el.tagName.toLowerCase() === "circle" || el.tagName.toLowerCase() === "ellipse") && cs.fill !== "none") continue;
    const r = vis(el, 0);
    if (!r) continue;
    let len = 0;
    try { len = el.getTotalLength(); } catch {}
    if (!(len > 0.5)) continue;
    const a = toStage(r.x, r.y);
    const b = toStage(r.right, r.bottom);
    let ends = null;
    try {
      const p1 = el.getPointAtLength(0);
      const p2 = el.getPointAtLength(len);
      const q1 = new DOMPoint(p1.x, p1.y).matrixTransform(el.getScreenCTM());
      const q2 = new DOMPoint(p2.x, p2.y).matrixTransform(el.getScreenCTM());
      const s1 = toStage(q1.x, q1.y);
      const s2 = toStage(q2.x, q2.y);
      ends = [s1.x, s1.y, s2.x, s2.y];
    } catch {}
    lines.push({ tag: el.tagName.toLowerCase(), sw, u: [a.x, a.y, Math.round((b.x - a.x) * 10) / 10, Math.round((b.y - a.y) * 10) / 10], ends, len: Math.round(len) });
  }
  return { texts, lines, n: { texts: texts.length, lines: lines.length } };
});

console.log(`== ${CONCEPT} s${STEP} ${LANG}@${VW} ==`);
if (dump.err) {
  console.log("ERR", dump.err);
} else {
  console.log(`-- texts (${dump.n.texts}) --  u=[x y w h] stage units`);
  for (const t of dump.texts) console.log(`  "${t.str}" fs=${t.fs} u=${JSON.stringify(t.u)} css=${JSON.stringify(t.css)}`);
  console.log(`-- lines (${dump.n.lines}) --  u=[x y w h] ends=[x1 y1 x2 y2]`);
  for (const l of dump.lines) console.log(`  ${l.tag} sw=${l.sw} u=${JSON.stringify(l.u)} ends=${JSON.stringify(l.ends)} len=${l.len}`);
}

await browser.close().catch(() => {});
process.exit(0);
