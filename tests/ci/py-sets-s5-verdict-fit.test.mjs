/*
 * PY-SETS s5 phone verdict-fit (w1i) — the Director 20:00 order on the
 * 18:45 PARTIAL (6ca6aac9): two defect classes live in the committed s5
 * phone frames (AR+EN @390/360):
 *
 *   (1) the five list cells sit ON the list box's bottom border and the
 *       outer cell crosses the side border (cell rects 16..76 / 454..498
 *       against the track 16..374 / 396..500 — ≈0.2 u of air at the
 *       bottom, the first cell's left edge ON the border itself);
 *   (2) in EN the ✕ ring (right edge x≈45) overlaps the left end of the
 *       measured "O(n) — scans every element" chip (left edge x≈40).
 *
 * THE CONTRACT (per lang ar+en × vw 390+360 at ?step=5; u = svg user
 * unit = svg px width / 390, all gaps measured between rendered
 * getBoundingClientRect edges, strokes included):
 *   A. every race cell's box sits ≥ 2 u INSIDE the list track on ALL
 *      four sides (the order's "≥2 u air inside the box");
 *   B. every verdict row's ring keeps ≥ 2 u horizontal air to its row
 *      chip (ring right edge + 2 u ≤ chip left edge).
 *
 * Fail-closed: a missing stage svg / track / 5 cells / verdict row /
 * ring / chip is red. The law reads LIVE geometry — the chip pill's
 * width is the runtime-measured one (getComputedTextLength), so the EN
 * overlap the Director opened is reproduced by measurement, not by a
 * char-count guess.
 *
 * Slices via S5FIT_VW= S5FIT_LOC= (driver knobs only); census JSON via
 * S5FIT_OUT=<path>. Evidence: docs/evidence/D/D15-line/py-sets/
 * law-s5fit-<verdict>.txt.
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only once green (the b6562eab promise).
 *
 * Run: bun tests/ci/py-sets-s5-verdict-fit.test.mjs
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
const AIR = 2; /* u — the order's own minimum */

const vws = VIEWPORTS.filter((v) => !process.env.S5FIT_VW || process.env.S5FIT_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.S5FIT_LOC || process.env.S5FIT_LOC.split(",").includes(l));

/* all geometry in ONE evaluate: the stage svg (the guided composition,
   never the ambient loop svg), the s5 list track, the five race cells,
   and each verdict row's ring + chip pill — px rects + the u scale */
const MEASURE = () => {
  const svg = [...document.querySelectorAll("svg.dw-stage-svg")].find((s) => !s.classList.contains("amb-anim"));
  if (!svg) return { noSvg: true };
  const track = svg.querySelector("[data-dw-list-track]");
  if (!track) return { noTrack: true };
  const cells = [...svg.querySelectorAll("[data-dw-race-cell]")];
  if (cells.length !== 5) return { cellCount: cells.length };
  const rows = {};
  for (const key of ["set", "list"]) {
    const row = svg.querySelector(`[data-dw-verdict-row="${key}"]`);
    if (!row) { rows[key] = null; continue; }
    const ring = row.querySelector("circle");
    const chip = [...row.querySelectorAll("rect")]
      .map((r) => ({ r, rx: parseFloat(r.getAttribute("rx") || "0"), h: parseFloat(r.getAttribute("height") || "0") }))
      .filter(({ rx, h }) => rx > 8 && h > 16 && h < 40)
      .map(({ r }) => r)[0];
    rows[key] = {
      ring: ring ? ring.getBoundingClientRect().toJSON() : null,
      chip: chip ? chip.getBoundingClientRect().toJSON() : null,
    };
  }
  const u = svg.getBoundingClientRect().width / 390;
  return {
    u,
    track: track.getBoundingClientRect().toJSON(),
    cells: cells.map((c) => c.getBoundingClientRect().toJSON()),
    rows,
  };
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP py-sets-s5-verdict-fit — chromium unavailable in this environment");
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
    const key = `pysets-s5fit-${loc}-${vp.width}`;
    rows++;
    try {
      await page.goto(`${BASE}/${loc}/python/py-sets?step=5`, { waitUntil: "load", timeout: 45000 });
      await page.waitForSelector("svg.dw-stage-svg", { timeout: 20000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(2200);
      const m = await page.evaluate(MEASURE);
      const row = { key, m };
      let ok = true;
      const why = [];
      if (m.noSvg || m.noTrack || !m.cells || m.cells.length !== 5) {
        ok = false;
        why.push(m.noSvg ? "no stage svg (fail-closed)" : m.noTrack ? "no data-dw-list-track (fail-closed)" : `race cells ${m.cells ? m.cells.length : "n/a"} ≠ 5 (fail-closed)`);
      } else {
        const u = m.u;
        const t = m.track;
        m.cells.forEach((c, i) => {
          const g = {
            left: +((c.x - t.x) / u).toFixed(1),
            right: +((t.right - c.right) / u).toFixed(1),
            bottom: +((t.bottom - c.bottom) / u).toFixed(1),
            top: +((c.top - t.top) / u).toFixed(1),
          };
          const bad = Object.entries(g).filter(([, v]) => v < AIR);
          if (bad.length) {
            ok = false;
            why.push(`cell ${i} (${m.cells[i].x.toFixed(0)},${m.cells[i].top.toFixed(0)}) air ${bad.map(([k, v]) => `${k} ${v}u`).join(", ")} < ${AIR}u inside the track`);
          }
        });
        for (const rk of ["set", "list"]) {
          const r = m.rows[rk];
          if (!r || !r.ring || !r.chip) {
            ok = false;
            why.push(`verdict row ${rk} missing ${!r ? "g" : !r.ring ? "ring" : "chip"} (fail-closed)`);
            continue;
          }
          const air = +((r.chip.x - r.ring.right) / u).toFixed(1);
          if (air < AIR) {
            ok = false;
            why.push(`verdict row ${rk}: ring right ${r.ring.right.toFixed(0)} overlaps chip left ${r.chip.x.toFixed(0)} (air ${air}u < ${AIR}u)`);
          }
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
    await ctx.close();
  }
}

if (process.env.S5FIT_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.S5FIT_OUT)), { recursive: true });
  fs.writeFileSync(process.env.S5FIT_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.S5FIT_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/D15-line/py-sets");
fs.mkdirSync(outDir, { recursive: true });
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-s5fit-${verdict}.txt`), [
  `# py-sets-s5-verdict-fit ${verdict} — ${new Date().toISOString()}`,
  `contract: s5 phone verdict-fit — the five race cells ≥ ${AIR}u inside the list track on all four sides ∧ each verdict ring ≥ ${AIR}u clear of its row chip — AR+EN × 390+360 at ?step=5`,
  `slices: S5FIT_VW=${process.env.S5FIT_VW || "*"} S5FIT_LOC=${process.env.S5FIT_LOC || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\npy-sets-s5-verdict-fit: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/D15-line/py-sets/law-s5fit-${verdict}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
