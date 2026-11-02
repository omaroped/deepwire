/*
 * RB-FRAMES phone fit (w2c5) — FINISH-LINE phone-fit lane, rb-frames
 * (Director IM 00:26): w5b's FL88 frame fl88arw-rb-frames-s3-ar-360
 * shows s3's «العالم» chip sitting right at the AR 360 fold, and the
 * FL63 census lane shows the cause — the phone composition is a
 * 390×680 PORTRAIT svg (stage band y 100..428 + panels y 446..636)
 * rendered ~624 css px tall inside the ~240/184 px bounded
 * .dw-stage-frame window (clipPx = scrollHeight − clientHeight of
 * the window at rest): on every phone surface the svg's lower
 * majority is cut — at AR 360 s3 the cut lands exactly on the
 * «العالم» chip.
 *
 * The law pins the ACCEPTED rb-fsm contract (84dff843) per
 * lang × vw × step:
 *
 *     the rb-frames stage svg FITS the first view — at rest
 *     (scrollTop 0) the svg's box is fully inside the bounded
 *     .dw-stage-frame window (≥ −0.5 px tolerance), AND the window
 *     itself does not overflow (scrollHeight ≤ clientHeight + 1:
 *     nothing below the svg's visible bottom is hiding a clipped
 *     slice either)
 *
 * Fail-closed: a missing stage frame / svg is red; a load error is
 * red. Slices via FRM_VW= FRM_LOC= FRM_STEPS= (driver knobs only —
 * the unset default runs the full 20-row matrix; the detector math
 * never changes). Census JSON via FRM_OUT=<path>. Evidence dir:
 * docs/evidence/D/FL63-FRAMES/.
 *
 * The fix must be LAYOUT for the phone — never a text shrink below
 * the 12 px rendered floor (the accepted phone pattern: stage svg
 * authored on a 960×540 box rendered full-width, in-svg text
 * ≥ 36 u renders ≥ 12 px at both 390 and 360; panel text 12–16 css
 * px, portaled OUTSIDE the bounded window).
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after it is green.
 *
 * Run: AUDIT_BASE_URL=http://localhost:4311 bun tests/ci/rb-frames-phone-fit.test.mjs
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

const vws = VIEWPORTS.filter((v) => !process.env.FRM_VW || process.env.FRM_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.FRM_LOC || process.env.FRM_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.FRM_STEPS || process.env.FRM_STEPS.split(",").map(Number).includes(s));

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
  console.log("⊘ SKIP rb-frames-phone-fit — chromium unavailable in this environment");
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
      const key = `rbframes-${loc}-${vp.width}-s${step}`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-frames?step=${step}`, { waitUntil: "load", timeout: 45000 });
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

if (process.env.FRM_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.FRM_OUT)), { recursive: true });
  fs.writeFileSync(process.env.FRM_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.FRM_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/FL63-FRAMES");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.FRM_TAG || "both";
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-${verdict}-${tag}.txt`), [
  `# rb-frames-phone-fit ${verdict} — ${new Date().toISOString()}`,
  `contract: the rb-frames stage svg fits the first view at rest — svg box ⊂ bounded frame window ∧ no rest overflow — AR+EN × 390+360 × steps 1..5`,
  `slices: FRM_VW=${process.env.FRM_VW || "*"} FRM_LOC=${process.env.FRM_LOC || "*"} FRM_STEPS=${process.env.FRM_STEPS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nrb-frames-phone-fit: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/FL63-FRAMES/law-${verdict}-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
