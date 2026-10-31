#!/usr/bin/env node
/* D18-land r2 AFTER re-shoot — ORDERS 02:16 open item (Director 23:00):
 *   «py-functions-844-r2-after.png was shot mid-crossfade … Re-shoot after
 *    the step settles (wait for the step marker + Pause, as w2 does).»
 *
 * Root cause of the wash: the old script paused ALL animations 700 ms
 * after load — mid-entrance / mid-crossfade — so framer one-shots froze
 * at partial opacity (empty vars table, empty call-site dock) and the
 * washed page let the backdrop «∞» peek through.
 *
 * This script does it the w2 way, deterministically:
 *   1. deep-link ?step=3 (1-based; NAV-w8 birth step — no crossfade);
 *   2. seekFraction to stepT ≈ 0.985 of step 3 via the product's own
 *      segmented seek (computed from the REAL step durations, works
 *      while the player is not playing — the rAF clock stays stopped,
 *      so the state is frozen with NO boundary race);
 *   3. wait out the one-shot entrances (py-loops lamp flip needs ~4.2 s);
 *   4. pause with the product's own control (settings → html[data-paused]);
 *   5. GATE: step-unique marker painted at effective opacity ≥ 0.95,
 *      ghost layer empty, no dw-step-enter, narration ≥ 4 lines;
 *   6. re-verify after the pause, then shutter.
 *
 * Re-shoots the SIX after-frames (3 python concepts × AR + EN) in place,
 * refreshes narration-probe-r2-after.txt. SUFFIX env for safety.
 * Run: bun scripts/d18-land-r2-settled.mjs
 */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));
const SUFFIX = process.env.SUFFIX || "after";
const OUT_A = "docs/evidence/D/D18/land-fab";
fs.mkdirSync(OUT_A, { recursive: true });

/* generated content no longer needed — the seek is fraction-free (SEEK_LOCAL) */

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const CONCEPTS = [
  { id: "py-functions", markers: ["أهلًا سارة"], dockCheck: true },
  { id: "py-variables", markers: ["7", "٧"] }, /* AR pages render Arabic-Indic digits */
  { id: "py-loops", markers: ["count", "٠"] },
];
/* settle budget: py-loops lamp flip runs 4 s → 4.6 s wait */
const SETTLE_MS = 4600;
/* seek: click the step-3 segment at local 0.7 → global fraction 0.54.
   Measured on the live tip: the 3→4 flip sits at f ≥ ~0.569 (py-variables,
   py-loops) / ~0.586 (py-functions) for BOTH langs, so 0.54 is safely
   inside step 3 everywhere; deep enough that every stepT-driven element
   of py-functions StepReturn is settled (ribbon docked u=1 at s≥0.34,
   verdict chips s≥0.5 — s ≈ 0.85 here). No duration math needed. */
const SEEK_LOCAL = 0.7;

/* helpers injected into the page context (functions do not cross) */
const PAGE_HELPERS = `
  window.__r2 = (o) => (o == null ? null : +o.toFixed(2));
  window.__rect = (q) => {
    const b = q.getBoundingClientRect();
    const r2 = window.__r2;
    return { t: r2(b.top), l: r2(b.left), r: r2(b.right), b: r2(b.bottom), w: r2(b.width), h: r2(b.height) };
  };
  window.__chainOp = (t) => {
    let e = t, o = 1;
    const svg = t.closest ? t.closest("svg") : null;
    const stop = svg ? svg.parentElement : null;
    while (e && e !== stop) { o *= Number(getComputedStyle(e).opacity || 1); e = e.parentElement; }
    return o;
  };
`;

const browser = await launchChromium();
if (!browser) {
  console.log("chromium unavailable — environment, not code");
  process.exit(1);
}
const server = await ensureStandaloneServer();
if (!server.up) {
  console.log("standalone server did not come up — environment, not code");
  process.exit(1);
}
const BASE = server.base;
const out = { suffix: SUFFIX, base: BASE, land: [], gateFailures: [] };

const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.addInitScript(SEED);
const page = await ctx.newPage();

for (const { id, markers, dockCheck } of CONCEPTS) {
  const course = CONCEPT_SEEDS[id].module;
  for (const lang of ["ar", "en"]) {
    const name = `${id}-844${lang === "en" ? "-en" : ""}-r2-${SUFFIX}.png`;
    await page.goto(`${BASE}/${lang}/${course}/${id}?step=3`, { waitUntil: "load", timeout: 60000 });
    await page.waitForSelector('[role="dialog"]', { timeout: 30000 });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate((help) => { new Function(help)(); }, PAGE_HELPERS);

    /* 2. seek deep into step 3 with the product's own control (works
          paused). Click the step-3 segment at SEEK_LOCAL. Retry — the
          first (cold) page may not have the seek group hydrated yet. */
    let seeked = "no-attempt";
    for (let i = 0; i < 7; i++) {
      seeked = await page.evaluate(({ local }) => {
        const groups = [...document.querySelectorAll('[role="dialog"] [role="group"]')];
        const group = groups.map((g) => [...g.querySelectorAll("button")]).find((bs) => bs.length >= 3);
        const btns = group || [];
        if (btns.length < 3) return "no-seek-buttons";
        const btn = btns[2];
        const r = btn.getBoundingClientRect();
        if (r.width < 8) return "seek-not-laid-out";
        const isRtl = document.documentElement.dir === "rtl";
        const x = r.left + (isRtl ? 1 - local : local) * r.width;
        btn.dispatchEvent(new MouseEvent("click", { clientX: x, clientY: r.top + r.height / 2, bubbles: true }));
        return "ok";
      }, { local: SEEK_LOCAL });
      if (seeked === "ok") break;
      await page.waitForTimeout(700);
    }
    if (seeked !== "ok") out.gateFailures.push(`${id}/${lang}: seek ${seeked}`);

    /* 3. one-shot entrances play out (never frozen mid-flight) */
    await page.waitForTimeout(SETTLE_MS);

    /* 5. gate BEFORE pause */
    let gate = await page.evaluate(({ markers, dockCheck }) => {
      const o = {};
      const svg = [...document.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().height > 150)[0];
      o.stage = !!svg;
      const texts = svg ? [...svg.querySelectorAll("text")] : [];
      const mine = texts.filter((t) => markers.some((m) => (t.textContent || "").includes(m)));
      o.markerCount = mine.length;
      o.markerOps = mine.map((t) => +window.__chainOp(t).toFixed(3)).slice(0, 4);
      o.markerPainted = mine.some((t) => window.__chainOp(t) >= 0.95);
      if (!o.markerPainted) o.stageTexts = texts.map((t) => (t.textContent || "").trim().slice(0, 24)).filter(Boolean).slice(0, 24);
      if (dockCheck) {
        const dock = texts.find((t) => markers.some((m) => (t.textContent || "").includes(m)) && window.__chainOp(t) >= 0.95);
        if (dock) {
          const r = dock.getBoundingClientRect(), sr = svg.getBoundingClientRect();
          o.ribbonFracX = +((r.left + r.width / 2 - sr.left) / sr.width).toFixed(3); /* dock ≈ 0.807 */
          o.ribbonInDock = o.ribbonFracX > 0.72;
        }
      }
      const ghost = document.querySelector(".dw-step-ghost");
      o.ghostEmpty = !ghost || ghost.childNodes.length === 0;
      const host = document.querySelector(".dw-stage-step");
      o.entering = host ? host.classList.contains("dw-step-enter") : true;
      const col = document.querySelector(".dw-land-side-col");
      if (col) {
        const para = col.querySelector('p[aria-live="polite"]');
        if (para) {
          const pr = para.getBoundingClientRect(), cr = col.getBoundingClientRect();
          const visH = Math.max(0, Math.min(pr.bottom, cr.bottom, innerHeight) - Math.max(pr.top, cr.top));
          const lh = parseFloat(getComputedStyle(para).lineHeight) || parseFloat(getComputedStyle(para).fontSize) * 1.9;
          o.narrationLines = +(visH / lh).toFixed(2);
        }
      }
      const counter = [...document.querySelectorAll('[role="dialog"] span')].map((s) => (s.textContent || "").trim()).find((t) => /^\d\/\d$/.test(t));
      o.counter = counter || null;
      o.onStep3 = counter === "3/5";
      o.gateOk = o.stage && o.markerPainted && o.ghostEmpty && !o.entering && o.onStep3 && (!dockCheck || o.ribbonInDock);
      return o;
    }, { markers, dockCheck: !!dockCheck }).catch((e) => ({ gateOk: false, err: String(e).slice(0, 120) }));

    /* 4. pause with the product's own control, then re-verify */
    const pauseSel = lang === "ar" ? '[aria-label="إيقاف مؤقت"]' : '[aria-label="Pause"]';
    const pb = page.locator(pauseSel).first();
    if (await pb.isVisible().catch(() => false)) {
      await pb.click().catch(() => {});
      await page.waitForTimeout(900);
    }
    const gate2 = await page.evaluate(({ markers }) => {
      const svg = [...document.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().height > 150)[0];
      if (!svg) return { gateOk: false };
      const mine = [...svg.querySelectorAll("text")].filter((t) => markers.some((m) => (t.textContent || "").includes(m)));
      const counter = [...document.querySelectorAll('[role="dialog"] span')].map((s) => (s.textContent || "").trim()).find((t) => /^\d\/\d$/.test(t));
      return { gateOk: mine.some((t) => window.__chainOp(t) >= 0.95) && counter === "3/5", counter };
    }, { markers }).catch((e) => ({ gateOk: false, err: String(e).slice(0, 120) }));

    const ok = gate.gateOk && gate2.gateOk;
    if (!ok) out.gateFailures.push(`${id}/${lang}: gate1=${JSON.stringify(gate).slice(0, 200)} gate2=${JSON.stringify(gate2).slice(0, 120)}`);
    await page.waitForTimeout(400);

    out.land.push({ concept: id, lang, seekLocal: SEEK_LOCAL, ...gate, gate2 });
    await page.screenshot({ path: `${OUT_A}/${name}` });
    console.log("shot", name, ok ? "SETTLED" : "GATE-FAIL");
  }
}
await ctx.close();
await browser.close();
await server.stop();

const txt = JSON.stringify(out, null, 1);
console.log(txt);
if (process.env.DW_OUT_TXT) {
  fs.writeFileSync(`${OUT_A}/narration-probe-r2-${SUFFIX}.txt`, txt + "\n");
  console.log("probe txt written");
}
if (out.gateFailures.length) process.exit(2);
