/*
 * FL65 SHARED 360 STAGE BAND (w5b) — ORDERS 22:25 + 14:20 + the 16:50
 * sprint split (c58ed614): "FL65 shared 360 stage band (incl. osi
 * layer-1)". w0b's remeasure census (7e7136a9, docs/evidence/D/FL65/
 * w0b/remeasure/) lists the class: 14 concepts (13 networking + the
 * robotics rb-slam) x s1/s3 x AR+EN = 56 rows RED at 360x740 — the
 * bounded .dw-stage-frame (184 px at 360) hides 34–121 px of the
 * stage (rb-slam 228–238): the mobile compositions' in-band section
 * header (16 px title + DWG tag, 1–4 wrapped lines) rides INSIDE the
 * bounded window above the 173.3 px stage svg and pushes it past the
 * band bottom — the Director's named osi layer-1 «Physical/الفيزيائي»
 * cut is the same geometry (osi clip 37 ar / 34 en).
 *
 * The law pins the ORDER's contract per lang x step (the accepted
 * FL65 contract, rb-planning-phone-fit verbatim shape), at 360 only —
 * the census rows this class owns:
 *
 *     the stage svg FITS the first view — at rest (scrollTop 0) the
 *     svg's box is fully inside the bounded .dw-stage-frame window
 *     (>= -0.5 px tolerance), AND the window itself does not overflow
 *     (scrollHeight <= clientHeight + 1: nothing below the svg's
 *     visible bottom is hiding a clipped slice either)
 *
 * Fail-closed: a missing stage frame / svg is red; a load error is red.
 * Slices via FL_VW= FL_LOC= FL_STEPS= FL_IDS= (driver knobs only — the
 * unset default runs the full 56-row matrix; the detector math never
 * changes). Census JSON via FL_OUT=<path>. Evidence dir:
 * docs/evidence/D/FL65/w5b/.
 *
 * The fix must be SHARED — one rule in the shared stage/band sizing
 * (globals.css), never per-scene files (ORDERS 22:25: "Do not touch
 * per-scene files owned by others"), and it must not move the rows
 * that already pass: the D18-fit 740-class height scope (max-height:
 * 799.98px, the same split the --dw-fit-narr share uses) engages at
 * 360x740 and never at 390x844 / 1440x900 — "390 and 1440 must stay
 * byte-identical where they already pass".
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after it is green.
 *
 * Run: AUDIT_BASE_URL=http://localhost:4311 bun tests/ci/fl65-stage-band.test.mjs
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

/* the FL65 shared 360 stage-band class exactly as w0b's remeasure
   census (7e7136a9) lists it — 14 concepts x s1/s3 x ar/en @360;
   the before-data (clipPx / svgOver) rides in the comments */
const CONCEPTS = [
  /* networking (course owner w3/w3e) */
  { id: "dhcp",        course: "networking" }, /* ar 62/61.4 en 77/76.3 */
  { id: "dns",         course: "networking" }, /* ar 88/87   en 121/120.3 */
  { id: "firewall",    course: "networking" }, /* ar 37/35.8 en 34/32.6 */
  { id: "http-https",  course: "networking" },
  { id: "ip-address",  course: "networking" },
  { id: "mac-address", course: "networking" },
  { id: "osi",         course: "networking" }, /* ar 37/35.8 en 34/32.6 — the Director's layer-1 cut */
  { id: "packets",     course: "networking" },
  { id: "ports",       course: "networking" },
  { id: "subnetting",  course: "networking" },
  { id: "tcp-udp",     course: "networking" },
  { id: "tls",         course: "networking" },
  { id: "vpn",         course: "networking" },
  /* robotics (the band class reaches rb-slam per the census) */
  { id: "rb-slam",     course: "robotics" },   /* ar 228/61.4 en 238/76.3 */
];

const VIEWPORTS = [
  { width: 360, height: 740 },
];
const LOCALES = ["ar", "en"];
const STEPS = [1, 3];

const vws = VIEWPORTS.filter((v) => !process.env.FL_VW || process.env.FL_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.FL_LOC || process.env.FL_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.FL_STEPS || process.env.FL_STEPS.split(",").map(Number).includes(s));
const concepts = CONCEPTS.filter((c) => !process.env.FL_IDS || process.env.FL_IDS.split(",").includes(c.id));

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
  console.log("⊘ SKIP fl65-stage-band — chromium unavailable in this environment");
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

for (const vp of vws) {
  for (const loc of locs) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const c of concepts) {
      for (const step of steps) {
        const key = `fl65-${c.id}-${loc}-${vp.width}-s${step}`;
        rows++;
        try {
          await page.goto(`${BASE}/${loc}/${c.course}/${c.id}?step=${step}`, { waitUntil: "load", timeout: 45000 });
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
              why.push(`frame hides ${m.clipPx} px at rest (scrollHeight ${m.frame.sh} > clientHeight ${m.frame.ch})`);
            }
          }
          if (!ok) {
            redRows.push(`${key}: ${why.join(" | ")}`);
            expect(key, false, `— ${why.join(" | ")}`);
          } else {
            expect(key, true);
          }
          census.rows.push(row);
        } catch (e) {
          redRows.push(`${key}: ERROR ${String(e).slice(0, 100)}`);
          expect(key, false, String(e).slice(0, 100));
        }
      }
    }
    await ctx.close();
  }
}

if (process.env.FL_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.FL_OUT)), { recursive: true });
  fs.writeFileSync(process.env.FL_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.FL_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/FL65/w5b");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.FL_TAG || "both";
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-${verdict}-stage-band-${tag}.txt`), [
  `# fl65-stage-band ${verdict} — ${new Date().toISOString()}`,
  `contract: the stage svg fits the first view at rest — svg box ⊂ bounded frame window ∧ no rest overflow — AR+EN × s1+s3 @360 (the FL65 shared band class, w0b census 7e7136a9)`,
  `slices: FL_VW=${process.env.FL_VW || "*"} FL_LOC=${process.env.FL_LOC || "*"} FL_STEPS=${process.env.FL_STEPS || "*"} FL_IDS=${process.env.FL_IDS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nfl65-stage-band: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/FL65/w5b/law-${verdict}-stage-band-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
