/* ============================================================
   PY-LIBRARIES — the D15-LINE PHONE law (Director 00:22 on red map
   89bc6901: the 40 census rows, py-libraries first): the running
   code line AND the variables table are ON the phone stage at
   390 AND 360, AR and EN, EVERY step (1..5), zero interaction.
   ============================================================
   The defect (the accepted red map): at @390 the 390x680 mobile
   composition shows NO highlight bar and NO data-dw-vars table
   on any step — the code lived only in MCode bands (no bar)
   and the readout card (no data-dw-vars), so every step reds
   the D15 census line+vars checks (py-libraries: 20 rows AR+EN).
   The fix (the accepted D15-line phone idiom, py-oop r13 /
   py-functions r12 / py-files c1cec281): the shared PyCodePanel (bar on the running
   statement, size 16) + PyVarsTable (rowH 22, size 16) ride
   every step at y110/y150 — the geometry re-stacks under the
   cell, nothing shrinks below 16 u, nothing hides.

   Checks per (lang x width x step), fail-closed:
   - the guided stage svg exists (the non-amb-anim .dw-stage-svg);
   - the highlight bar row's normalized text EQUALS the census
     line for that step (the py-code-line oracle, same numbers);
   - the variables table equals the census rows EXACTLY
     (order-sensitive) — a step with variable state and no table
     is the born defect.
   Real page on the standalone production build, ?step=N 1-based
   (the FL88 harness), terms consent seeded, fonts settled.

   Slices via PF_VW= PF_LOC= PF_STEPS= (driver knobs only).
   Census JSON via PF_OUT=<path>. Evidence:
   docs/evidence/D/D15-line/py-libraries/ (law-line-phone-red.txt /
   law-line-phone-green.txt, banked per verdict).

   BORN RED (this commit, UNWIRED): the law wires at the END of
   test:ci only after it is green (the d18-landscape precedent).

   Run: bun tests/ci/py-libraries-line-phone.test.mjs
   ============================================================ */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

/* ---------- the census oracle (py-code-line.test.mjs, py-libraries) ---------- */
const CENSUS = [
  { line: "import requests", vars: [["requests", "module"]] },
  { line: "print(math.sqrt(16))", vars: [["math", "module"]] },
  { line: "import requests", vars: [["requests", "module"]] },
  { line: "import numpy as np", vars: [["requests", "module"], ["np", "module"], ["pd", "module"]] },
  { line: "import numpy as np", vars: [["requests", "module"], ["np", "module"]] },
];

const WIDTHS = [390, 360];
const HEIGHTS = { 390: 844, 360: 740 };
const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

const vws = WIDTHS.filter((w) => !process.env.PF_VW || process.env.PF_VW.split(",").map(Number).includes(w));
const locs = LOCALES.filter((l) => !process.env.PF_LOC || process.env.PF_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.PF_STEPS || process.env.PF_STEPS.split(",").map(Number).includes(s));

/* ---------- in-page extraction (the py-code-line extract, trimmed
   to the bar rows + vars rows — no caption walk) ---------- */
const extractInPage = () => {
  const norm = (s) =>
    String(s)
      .replace(/[\u2066-\u2069\u200e\u200f\u202a-\u202e]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return false;
    let eff = 1, node = el;
    for (let i = 0; i < 10 && node && eff >= 0.05; i++) {
      eff *= parseFloat(getComputedStyle(node).opacity || "1");
      node = node.parentElement;
    }
    return eff >= 0.05;
  };
  const probe = document.createElement("span");
  probe.style.color = "var(--mod-python)";
  probe.style.display = "none";
  document.body.appendChild(probe);
  const barColor = getComputedStyle(probe).color;
  probe.remove();

  const lines = [];
  for (const g of document.querySelectorAll('g[data-dw-code="true"]')) {
    if (!visible(g)) continue;
    const bars = [...g.querySelectorAll("rect")].filter((r) => {
      if (getComputedStyle(r).fill !== barColor) return false;
      const h = r.getBoundingClientRect().height;
      return h > 6 && h <= 30;
    });
    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, box: t.getBoundingClientRect() }))
      .filter((e) => visible(e.t));
    for (const bar of bars) {
      const bb = bar.getBoundingClientRect();
      let best = null, bestOv = 0;
      for (const e of texts) {
        const ov = Math.min(bb.bottom, e.box.bottom) - Math.max(bb.top, e.box.top);
        if (ov > bestOv && e.box.height > 0 && ov > e.box.height * 0.5) {
          bestOv = ov; best = e;
        }
      }
      if (!best) continue;
      const conts = [...g.querySelectorAll("[data-dw-cont]")]
        .map((c) => ({ box: c.getBoundingClientRect(), txt: norm(c.textContent), el: c }))
        .filter((c) => c.txt.length > 0 && visible(c.el) && c.box.top >= bb.bottom - 6)
        .sort((a, b) => a.box.top - b.box.top)
        .map((c) => c.txt);
      lines.push([norm(best.t.textContent), ...conts].join(" "));
    }
  }
  const tables = [];
  for (const g of document.querySelectorAll('g[data-dw-vars="true"]')) {
    if (!visible(g)) continue;
    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, box: t.getBoundingClientRect() }))
      .filter((e) => visible(e.t) && norm(e.t.textContent).length > 0);
    const groups = [];
    for (const e of texts) {
      const cy = e.box.top + e.box.height / 2;
      const g0 = groups.find((gr) => Math.abs(gr.cy - cy) < 4);
      if (g0) { g0.items.push(e); g0.cy = (g0.cy + cy) / 2; }
      else groups.push({ cy, items: [e] });
    }
    const kept = [];
    for (const gr of [...groups].sort((a, b) => a.cy - b.cy)) {
      if (gr.items.length < 2) {
        if (kept.length) {
          const txt = norm(gr.items.map((e) => e.t.textContent).join(" "));
          if (txt.length > 0) kept[kept.length - 1][1] = `${kept[kept.length - 1][1]} ${txt}`.trim();
        }
        continue;
      }
      gr.items.sort((a, b) => (a.box.left + a.box.width / 2) - (b.box.left + b.box.width / 2));
      const name = norm(gr.items[0].t.textContent);
      const value = norm(gr.items[gr.items.length - 1].t.textContent);
      const row = [name, value];
      kept.push(row); tables.push(row);
    }
  }
  return { lines, tables };
};

/* ---------- main ---------- */
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

let failures = 0;
let rows = 0;
const redRows = [];

const server = await ensureStandaloneServer();
if (!server.up) { console.error("✗ the standalone server did not come up"); process.exit(1); }
const browser = await launchChromium();
if (!browser) { console.error("✗ chromium unavailable"); await server.stop(); process.exit(1); }

try {
  for (const lang of locs) {
    for (const w of vws) {
      let ctx = null;
      try {
        ctx = await browser.newContext({ viewport: { width: w, height: HEIGHTS[w] }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: "block" });
      } catch { failures++; redRows.push(`ctx ${lang} ${w}: browser context unavailable (env)`); console.log(`✗ ctx ${lang} ${w} — browser context unavailable (env)`); continue; }
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      for (const s of steps) {
        const name = `s${s} ${lang} ${w}`;
        rows++;
        const spec = CENSUS[s - 1];
        try {
          await page.goto(`${server.base}/${lang}/python/py-libraries?step=${s}`, { waitUntil: "load", timeout: 45_000 });
          await page.waitForSelector("svg.dw-stage-svg", { timeout: 30_000 });
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(2800); /* entrance settle — the first view, zero interaction */
          const m = await page.evaluate(extractInPage);
          const why = [];
          if (m.lines.length === 0) why.push("line: no highlighted code line anywhere on the stage");
          else if (!m.lines.includes(spec.line)) why.push(`line: highlighted [${m.lines.join(" ; ")}] ≠ census «${spec.line}»`);
          if (m.tables.length === 0) why.push("vars: no variables table on the stage");
          else if (JSON.stringify(m.tables) !== JSON.stringify(spec.vars)) why.push(`vars: table ${JSON.stringify(m.tables)} ≠ census ${JSON.stringify(spec.vars)}`);
          if (why.length) { failures++; redRows.push(`${name}: ${why.join(" | ")}`); console.log(`✗ ${name} — ${why.join(" | ")}`); }
          else console.log(`✓ ${name}`);
        } catch (e) {
          failures++; redRows.push(`${name}: ERROR ${String(e).slice(0, 120)}`);
          console.log(`✗ ${name} — ${String(e).slice(0, 120)}`);
        }
      }
      await ctx.close().catch(() => {});
    }
  }
} finally {
  await browser.close().catch(() => {});
  await server.stop().catch(() => {});
}

if (process.env.PF_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.PF_OUT)), { recursive: true });
  fs.writeFileSync(process.env.PF_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, redRows }, null, 1) + "\n");
  console.log(`census → ${process.env.PF_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/D15-line/py-libraries");
fs.mkdirSync(outDir, { recursive: true });
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-line-phone-${verdict}.txt`), [
  `# py-libraries line+vars phone law ${verdict} — ${new Date().toISOString()}`,
  `contract: the running line (highlight bar row == census) AND the variables table (exact census rows) are on the phone stage — 390+360 x AR+EN x s1..s5, zero interaction (D15-line, red map 89bc6901)`,
  `slices: PF_VW=${process.env.PF_VW || "*"} PF_LOC=${process.env.PF_LOC || "*"} PF_STEPS=${process.env.PF_STEPS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  ...redRows,
  "",
].join("\n"));
console.log(`\npy-libraries line+vars phone law: ${failures === 0 ? "PASS" : `FAIL (${failures}/${rows} red)`} — docs/evidence/D/D15-line/py-libraries/law-line-phone-${verdict}.txt`);
process.exitCode = failures ? 1 : 0;
