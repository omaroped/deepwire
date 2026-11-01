/* W3C — the s4 phone-fit DOM probe: what does the SVG render, where does
   the MPanel (dw-scene-cap) sit, do they collide? Complements the after2
   frames with measured rects (the w5 disclosure pattern). */
import { chromium } from "playwright";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3210";
const W = Number(process.env.DW_W ?? 390);
const H = W === 360 ? 740 : 844;
const LANG = process.env.DW_LANG ?? "ar";

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: W, height: H },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
await page.goto(`${BASE}/${LANG}/networking/dns?step=4`, { waitUntil: "networkidle", timeout: 90000 });
await page.waitForTimeout(2800);
const accept = page.locator(".terms-accept");
if (await accept.isVisible().catch(() => false)) { await accept.click().catch(() => {}); await page.waitForTimeout(250); }
const pauseSel = LANG === "ar" ? '[aria-label="إيقاف مؤقت"]' : '[aria-label="Pause"]';
const pb = page.locator(pauseSel).first();
if (await pb.isVisible().catch(() => false)) { await pb.click().catch(() => {}); await page.waitForTimeout(900); }

const probe = await page.evaluate(() => {
  const svg = document.querySelector("svg.dw-stage-svg") ||
    [...document.querySelectorAll("svg")].find((s) => {
      const vb = s.viewBox && s.viewBox.baseVal;
      return vb && vb.width >= 400 && s.querySelector("text.svg-lbl");
    });
  const out = { svgRect: null, items: [], panel: null, cap: null };
  if (!svg) return out;
  const sr = svg.getBoundingClientRect();
  out.svgRect = { top: sr.top, bottom: sr.bottom, height: sr.height, width: sr.width, scale: sr.width / 960 };
  const k = sr.width / 960;
  /* the A-record card rect (green stroke), the return chip pill, the dashed segments */
  const card = [...svg.querySelectorAll("rect")].find((r) => r.getAttribute("stroke")?.includes("net-green") || r.getAttribute("stroke")?.includes("--net-green"));
  const chips = [...svg.querySelectorAll("g")].filter((g) => (g.textContent ?? "").includes("93.184.216.34"));
  const dashes = [...svg.querySelectorAll("path")].filter((p) => (p.getAttribute("stroke-dasharray") ?? "").includes("7"));
  const push = (name, el) => {
    if (!el) return out.items.push({ name, found: false });
    const r = el.getBoundingClientRect();
    out.items.push({ name, unitY: Math.round((r.top - sr.top) / k), top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height) });
  };
  push("a-record-card-rect", card);
  dashes.forEach((d, i) => push(`return-dash-${i}`, d));
  chips.forEach((c, i) => push(`ip-chip-${i}`, c));
  const panel = document.querySelector(".dw-scene-cap");
  if (panel) {
    const pr = panel.getBoundingClientRect();
    const cs = getComputedStyle(panel);
    out.panel = { top: Math.round(pr.top), bottom: Math.round(pr.bottom), position: cs.position };
  }
  return out;
});
console.log(JSON.stringify(probe, null, 1));

/* a clean element shot of the SVG alone */
const svgEl = await page.$("svg.dw-stage-svg") || (await page.$$("svg"))[0];
if (svgEl) await svgEl.screenshot({ path: `docs/evidence/D/FL1/dns/s4fit/after2/probe-${LANG}-${W}-svg-only.png` }).catch(() => {});
await browser.close();
console.log("probe done");
