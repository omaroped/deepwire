/*
 * RB-AI phone fit (w8b) — FINISH-LINE line 63 via the FL63 census
 * (docs/evidence/D/FL63/census/CENSUS.md, ORDERS 01:18 + the 02:00
 * watcher assignment): the rb-ai stage svg CLIPS the first view on
 * every phone surface — the authored 390×680 portrait composition
 * renders ~592.8 css tall at 390x844 (svgOver ~352.8, the window
 * hides 353 px at rest) and ~541 at 360x740 (svgOver ~356.5, hides
 * 357) on ALL 20 = 2 vw x 2 loc x 5 steps. 0/20 below-fold text
 * surfaces (the svg itself is the clip — the census's 353–357 class).
 *
 * The law pins the ORDER's contract per lang × vw × step:
 *
 *     the rb-ai stage svg FITS the first view — at rest (scrollTop
 *     0) the svg's box is fully inside the bounded .dw-stage-frame
 *     window (≥ −0.5 px tolerance), AND the window itself does not
 *     overflow (scrollHeight ≤ clientHeight + 1: nothing below the
 *     svg's visible bottom is hiding a clipped slice either)
 *
 * Fail-closed: a missing stage frame / svg is red; a load error is
 * red. Slices via AI_VW= AI_LOC= AI_STEPS= (driver knobs only —
 * the unset default runs the full 20-row matrix; the detector math
 * never changes). Census JSON via AI_OUT=<path>. Evidence dir:
 * docs/evidence/D/FL63-AI/.
 *
 * The fix must be LAYOUT for the phone — never a text shrink below
 * the 12 px rendered floor (in-svg text authored ≥ 38 u at the
 * 0.325–0.352 full-width render stays ≥ 12 px).
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after it is green.
 *
 * Run: AUDIT_BASE_URL=http://localhost:4311 bun tests/ci/rb-ai-phone-fit.test.mjs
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

const vws = VIEWPORTS.filter((v) => !process.env.AI_VW || process.env.AI_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.AI_LOC || process.env.AI_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.AI_STEPS || process.env.AI_STEPS.split(",").map(Number).includes(s));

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
  console.log("⊘ SKIP rb-ai-phone-fit — chromium unavailable in this environment");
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
      const key = `rbai-${loc}-${vp.width}-s${step}`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-ai?step=${step}`, { waitUntil: "load", timeout: 45000 });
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

if (process.env.AI_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.AI_OUT)), { recursive: true });
  fs.writeFileSync(process.env.AI_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.AI_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/FL63-AI");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.AI_TAG || "both";
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-${verdict}-${tag}.txt`), [
  `# rb-ai-phone-fit ${verdict} — ${new Date().toISOString()}`,
  `contract: the rb-ai stage svg fits the first view at rest — svg box ⊂ bounded frame window ∧ no rest overflow — AR+EN × 390+360 × steps 1..5`,
  `slices: AI_VW=${process.env.AI_VW || "*"} AI_LOC=${process.env.AI_LOC || "*"} AI_STEPS=${process.env.AI_STEPS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nrb-ai-phone-fit: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/FL63-AI/law-${verdict}-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
