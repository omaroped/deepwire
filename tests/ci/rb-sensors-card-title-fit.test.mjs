/*
 * RB-SENSORS card-title fit (w8b) — Director ORDERS 22:28 item 1: on EN
 * s1+s2 (the two MWheelCard steps) @390 AND @360 the zoom-card title
 * «the encoder wheel» renders ~106–116 css wide against a 88–96 css card
 * and sticks out both sides — the right overflow crosses the svg viewBox
 * edge and the served frame reads «the encoder whee» (the trailing «l»
 * cut). A disclosed clip is still a cut label (Law 2).
 *
 * The law pins the ORDER's contract per lang x vw x step:
 *
 *     EVERY zoom-card title renders FULLY INSIDE its card with >= 4 css
 *     px of air on all four sides (left/right were the cut axis; top/
 *     bottom keep the title off the card edges too)
 *
 * Probe surface: [data-dw-mcard] (the card <g>, its first <rect> is the
 * card box) and [data-dw-mcard-title] (the title <g>, the UNION of its
 * visible <text> rects — the shared wrap hook parks an aria-hidden
 * measure text at (-2000,-2000) inside the group; the probe refinement
 * happened during the birth session BEFORE wiring, and on the pre-fix
 * tree it equals the group box the birth measured, no hidden children
 * existed) — additive tags, no behavior. Fail-closed: a step with no
 * card, or a card with no title, is red. Slices via RSTF_VW= RSTF_LOC= RSTF_STEPS= (driver
 * knobs only — the unset default runs the full 20-row matrix; the
 * detector math never changes). Census JSON via RSTF_OUT=<path>.
 * Evidence: docs/evidence/D/FL63/rb-sensors/.
 *
 * The fix must be LAYOUT (wrap/rebalance the card) — never a font
 * shrink below the 12 css px floor (the 38 u title is 12.2 px at 360).
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after it is green.
 *
 * Run: AUDIT_BASE_URL=http://127.0.0.1:3100 bun tests/ci/rb-sensors-card-title-fit.test.mjs
 */
import { launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

let failures = 0;
let rows = 0;
const redRows = [];

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 360, height: 740 },
];
const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

const vws = VIEWPORTS.filter((v) => !process.env.RSTF_VW || process.env.RSTF_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.RSTF_LOC || process.env.RSTF_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.RSTF_STEPS || process.env.RSTF_STEPS.split(",").map(Number).includes(s));

const AIR = 4; /* css px — the ORDER's floor */
const MEASURE = () => {
  const cards = [...document.querySelectorAll("[data-dw-mcard]")];
  if (cards.length === 0) return { noCard: true };
  const out = { cards: [] };
  for (const g of cards) {
    const rect = g.querySelector("rect");
    if (!rect) { out.cards.push({ noRect: true }); continue; }
    const cr = rect.getBoundingClientRect();
    const titles = [...g.querySelectorAll("[data-dw-mcard-title]")];
    out.cards.push({
      card: { t: +cr.top.toFixed(1), b: +cr.bottom.toFixed(1), l: +cr.left.toFixed(1), r: +cr.right.toFixed(1) },
      nTitles: titles.length,
      titles: titles.map((t) => {
        /* the wrap hook parks an aria-hidden measure <text> at (-2000,-2000)
           inside the group — union ONLY the visible text rects (on the
           pre-fix tree the group had no hidden children, so this equals
           the group box the birth measured) */
        const vis = [...t.querySelectorAll("text")].filter((x) => x.getAttribute("aria-hidden") !== "true");
        const boxes = (vis.length ? vis : [t]).map((x) => x.getBoundingClientRect());
        const b = {
          left: Math.min(...boxes.map((x) => x.left)),
          right: Math.max(...boxes.map((x) => x.right)),
          top: Math.min(...boxes.map((x) => x.top)),
          bottom: Math.max(...boxes.map((x) => x.bottom)),
        };
        return {
          s: (vis.length ? vis : [t]).map((x) => x.textContent ?? "").join(" | ").trim(),
          airL: +(b.left - cr.left).toFixed(1),
          airR: +(cr.right - b.right).toFixed(1),
          airT: +(b.top - cr.top).toFixed(1),
          airB: +(cr.bottom - b.bottom).toFixed(1),
        };
      }),
    });
  }
  return out;
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP rb-sensors-card-title-fit — chromium unavailable in this environment");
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
      const key = `rbsensors-title-${loc}-${vp.width}-s${step}`;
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
        if (m.noCard) { ok = false; why.push("no [data-dw-mcard] (fail-closed)"); }
        else {
          for (const c of m.cards) {
            if (c.noRect) { ok = false; why.push("card has no rect"); continue; }
            if (c.nTitles === 0) { ok = false; why.push(`card ${JSON.stringify(c.card)} has no title (fail-closed)`); continue; }
            for (const t of c.titles) {
              const bad = [["L", t.airL], ["R", t.airR], ["T", t.airT], ["B", t.airB]].filter(([, v]) => v < AIR);
              if (bad.length) {
                ok = false;
                why.push(`"${t.s.slice(0, 24)}" air ${bad.map(([k, v]) => `${k}${v}`).join(" ")} < ${AIR} (card l${c.card.l} r${c.card.r})`);
              }
            }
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

if (process.env.RSTF_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.RSTF_OUT)), { recursive: true });
  fs.writeFileSync(process.env.RSTF_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.RSTF_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/FL63/rb-sensors");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.RSTF_TAG || "both";
const verdict = failures === 0 && redRows.length === 0 ? "green" : "red";
fs.writeFileSync(path.join(outDir, `title-law-${verdict}-${tag}.txt`), [
  `# rb-sensors-card-title-fit ${verdict} — ${new Date().toISOString()}`,
  `contract: every zoom-card title renders fully inside its card, >= ${AIR} css px air all sides — AR+EN x 390+360 x steps 1..5`,
  `slices: RSTF_VW=${process.env.RSTF_VW || "*"} RSTF_LOC=${process.env.RSTF_LOC || "*"} RSTF_STEPS=${process.env.RSTF_STEPS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nrb-sensors-card-title-fit: ${redRows.length === 0 ? "PASS" : `FAIL (${redRows.length} rows red)`} — ${rows} rows — docs/evidence/D/FL63/rb-sensors/title-law-${verdict}-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = redRows.length ? 1 : 0;
