/*
 * PY-CONDITIONS phone fit (w8b) — FINISH-LINE FL65, the Director's
 * 19:02 queue item 1 ("the PYTHON phone-fit RED rows from w0b's census
 * 7e7136a9, EXCEPT py-oop and py-functions"; claim
 * docs/team/claims/FL65-py-phone-fit-w8b.md). w0b's remeasure census
 * (docs/evidence/D/FL65/w0b/remeasure/) lists py-conditions s1+s3 x
 * 360/390 x ar/en = 8 rows RED in the d18-fit tall-svg class: the
 * authored 390x680 portrait composition renders 592.8 css tall at
 * 390x844 (svgOver 352.8, the bounded .dw-stage-frame window hides
 * 353 px at rest) and 540.5 at 360x740 (svgOver 356.5, hides 357) —
 * identical to census 1, byte-stable across the outage.
 *
 * The law pins the ORDER's contract per lang x vw x step (the accepted
 * FL65 contract, rb-planning-phone-fit / fl65-stage-band verbatim
 * shape), at exactly the census rows this lane owns — s1 + s3:
 *
 *     the py-conditions stage svg FITS the first view — at rest
 *     (scrollTop 0) the svg's box is fully inside the bounded
 *     .dw-stage-frame window (>= -0.5 px tolerance), AND the window
 *     itself does not overflow (scrollHeight <= clientHeight + 1:
 *     nothing below the svg's visible bottom is hiding a clipped
 *     slice either)
 *
 * Fail-closed: a missing stage frame / svg is red; a load error is red.
 * Slices via PF_VW= PF_LOC= PF_STEPS= (driver knobs only — the unset
 * default runs the full 8-row matrix; the detector math never changes).
 * Census JSON via PF_OUT=<path>. Evidence dir:
 * docs/evidence/D/FL52/w7c/py-conditions/.
 *
 * Census-oracle (the w0b before-data this law must reproduce at birth):
 *   390 s1 ar 353/352.8 en 353/352.8 | s3 ar 353/352.8 en 353/352.8
 *   360 s1 ar 357/356.5 en 357/356.5 | s3 ar 357/356.5 en 357/356.5
 *
 * The fix must be LAYOUT for the phone — the accepted py pattern
 * (w7c's py-variables FL52 compact redraw + py-libraries FL27
 * s1-stage law): the red step re-authored at 390x230, >= 16 u text,
 * labels by reference, the same truth — never a shrink below the
 * 12 px rendered floor, never a hide.
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after it is green.
 *
 * FL52-rows-w7c (Director IM 02:59): the law EXTENDS to ALL steps
 * s1..s5 — the w3e D18-ONESCREEN allsteps census (4eccd8e) banked the
 * remaining en@360 debtTallComp rows (the tall 390x680 canvas class,
 * svg 310x540.5 scrolling inside the bounded 184 u frame) on the steps
 * the compact fits do not route yet. The extension was BORN RED on the
 * pre-fix tip (the uncensus'd steps red, the census oracle reproduced);
 * the compact 390x230 redraws retire them. Evidence:
 * docs/evidence/D/FL52/w7c/py-conditions/.
 * Run: AUDIT_BASE_URL=http://127.0.0.1:PORT bun tests/ci/py-conditions-phone-fit.test.mjs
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
  { width: 390, height: 844 },
  { width: 360, height: 740 },
];
const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

const vws = VIEWPORTS.filter((v) => !process.env.PF_VW || process.env.PF_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.PF_LOC || process.env.PF_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.PF_STEPS || process.env.PF_STEPS.split(",").map(Number).includes(s));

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
  console.log("⊘ SKIP py-conditions-phone-fit — chromium unavailable in this environment");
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
    for (const step of steps) {
      const key = `pyc-${loc}-${vp.width}-s${step}`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/python/py-conditions?step=${step}`, { waitUntil: "load", timeout: 45000 });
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
    await ctx.close();
  }
}

if (process.env.PF_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.PF_OUT)), { recursive: true });
  fs.writeFileSync(process.env.PF_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.PF_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/FL52/w7c/py-conditions");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.PF_TAG || "fl52";
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-${verdict}-phone-fit-${tag}.txt`), [
  `# py-conditions-phone-fit ${verdict} — ${new Date().toISOString()}`,
  `contract: the py-conditions stage svg fits the first view at rest — svg box ⊂ bounded frame window ∧ no rest overflow — AR+EN × 390+360 × s1..s5 (the FL65 d18-fit tall-svg class, w0b census 7e7136a9)`,
  `slices: PF_VW=${process.env.PF_VW || "*"} PF_LOC=${process.env.PF_LOC || "*"} PF_STEPS=${process.env.PF_STEPS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\npy-conditions-phone-fit: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/FL52/w7c/py-conditions/law-${verdict}-phone-fit-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
