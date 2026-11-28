/*
 * D18-net-steps — every networking concept × EVERY step (1..5) × AR+EN ×
 * 390x844 + 360x740: the stage (whole scene, not cropped inside its frame),
 * the caption card and the narration/table are readable on ONE screen.
 * d18-fit measures ?step=3 only; this law walks the other steps.
 * Run: bun tests/ci/d18-net-steps-fit.test.mjs  (AUDIT_BASE_URL=<dev> optional;
 * NS_ONLY / NS_STEPS / NS_LOC / NS_VW narrow the sweep)
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));
const { isPhoneHidden } = await import("file://" + path.join(repo, "src/content/modules.ts"));

let failures = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;
const VIEWPORTS = [
  { width: 390, height: 844, floor: 4 },
  { width: 360, height: 740, floor: 3 },
].filter((v) => !process.env.NS_VW || process.env.NS_VW.split(",").map(Number).includes(v.width));
const LOCALES = (process.env.NS_LOC || "ar,en").split(",");
const STEPS = (process.env.NS_STEPS || "1,2,3,4,5").split(",").map(Number);
const ids = Object.keys(CONCEPT_SEEDS).filter((x) => CONCEPT_SEEDS[x].module === "networking" && !isPhoneHidden(x)
  && (!process.env.NS_ONLY || process.env.NS_ONLY.split(",").includes(x)));

const MEASURE = () => {
  const vw = window.innerWidth, vh = window.innerHeight;
  const inVp = (r) => r.top >= -1 && r.left >= -1 && r.right <= vw + 1 && r.bottom <= vh + 1;
  const frame = document.querySelector(".dw-stage-frame");
  const out = { vw, vh };
  if (!frame) return { ...out, noFrame: true };
  const fr = frame.getBoundingClientRect();
  const svg = frame.querySelector("svg.dw-stage-svg") || frame.querySelector("svg");
  const sr = svg ? svg.getBoundingClientRect() : fr;
  out.stage = { t: fr.top, b: fr.bottom, inVp: inVp(fr), cropped: sr.height > fr.height + 1 || sr.width > fr.width + 1, svgH: sr.height, frameH: fr.height };
  const para = document.querySelector('.dw-land-side-col p[aria-live="polite"]') || document.querySelector('[role="dialog"] p[aria-live="polite"]');
  const dock = document.querySelector(".dw-land-player");
  const dockTop = dock ? dock.getBoundingClientRect().top : vh;
  if (para) {
    const pr = para.getBoundingClientRect();
    const lh = parseFloat(getComputedStyle(para).lineHeight) || 1;
    const vis = Math.max(0, Math.min(pr.bottom, dockTop, vh) - Math.max(pr.top, 0));
    out.narr = { t: pr.top, lines: vis / lh, dockTop };
  }
  const cap = document.querySelector(".concept-overlay-dialog .dw-scene-cap");
  if (cap) {
    const cr = cap.getBoundingClientRect();
    out.cap = { t: cr.top, b: cr.bottom, h: cr.height, hidden: cr.height < 8, clipped: cap.scrollHeight > cap.clientHeight + 1 };
  }
  const de = document.documentElement;
  out.hs = de.scrollWidth - de.clientWidth;
  return out;
};

const browser = await launchChromium();
if (!browser) { console.log("⊘ SKIP chromium unavailable"); process.exit(0); }
const server = process.env.AUDIT_BASE_URL
  ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), up: true, async stop() {} }
  : await ensureStandaloneServer();
if (!server.up) { console.log("⊘ SKIP server did not come up"); process.exit(0); }

for (const loc of LOCALES) for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  for (const id of ids) for (const step of STEPS) {
    const name = `${loc} ${vp.width}x${vp.height} ${id} s${step} one screen`;
    try {
      await page.goto(`${server.base}/${loc}/networking/${id}?step=${step}`, { waitUntil: "load", timeout: 60000 });
      await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
      await page.waitForTimeout(2200);
      await page.evaluate(MEASURE);
      await page.waitForTimeout(700);
      const m = await page.evaluate(MEASURE);
      const bad = [];
      if (m.noFrame || !m.stage) bad.push("no-stage");
      else {
        if (!m.stage.inVp) bad.push("stage-off-screen");
        if (m.stage.cropped) bad.push("stage-cropped");
        if (m.stage.frameH < 120) bad.push("stage-tiny");
      }
      if (!m.narr) bad.push("no-narration");
      else {
        if (m.narr.lines < vp.floor) bad.push(`narration<${vp.floor}lines(${m.narr.lines.toFixed(1)})`);
        if (m.stage && m.stage.b > m.narr.t + 1) bad.push("stage-over-narration");
      }
      if (m.cap && (m.cap.hidden || m.cap.clipped)) bad.push("caption-clipped");
      if (m.hs > 1) bad.push("h-scroll");
      expect(name, bad.length === 0, `— ${bad.join(",")} ${JSON.stringify({ stage: m.stage, narr: m.narr, cap: m.cap })}`);
    } catch (e) {
      expect(name, false, `— ERROR ${String(e).slice(0, 100)}`);
    }
  }
  await ctx.close();
}
await browser.close();
await server.stop();
console.log(failures ? `\n✗ ${failures} red rows` : "\n✓ all rows green");
process.exit(failures ? 1 : 0);
