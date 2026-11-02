/*
 * RB-SENSORS phone fit (w8b) — Director ORDERS 22:28 item 2: at 360x740
 * the first view showed only ~40 css px of the map on every step — the
 * rb-sensors phone composition rendered the section title header (65 css
 * at 360: the 16 px title wraps to two lines beside the DWG tag), the
 * five-sensor legend strip (38 css, two wrapped rows) AND the teaching
 * MPanel (~360 css) all INSIDE the bounded .dw-stage-frame window
 * (184 css at 360 / 240 css at 390), so the svg started 103 css down and
 * the frame hid 452 css of scroll at rest: the rover, the active sensor
 * field and the zoom readout card were cut. FINISH-LINE line 63 says
 * REDESIGN for the phone, not shrink.
 *
 * The law pins the ORDER's contract per lang x vw x step (the accepted
 * rb-fsm-phone-fit contract + the ORDER's three named surfaces):
 *
 *     1. the stage svg FITS the first view — at rest (scrollTop 0) the
 *        svg's box is fully inside the bounded .dw-stage-frame window
 *        (>= -0.5 px tolerance), AND the window itself does not overflow
 *        (scrollHeight <= clientHeight + 1: nothing below the svg's
 *        visible bottom hides a clipped slice either)
 *     2. the ROVER (data-dw-sensors-rover), the ACTIVE SENSOR FIELD
 *        (data-dw-sensors-field) and the ACTIVE READOUT CARD
 *        ([data-dw-mcard] — its own <rect> box, never the group bbox:
 *        the shared wrap hook parks an aria-hidden measure text at
 *        (-2000,-2000) inside the group) each render fully inside the
 *        frame's visible band (the first view) — none cut by the fold
 *        or the narration card
 *     3. the five-sensor legend (data-dw-sensors-legend) exists and its
 *        top edge is on the first view (0 <= top < innerHeight-4)
 *
 * Fail-closed: a missing frame/svg/rover/field/card/legend is red; a
 * load error is red. Slices via RSPF_VW= RSPF_LOC= RSPF_STEPS= (driver
 * knobs only — the unset default runs the full 20-row matrix; the
 * detector math never changes). Census JSON via RSPF_OUT=<path>.
 * Evidence: docs/evidence/D/FL63/rb-sensors/.
 *
 * The fix must be LAYOUT for the phone — never a text shrink below the
 * 12 css px floor, never an authored viewBox change.
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after it is green.
 *
 * Run: AUDIT_BASE_URL=http://127.0.0.1:3100 bun tests/ci/rb-sensors-phone-fit.test.mjs
 */
import { launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

const redRows = [];
let rows = 0;

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 360, height: 740 },
];
const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

const vws = VIEWPORTS.filter((v) => !process.env.RSPF_VW || process.env.RSPF_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.RSPF_LOC || process.env.RSPF_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.RSPF_STEPS || process.env.RSPF_STEPS.split(",").map(Number).includes(s));

const MEASURE = () => {
  const q = (s) => document.querySelector(s);
  const rectOf = (el) => {
    if (!el) return null;
    const b = el.getBoundingClientRect();
    return { t: +b.top.toFixed(1), b: +b.bottom.toFixed(1), l: +b.left.toFixed(1), r: +b.right.toFixed(1) };
  };
  const frame = q(".dw-stage-frame");
  if (!frame) return { noFrame: true };
  const svg = frame.querySelector("svg");
  if (!svg) return { noSvg: true };
  const fr = frame.getBoundingClientRect();
  const out = {
    frame: { t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1) },
    ch: frame.clientHeight,
    sh: frame.scrollHeight,
    clipPx: +(frame.scrollHeight - frame.clientHeight).toFixed(1),
  };
  const sr = svg.getBoundingClientRect();
  out.svg = { t: +sr.top.toFixed(1), b: +sr.bottom.toFixed(1), l: +sr.left.toFixed(1), r: +sr.right.toFixed(1) };
  out.svgOver = +(sr.bottom - fr.bottom).toFixed(1);
  out.rover = rectOf(q("[data-dw-sensors-rover]"));
  out.field = rectOf(q("[data-dw-sensors-field]"));
  /* the readout card = the card's own <rect> box — NOT the <g>'s bbox:
     the shared wrap hook parks an aria-hidden measure <text> at
     (-2000,-2000) inside the card group (the MCardTitle wrap), which
     would explode the group box (probe refined during the birth
     session BEFORE wiring; on the pre-fix tree the group had no hidden
     children, so the group box equaled the card rect the birth
     measured) */
  const cardRect = q("[data-dw-mcard] > rect");
  out.mcard = rectOf(cardRect);
  const legend = q("[data-dw-sensors-legend]");
  out.legend = legend ? { top: +legend.getBoundingClientRect().top.toFixed(1), w: +legend.getBoundingClientRect().width.toFixed(1) } : null;
  out.vh = window.innerHeight;
  return out;
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP rb-sensors-phone-fit — chromium unavailable in this environment");
  process.exit(0);
}
let server;
if (process.env.AUDIT_BASE_URL) {
  server = { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} };
} else {
  const ss = await import("./standalone-server.mjs");
  server = await ss.ensureStandaloneServer();
}
if (!server.up && !process.env.AUDIT_BASE_URL) {
  console.log("⊘ SKIP standalone server did not come up — environment, not code");
  process.exit(0);
}
const BASE = server.base;
const census = { rows: [] };

const insideBand = (r, f, vw) =>
  r && r.t >= f.t - 0.5 && r.b <= f.b + 0.5 && r.l >= -0.5 && r.r <= vw + 0.5;

for (const vp of vws) {
  for (const loc of locs) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const step of steps) {
      const key = `rbsensors-fit-${loc}-${vp.width}-s${step}`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-sensors?step=${step}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(2200);
        const m = await page.evaluate(MEASURE);
        const row = { key, m };
        let ok = true;
        const why = [];
        if (m.noFrame || m.noSvg) { ok = false; why.push("no stage frame/svg (fail-closed)"); }
        else {
          if (!(m.svg.t >= m.frame.t - 0.5 && m.svg.b <= m.frame.b + 0.5 && m.svg.l >= 0 && m.svg.r > 0)) {
            ok = false;
            why.push(`svg ${m.svg.t}..${m.svg.b} escapes the first view ${m.frame.t}..${m.frame.b} (svgOver ${m.svgOver})`);
          }
          if (m.clipPx > 1) {
            ok = false;
            why.push(`frame hides ${m.clipPx} px at rest (scrollHeight ${m.sh} > clientHeight ${m.ch})`);
          }
          for (const [name, r] of [["rover", m.rover], ["field", m.field], ["card", m.mcard]]) {
            if (!insideBand(r, m.frame, vp.width)) {
              ok = false;
              why.push(`${name} ${r ? `${r.t}..${r.b} x ${r.l}..${r.r}` : "MISSING (fail-closed)"} not inside the band ${m.frame.t}..${m.frame.b}`);
            }
          }
          if (!m.legend || m.legend.top < 0 || m.legend.top > m.vh - 4 || m.legend.w < 100) {
            ok = false;
            why.push(`legend ${m.legend ? `top ${m.legend.top} w ${m.legend.w}` : "MISSING (fail-closed)"} not on the first view (vh ${m.vh})`);
          }
        }
        if (!ok) {
          redRows.push(`${key}: ${why.join(" | ")}`);
          console.log(`✗ ${key} — ${why.join(" | ")}`);
        } else {
          console.log(`✓ ${key}`);
        }
        census.rows.push(row);
      } catch (e) {
        redRows.push(`${key}: ERROR ${String(e).slice(0, 100)}`);
        console.log(`✗ ${key} — ERROR ${String(e).slice(0, 100)}`);
      }
    }
    await ctx.close();
  }
}

if (process.env.RSPF_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.RSPF_OUT)), { recursive: true });
  fs.writeFileSync(process.env.RSPF_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.RSPF_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/FL63/rb-sensors");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.RSPF_TAG || "both";
const verdict = redRows.length === 0 ? "green" : "red";
fs.writeFileSync(path.join(outDir, `fit-law-${verdict}-${tag}.txt`), [
  `# rb-sensors-phone-fit ${verdict} — ${new Date().toISOString()}`,
  `contract: svg fits the bounded frame at rest AND no rest overflow AND rover+field+card fully in the band AND legend on the first view — AR+EN x 390+360 x steps 1..5`,
  `slices: RSPF_VW=${process.env.RSPF_VW || "*"} RSPF_LOC=${process.env.RSPF_LOC || "*"} RSPF_STEPS=${process.env.RSPF_STEPS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nrb-sensors-phone-fit: ${redRows.length === 0 ? "PASS" : `FAIL (${redRows.length} rows red)`} — ${rows} rows — docs/evidence/D/FL63/rb-sensors/fit-law-${verdict}-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = redRows.length ? 1 : 0;
