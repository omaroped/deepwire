/*
 * PY-STAGE-OVERFLOW — D15 follow-up (sub ovf): the phone stage is a bounded
 * frame (.dw-stage-frame: 240 px @390x844, 184 px @360x740) that scrolls its
 * drawing inside itself; a stage drawn on the old 390x680 canvas runs past
 * the bottom and the learner never sees the lower half (the 08:05 py-libraries
 * lesson). Targets: py-loops s2, s4, s5 and py-operators s3 (the value rows),
 * AR + EN, 390x844 and 360x740, plus the py-types s2 digit-count readout that
 * the d15a panel commit moved out of the stage.
 *
 *   Run: bun tests/ci/py-stage-overflow.test.mjs   (browser law; env-skip without chromium)
 *   Env: OVF_BASE=http://127.0.0.1:3126 (default: the standalone build harness)
 *        OVF_SHOTS=dir  save every state's frame (2x DPR)
 *
 * Rows per state:
 *   · FIT   the rendered svg ends inside the frame (bottom <= frame bottom +1)
 *           and the frame does not scroll (scrollHeight <= clientHeight +1);
 *   · LEAF  no drawn element (any opacity) ends below the frame bottom, and
 *           none sits on the DWG plate (bottom <= plate top +1);
 *   · TEXT  every rendered text is >= 12 px;
 *   · DIGITS (py-types s2) the digit-count label is drawn on the stage.
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { ok } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { PY_TYPES_SCENE_LABELS } from "../../src/components/animations/python/py-types-labels.ts";

const TARGETS = [["py-loops", 2], ["py-loops", 4], ["py-loops", 5], ["py-operators", 3], ["py-types", 2]];
const VIEWPORTS = [[390, 844], [360, 740]];
const shots = process.env.OVF_SHOTS || "";
if (shots) mkdirSync(shots, { recursive: true });

let server;
if (process.env.OVF_BASE) {
  const base = process.env.OVF_BASE;
  let up = false;
  try { up = (await fetch(`${base}/ar`, { signal: AbortSignal.timeout(120000) })).status === 200; } catch (e) { console.log(`x base unreachable: ${e}`); }
  server = { base, up, stop: async () => {} };
} else server = await ensureStandaloneServer();

const measure = () => {
  const f = document.querySelector(".dw-stage-frame");
  const svg = f && f.querySelector("svg");
  if (!svg) return { missing: true };
  const fr = f.getBoundingClientRect(), sr = svg.getBoundingClientRect();
  const vb = svg.viewBox.baseVal, k = sr.width / (vb.width || 1);
  const plate = [...svg.querySelectorAll("text")].find((t) => /^DWG\b/.test((t.textContent || "").trim()));
  const plateTop = plate ? plate.getBoundingClientRect().top - 6 : Infinity;
  const bad = [], small = [];
  for (const el of svg.querySelectorAll("text,rect,circle,path,line,ellipse,polygon")) {
    if (plate && (el === plate || (el.tagName === "rect" && Math.abs(el.getBoundingClientRect().bottom - plate.getBoundingClientRect().bottom) < 8 && el.getBoundingClientRect().top <= plateTop + 6))) continue;
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    if (el.closest("defs,clipPath,mask,pattern")) continue;
    if (r.bottom > fr.bottom + 1) bad.push(`${el.tagName}@${Math.round(r.bottom - fr.bottom)}px below${el.tagName === "text" ? ` «${(el.textContent || "").trim().slice(0, 20)}»` : ""}`);
    else if (r.bottom > plateTop + 1 && el.tagName === "text") bad.push(`text on plate «${(el.textContent || "").trim().slice(0, 20)}»`);
    if (el.tagName === "text" && (el.textContent || "").trim() && !/^DWG\b/.test((el.textContent || "").trim())) {
      const fs = parseFloat(getComputedStyle(el).fontSize) * k;
      if (fs < 12 - 0.05) small.push(`«${(el.textContent || "").trim().slice(0, 16)}» ${fs.toFixed(1)}px`);
    }
  }
  return {
    fitBottom: sr.bottom - fr.bottom, scroll: f.scrollHeight - f.clientHeight,
    bad: [...new Set(bad)].slice(0, 6), badN: bad.length, small: [...new Set(small)].slice(0, 4),
    text: svg.textContent || "",
  };
};

const rows = [];
let browser = null, skipped = false;
try {
  browser = await launchChromium();
  if (!browser) { skipped = true; console.log("env-skipped: chromium unavailable"); }
  ok("the server is up", server.up || skipped);
  if (!server.up) skipped = true;
  if (!skipped) {
    for (const [w, h] of VIEWPORTS) for (const lang of ["ar", "en"]) for (const [c, s] of TARGETS) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      const page = await ctx.newPage();
      const R = (check, detail) => rows.push(`${c} s${s} ${lang}@${w} ${check}: ${detail}`);
      try { await page.goto(`${server.base}/${lang}/python/${c}?step=${s}`, { waitUntil: "load", timeout: 120_000 }); }
      catch { R("load", "navigation timeout"); await ctx.close(); continue; }
      await page.waitForSelector(".dw-stage-frame svg", { timeout: 60_000 }).catch(() => {});
      for (const wait of [1500, 3500]) {
        await page.waitForTimeout(wait);
        const m = await page.evaluate(measure);
        if (m.missing) { R("stage", "no stage svg"); break; }
        if (m.fitBottom > 1) R("FIT", `svg ends ${Math.round(m.fitBottom)}px below the frame`);
        if (m.scroll > 1) R("FIT", `frame scrolls ${m.scroll}px`);
        if (m.badN) R("LEAF", `${m.badN} drawn: ${m.bad.join(", ")}`);
        if (m.small.length) R("TEXT", m.small.join(", "));
        if (c === "py-types") {
          const L = PY_TYPES_SCENE_LABELS[lang];
          if (!m.text.includes(L.digitsCount)) R("DIGITS", "digit-count readout not on the stage");
        }
      }
      if (shots) await (await page.$(".dw-stage-frame")).screenshot({ path: join(shots, `${c}-s${s}-${lang}-${w}.png`) }).catch(() => {});
      await ctx.close();
    }
    const uniq = [...new Set(rows)];
    console.log(`PY-STAGE-OVERFLOW: ${uniq.length} red rows`);
    for (const r of uniq.slice(0, 80)) console.log(`   x ${r}`);
    rows.length = 0; rows.push(...uniq);
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
}
ok(`py stage drawings fit the phone stage (390+360, AR+EN)${skipped ? " (env-skip)" : ""}`, rows.length === 0);
process.exit(skipped || rows.length === 0 ? 0 : 1);
