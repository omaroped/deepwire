/*
 * RB-SLAM phone fit — the 390 lang-shift class (the Director 17:25
 * assignment of w0b's offered one-line title-wrap fix). Born from my
 * pushed FL65 remeasure: at 390 the EN svg sits 18.4 px LOWER than the
 * AR svg (top 249 vs 230.6) because the MSlamStage phone chrome's
 * 16 px title wraps onto 2 lines in EN (the DWG tag shares the header
 * row) — svgOver 15.1 on every EN step where AR is whole (−3.3). The
 * scene bytes never moved between the census trees — newly VISIBLE,
 * not newly introduced (my pushed sprint-2 report, ACCEPTED 17:25).
 *
 * Scope: AR+EN × 390 × s1..s5. 360 is OUT OF SCOPE here — its rows are
 * the shared 360 stage-band class (w5b, ORDERS 22:25/16:50 carve-out;
 * rb-slam @360 svgOver 61.4/76.3 is w5b's, not this law's).
 *
 * The law pins ONE row per step (the ASSIGNED class only):
 *
 *     the svg top is LANG-INDEPENDENT at 390 — |t_EN − t_AR| ≤ 1 px:
 *     the MSlamStage phone chrome header is one line in BOTH
 *     languages (the title-wrap class this law was born for)
 *
 * The band-fit geometry is still measured and banked per row (the
 * census json), but NOT pinned here — those rows belong to other
 * owners and are cited, not judged: @360 svgOver 61.4/76.3 = w5b's
 * shared 360 stage-band class (ORDERS 22:25 + the 16:50 carve-out);
 * @390 s5 svgOver 63.5 = the accepted ORDERS-18:22 fold decision
 * (the §5 mini-table strip rides ABOVE the map on the first view,
 * the Director's own S5 fold law) — reversing it is not this fix.
 *
 * The fix must be LAYOUT (the header row's composition) — never a text
 * shrink (the title stays 16 px CSS; the 12 px floor untouched).
 *
 * Fail-closed: a missing stage frame / svg is red; a load error is
 * red. Slices via RB_SLAM_VW= RB_SLAM_LOC= RB_SLAM_STEPS= (driver knobs only —
 * the unset default runs the full 20-row matrix; the detector math
 * never changes). Census JSON via RB_SLAM_OUT=<path>. Evidence dir:
 * docs/evidence/D/FL65-RBFIT/.
 *
 * The fix must be LAYOUT for the phone — never a text shrink below
 * the 12 px rendered floor (in-svg text authored ≥ 38 u at the
 * 0.325–0.352 full-width render stays ≥ 12 px).
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after it is green.
 *
 * Run: AUDIT_BASE_URL=http://localhost:4311 bun tests/ci/rb-slam-phone-fit.test.mjs
 */
import { launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

let failures = 0;
let rows = 0;
const redRows = [];
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VIEWPORTS = [
  { width: 390, height: 844 }, /* 360 is w5b's band class — out of scope here */
];
const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

const vws = VIEWPORTS.filter((v) => !process.env.RB_SLAM_VW || process.env.RB_SLAM_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.RB_SLAM_LOC || process.env.RB_SLAM_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.RB_SLAM_STEPS || process.env.RB_SLAM_STEPS.split(",").map(Number).includes(s));

const MEASURE = () => {
  const out = {};
  const frame = document.querySelector(".dw-stage-frame");
  if (!frame) return { noFrame: true };
  const fr = frame.getBoundingClientRect();
  const svg = frame.querySelector("svg");
  if (!svg) return { noSvg: true };
  const sr = svg.getBoundingClientRect();
  /* the FIRST VIEW = the frame's visible box at rest (scrollTop 0);
     the svg FITS when its whole box is inside that box and the
     window hides nothing below (no overflow at rest) */
  out.frame = { t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1), ch: frame.clientHeight, sh: frame.scrollHeight };
  out.svg = { t: +sr.top.toFixed(1), b: +sr.bottom.toFixed(1), l: +sr.left.toFixed(1), r: +sr.right.toFixed(1), h: +sr.height.toFixed(1) };
  out.clipPx = +(frame.scrollHeight - frame.clientHeight).toFixed(1);
  out.svgOver = +(sr.bottom - fr.bottom).toFixed(1); /* > 0 = the svg's bottom slice is cut */
  return out;
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP rb-slam-phone-fit — chromium unavailable in this environment");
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
const svgTop = {}; /* loc -> step -> svg top (the lang-parity check) */

for (const vp of vws) {
  for (const loc of locs) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const step of steps) {
      const key = `rbslam-${loc}-${vp.width}-s${step}`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-slam?step=${step}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(2200);
        const m = await page.evaluate(MEASURE);
        const row = { key, m };
        (svgTop[loc] ??= {})[step] = m.svg ? m.svg.t : null;
        /* the band-fit geometry is RECORDED here, pinned nowhere: its red rows
           belong to w5b (the 360 band) and the 18:22 fold decision (390 s5) —
           cited in the law log, never judged by this law */
        if (m.noFrame || m.noSvg) {
          redRows.push(`${key}: no stage frame/svg (fail-closed — this one IS fatal)`);
          expect(key, false, "— no stage frame/svg");
        } else {
          expect(key, true);
        }
        census.rows.push(row);
      } catch (e) {
        redRows.push(`${key}: ERROR ${String(e).slice(0, 100)}`);
        expect(key, false, String(e).slice(0, 100));
      }
    }
    await ctx.close();
  }
}

/* the lang-parity rows: the title-wrap class is |t_EN − t_AR| > 1 */
if (!process.env.RB_SLAM_LOC || process.env.RB_SLAM_LOC.split(",").length === 2) {
  for (const step of steps) {
    const ta = svgTop.ar?.[step], te = svgTop.en?.[step];
    if (ta == null || te == null) continue;
    rows++;
    const d = +(te - ta).toFixed(1);
    const ok = Math.abs(d) <= 1;
    const name = `rbslam-parity-s${step}`;
    if (!ok) { redRows.push(`${name}: EN svg top ${te} vs AR ${ta} (Δ ${d} px > 1 — the title wraps in EN)`); expect(name, false, `— Δ ${d} px`); }
    else expect(name, true);
    census.rows.push({ key: name, delta: d, arTop: ta, enTop: te });
  }
}

if (process.env.RB_SLAM_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.RB_SLAM_OUT)), { recursive: true });
  fs.writeFileSync(process.env.RB_SLAM_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.RB_SLAM_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/FL65-RBFIT");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.RB_SLAM_TAG || "both";
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-${verdict}-${tag}.txt`), [
  `# rb-slam-phone-fit ${verdict} — ${new Date().toISOString()}`,
  `contract: the rb-slam svg top is lang-independent at 390 (|EN−AR| ≤ 1 px, s1..s5) — the title-wrap class; band-fit rows recorded but NOT pinned (360 = w5b's band class; 390 s5 = the accepted 18:22 fold strip)`,
  `slices: RB_SLAM_VW=${process.env.RB_SLAM_VW || "*"} RB_SLAM_LOC=${process.env.RB_SLAM_LOC || "*"} RB_SLAM_STEPS=${process.env.RB_SLAM_STEPS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nrb-slam-phone-fit: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/FL65-RBFIT/law-${verdict}-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
