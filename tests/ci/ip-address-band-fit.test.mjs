/*
 * IP-ADDRESS-band-fit — the FL65 NET-390 class (the Director 19:20 assignment;
 * claim docs/team/claims/FL65-NET390-w3e.md). Born from w0b's pushed FL65
 * remeasure (7e7136a9) re-derived row-by-row: at 390x844 the bounded
 * .dw-stage-frame is 240 px (t184..b424) and the MIP-ADDRESSStage phone chrome
 * header — the 16 px title sharing one flex row with the DWG NET-01 · IP ADDRESS (~165 px) DWG tag —
 * pushes the 190.1 px band svg below the window: AR AND EN s1..s3: AR svg 256.2..446.3 (svgOver +22.3, clip 23), EN 249..439.1 (+15.1, clip 16); parity d7.2 - AR 2 lines AND EN 2 lines beside the tag.
 * w5b's 45886fa5 shared rule engages only inside the 360x740 sub-scope,
 * never at 390 — these rows stayed RED through it (its 16 @390 control
 * pairs md5-identical), and w0b's rb-slam fix (97e3b1f7) is robotics-only.
 *
 * Scope: AR+EN x 390 x s1..s5 (the header is the same MIP-ADDRESSStage component
 * at every step, so all five steps carry the class). 360 is OUT OF SCOPE
 * here — its rows are w5b's shared 360 band class (45886fa5, GREEN there,
 * the 16:50 carve-out, pinned by its own fl65-stage-band law); this fix's
 * non-perturbation at 360/1440 is proven by md5-identical before/after
 * PNG pairs (the w5b byte-identity discipline), not re-pinned here.
 *
 * The law pins, per row (step x lang):
 *   A BAND FIT at rest — the svg box INSIDE the bounded frame window
 *     (svg.t >= frame.t-1 AND svg.b <= frame.b+1) AND clipPx <= 1
 *     (the accepted FL65/rb-slam contract);
 *   B TITLE ONE LINE — the fixed box holds the WHOLE 16 px title ON
 *     ONE LINE: h3.scrollHeight <= h3.clientHeight+4 (the 24 px leading-6
 *     strut + the ~2 px Arabic-webfont ascent/descent overhang the
 *     ACCEPTED rb-slam recipe 97e3b1f7 blesses — it paints into the 8 px
 *     pb-2 padding, nothing clipped; a wrapped second line would read
 *     >= 48). Never hide content: every glyph paints, both languages.
 * Pinned per step:
 *   C LANG PARITY — the svg top is language-independent,
 *     |t_EN - t_AR| <= 1 px (the title-wrap class this law was born for).
 *
 * The fix must be LAYOUT (the header row's composition — the ACCEPTED
 * rb-slam recipe 97e3b1f7: the DWG tag, a drawing number and not teaching
 * content, leaves the phone header row and stays on the desktop
 * composition; a fixed h-6 leading-6 title box paints the Arabic
 * webfont's overhang into the padding) — NEVER a text shrink (the title
 * stays 16 px CSS; the 12 px rendered floor untouched), never a hide of
 * teaching content.
 *
 * Fail-closed: a missing stage frame / svg / title is red; a load error
 * is red. Driver knobs only — the unset default runs the full 15-row
 * matrix; the detector math never changes: IPADDR_BF_VW= IPADDR_BF_LOC=
 * IPADDR_BF_STEPS= ; census JSON via IPADDR_BF_OUT=<path>; tag via
 * IPADDR_BF_TAG=. Evidence: docs/evidence/D/FL65-NET390/w3e/ip-address/.
 *
 * Run: AUDIT_BASE_URL=http://localhost:<port> bun tests/ci/ip-address-band-fit.test.mjs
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

const vws = VIEWPORTS.filter((v) => !process.env.IPADDR_BF_VW || process.env.IPADDR_BF_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.IPADDR_BF_LOC || process.env.IPADDR_BF_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.IPADDR_BF_STEPS || process.env.IPADDR_BF_STEPS.split(",").map(Number).includes(s));

const MEASURE = () => {
  const out = {};
  const frame = document.querySelector(".dw-stage-frame");
  if (!frame) return { noFrame: true };
  const fr = frame.getBoundingClientRect();
  const svg = frame.querySelector("svg");
  if (!svg) return { noSvg: true };
  const sr = svg.getBoundingClientRect();
  const h3 = frame.querySelector("h3");
  if (!h3) return { noH3: true };
  const hr = h3.getBoundingClientRect();
  out.frame = { t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1), ch: frame.clientHeight, sh: frame.scrollHeight };
  out.svg = { t: +sr.top.toFixed(1), b: +sr.bottom.toFixed(1), l: +sr.left.toFixed(1), r: +sr.right.toFixed(1), h: +sr.height.toFixed(1) };
  out.h3 = { ch: +hr.height.toFixed(1), sh: h3.scrollHeight };
  out.clipPx = +(frame.scrollHeight - frame.clientHeight).toFixed(1);
  out.svgOver = +(sr.bottom - fr.bottom).toFixed(1); /* > 0 = the svg's bottom slice is cut */
  return out;
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP ip-address-band-fit — chromium unavailable in this environment");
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
      const key = `ip-address-390-${loc}-s${step}`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/networking/ip-address?step=${step}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(2200);
        const m = await page.evaluate(MEASURE);
        const row = { key, m };
        (svgTop[loc] ??= {})[step] = m.svg ? m.svg.t : null;
        if (m.noFrame || m.noSvg || m.noH3) {
          redRows.push(`${key}: no stage frame/svg/title (fail-closed — this one IS fatal)`);
          expect(key, false, "— no stage frame/svg/title");
        } else {
          const fit = m.svg.t >= m.frame.t - 1 && m.svg.b <= m.frame.b + 1 && m.clipPx <= 1;
          const whole = m.h3.sh <= m.h3.ch + 4; /* one line: 24 strut + ~2 AR webfont overhang; a wrap reads >= 48 */
          expect(`${key} fit`, fit, `— svg ${m.svg.t}..${m.svg.b} vs frame ${m.frame.t}..${m.frame.b} (clip ${m.clipPx}, over ${m.svgOver})`);
          expect(`${key} title-whole`, whole, `— h3 box ${m.h3.ch} scroll ${m.h3.sh}`);
          if (!fit) redRows.push(`${key}: svg ${m.svg.t}..${m.svg.b} vs frame ${m.frame.t}..${m.frame.b} (clip ${m.clipPx}, svgOver ${m.svgOver})`);
          if (!whole) redRows.push(`${key}: title box ${m.h3.ch} < scroll ${m.h3.sh} (the title wraps past the one-line box)`);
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
if (!process.env.IPADDR_BF_LOC || process.env.IPADDR_BF_LOC.split(",").length === 2) {
  for (const step of steps) {
    const ta = svgTop.ar?.[step], te = svgTop.en?.[step];
    if (ta == null || te == null) continue;
    rows++;
    const d = +(te - ta).toFixed(1);
    const ok = Math.abs(d) <= 1;
    const name = `ip-address-parity-s${step}`;
    if (!ok) { redRows.push(`${name}: EN svg top ${te} vs AR ${ta} (Δ ${d} px > 1 — the title wraps in EN)`); expect(name, false, `— Δ ${d} px`); }
    else expect(name, true);
    census.rows.push({ key: name, delta: d, arTop: ta, enTop: te });
  }
}

if (process.env.IPADDR_BF_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.IPADDR_BF_OUT)), { recursive: true });
  fs.writeFileSync(process.env.IPADDR_BF_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.IPADDR_BF_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/FL65-NET390/w3e/ip-address");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.IPADDR_BF_TAG || "both";
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-${verdict}-${tag}.txt`), [
  `# ip-address-band-fit ${verdict} — ${new Date().toISOString()}`,
  `contract: at 390 the ip-address band svg fits the bounded .dw-stage-frame window at rest (box inside, clipPx <= 1) AND the fixed title box holds the whole 16 px title AND the svg top is lang-independent (|EN-AR| <= 1 px, s1..s5) — the NET-390 header class`,
  `slices: IPADDR_BF_VW=${process.env.IPADDR_BF_VW || "*"} IPADDR_BF_LOC=${process.env.IPADDR_BF_LOC || "*"} IPADDR_BF_STEPS=${process.env.IPADDR_BF_STEPS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nip-address-band-fit: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/FL65-NET390/w3e/ip-address/law-${verdict}-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
