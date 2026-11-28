/*
 * RB-PLANNING notes × FAB clearance (w3e) — FL65 follow-up, the 21:58
 * order class 2: at 360 the notes frame's floating tutor/feedback
 * buttons cover note row 3 (Director ORDERS 21:00 nit (b), the FL65
 * class). The concept overlay's §8 «في الواقع» real-world unit (the
 * DeepDive section with the numbered fact rows — row 3 is the unit's
 * last row) is reached by SCROLLING the dialog; the lifted launchers
 * (tutor FAB + feedback pill, bottom = 8.75rem + 52 px ⇒ the band top
 * = viewport − 192 px in guided mode) are FIXED chrome over that
 * scroll, and the section carries NO scroll margins — so every
 * programmatic/anchor opening of the unit lands it against the fixed
 * chrome edges:
 *
 *   - block:start (the anchored open): the unit's header paints at the
 *     viewport top — UNDER the sticky dialog header (measured h2 top
 *     ≈ 0.0–0.4 px vs the sticky bar's ~65 px bottom) on all 4 surfaces;
 *   - block:center (the reading rest): the EN unit (421 px tall) parks
 *     its LAST row (row 3) 33 px UNDER the FAB band at 360×740
 *     (measured row-3 bottom 581 vs band top 548 — the exact class the
 *     Director's notes frame captured; the AR unit misses the band edge
 *     by 0.9 px — 8.9 px clearance vs the 8 px floor).
 *
 * The law pins the ORDER's contract per lang × vw (2 rests each):
 *
 *     the §8 real-world unit opens WHOLE in the clear zone — at BOTH
 *     pinned rests (the anchored open, block:start; the reading rest,
 *     block:center) the unit's header top sits ≥ 4 px below the sticky
 *     header's bottom AND the unit's last row (row 3) bottom sits ≥ 8 px
 *     above the lifted FAB band top
 *
 * Fail-closed: a missing dialog / section / rows / FABs is red. The
 * band identity is asserted (band top = viewport − 192 ± 2: the lift
 * 8.75rem + the 52 px tutor FAB) so the detector cannot go vacuous.
 * Slices via NF_VW= NF_LOC= (driver knobs only). Census JSON via
 * NF_OUT=<path>. Evidence dir: docs/evidence/D/FL65/w3e/.
 *
 * The fix must be LAYOUT (scroll geometry — the sections' phone-scoped
 * scroll margins), never a text shrink.
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after it is green.
 *
 * Run: AUDIT_BASE_URL=http://localhost:4311 bun tests/ci/rb-planning-notes-fab-clearance.test.mjs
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

const vws = VIEWPORTS.filter((v) => !process.env.NF_VW || process.env.NF_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.NF_LOC || process.env.NF_LOC.split(",").includes(l));

const PROBE = () => {
  const dlg = document.querySelector(".concept-overlay-dialog");
  if (!dlg) return { noDlg: true };
  const fab = document.querySelector("[data-tutor-fab]");
  const ffb = document.querySelector("[data-feedback-fab]");
  if (!fab || !ffb) return { noFabs: true };
  const bandTop = fab.getBoundingClientRect().top;
  const bandOk = Math.abs((window.innerHeight - 192) - bandTop) <= 2; /* 8.75rem lift + 52 px FAB */
  const sec = document.getElementById("real-world");
  if (!sec) return { noSection: true };
  const rowsEl = sec.querySelectorAll("ol li");
  if (rowsEl.length < 3) return { noRows: true, n: rowsEl.length };
  const hdr = sec.querySelector("h2");
  const row3 = rowsEl[rowsEl.length - 1];
  /* the sticky dialog header — engaged after a scroll */
  const chrome = dlg.querySelector(".dw-land-header");
  if (!chrome) return { noChrome: true };
  const rest = (block) => {
    sec.scrollIntoView({ block, behavior: "instant" });
    const cB = chrome.getBoundingClientRect().bottom;
    const hT = hdr.getBoundingClientRect().top;
    const r3B = row3.getBoundingClientRect().bottom;
    return {
      chromeB: +cB.toFixed(1),
      hdrTop: +hT.toFixed(1),
      row3Bot: +r3B.toFixed(1),
      hdrAir: +(hT - cB).toFixed(1), /* ≥ 4 required */
      bandAir: +(bandTop - r3B).toFixed(1), /* ≥ 8 required */
    };
  };
  return { bandTop: +bandTop.toFixed(1), bandOk, rows: rowsEl.length, open: rest("start"), center: rest("center") };
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP rb-planning-notes-fab-clearance — chromium unavailable in this environment");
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
    const key0 = `rbpl-notes-${loc}-${vp.width}`;
    rows++;
    try {
      await page.goto(`${BASE}/${loc}/robotics/rb-planning?step=1`, { waitUntil: "load", timeout: 45000 });
      await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(2200);
      const m = await page.evaluate(PROBE);
      const row = { key: key0, m };
      let ok = true;
      const why = [];
      if (m.noDlg || m.noFabs || m.noSection || m.noRows || m.noChrome) { ok = false; why.push("missing surface (fail-closed)"); }
      else {
        if (!m.bandOk) { ok = false; why.push(`band identity broken (top ${m.bandTop} ≠ viewport−192)`); }
        for (const rest of ["open", "center"]) {
          const r = m[rest];
          if (!(r.hdrAir >= 4)) { ok = false; why.push(`${rest}: header ${r.hdrTop} under the sticky bar (bottom ${r.chromeB}, air ${r.hdrAir} < 4)`); }
          if (!(r.bandAir >= 8)) { ok = false; why.push(`${rest}: row 3 bottom ${r.row3Bot} sits ${r.bandAir < 0 ? "UNDER" : "only " + r.bandAir + " above"} the FAB band top ${m.bandTop} (< 8 air)`); }
        }
      }
      if (!ok) {
        redRows.push(`${key0}: ${why.join(" | ")}`);
        expect(key0, false, `— ${why.join(" | ")}`);
      } else {
        expect(key0, true);
      }
      census.rows.push(row);
    } catch (e) {
      redRows.push(`${key0}: ERROR ${String(e).slice(0, 100)}`);
      expect(key0, false, String(e).slice(0, 100));
    }
    await ctx.close();
  }
}

if (process.env.NF_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.NF_OUT)), { recursive: true });
  fs.writeFileSync(process.env.NF_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.NF_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/FL65/w3e");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.NF_TAG || "both";
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-${verdict}-notes-fab-${tag}.txt`), [
  `# rb-planning-notes-fab-clearance ${verdict} — ${new Date().toISOString()}`,
  `contract: the §8 real-world unit opens whole in the clear zone — header ≥ 4 px under the sticky bar AND row 3 ≥ 8 px above the lifted FAB band — at the anchored open + the reading rest — AR+EN × 390+360`,
  `slices: NF_VW=${process.env.NF_VW || "*"} NF_LOC=${process.env.NF_LOC || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nrb-planning-notes-fab-clearance: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/FL65/w3e/law-${verdict}-notes-fab-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
