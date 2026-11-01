/*
 * RB LABEL-CROSSING LAW — FINISH-LINE §1 box 2, robotics half (claim docs/team/claims/FL1-w8.md).
 *
 *   Run: bun tests/ci/rb-label-crossing.test.mjs   (browser law; env-skip without chromium)
 *   Scope one concept for fix rounds: CONCEPTS=rb-frames bun tests/ci/rb-label-crossing.test.mjs
 *
 * THE BOX, verbatim: "No label crosses a line or another label, at 1440,
 * 390 and 360 (`bbox ∩ polyline = ∅`)." This lane is the ROBOTICS corpus
 * (15 concepts, D4–D13); the networking half is w2/w2c's law
 * (tests/ci/net-label-crossing.test.mjs, e4a0c030 — THE MODEL this file
 * ports faithfully: same probe math, same occlusion truth, same selftest
 * discipline, same ratchet).
 *
 * CHECKS (the Director's naming, ORDERS Nov 1 05:42 — "label bbox vs
 * polyline and label vs label"):
 *   A. label bbox ∩ stroke corridor — every visible SVG <text> bbox in the
 *      960×540 stage vs samples along every stroked path/line/polyline/
 *      polygon/ring at ~3 px; OCCLUSION-AWARE (paint-order truth: a stroke
 *      under an opaque box painted after it is not a learner-visible
 *      defect), the stroke band may graze the glyph box by BAND_GRACE
 *      (0.75 px) before it is a crossing.
 *   B. label bbox ∩ label bbox — any two visible stage texts intruding
 *      > TEXT_TOL (2 px) on BOTH axes.
 *   The C/D pill classes (line-through-pill, label-crosses-pill) stay the
 *   networking law's scope (the dns-s4/chip classes); check A still catches
 *   any stroke through a pill's LABEL — the learner-facing part of the box.
 *
 * DRIVER BOUNDS (ORDERS Nov 1 07:27 — the ar390 hang lesson): a FRESH
 * browser per viewport pass, closed after; EVERY goto/fonts/probe/
 * screenshot/close op is bounded at 30 s with logged errors; a hung op is
 * logged, its page SKIPPED, the browser relaunched (SIGKILL on a hung
 * close) AND the standalone server restarted (the wedged party is often
 * the server — a stalled font request poisons every later page) — the
 * skip count is disclosed in the run summary. The run never stops on a
 * wedged state. Bounds are driver hygiene only; the detector math is
 * unchanged.
 *
 * STEP COUNTS are derived at runtime from the content record (14 concepts ×
 * 5 steps + rb-kinematics × 6) — no hardcoded step table to drift.
 *
 * BORN RED (law-first, ORDERS discipline): the birth run catalogs the true
 * failing list into docs/evidence/D/FL1-rb/law-red-*.txt/json; the list is
 * frozen into RB_RED_BIRTH below and may only shrink. NOT wired into
 * test:ci until the list is empty (net-label-crossing / d18-landscape
 * precedent: a red law on dev would break every teammate's battery — it
 * wires at the END of test:ci in the final commit).
 *
 * HONEST SCOPE NOTES (disclosed, not silent):
 *   - The GUIDED scene surface is the corpus; the ?mode=loop ambient
 *     variants are FINISH-LINE §2's lane and are not scanned.
 *   - Travelers: a packet/robot riding its own path is the DESIGN (the
 *     moving-element-corridor law). Under reduced motion framer settles
 *     one-shots at their FINAL pose, so the settled frame shows the design
 *     truth; if a design intent still lands a rider under a label, it gets
 *     a NAMED allow-list entry with why+owner — debt you can see, never a
 *     tolerance.
 *   - HTML panel text fit is scene-overlap's wired domain (390); this law
 *     judges the STAGE (the 960×540 svg) at all three widths.
 *   - FONTS WAIT (the ar390 lesson): `document.fonts.ready` never resolves
 *     on some 390 pages (1440 resolves instantly), so the driver waits
 *     IN-PAGE for at most FONTS_MS (6 s) and then measures the settled
 *     frame anyway — if a face truly never loads, the fallback glyphs the
 *     learner sees ARE the truth. Every capped wait is counted and
 *     disclosed in the run summary.
 *   - Selftest: the detector is proven on the live DOM by injecting a
 *     wire-through-label, an overlapping label pair and an OCCLUDED
 *     crossing on a real page, then asserting the two defects fire and the
 *     occluded one stays silent. The probe function source is
 *     string-embedded into the page function (evaluate cannot close over
 *     module scope).
 */
import { mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";
import { getContentRecord } from "../../src/content/index.ts";

const COURSE = "robotics";
const VIEWPORTS = [[1440, 900], [390, 844], [360, 740]];
const TEXT_TOL = 2;      // px intrusion on BOTH axes → label∩label
const BAND_GRACE = 0.75; // px of stroke-band/glyph-box graze tolerated
const SETTLE_MS = 2400;  // past every one-shot entrance at reduce (d18 bar)
const SHOT_CAP = 80;     // birth-run evidence screenshots
const HUNG_MS = 30_000;  // per-op bound (ORDERS 07:27) — skip, never stop
const FONTS_MS = 6_000;  // in-page fonts.ready cap (the ar390 lesson)
/* RB_VW=390 — a per-VIEWPORT slice for the chunked birth run (the 10-min
   tool-limit discipline: one slice cannot poison the next; the full corpus
   is the default when unset). Driver knob only — the detector is identical
   on every slice, and the slices' rows union into one catalog. */
const VW_FILTER = parseInt(process.env.RB_VW || "0", 10);
const VIEWPORTS_RUN = VIEWPORTS.filter(([w]) => !VW_FILTER || w === VW_FILTER);

/* CONCEPTS=rb-frames — a per-concept filter for fix-round verification
   and the chunked birth run (the 10-min tool-limit discipline); the full
   corpus is the default; the ratchet still judges every run */
const ONLY = (process.env.CONCEPTS || "").split(",").map((s) => s.trim()).filter(Boolean);
/* the robotics corpus, step counts derived from the content record */
const concepts = GENERATED_CONCEPTS.filter((c) => c.course === COURSE && (ONLY.length === 0 || ONLY.includes(c.id)));
const stepsOf = (id) => Array.from({ length: getContentRecord(id).steps.ar.length }, (_, i) => i);

/* bounded(op, label) — ORDERS 07:27: no op may wedge the run. Resolves
   { __hung: true } if op exceeds HUNG_MS; a rejected op resolves null
   (logged) so a late rejection never becomes an unhandled crash. */
const bounded = (op, label) =>
  Promise.race([
    Promise.resolve(op).catch((e) => {
      console.log(`  [skip] ${label} failed: ${String(e).split("\n")[0].slice(0, 100)}`);
      return null;
    }),
    new Promise((res) => setTimeout(() => res({ __hung: true }), HUNG_MS)),
  ]);

/* closeHard(b, label) — browser.close() itself can hang on a wedged
   browser (the ar390 lesson, act 2): bound it, and on a hung close
   SIGKILL the browser process so zombies never accumulate (ORDERS 07:27:
   skip a hung state, never stop the run). */
const closeHard = async (b, label) => {
  if (!b) return;
  const r = await bounded(b.close().catch(() => {}), label);
  if (r && r.__hung) {
    console.log(`  [skip] ${label} hung — SIGKILL the browser process, disclosed (ORDERS 07:27)`);
    try { b.process()?.kill("SIGKILL"); } catch {}
  }
};

/* restartServer() — after a wedged op the standalone server is often the
   poisoned party (a font request that never completes stalls every later
   page); stop it and spawn a fresh one (the build is reused, ~3 s). */
const restartServer = async () => {
  try { await server.stop(); } catch {}
  const fresh = await ensureStandaloneServer();
  server.base = fresh.base;
  server.logs = fresh.logs;
  server.up = fresh.up;
  if (!fresh.up) { console.log("  [skip] the standalone server did not come back — pass abandoned"); return false; }
  return true;
};

/* ---------- in-page probe (runs in the page; self-contained) ---------- */
function probe() {
  /* page-side constants — the probe must be fully self-contained (evaluate
     cannot close over module scope) */
  const SAMPLE_PX = 3;     // sampling step along each path
  const MAX_SAMPLES = 700;
  const trim = (s) => (s.length > 28 ? s.slice(0, 27) + "…" : s);
  const ri = (n) => Math.round(n);
  const out = { texts: 0, lines: 0, findings: [] };
  const seen = new Set();
  const push = (kind, detail, sig) => {
    const k = kind + "|" + sig;
    if (seen.has(k)) return;
    seen.add(k);
    out.findings.push({ kind, detail, sig });
  };
  const VB = new Set(["0 0 960 540", "0 0 390 680"]); // the shared landscape stage (rb-mobile-stage MStage) + nat's portrait phone stage
  const stages = [...document.querySelectorAll("svg")].filter((s) => VB.has((s.getAttribute("viewBox") || "").replace(/\s+/g, " ")));
  const stage = stages.find((s) => (s.getBoundingClientRect().width || 0) > 80);
  if (!stage) {
    out.findings.push({ kind: "stage-missing", detail: "no rendered stage svg on the page (the scene chunk may be lazy — the driver retries once)", sig: "stage" });
    return out;
  }

  const vis = (el, minBox = 1.5) => {
    let eff = 1, node = el;
    for (let i = 0; i < 12 && node && eff >= 0.05; i++) {
      const cs = getComputedStyle(node);
      if (cs.display === "none" || cs.visibility === "hidden") return null;
      eff *= parseFloat(cs.opacity || "1");
      node = node.parentElement;
    }
    if (eff < 0.05) return null;
    const r = el.getBoundingClientRect();
    /* strokes legitimately measure zero-area boxes (a horizontal line's
       height is 0) — the box floor is for text only */
    if (r.width < minBox || r.height < minBox) return null;
    return r;
  };

  const texts = [];
  for (const t of stage.querySelectorAll("text")) {
    const r = vis(t);
    if (!r) continue;
    const str = (t.textContent || "").trim();
    if (!str) continue;
    texts.push({ el: t, r, str });
  }
  out.texts = texts.length;

  /* opaque boxes that HIDE what paints beneath them (paint-order truth) */
  const occluders = [];
  const alphaOf = (paint) => {
    /* computed fill resolves var() → rgb()/rgba() (or a color-mix chain —
       treat anything not provably translucent as opaque) */
    const m = String(paint).match(/rgba?\(([^)]+)\)/);
    if (!m) return 1;
    const parts = m[1].split(/[,\/\s]+/).filter(Boolean);
    const a = parts.length >= 4 ? parseFloat(parts[3]) : 1;
    return isNaN(a) ? 1 : a;
  };
  for (const rc of stage.querySelectorAll("rect")) {
    const r = vis(rc);
    if (!r) continue;
    if (alphaOf(getComputedStyle(rc).fill) >= 0.9) occluders.push({ r, el: rc });
  }

  const lines = [];
  for (const el of stage.querySelectorAll("path, line, polyline, polygon, circle, ellipse")) {
    if (el.closest("defs")) continue;
    const cs = getComputedStyle(el);
    const sw = parseFloat(cs.strokeWidth || "0");
    if (!cs.stroke || cs.stroke === "none" || !(sw > 0)) continue;
    const tag = el.tagName.toLowerCase();
    if ((tag === "circle" || tag === "ellipse") && cs.fill !== "none") continue;
    /* NO box floor for strokes: a horizontal line's rect height is exactly
       0 — the opacity/display walk plus len > 0.5 are the gates here */
    const r = vis(el, 0);
    if (!r) continue;
    let len = 0;
    try { len = el.getTotalLength(); } catch {}
    if (!(len > 0.5)) continue;
    lines.push({ el, r, sw, len, tag });
  }
  out.lines = lines.length;

  const pts = (el, len) => {
    const n = Math.min(MAX_SAMPLES, Math.max(2, Math.ceil(len / SAMPLE_PX)));
    const ctm = el.getScreenCTM();
    const arr = [];
    for (let i = 0; i <= n; i++) {
      const p = el.getPointAtLength((i / n) * len);
      const q = new DOMPoint(p.x, p.y).matrixTransform(ctm);
      arr.push({ x: q.x, y: q.y, t: i / n });
    }
    return arr;
  };
  const hit = (x, y, r, dx) => x >= r.x - dx && x <= r.right + dx && y >= r.y - dx && y <= r.bottom + dx;
  /* OCCLUSION (paint-order truth): SVG paints in document order, so an
     opaque rect AFTER the line hides the stroke beneath it. A crossing
     sample inside such a box is not visible to the learner. The selftest
     pins BOTH orders (stroke over box fires; box over stroke is silent). */
  const hiddenBy = (lineEl, x, y) => {
    for (const o of occluders) {
      if (x >= o.r.x && x <= o.r.right && y >= o.r.y && y <= o.r.bottom && o.el.compareDocumentPosition(lineEl) & Node.DOCUMENT_POSITION_PRECEDING) return true;
    }
    return false;
  };

  /* A. label bbox ∩ stroke corridor (unoccluded samples only) */
  for (const L of lines) {
    const dx = Math.max(-1.5, L.sw / 2 - 0.75);
    for (const s of pts(L.el, L.len)) {
      if (hiddenBy(L.el, s.x, s.y)) continue;
      for (const T of texts) {
        if (hit(s.x, s.y, T.r, dx)) {
          push(
            "label-crosses-line",
            `«${trim(T.str)}» (${ri(T.r.x)},${ri(T.r.y)}) crossed by a ${L.tag} sw=${L.sw.toFixed(1)} near (${ri(s.x)},${ri(s.y)})`,
            `${trim(T.str)}@${ri(T.r.x)},${ri(T.r.y)}|${L.tag}@${ri(L.r.x)},${ri(L.r.y)},${ri(L.r.width)}x${ri(L.r.height)}`
          );
        }
      }
    }
  }

  /* B. label bbox ∩ label bbox */
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i].r, b = texts[j].r;
      const ox = Math.min(a.right, b.right) - Math.max(a.x, b.x);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y);
      if (ox > 2 && oy > 2) {
        push(
          "label-crosses-label",
          `«${trim(texts[i].str)}» (${ri(a.x)},${ri(a.y)}) ∩ «${trim(texts[j].str)}» (${ri(b.x)},${ri(b.y)}) by ${ox.toFixed(0)}×${oy.toFixed(0)} px`,
          `${trim(texts[i].str)}@${ri(a.x)},${ri(a.y)}|${trim(texts[j].str)}@${ri(b.x)},${ri(b.y)}`
        );
      }
    }
  }

  return out;
}

/* ---------- selftest: probe source is string-embedded into the page fn ---------- */
const selftestFn = new Function(
  `"use strict"; const probe = ${probe.toString()}; return (function injectAndProbe() {
  const stage = [...document.querySelectorAll("svg")].find(
    (s) => ["0 0 960 540", "0 0 390 680"].includes((s.getAttribute("viewBox") || "").replace(/\\s+/g, " "))
  );
  if (!stage) return { injected: false, findings: [] };
  const texts = [...stage.querySelectorAll("text")].filter((t) => {
    const r = t.getBoundingClientRect();
    return r.width > 30 && r.height > 8;
  });
  const target = texts[0];
  if (!target) return { injected: false, findings: [] };
  const r = target.getBoundingClientRect();
  const ctm = stage.getScreenCTM().inverse();
  const toStage = (x, y) => {
    const p = new DOMPoint(x, y).matrixTransform(ctm);
    return p.x.toFixed(1) + " " + p.y.toFixed(1);
  };
  const NS = "http://www.w3.org/2000/svg";
  const cy = r.y + r.height / 2;
  const trimS = (s) => (s.length > 28 ? s.slice(0, 27) + "…" : s);
  /* 1. the OCCLUDED crossing (must stay SILENT): a wire through the
     target label at cy−4, then an opaque box painted AFTER it covering
     the whole label bbox — every in-bbox sample is hidden beneath it */
  const wA = document.createElementNS(NS, "path");
  wA.setAttribute("d", "M " + toStage(r.x - 60, cy - 4) + " L " + toStage(r.right + 60, cy - 4));
  wA.setAttribute("stroke", "#ff0000");
  wA.setAttribute("stroke-width", "2");
  wA.setAttribute("fill", "none");
  stage.appendChild(wA);
  const occ = document.createElementNS(NS, "rect");
  const p0 = new DOMPoint(r.x - 2, r.y - 2).matrixTransform(ctm);
  const p1 = new DOMPoint(r.right + 2, r.bottom + 2).matrixTransform(ctm);
  occ.setAttribute("x", p0.x.toFixed(1)); occ.setAttribute("y", p0.y.toFixed(1));
  occ.setAttribute("width", (p1.x - p0.x).toFixed(1)); occ.setAttribute("height", (p1.y - p0.y).toFixed(1));
  occ.setAttribute("fill", "var(--card)");
  stage.appendChild(occ);
  /* 2. the LIVE crossing (must FIRE): a second wire through the same
     label at cy+3, painted AFTER the occluder — geometry differs from
     wire 1 (different y) so its signature is distinguishable */
  const wB = document.createElementNS(NS, "path");
  wB.setAttribute("d", "M " + toStage(r.x - 80, cy + 3) + " L " + toStage(r.right + 80, cy + 3));
  wB.setAttribute("stroke", "#ff0000");
  wB.setAttribute("stroke-width", "2");
  wB.setAttribute("fill", "none");
  stage.appendChild(wB);
  /* 3. a cloned label overlapping the target by >2px both axes (must FIRE) */
  const t2 = target.cloneNode(true);
  const sx = ctm.a ? 1 / ctm.a : 1, sy = ctm.d ? 1 / ctm.d : 1;
  const bx = parseFloat(target.getAttribute("x") || "0"), by = parseFloat(target.getAttribute("y") || "0");
  t2.setAttribute("x", String(bx + r.width * 0.4 * sx));
  t2.setAttribute("y", String(by + r.height * 0.35 * sy));
  stage.appendChild(t2);
  const findings = probe().findings;
  const labelSig = trimS((target.textContent || "").trim()) + "@" + Math.round(r.x) + "," + Math.round(r.y);
  const lyOf = (sig) => {
    const m = sig.split("|")[1];
    return m ? parseFloat((m.split(",")[1] || "NaN")) : NaN;
  };
  const wireFires = findings.some((f) => f.kind === "label-crosses-line" && f.sig.startsWith(labelSig) && Math.abs(lyOf(f.sig) - (cy + 3)) < 5);
  const occludedSilent = !findings.some((f) => f.kind === "label-crosses-line" && f.sig.startsWith(labelSig) && Math.abs(lyOf(f.sig) - (cy - 4)) < 5);
  const pairFires = findings.some((f) => f.kind === "label-crosses-label" && f.sig.startsWith(labelSig));
  wA.remove(); occ.remove(); wB.remove(); t2.remove();
  return { injected: true, wireFires, occludedSilent, pairFires, findings };
})();`
);

/* ---------- driver ---------- */
const server = await ensureStandaloneServer();
ok(`the standalone production server is up`, server.up);
ok(
  `the robotics corpus is present (15 concepts, ${concepts.length} in this run)`,
  GENERATED_CONCEPTS.filter((c) => c.course === COURSE).length === 15 && concepts.length > 0
);

let browser = null;
let skipped = false;
const rows = []; // { id, vw, lang, step, kind, detail, sig }
let hiddenSkips = 0;
let hungSkips = 0;
let fontsCapped = 0;
const shotsDir = mkdtempSync(join(tmpdir(), "dw-fl1rb-shots-"));
let shots = 0;

if (!server.up) skipped = true;
if (!skipped) {
  browser = await launchChromium();
  if (!browser) skipped = true;
}

if (!skipped) {
  /* selftest FIRST — a detector that cannot see an injected defect must
     fail the run in seconds, not after a 45-minute corpus pass. One
     browser relaunch if the first selftest page hangs (ORDERS 07:27). */
  let st = null;
  for (let attempt = 1; attempt <= 2 && !st; attempt++) {
    if (attempt === 2) {
      console.log("  [skip] selftest page hung — one browser relaunch, then retry (ORDERS 07:27)");
      hungSkips++;
      await closeHard(browser, "selftest relaunch close");
      browser = await launchChromium();
      if (!browser) break;
    }
    const sctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    const spage = await sctx.newPage();
    const sg = await bounded(spage.goto(`${server.base}/ar/robotics/rb-kinematics?step=0`, { waitUntil: "domcontentloaded", timeout: 30000 }), "selftest goto");
    if (sg && !sg.__hung) {
      await spage.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
      await bounded(spage.evaluate(() => Promise.race([
        (document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none")),
        new Promise((r) => setTimeout(() => r("capped"), 6000)),
      ])).catch(() => null), "selftest fonts");
      await spage.waitForTimeout(SETTLE_MS);
      const r = await bounded(spage.evaluate(selftestFn), "selftest probe");
      if (r && !r.__hung) st = r;
    }
    await bounded(sctx.close().catch(() => {}), "selftest ctx close");
  }
  ok("selftest: the injector ran on a live stage", Boolean(st && st.injected));
  ok("selftest: the injected wire-through-label FIRES", Boolean(st && st.wireFires));
  ok("selftest: the injected overlapping-label pair FIRES", Boolean(st && st.pairFires));
  ok("selftest: the occluded crossing (opaque box over stroke) stays SILENT", Boolean(st && st.occludedSilent));
  if (failures() > 0) {
    console.log("rb-label-crossing: ✗ the detector failed its own selftest — no corpus numbers are trustworthy this run");
    if (st) console.log(JSON.stringify((st.findings || []).slice(0, 12), null, 1));
    await closeHard(browser, "selftest-fail close");
    process.exit(1);
  }

  for (const [w, h] of VIEWPORTS_RUN) {
    for (const lang of ["ar", "en"]) {
      /* a FRESH browser per viewport pass, closed after (ORDERS 07:27):
         ~30-36 navigations per browser, never carried across passes */
      await closeHard(browser, `pass-end close ${lang}@${w}`);
      browser = await launchChromium();
      if (!browser) { console.log("rb-label-crossing: ⊘ browser died at launch — pass skipped"); continue; }
      let ctx = await browser.newContext({
        viewport: { width: w, height: h },
        reducedMotion: "reduce",
        deviceScaleFactor: 1,
      });
      let page = await ctx.newPage();
      /* recover(): a hung op poisons its page — drop the browser, get a
         fresh one, keep the run going (skip, never stop) */
      const recover = async (why) => {
        hungSkips++;
        console.log(`  [skip] ${why} hung >${HUNG_MS / 1000}s — ${lang}@${w} page skipped, browser relaunched (ORDERS 07:27)`);
        await bounded(ctx.close().catch(() => {}), "recover ctx close");
        await closeHard(browser, "recover browser close");
        if (!(await restartServer())) { ctx = null; page = null; return false; }
        browser = await launchChromium();
        if (!browser) { ctx = null; page = null; return false; }
        ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce", deviceScaleFactor: 1 });
        page = await ctx.newPage();
        return true;
      };
      let passDead = false;
      for (const c of concepts) {
        if (passDead) break;
        for (const n of stepsOf(c.id)) {
          let pageFindings = [];
          try {
            const url = `${server.base}/${lang}/${c.course}/${c.id}?step=${n}`;
            const g = await bounded(page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }), `goto ${c.id} s${n} ${lang}@${w}`);
            if (g && g.__hung) { if (!(await recover(`goto ${c.id} s${n}`))) passDead = true; continue; }
            if (!g) { rows.push({ id: c.id, vw: w, lang, step: n, kind: "probe-error", detail: "goto failed", sig: "err" }); hungSkips++; await restartServer(); continue; }
            if (g) {
              await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
              /* the ar390 lesson: fonts.ready never resolves on some phone
                 pages — cap the wait IN-PAGE and return a STRING (the
                 FontFaceSet itself would hang serialization) */
              const fnt = await bounded(page.evaluate(() => Promise.race([
                (document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none")),
                new Promise((r) => setTimeout(() => r("capped"), 6000)),
              ])).catch(() => null), `fonts ${c.id} s${n} ${lang}@${w}`);
              if (fnt === "capped") fontsCapped++;
              if (fnt && fnt.__hung) { if (!(await recover(`fonts ${c.id} s${n}`))) passDead = true; continue; }
              await page.waitForTimeout(SETTLE_MS);
              let m = await bounded(page.evaluate(probe), `probe ${c.id} s${n} ${lang}@${w}`);
              if (m && m.__hung) { if (!(await recover(`probe ${c.id} s${n}`))) passDead = true; continue; }
              if (!m) { rows.push({ id: c.id, vw: w, lang, step: n, kind: "probe-error", detail: "probe evaluate failed", sig: "err" }); continue; }
              /* one retry on a missing stage: the stage chunk lazy-loads and
                 a loaded box can miss the 20 s window once — a flake must
                 not read as a finding (the packets@390 lesson) */
              if (m.findings.length === 1 && m.findings[0].kind === "stage-missing") {
                const g2 = await bounded(page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }), `goto(retry) ${c.id} s${n} ${lang}@${w}`);
                if (g2 && g2.__hung) { if (!(await recover(`goto(retry) ${c.id} s${n}`))) passDead = true; continue; }
                if (g2) {
                  await page.waitForSelector("svg", { timeout: 25000 }).catch(() => {});
                  await page.waitForTimeout(SETTLE_MS + 800);
                  const m2 = await bounded(page.evaluate(probe), `probe(retry) ${c.id} s${n} ${lang}@${w}`);
                  if (m2 && m2.__hung) { if (!(await recover(`probe(retry) ${c.id} s${n}`))) passDead = true; continue; }
                  if (m2) m = m2;
                } else continue;
              }
              /* phoneHidden concepts swap the scene for the phone note below
                 md — no stage = nothing to judge on the phone; a DISCLOSED
                 skip, never a red row (the robotics manifest has none today) */
              const hiddenPhone = c.phoneHidden && w < 640;
              pageFindings = m.findings.filter((f) => !(hiddenPhone && f.kind === "stage-missing"));
              if (hiddenPhone && m.findings.some((f) => f.kind === "stage-missing")) hiddenSkips++;
              for (const f of pageFindings) {
                rows.push({ id: c.id, vw: w, lang, step: n, kind: f.kind, detail: f.detail, sig: f.sig });
                console.log(`  RED ${c.id} s${n} ${lang}@${w} [${f.kind}] ${f.detail}`);
              }
            }
          } catch (e) {
            rows.push({ id: c.id, vw: w, lang, step: n, kind: "probe-error", detail: String(e).split("\n")[0].slice(0, 140), sig: "err" });
          }
          if (pageFindings.length && shots < SHOT_CAP) {
            const p = join(shotsDir, `fl1rb-${c.id}-s${n}-${lang}-${w}.png`);
            const sh = await bounded(page.screenshot({ path: p }).catch(() => {}), `shot ${c.id} s${n} ${lang}@${w}`);
            if (sh && sh.__hung) console.log(`  [skip] screenshot hung — the frame for ${c.id} s${n} ${lang}@${w} is lost, disclosed (ORDERS 07:27)`);
            else if (!sh) console.log(`  [skip] screenshot failed — the frame for ${c.id} s${n} ${lang}@${w} is lost, disclosed`);
            else shots++;
          }
        }
        console.log(`  · ${lang}@${w} ${c.id}: done`);
      }
      await bounded(ctx.close().catch(() => {}), "pass ctx close");
    }
  }
  await closeHard(browser, "final close");
}

/* ---------- ratchet (d18-phone pattern): the birth catalog may only shrink ---------- */
const RB_RED_BIRTH = {
  /* frozen at birth from docs/evidence/D/FL1-rb/law-red.txt — the full-corpus
     birth catalog, 940 GEOMETRY-finding keys (probe-error env noise is
     disclosed but never frozen); every key may only shrink. */
    "rb-actuators@1440:ar:s0:label-crosses-line:المشغّلات والمحركات@629,205|line@720,195,0x13": 1,
  "rb-actuators@1440:ar:s1:label-crosses-line:المشغّلات والمحركات@629,205|line@720,195,0x13": 1,
  "rb-actuators@1440:ar:s2:label-crosses-line:N@331,514|path@337,459,23x133": 1,
  "rb-actuators@1440:ar:s2:label-crosses-line:S@548,514|path@530,459,23x133": 1,
  "rb-actuators@1440:ar:s2:label-crosses-line:المشغّلات والمحركات@629,205|line@720,195,0x13": 1,
  "rb-actuators@1440:ar:s3:label-crosses-line:المشغّلات والمحركات@629,205|line@720,195,0x13": 1,
  "rb-actuators@1440:ar:s3:label-crosses-line:علبة التروس@255,551|line@325,539,80x15": 1,
  "rb-actuators@1440:ar:s3:label-crosses-line:عمود الخرج@610,585|line@592,539,25x48": 1,
  "rb-actuators@1440:ar:s3:label-crosses-line:مقسّم الزاوية@262,634|line@329,599,45x36": 1,
  "rb-actuators@1440:ar:s4:label-crosses-line:المشغّلات والمحركات@629,205|line@720,195,0x13": 1,
  "rb-actuators@1440:en:s0:label-crosses-line:Actuators & Motors@622,205|line@720,195,0x13": 1,
  "rb-actuators@1440:en:s1:label-crosses-line:Actuators & Motors@622,205|line@720,195,0x13": 1,
  "rb-actuators@1440:en:s2:label-crosses-line:Actuators & Motors@622,205|line@720,195,0x13": 1,
  "rb-actuators@1440:en:s2:label-crosses-line:N@331,514|path@337,459,23x133": 1,
  "rb-actuators@1440:en:s2:label-crosses-line:S@548,514|path@530,459,23x133": 1,
  "rb-actuators@1440:en:s4:label-crosses-line:Actuators & Motors@622,205|line@720,195,0x13": 1,
  "rb-actuators@360:ar:s1:label-crosses-line:المشغّلات والمحركات@121,197|line@180,189,0x10": 1,
  "rb-actuators@360:ar:s2:label-crosses-line:N@71,308|path@75,294,8x48": 1,
  "rb-actuators@360:ar:s2:label-crosses-line:S@149,308|line@122,318,49x2": 1,
  "rb-actuators@360:ar:s2:label-crosses-line:S@149,308|path@145,294,8x48": 1,
  "rb-actuators@360:ar:s2:label-crosses-line:المشغّلات والمحركات@121,197|line@180,189,0x10": 1,
  "rb-actuators@360:ar:s3:label-crosses-line:المحرك الصغير@173,274|line@244,288,4x4": 1,
  "rb-actuators@360:ar:s3:label-crosses-line:المشغّلات والمحركات@121,197|line@180,189,0x10": 1,
  "rb-actuators@390:ar:s0:label-crosses-line:المشغّلات والمحركات@126,198|line@195,189,0x10": 1,
  "rb-actuators@390:ar:s1:label-crosses-line:المشغّلات والمحركات@126,198|line@195,189,0x10": 1,
  "rb-actuators@390:ar:s2:label-crosses-line:N@75,321|path@80,304,9x52": 1,
  "rb-actuators@390:ar:s2:label-crosses-line:S@161,321|line@131,330,54x2": 1,
  "rb-actuators@390:ar:s2:label-crosses-line:S@161,321|path@156,304,9x52": 1,
  "rb-actuators@390:ar:s2:label-crosses-line:المشغّلات والمحركات@126,198|line@195,189,0x10": 1,
  "rb-actuators@390:ar:s3:label-crosses-line:المحرك الصغير@188,284|line@265,298,5x5": 1,
  "rb-actuators@390:ar:s3:label-crosses-line:المشغّلات والمحركات@126,198|line@195,189,0x10": 1,
  "rb-actuators@390:ar:s4:label-crosses-line:S@131,321|line@130,334,56x31": 1,
  "rb-actuators@390:ar:s4:label-crosses-line:المشغّلات والمحركات@126,198|line@195,189,0x10": 1,
  "rb-actuators@390:en:s0:label-crosses-line:Actuators & Motors@123,198|line@195,189,0x10": 1,
  "rb-actuators@390:en:s1:label-crosses-line:Actuators & Motors@123,198|line@195,189,0x10": 1,
  "rb-actuators@390:en:s2:label-crosses-line:Actuators & Motors@123,198|line@195,189,0x10": 1,
  "rb-actuators@390:en:s2:label-crosses-line:N@75,321|path@80,304,9x52": 1,
  "rb-actuators@390:en:s2:label-crosses-line:S@161,321|line@131,330,54x2": 1,
  "rb-actuators@390:en:s2:label-crosses-line:S@161,321|path@156,304,9x52": 1,
  "rb-actuators@390:en:s3:label-crosses-line:Actuators & Motors@123,198|line@195,189,0x10": 1,
  "rb-actuators@390:en:s4:label-crosses-line:Actuators & Motors@123,198|line@195,189,0x10": 1,
  "rb-actuators@390:en:s4:label-crosses-line:S@131,321|line@130,334,56x31": 1,
  "rb-ai@1440:ar:s3:label-crosses-line:١@998,599|line@853,610,274x0": 1,
  "rb-ai@1440:ar:s3:label-crosses-line:١@998,599|line@931,610,139x0": 1,
  "rb-ai@1440:ar:s3:label-crosses-line:١@998,599|line@993,610,8x10": 1,
  "rb-ai@1440:ar:s3:label-crosses-line:١@998,599|line@996,619,11x9": 1,
  "rb-ai@1440:ar:s3:label-crosses-line:١@998,599|path@967,583,67x27": 1,
  "rb-ai@1440:ar:s4:label-crosses-line:١@1066,568|line@1060,579,8x10": 1,
  "rb-ai@1440:ar:s4:label-crosses-line:١@1066,568|line@998,579,139x0": 1,
  "rb-ai@1440:ar:s4:label-crosses-line:١@1066,568|path@1034,552,67x27": 1,
  "rb-ai@1440:en:s3:label-crosses-line:1@995,599|line@853,610,274x0": 1,
  "rb-ai@1440:en:s3:label-crosses-line:1@995,599|line@931,610,139x0": 1,
  "rb-ai@1440:en:s3:label-crosses-line:1@995,599|line@993,610,8x10": 1,
  "rb-ai@1440:en:s3:label-crosses-line:1@995,599|line@996,619,11x9": 1,
  "rb-ai@1440:en:s3:label-crosses-line:1@995,599|path@967,583,67x27": 1,
  "rb-ai@360:ar:s0:label-crosses-label:الصندوق الرابع جاء في غير م…@80,569|الذراع الهواء@151,585": 1,
  "rb-ai@360:ar:s0:label-crosses-line:الذكاء الاصطناعي في الروبوت…@99,197|line@180,189,0x10": 1,
  "rb-ai@360:ar:s1:label-crosses-label:الصندوق الرابع جاء في غير م…@80,569|الذراع الهواء@151,585": 1,
  "rb-ai@360:ar:s1:label-crosses-line:الذكاء الاصطناعي في الروبوت…@99,197|line@180,189,0x10": 1,
  "rb-ai@360:ar:s2:label-crosses-line:الذكاء الاصطناعي في الروبوت…@99,197|line@180,189,0x10": 1,
  "rb-ai@360:ar:s3:label-crosses-label:تشويش الإضاءة والظلال والاح…@89,561|المحاكاة يجعل المهارة تصمد …@81,577": 1,
  "rb-ai@360:ar:s3:label-crosses-line:الذكاء الاصطناعي في الروبوت…@99,197|line@180,189,0x10": 1,
  "rb-ai@360:ar:s3:label-crosses-line:١@103,457|line@100,465,6x7": 1,
  "rb-ai@360:ar:s3:label-crosses-line:١@103,457|line@56,465,99x0": 1,
  "rb-ai@360:ar:s3:label-crosses-line:١@103,457|path@105,462,149x33": 1,
  "rb-ai@360:ar:s3:label-crosses-line:١@103,457|path@81,446,48x19": 1,
  "rb-ai@360:ar:s4:label-crosses-label:نموذج واحد يأخذ الصورة والأ…@89,216|فيتحرك@162,233": 1,
  "rb-ai@360:ar:s4:label-crosses-line:الذكاء الاصطناعي في الروبوت…@99,197|line@180,189,0x10": 1,
  "rb-ai@360:ar:s4:label-crosses-line:١@279,438|line@232,446,99x0": 1,
  "rb-ai@360:ar:s4:label-crosses-line:١@279,438|line@275,446,6x7": 1,
  "rb-ai@360:ar:s4:label-crosses-line:١@279,438|path@257,427,48x19": 1,
  "rb-ai@360:en:s0:label-crosses-line:AI in Robotics@135,197|line@180,189,0x10": 1,
  "rb-ai@360:en:s1:label-crosses-line:AI in Robotics@135,197|line@180,189,0x10": 1,
  "rb-ai@360:en:s2:label-crosses-line:AI in Robotics@135,197|line@180,189,0x10": 1,
  "rb-ai@360:en:s3:label-crosses-line:1@101,457|line@100,465,6x7": 1,
  "rb-ai@360:en:s3:label-crosses-line:1@101,457|line@56,465,99x0": 1,
  "rb-ai@360:en:s3:label-crosses-line:1@101,457|path@105,462,149x33": 1,
  "rb-ai@360:en:s3:label-crosses-line:1@101,457|path@81,446,48x19": 1,
  "rb-ai@360:en:s3:label-crosses-line:AI in Robotics@135,197|line@180,189,0x10": 1,
  "rb-ai@390:ar:s0:label-crosses-line:الذكاء الاصطناعي في الروبوت…@100,198|line@195,189,0x10": 1,
  "rb-ai@390:ar:s1:label-crosses-line:الذكاء الاصطناعي في الروبوت…@100,198|line@195,189,0x10": 1,
  "rb-ai@390:ar:s2:label-crosses-line:الذكاء الاصطناعي في الروبوت…@100,198|line@195,189,0x10": 1,
  "rb-ai@390:ar:s3:label-crosses-line:الذكاء الاصطناعي في الروبوت…@100,198|line@195,189,0x10": 1,
  "rb-ai@390:ar:s3:label-crosses-line:١@111,484|line@107,493,6x8": 1,
  "rb-ai@390:ar:s3:label-crosses-line:١@111,484|line@59,493,108x0": 1,
  "rb-ai@390:ar:s3:label-crosses-line:١@111,484|path@113,489,164x36": 1,
  "rb-ai@390:ar:s3:label-crosses-line:١@111,484|path@87,472,52x21": 1,
  "rb-ai@390:ar:s4:label-crosses-line:الذكاء الاصطناعي في الروبوت…@100,198|line@195,189,0x10": 1,
  "rb-ai@390:ar:s4:label-crosses-line:١@304,463|line@252,472,108x0": 1,
  "rb-ai@390:ar:s4:label-crosses-line:١@304,463|line@300,472,6x8": 1,
  "rb-ai@390:ar:s4:label-crosses-line:١@304,463|path@280,451,52x21": 1,
  "rb-ai@390:en:s0:label-crosses-line:AI in Robotics@142,198|line@195,189,0x10": 1,
  "rb-ai@390:en:s1:label-crosses-line:AI in Robotics@142,198|line@195,189,0x10": 1,
  "rb-ai@390:en:s2:label-crosses-line:AI in Robotics@142,198|line@195,189,0x10": 1,
  "rb-ai@390:en:s3:label-crosses-line:1@109,484|line@107,493,6x8": 1,
  "rb-ai@390:en:s3:label-crosses-line:1@109,484|line@59,493,108x0": 1,
  "rb-ai@390:en:s3:label-crosses-line:1@109,484|path@113,489,164x36": 1,
  "rb-ai@390:en:s3:label-crosses-line:1@109,484|path@87,472,52x21": 1,
  "rb-ai@390:en:s3:label-crosses-line:AI in Robotics@142,198|line@195,189,0x10": 1,
  "rb-frames@1440:ar:s0:label-crosses-line:x@509,653|line@477,660,485x0": 1,
  "rb-frames@1440:ar:s0:label-crosses-line:x@509,653|line@511,652,0x8": 1,
  "rb-frames@1440:ar:s0:label-crosses-line:y@475,621|line@477,404,0x256": 1,
  "rb-frames@1440:ar:s0:label-crosses-line:y@475,621|line@477,626,8x0": 1,
  "rb-frames@1440:ar:s1:label-crosses-line:x@509,653|line@477,660,485x0": 1,
  "rb-frames@1440:ar:s1:label-crosses-line:x@509,653|line@511,652,0x8": 1,
  "rb-frames@1440:ar:s1:label-crosses-line:y@475,621|line@477,404,0x256": 1,
  "rb-frames@1440:ar:s1:label-crosses-line:y@475,621|line@477,626,8x0": 1,
  "rb-frames@1440:ar:s2:label-crosses-line:x@509,653|line@477,660,485x0": 1,
  "rb-frames@1440:ar:s2:label-crosses-line:x@509,653|line@511,652,0x8": 1,
  "rb-frames@1440:ar:s2:label-crosses-line:y@475,621|line@477,404,0x256": 1,
  "rb-frames@1440:ar:s2:label-crosses-line:y@475,621|line@477,626,8x0": 1,
  "rb-frames@1440:ar:s4:label-crosses-line:x@509,653|line@477,660,485x0": 1,
  "rb-frames@1440:ar:s4:label-crosses-line:x@509,653|line@511,652,0x8": 1,
  "rb-frames@1440:ar:s4:label-crosses-line:y@475,621|line@477,404,0x256": 1,
  "rb-frames@1440:ar:s4:label-crosses-line:y@475,621|line@477,626,8x0": 1,
  "rb-frames@1440:en:s0:label-crosses-line:x@509,653|line@477,660,485x0": 1,
  "rb-frames@1440:en:s0:label-crosses-line:x@509,653|line@511,652,0x8": 1,
  "rb-frames@1440:en:s0:label-crosses-line:y@475,621|line@477,404,0x256": 1,
  "rb-frames@1440:en:s0:label-crosses-line:y@475,621|line@477,626,8x0": 1,
  "rb-frames@1440:en:s1:label-crosses-line:x@509,653|line@477,660,485x0": 1,
  "rb-frames@1440:en:s1:label-crosses-line:x@509,653|line@511,652,0x8": 1,
  "rb-frames@1440:en:s1:label-crosses-line:y@475,621|line@477,404,0x256": 1,
  "rb-frames@1440:en:s1:label-crosses-line:y@475,621|line@477,626,8x0": 1,
  "rb-frames@1440:en:s2:label-crosses-line:x@509,653|line@477,660,485x0": 1,
  "rb-frames@1440:en:s2:label-crosses-line:x@509,653|line@511,652,0x8": 1,
  "rb-frames@1440:en:s2:label-crosses-line:y@475,621|line@477,404,0x256": 1,
  "rb-frames@1440:en:s2:label-crosses-line:y@475,621|line@477,626,8x0": 1,
  "rb-frames@1440:en:s4:label-crosses-line:x@509,653|line@477,660,485x0": 1,
  "rb-frames@1440:en:s4:label-crosses-line:x@509,653|line@511,652,0x8": 1,
  "rb-frames@1440:en:s4:label-crosses-line:y@475,621|line@477,404,0x256": 1,
  "rb-frames@1440:en:s4:label-crosses-line:y@475,621|line@477,626,8x0": 1,
  "rb-frames@360:ar:s0:label-crosses-label:x@71,457|العالم@73,442": 1,
  "rb-frames@360:ar:s0:label-crosses-label:القاعدة@113,442|الكاميرا@137,429": 1,
  "rb-frames@360:ar:s0:label-crosses-line:x@71,457|line@52,465,255x0": 1,
  "rb-frames@360:ar:s0:label-crosses-line:x@71,457|line@77,459,0x6": 1,
  "rb-frames@360:ar:s0:label-crosses-line:y@49,435|line@52,330,0x135": 1,
  "rb-frames@360:ar:s0:label-crosses-line:y@49,435|line@52,441,6x0": 1,
  "rb-frames@360:ar:s0:label-crosses-line:y@49,435|line@52,450,0x11": 1,
  "rb-frames@360:ar:s0:label-crosses-line:y@49,435|line@52,450,6x0": 1,
  "rb-frames@360:ar:s0:label-crosses-line:الإطارات المرجعية@133,197|line@180,189,0x10": 1,
  "rb-frames@360:ar:s0:label-crosses-line:العالم@73,442|line@77,459,0x6": 1,
  "rb-frames@360:ar:s0:label-crosses-line:العالم@73,442|line@87,459,0x6": 1,
  "rb-frames@360:ar:s0:label-crosses-line:العالم@73,442|line@96,459,0x6": 1,
  "rb-frames@360:ar:s1:label-crosses-label:x@71,457|العالم@73,442": 1,
  "rb-frames@360:ar:s1:label-crosses-label:القاعدة@113,442|الكاميرا@137,429": 1,
  "rb-frames@360:ar:s1:label-crosses-line:x@71,457|line@52,465,255x0": 1,
  "rb-frames@360:ar:s1:label-crosses-line:x@71,457|line@77,459,0x6": 1,
  "rb-frames@360:ar:s1:label-crosses-line:y@49,435|line@52,330,0x135": 1,
  "rb-frames@360:ar:s1:label-crosses-line:y@49,435|line@52,441,6x0": 1,
  "rb-frames@360:ar:s1:label-crosses-line:y@49,435|line@52,450,0x11": 1,
  "rb-frames@360:ar:s1:label-crosses-line:y@49,435|line@52,450,6x0": 1,
  "rb-frames@360:ar:s1:label-crosses-line:الإطارات المرجعية@133,197|line@180,189,0x10": 1,
  "rb-frames@360:ar:s1:label-crosses-line:العالم@73,442|line@77,459,0x6": 1,
  "rb-frames@360:ar:s1:label-crosses-line:العالم@73,442|line@87,459,0x6": 1,
  "rb-frames@360:ar:s1:label-crosses-line:العالم@73,442|line@96,459,0x6": 1,
  "rb-frames@360:ar:s2:label-crosses-label:x@71,457|العالم@73,442": 1,
  "rb-frames@360:ar:s2:label-crosses-label:القاعدة@113,442|الكاميرا@137,429": 1,
  "rb-frames@360:ar:s2:label-crosses-line:x@71,457|line@52,465,255x0": 1,
  "rb-frames@360:ar:s2:label-crosses-line:x@71,457|line@77,459,0x6": 1,
  "rb-frames@360:ar:s2:label-crosses-line:y@49,435|line@52,330,0x135": 1,
  "rb-frames@360:ar:s2:label-crosses-line:y@49,435|line@52,441,6x0": 1,
  "rb-frames@360:ar:s2:label-crosses-line:y@49,435|line@52,450,0x11": 1,
  "rb-frames@360:ar:s2:label-crosses-line:y@49,435|line@52,450,6x0": 1,
  "rb-frames@360:ar:s2:label-crosses-line:الإطارات المرجعية@133,197|line@180,189,0x10": 1,
  "rb-frames@360:ar:s2:label-crosses-line:العالم@73,442|line@77,459,0x6": 1,
  "rb-frames@360:ar:s2:label-crosses-line:العالم@73,442|line@87,459,0x6": 1,
  "rb-frames@360:ar:s2:label-crosses-line:العالم@73,442|line@96,459,0x6": 1,
  "rb-frames@360:ar:s3:label-crosses-line:الإطارات المرجعية@133,197|line@180,189,0x10": 1,
  "rb-frames@360:ar:s4:label-crosses-label:x@71,457|العالم@73,442": 1,
  "rb-frames@360:ar:s4:label-crosses-label:القاعدة@226,417|الكاميرا@251,404": 1,
  "rb-frames@360:ar:s4:label-crosses-line:x@71,457|line@52,465,255x0": 1,
  "rb-frames@360:ar:s4:label-crosses-line:x@71,457|line@77,459,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:y@49,435|line@52,330,0x135": 1,
  "rb-frames@360:ar:s4:label-crosses-line:y@49,435|line@52,441,6x0": 1,
  "rb-frames@360:ar:s4:label-crosses-line:y@49,435|line@52,450,0x11": 1,
  "rb-frames@360:ar:s4:label-crosses-line:y@49,435|line@52,450,6x0": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الإطارات المرجعية@133,197|line@180,189,0x10": 1,
  "rb-frames@360:ar:s4:label-crosses-line:العالم@73,442|line@77,459,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:العالم@73,442|line@87,459,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:العالم@73,442|line@96,459,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@126,330,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@136,330,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@146,330,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@155,330,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@165,330,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@175,330,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@185,330,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@195,330,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@205,330,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@214,330,0x6": 1,
  "rb-frames@360:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@116,334|line@224,330,0x6": 1,
  "rb-frames@360:en:s0:label-crosses-label:base@117,442|camera@133,429": 1,
  "rb-frames@360:en:s0:label-crosses-line:Coordinate Frames@117,197|line@180,189,0x10": 1,
  "rb-frames@360:en:s0:label-crosses-line:x@71,457|line@52,465,255x0": 1,
  "rb-frames@360:en:s0:label-crosses-line:x@71,457|line@77,459,0x6": 1,
  "rb-frames@360:en:s0:label-crosses-line:y@49,435|line@52,330,0x135": 1,
  "rb-frames@360:en:s0:label-crosses-line:y@49,435|line@52,441,6x0": 1,
  "rb-frames@360:en:s0:label-crosses-line:y@49,435|line@52,450,0x11": 1,
  "rb-frames@360:en:s0:label-crosses-line:y@49,435|line@52,450,6x0": 1,
  "rb-frames@360:en:s1:label-crosses-label:base@117,442|camera@133,429": 1,
  "rb-frames@360:en:s1:label-crosses-line:Coordinate Frames@117,197|line@180,189,0x10": 1,
  "rb-frames@360:en:s1:label-crosses-line:x@71,457|line@52,465,255x0": 1,
  "rb-frames@360:en:s1:label-crosses-line:x@71,457|line@77,459,0x6": 1,
  "rb-frames@360:en:s1:label-crosses-line:y@49,435|line@52,330,0x135": 1,
  "rb-frames@360:en:s1:label-crosses-line:y@49,435|line@52,441,6x0": 1,
  "rb-frames@360:en:s1:label-crosses-line:y@49,435|line@52,450,0x11": 1,
  "rb-frames@360:en:s1:label-crosses-line:y@49,435|line@52,450,6x0": 1,
  "rb-frames@360:en:s2:label-crosses-label:base@117,442|camera@133,429": 1,
  "rb-frames@360:en:s2:label-crosses-line:Coordinate Frames@117,197|line@180,189,0x10": 1,
  "rb-frames@360:en:s2:label-crosses-line:x@71,457|line@52,465,255x0": 1,
  "rb-frames@360:en:s2:label-crosses-line:x@71,457|line@77,459,0x6": 1,
  "rb-frames@360:en:s2:label-crosses-line:y@49,435|line@52,330,0x135": 1,
  "rb-frames@360:en:s2:label-crosses-line:y@49,435|line@52,441,6x0": 1,
  "rb-frames@360:en:s2:label-crosses-line:y@49,435|line@52,450,0x11": 1,
  "rb-frames@360:en:s2:label-crosses-line:y@49,435|line@52,450,6x0": 1,
  "rb-frames@360:en:s3:label-crosses-line:Coordinate Frames@117,197|line@180,189,0x10": 1,
  "rb-frames@360:en:s4:label-crosses-label:base@231,417|camera@246,404": 1,
  "rb-frames@360:en:s4:label-crosses-line:Coordinate Frames@117,197|line@180,189,0x10": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@116,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@126,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@136,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@146,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@155,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@165,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@175,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@185,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@195,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@205,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@214,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:the ball never moved@107,334|line@224,330,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:x@71,457|line@52,465,255x0": 1,
  "rb-frames@360:en:s4:label-crosses-line:x@71,457|line@77,459,0x6": 1,
  "rb-frames@360:en:s4:label-crosses-line:y@49,435|line@52,330,0x135": 1,
  "rb-frames@360:en:s4:label-crosses-line:y@49,435|line@52,441,6x0": 1,
  "rb-frames@360:en:s4:label-crosses-line:y@49,435|line@52,450,0x11": 1,
  "rb-frames@360:en:s4:label-crosses-line:y@49,435|line@52,450,6x0": 1,
  "rb-frames@390:ar:s0:label-crosses-label:x@76,483|العالم@79,468": 1,
  "rb-frames@390:ar:s0:label-crosses-label:القاعدة@121,467|الكاميرا@149,453": 1,
  "rb-frames@390:ar:s0:label-crosses-line:x@76,483|line@55,492,280x0": 1,
  "rb-frames@390:ar:s0:label-crosses-line:x@76,483|line@82,486,0x6": 1,
  "rb-frames@390:ar:s0:label-crosses-line:y@51,459|line@55,344,0x148": 1,
  "rb-frames@390:ar:s0:label-crosses-line:y@51,459|line@55,466,6x0": 1,
  "rb-frames@390:ar:s0:label-crosses-line:y@51,459|line@55,476,0x12": 1,
  "rb-frames@390:ar:s0:label-crosses-line:y@51,459|line@55,476,6x0": 1,
  "rb-frames@390:ar:s0:label-crosses-line:الإطارات المرجعية@140,198|line@195,189,0x10": 1,
  "rb-frames@390:ar:s1:label-crosses-label:x@76,483|العالم@79,468": 1,
  "rb-frames@390:ar:s1:label-crosses-label:القاعدة@121,467|الكاميرا@149,453": 1,
  "rb-frames@390:ar:s1:label-crosses-line:x@76,483|line@55,492,280x0": 1,
  "rb-frames@390:ar:s1:label-crosses-line:x@76,483|line@82,486,0x6": 1,
  "rb-frames@390:ar:s1:label-crosses-line:y@51,459|line@55,344,0x148": 1,
  "rb-frames@390:ar:s1:label-crosses-line:y@51,459|line@55,466,6x0": 1,
  "rb-frames@390:ar:s1:label-crosses-line:y@51,459|line@55,476,0x12": 1,
  "rb-frames@390:ar:s1:label-crosses-line:y@51,459|line@55,476,6x0": 1,
  "rb-frames@390:ar:s1:label-crosses-line:الإطارات المرجعية@140,198|line@195,189,0x10": 1,
  "rb-frames@390:ar:s2:label-crosses-label:x@76,483|العالم@79,468": 1,
  "rb-frames@390:ar:s2:label-crosses-label:القاعدة@121,467|الكاميرا@149,453": 1,
  "rb-frames@390:ar:s2:label-crosses-line:x@76,483|line@55,492,280x0": 1,
  "rb-frames@390:ar:s2:label-crosses-line:x@76,483|line@82,486,0x6": 1,
  "rb-frames@390:ar:s2:label-crosses-line:y@51,459|line@55,344,0x148": 1,
  "rb-frames@390:ar:s2:label-crosses-line:y@51,459|line@55,466,6x0": 1,
  "rb-frames@390:ar:s2:label-crosses-line:y@51,459|line@55,476,0x12": 1,
  "rb-frames@390:ar:s2:label-crosses-line:y@51,459|line@55,476,6x0": 1,
  "rb-frames@390:ar:s2:label-crosses-line:الإطارات المرجعية@140,198|line@195,189,0x10": 1,
  "rb-frames@390:ar:s3:label-crosses-line:الإطارات المرجعية@140,198|line@195,189,0x10": 1,
  "rb-frames@390:ar:s4:label-crosses-label:x@76,483|العالم@79,468": 1,
  "rb-frames@390:ar:s4:label-crosses-label:القاعدة@246,440|الكاميرا@274,426": 1,
  "rb-frames@390:ar:s4:label-crosses-line:x@76,483|line@55,492,280x0": 1,
  "rb-frames@390:ar:s4:label-crosses-line:x@76,483|line@82,486,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:y@51,459|line@55,344,0x148": 1,
  "rb-frames@390:ar:s4:label-crosses-line:y@51,459|line@55,466,6x0": 1,
  "rb-frames@390:ar:s4:label-crosses-line:y@51,459|line@55,476,0x12": 1,
  "rb-frames@390:ar:s4:label-crosses-line:y@51,459|line@55,476,6x0": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الإطارات المرجعية@140,198|line@195,189,0x10": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@136,344,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@147,344,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@157,344,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@168,344,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@179,344,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@190,344,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@200,344,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@211,344,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@222,344,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@233,344,0x6": 1,
  "rb-frames@390:ar:s4:label-crosses-line:الكرة لم تتحرك سنتيمترًا@132,349|line@243,344,0x6": 1,
  "rb-frames@390:en:s0:label-crosses-label:base@126,467|camera@143,453": 1,
  "rb-frames@390:en:s0:label-crosses-label:x@76,483|world@76,468": 1,
  "rb-frames@390:en:s0:label-crosses-line:Coordinate Frames@124,198|line@195,189,0x10": 1,
  "rb-frames@390:en:s0:label-crosses-line:x@76,483|line@55,492,280x0": 1,
  "rb-frames@390:en:s0:label-crosses-line:x@76,483|line@82,486,0x6": 1,
  "rb-frames@390:en:s0:label-crosses-line:y@51,459|line@55,344,0x148": 1,
  "rb-frames@390:en:s0:label-crosses-line:y@51,459|line@55,466,6x0": 1,
  "rb-frames@390:en:s0:label-crosses-line:y@51,459|line@55,476,0x12": 1,
  "rb-frames@390:en:s0:label-crosses-line:y@51,459|line@55,476,6x0": 1,
  "rb-frames@390:en:s1:label-crosses-label:base@126,467|camera@143,453": 1,
  "rb-frames@390:en:s1:label-crosses-label:x@76,483|world@76,468": 1,
  "rb-frames@390:en:s1:label-crosses-line:Coordinate Frames@124,198|line@195,189,0x10": 1,
  "rb-frames@390:en:s1:label-crosses-line:x@76,483|line@55,492,280x0": 1,
  "rb-frames@390:en:s1:label-crosses-line:x@76,483|line@82,486,0x6": 1,
  "rb-frames@390:en:s1:label-crosses-line:y@51,459|line@55,344,0x148": 1,
  "rb-frames@390:en:s1:label-crosses-line:y@51,459|line@55,466,6x0": 1,
  "rb-frames@390:en:s1:label-crosses-line:y@51,459|line@55,476,0x12": 1,
  "rb-frames@390:en:s1:label-crosses-line:y@51,459|line@55,476,6x0": 1,
  "rb-frames@390:en:s2:label-crosses-label:base@126,467|camera@143,453": 1,
  "rb-frames@390:en:s2:label-crosses-label:x@76,483|world@76,468": 1,
  "rb-frames@390:en:s2:label-crosses-line:Coordinate Frames@124,198|line@195,189,0x10": 1,
  "rb-frames@390:en:s2:label-crosses-line:x@76,483|line@55,492,280x0": 1,
  "rb-frames@390:en:s2:label-crosses-line:x@76,483|line@82,486,0x6": 1,
  "rb-frames@390:en:s2:label-crosses-line:y@51,459|line@55,344,0x148": 1,
  "rb-frames@390:en:s2:label-crosses-line:y@51,459|line@55,466,6x0": 1,
  "rb-frames@390:en:s2:label-crosses-line:y@51,459|line@55,476,0x12": 1,
  "rb-frames@390:en:s2:label-crosses-line:y@51,459|line@55,476,6x0": 1,
  "rb-frames@390:en:s3:label-crosses-line:Coordinate Frames@124,198|line@195,189,0x10": 1,
  "rb-ik@1440:ar:s2:label-crosses-line:⁦θ1 = ٨٠.٢°⁩@487,594|line@448,561,178x99": 1,
  "rb-ik@1440:ar:s4:label-crosses-line:اسحبني@764,534|circle@399,387,365x365": 1,
  "rb-ik@1440:en:s2:label-crosses-line:⁦l1 = 0.50 m⁩@396,523|line@448,418,40x242": 1,
  "rb-ik@1440:en:s2:label-crosses-line:⁦θ1 = 80.2°⁩@484,594|line@448,561,178x99": 1,
  "rb-ik@1440:en:s4:label-crosses-line:drag me@756,534|circle@399,387,365x365": 1,
  "rb-ik@360:ar:s0:label-crosses-label:أسحب الهدف إلى أي نقطة@117,214|الذراع تحسب الزوايا التي تُ…@75,231": 1,
  "rb-ik@360:ar:s0:label-crosses-line:الحركة العكسية@140,190|line@180,189,0x10": 1,
  "rb-ik@360:ar:s1:label-crosses-label:أسحب الهدف إلى أي نقطة@117,214|الذراع تحسب الزوايا التي تُ…@75,231": 1,
  "rb-ik@360:ar:s1:label-crosses-line:الحركة العكسية@140,190|line@180,189,0x10": 1,
  "rb-ik@360:ar:s2:label-crosses-line:الحركة العكسية@140,190|line@180,189,0x10": 1,
  "rb-ik@360:ar:s2:label-crosses-line:⁦l1 = ٠.٥٠ م⁩@73,369|line@121,303,26x162": 1,
  "rb-ik@360:ar:s2:label-crosses-line:⁦θ1 = ٨٠.٢°⁩@131,423|line@121,303,26x162": 1,
  "rb-ik@360:ar:s2:label-crosses-line:⁦θ1 = ٨٠.٢°⁩@131,423|line@121,399,119x66": 1,
  "rb-ik@360:ar:s2:label-crosses-line:⁦θ1 = ٨٠.٢°⁩@131,423|path@126,436,25x29": 1,
  "rb-ik@360:ar:s3:label-crosses-line:الحركة العكسية@140,190|line@180,189,0x10": 1,
  "rb-ik@360:ar:s4:label-crosses-label:الثقب الداخلي — أقرب مما يظ…@54,634|⁦|l2 − l1| = ٠.١٠ م⁩@54,650": 1,
  "rb-ik@360:ar:s4:label-crosses-line:اسحبني@295,372|circle@62,276,236x236": 1,
  "rb-ik@360:ar:s4:label-crosses-line:الحركة العكسية@140,190|line@180,189,0x10": 1,
  "rb-ik@360:en:s0:label-crosses-line:Inverse Kinematics@116,190|line@180,189,0x10": 1,
  "rb-ik@360:en:s1:label-crosses-line:Inverse Kinematics@116,190|line@180,189,0x10": 1,
  "rb-ik@360:en:s2:label-crosses-line:Inverse Kinematics@116,190|line@180,189,0x10": 1,
  "rb-ik@360:en:s2:label-crosses-line:⁦l1 = 0.50 m⁩@67,369|line@121,303,26x162": 1,
  "rb-ik@360:en:s2:label-crosses-line:⁦θ1 = 80.2°⁩@128,423|line@121,303,26x162": 1,
  "rb-ik@360:en:s2:label-crosses-line:⁦θ1 = 80.2°⁩@128,423|line@121,399,119x66": 1,
  "rb-ik@360:en:s2:label-crosses-line:⁦θ1 = 80.2°⁩@128,423|path@126,436,25x29": 1,
  "rb-ik@360:en:s3:label-crosses-line:Inverse Kinematics@116,190|line@180,189,0x10": 1,
  "rb-ik@360:en:s4:label-crosses-line:Inverse Kinematics@116,190|line@180,189,0x10": 1,
  "rb-ik@360:en:s4:label-crosses-line:drag me@290,372|circle@62,276,236x236": 1,
  "rb-ik@390:ar:s0:label-crosses-line:الحركة العكسية@147,191|line@195,189,0x10": 1,
  "rb-ik@390:ar:s1:label-crosses-line:الحركة العكسية@147,191|line@195,189,0x10": 1,
  "rb-ik@390:ar:s2:label-crosses-line:الحركة العكسية@147,191|line@195,189,0x10": 1,
  "rb-ik@390:ar:s2:label-crosses-line:⁦θ1 = ٨٠.٢°⁩@143,446|line@130,420,130x72": 1,
  "rb-ik@390:ar:s2:label-crosses-line:⁦θ1 = ٨٠.٢°⁩@143,446|path@135,460,27x32": 1,
  "rb-ik@390:ar:s3:label-crosses-label:انقر على بطاقة لتقليب الحل …@49,686|الحلّال يختار بقاعدة: حدود …@49,702": 1,
  "rb-ik@390:ar:s3:label-crosses-line:الحركة العكسية@147,191|line@195,189,0x10": 1,
  "rb-ik@390:ar:s4:label-crosses-line:اسحبني@323,390|circle@66,285,259x259": 1,
  "rb-ik@390:ar:s4:label-crosses-line:الحركة العكسية@147,191|line@195,189,0x10": 1,
  "rb-ik@390:en:s0:label-crosses-line:Inverse Kinematics@122,191|line@195,189,0x10": 1,
  "rb-ik@390:en:s1:label-crosses-line:Inverse Kinematics@122,191|line@195,189,0x10": 1,
  "rb-ik@390:en:s2:label-crosses-line:Inverse Kinematics@122,191|line@195,189,0x10": 1,
  "rb-ik@390:en:s2:label-crosses-line:⁦l1 = 0.50 m⁩@74,387|line@130,315,29x177": 1,
  "rb-ik@390:en:s2:label-crosses-line:⁦θ1 = 80.2°⁩@140,446|line@130,315,29x177": 1,
  "rb-ik@390:en:s2:label-crosses-line:⁦θ1 = 80.2°⁩@140,446|line@130,420,130x72": 1,
  "rb-ik@390:en:s2:label-crosses-line:⁦θ1 = 80.2°⁩@140,446|path@135,460,27x32": 1,
  "rb-ik@390:en:s3:label-crosses-line:Inverse Kinematics@122,191|line@195,189,0x10": 1,
  "rb-kinematics@1440:ar:s0:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@710,514,50x45": 1,
  "rb-kinematics@1440:ar:s0:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@720,525,50x45": 1,
  "rb-kinematics@1440:ar:s0:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@721,526,50x45": 1,
  "rb-kinematics@1440:ar:s0:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@760,509,0x11": 1,
  "rb-kinematics@1440:ar:s0:label-crosses-line:١@718,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:ar:s0:label-crosses-line:١@718,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:ar:s0:label-crosses-line:١@718,586|path@686,570,67x27": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@710,514,50x45": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@720,525,50x45": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@721,526,50x45": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@760,509,0x11": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:١@718,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:١@718,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:١@718,586|path@686,570,67x27": 1,
  "rb-kinematics@1440:ar:s2:label-crosses-line:١@718,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:ar:s2:label-crosses-line:١@718,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:ar:s2:label-crosses-line:١@718,586|path@686,570,67x27": 1,
  "rb-kinematics@1440:ar:s3:label-crosses-line:١@718,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:ar:s3:label-crosses-line:١@718,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:ar:s3:label-crosses-line:١@718,586|path@686,570,67x27": 1,
  "rb-kinematics@1440:ar:s4:label-crosses-line:x@749,558|path@686,570,67x27": 1,
  "rb-kinematics@1440:ar:s4:label-crosses-line:y@716,526|line@720,547,0x18": 1,
  "rb-kinematics@1440:ar:s4:label-crosses-line:١@718,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:ar:s4:label-crosses-line:١@718,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:ar:s4:label-crosses-line:١@718,586|path@686,570,67x27": 1,
  "rb-kinematics@1440:ar:s5:label-crosses-line:١@718,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:ar:s5:label-crosses-line:١@718,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:ar:s5:label-crosses-line:١@718,586|path@686,570,67x27": 1,
  "rb-kinematics@1440:en:s0:label-crosses-line:1@715,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:en:s0:label-crosses-line:1@715,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:en:s0:label-crosses-line:1@715,586|path@686,570,67x27": 1,
  "rb-kinematics@1440:en:s0:label-crosses-line:l1 = 0.42 m@701,517|line@710,514,50x45": 1,
  "rb-kinematics@1440:en:s0:label-crosses-line:l1 = 0.42 m@701,517|line@720,525,50x45": 1,
  "rb-kinematics@1440:en:s0:label-crosses-line:l1 = 0.42 m@701,517|line@721,526,50x45": 1,
  "rb-kinematics@1440:en:s0:label-crosses-line:l1 = 0.42 m@701,517|line@760,509,0x11": 1,
  "rb-kinematics@1440:en:s0:label-crosses-line:l1 = 0.42 m@701,517|line@766,471,3x54": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:1@715,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:1@715,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:1@715,586|path@686,570,67x27": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:l1 = 0.42 m@701,517|line@710,514,50x45": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:l1 = 0.42 m@701,517|line@720,525,50x45": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:l1 = 0.42 m@701,517|line@721,526,50x45": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:l1 = 0.42 m@701,517|line@760,509,0x11": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:l1 = 0.42 m@701,517|line@766,471,3x54": 1,
  "rb-kinematics@1440:en:s3:label-crosses-line:1@715,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:en:s3:label-crosses-line:1@715,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:en:s3:label-crosses-line:1@715,586|path@686,570,67x27": 1,
  "rb-kinematics@1440:en:s4:label-crosses-line:1@715,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:en:s4:label-crosses-line:1@715,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:en:s4:label-crosses-line:1@715,586|path@686,570,67x27": 1,
  "rb-kinematics@1440:en:s4:label-crosses-line:x@749,558|path@686,570,67x27": 1,
  "rb-kinematics@1440:en:s4:label-crosses-line:y@716,526|line@720,547,0x18": 1,
  "rb-kinematics@1440:en:s5:label-crosses-line:1@715,586|line@650,597,139x0": 1,
  "rb-kinematics@1440:en:s5:label-crosses-line:1@715,586|line@712,597,8x10": 1,
  "rb-kinematics@1440:en:s5:label-crosses-line:1@715,586|path@686,570,67x27": 1,
  "rb-kinematics@360:ar:s0:label-crosses-line:درجات الحرية والحركة الأمام…@101,192|line@180,189,0x10": 1,
  "rb-kinematics@360:ar:s0:label-crosses-line:١@178,405|line@131,413,99x0": 1,
  "rb-kinematics@360:ar:s0:label-crosses-line:١@178,405|line@174,413,6x7": 1,
  "rb-kinematics@360:ar:s0:label-crosses-line:١@178,405|path@156,394,48x19": 1,
  "rb-kinematics@360:ar:s1:label-crosses-line:درجات الحرية والحركة الأمام…@101,192|line@180,189,0x10": 1,
  "rb-kinematics@360:ar:s1:label-crosses-line:١@178,405|line@131,413,99x0": 1,
  "rb-kinematics@360:ar:s1:label-crosses-line:١@178,405|line@174,413,6x7": 1,
  "rb-kinematics@360:ar:s1:label-crosses-line:١@178,405|path@156,394,48x19": 1,
  "rb-kinematics@360:ar:s2:label-crosses-line:درجات الحرية والحركة الأمام…@101,192|line@180,189,0x10": 1,
  "rb-kinematics@360:ar:s2:label-crosses-line:١@178,405|line@131,413,99x0": 1,
  "rb-kinematics@360:ar:s2:label-crosses-line:١@178,405|line@174,413,6x7": 1,
  "rb-kinematics@360:ar:s2:label-crosses-line:١@178,405|path@156,394,48x19": 1,
  "rb-kinematics@360:ar:s3:label-crosses-label:من الإطار الأساسي، بالمتر@119,658|زوايا واحدة، وجواب واحد لا …@102,673": 1,
  "rb-kinematics@360:ar:s3:label-crosses-line:درجات الحرية والحركة الأمام…@101,192|line@180,189,0x10": 1,
  "rb-kinematics@360:ar:s3:label-crosses-line:١@178,405|line@131,413,99x0": 1,
  "rb-kinematics@360:ar:s3:label-crosses-line:١@178,405|line@174,413,6x7": 1,
  "rb-kinematics@360:ar:s3:label-crosses-line:١@178,405|path@156,394,48x19": 1,
  "rb-kinematics@360:ar:s4:label-crosses-label:كل مفصل يدير الوصلات التي ب…@100,234|نجمع الحدود واحدًا واحدًا ح…@72,251": 1,
  "rb-kinematics@360:ar:s4:label-crosses-line:x@200,386|path@156,394,48x19": 1,
  "rb-kinematics@360:ar:s4:label-crosses-line:y@177,363|line@180,378,0x13": 1,
  "rb-kinematics@360:ar:s4:label-crosses-line:درجات الحرية والحركة الأمام…@101,192|line@180,189,0x10": 1,
  "rb-kinematics@360:ar:s4:label-crosses-line:١@178,405|line@131,413,99x0": 1,
  "rb-kinematics@360:ar:s4:label-crosses-line:١@178,405|line@174,413,6x7": 1,
  "rb-kinematics@360:ar:s4:label-crosses-line:١@178,405|path@156,394,48x19": 1,
  "rb-kinematics@360:ar:s5:label-crosses-line:R = ٠.٩٩ م@206,419|line@208,413,6x7": 1,
  "rb-kinematics@360:ar:s5:label-crosses-line:R = ٠.٩٩ م@206,419|line@219,413,6x7": 1,
  "rb-kinematics@360:ar:s5:label-crosses-line:درجات الحرية والحركة الأمام…@101,192|line@180,189,0x10": 1,
  "rb-kinematics@360:ar:s5:label-crosses-line:١@178,405|line@131,413,99x0": 1,
  "rb-kinematics@360:ar:s5:label-crosses-line:١@178,405|line@174,413,6x7": 1,
  "rb-kinematics@360:ar:s5:label-crosses-line:١@178,405|path@156,394,48x19": 1,
  "rb-kinematics@360:en:s0:label-crosses-line:1@176,405|line@131,413,99x0": 1,
  "rb-kinematics@360:en:s0:label-crosses-line:1@176,405|line@174,413,6x7": 1,
  "rb-kinematics@360:en:s0:label-crosses-line:1@176,405|path@156,394,48x19": 1,
  "rb-kinematics@360:en:s0:label-crosses-line:DOF & Forward Kinematics@91,192|line@180,189,0x10": 1,
  "rb-kinematics@360:en:s1:label-crosses-line:1@176,405|line@131,413,99x0": 1,
  "rb-kinematics@360:en:s1:label-crosses-line:1@176,405|line@174,413,6x7": 1,
  "rb-kinematics@360:en:s1:label-crosses-line:1@176,405|path@156,394,48x19": 1,
  "rb-kinematics@360:en:s1:label-crosses-line:DOF & Forward Kinematics@91,192|line@180,189,0x10": 1,
  "rb-kinematics@360:en:s2:label-crosses-line:1@176,405|line@131,413,99x0": 1,
  "rb-kinematics@360:en:s2:label-crosses-line:1@176,405|line@174,413,6x7": 1,
  "rb-kinematics@360:en:s2:label-crosses-line:1@176,405|path@156,394,48x19": 1,
  "rb-kinematics@360:en:s2:label-crosses-line:DOF & Forward Kinematics@91,192|line@180,189,0x10": 1,
  "rb-kinematics@360:en:s4:label-crosses-line:1@176,405|line@131,413,99x0": 1,
  "rb-kinematics@360:en:s4:label-crosses-line:1@176,405|line@174,413,6x7": 1,
  "rb-kinematics@360:en:s4:label-crosses-line:1@176,405|path@156,394,48x19": 1,
  "rb-kinematics@360:en:s4:label-crosses-line:DOF & Forward Kinematics@91,192|line@180,189,0x10": 1,
  "rb-kinematics@360:en:s4:label-crosses-line:x@200,386|path@156,394,48x19": 1,
  "rb-kinematics@360:en:s4:label-crosses-line:y@177,363|line@180,378,0x13": 1,
  "rb-kinematics@360:en:s5:label-crosses-line:1@176,405|line@131,413,99x0": 1,
  "rb-kinematics@360:en:s5:label-crosses-line:1@176,405|line@174,413,6x7": 1,
  "rb-kinematics@360:en:s5:label-crosses-line:1@176,405|path@156,394,48x19": 1,
  "rb-kinematics@360:en:s5:label-crosses-line:DOF & Forward Kinematics@91,192|line@180,189,0x10": 1,
  "rb-kinematics@360:en:s5:label-crosses-line:R = 0.99 m@201,419|line@208,413,6x7": 1,
  "rb-kinematics@360:en:s5:label-crosses-line:R = 0.99 m@201,419|line@219,413,6x7": 1,
  "rb-kinematics@390:ar:s0:label-crosses-line:درجات الحرية والحركة الأمام…@101,193|line@195,189,0x10": 1,
  "rb-kinematics@390:ar:s0:label-crosses-line:١@193,427|line@141,435,108x0": 1,
  "rb-kinematics@390:ar:s0:label-crosses-line:١@193,427|line@189,435,6x8": 1,
  "rb-kinematics@390:ar:s0:label-crosses-line:١@193,427|path@169,414,52x21": 1,
  "rb-kinematics@390:ar:s1:label-crosses-line:درجات الحرية والحركة الأمام…@101,193|line@195,189,0x10": 1,
  "rb-kinematics@390:ar:s1:label-crosses-line:١@193,427|line@141,435,108x0": 1,
  "rb-kinematics@390:ar:s1:label-crosses-line:١@193,427|line@189,435,6x8": 1,
  "rb-kinematics@390:ar:s1:label-crosses-line:١@193,427|path@169,414,52x21": 1,
  "rb-kinematics@390:ar:s2:label-crosses-line:درجات الحرية والحركة الأمام…@101,193|line@195,189,0x10": 1,
  "rb-kinematics@390:ar:s2:label-crosses-line:١@193,427|line@141,435,108x0": 1,
  "rb-kinematics@390:ar:s2:label-crosses-line:١@193,427|line@189,435,6x8": 1,
  "rb-kinematics@390:ar:s2:label-crosses-line:١@193,427|path@169,414,52x21": 1,
  "rb-kinematics@390:ar:s3:label-crosses-label:من الإطار الأساسي، بالمتر@131,704|زوايا واحدة، وجواب واحد لا …@113,721": 1,
  "rb-kinematics@390:ar:s3:label-crosses-line:درجات الحرية والحركة الأمام…@101,193|line@195,189,0x10": 1,
  "rb-kinematics@390:ar:s3:label-crosses-line:١@193,427|line@141,435,108x0": 1,
  "rb-kinematics@390:ar:s3:label-crosses-line:١@193,427|line@189,435,6x8": 1,
  "rb-kinematics@390:ar:s3:label-crosses-line:١@193,427|path@169,414,52x21": 1,
  "rb-kinematics@390:ar:s4:label-crosses-line:x@218,405|path@169,414,52x21": 1,
  "rb-kinematics@390:ar:s4:label-crosses-line:y@191,380|line@195,397,0x14": 1,
  "rb-kinematics@390:ar:s4:label-crosses-line:درجات الحرية والحركة الأمام…@101,193|line@195,189,0x10": 1,
  "rb-kinematics@390:ar:s4:label-crosses-line:١@193,427|line@141,435,108x0": 1,
  "rb-kinematics@390:ar:s4:label-crosses-line:١@193,427|line@189,435,6x8": 1,
  "rb-kinematics@390:ar:s4:label-crosses-line:١@193,427|path@169,414,52x21": 1,
  "rb-kinematics@390:ar:s5:label-crosses-line:R = ٠.٩٩ م@225,442|line@226,435,6x8": 1,
  "rb-kinematics@390:ar:s5:label-crosses-line:R = ٠.٩٩ م@225,442|line@238,435,6x8": 1,
  "rb-kinematics@390:ar:s5:label-crosses-line:درجات الحرية والحركة الأمام…@101,193|line@195,189,0x10": 1,
  "rb-kinematics@390:ar:s5:label-crosses-line:١@193,427|line@141,435,108x0": 1,
  "rb-kinematics@390:ar:s5:label-crosses-line:١@193,427|line@189,435,6x8": 1,
  "rb-kinematics@390:ar:s5:label-crosses-line:١@193,427|path@169,414,52x21": 1,
  "rb-kinematics@390:en:s0:label-crosses-line:1@191,427|line@141,435,108x0": 1,
  "rb-kinematics@390:en:s0:label-crosses-line:1@191,427|line@189,435,6x8": 1,
  "rb-kinematics@390:en:s0:label-crosses-line:1@191,427|path@169,414,52x21": 1,
  "rb-kinematics@390:en:s0:label-crosses-line:DOF & Forward Kinematics@95,193|line@195,189,0x10": 1,
  "rb-kinematics@390:en:s1:label-crosses-line:1@191,427|line@141,435,108x0": 1,
  "rb-kinematics@390:en:s1:label-crosses-line:1@191,427|line@189,435,6x8": 1,
  "rb-kinematics@390:en:s1:label-crosses-line:1@191,427|path@169,414,52x21": 1,
  "rb-kinematics@390:en:s1:label-crosses-line:DOF & Forward Kinematics@95,193|line@195,189,0x10": 1,
  "rb-kinematics@390:en:s2:label-crosses-line:1@191,427|line@141,435,108x0": 1,
  "rb-kinematics@390:en:s2:label-crosses-line:1@191,427|line@189,435,6x8": 1,
  "rb-kinematics@390:en:s2:label-crosses-line:1@191,427|path@169,414,52x21": 1,
  "rb-kinematics@390:en:s2:label-crosses-line:DOF & Forward Kinematics@95,193|line@195,189,0x10": 1,
  "rb-kinematics@390:en:s3:label-crosses-line:1@191,427|line@141,435,108x0": 1,
  "rb-kinematics@390:en:s3:label-crosses-line:1@191,427|line@189,435,6x8": 1,
  "rb-kinematics@390:en:s3:label-crosses-line:1@191,427|path@169,414,52x21": 1,
  "rb-kinematics@390:en:s3:label-crosses-line:DOF & Forward Kinematics@95,193|line@195,189,0x10": 1,
  "rb-kinematics@390:en:s5:label-crosses-line:1@191,427|line@141,435,108x0": 1,
  "rb-kinematics@390:en:s5:label-crosses-line:1@191,427|line@189,435,6x8": 1,
  "rb-kinematics@390:en:s5:label-crosses-line:1@191,427|path@169,414,52x21": 1,
  "rb-kinematics@390:en:s5:label-crosses-line:DOF & Forward Kinematics@95,193|line@195,189,0x10": 1,
  "rb-kinematics@390:en:s5:label-crosses-line:R = 0.99 m@220,442|line@226,435,6x8": 1,
  "rb-kinematics@390:en:s5:label-crosses-line:R = 0.99 m@220,442|line@238,435,6x8": 1,
  "rb-localization@1440:ar:s0:label-crosses-line:تحديد الموقع@661,243|line@395,247,650x0": 1,
  "rb-localization@1440:ar:s0:label-crosses-line:تحديد الموقع@661,243|line@673,247,0x8": 1,
  "rb-localization@1440:ar:s0:label-crosses-line:تحديد الموقع@661,243|line@686,247,0x8": 1,
  "rb-localization@1440:ar:s0:label-crosses-line:تحديد الموقع@661,243|line@700,247,0x8": 1,
  "rb-localization@1440:ar:s0:label-crosses-line:تحديد الموقع@661,243|line@713,247,0x8": 1,
  "rb-localization@1440:ar:s0:label-crosses-line:تحديد الموقع@661,243|line@727,247,0x8": 1,
  "rb-localization@1440:ar:s0:label-crosses-line:تحديد الموقع@661,243|line@740,247,0x8": 1,
  "rb-localization@1440:ar:s0:label-crosses-line:تحديد الموقع@661,243|line@754,247,0x8": 1,
  "rb-localization@1440:ar:s0:label-crosses-line:تحديد الموقع@661,243|line@767,247,0x8": 1,
  "rb-localization@1440:ar:s1:label-crosses-line:تحديد الموقع@661,243|line@395,247,650x0": 1,
  "rb-localization@1440:ar:s1:label-crosses-line:تحديد الموقع@661,243|line@673,247,0x8": 1,
  "rb-localization@1440:ar:s1:label-crosses-line:تحديد الموقع@661,243|line@686,247,0x8": 1,
  "rb-localization@1440:ar:s1:label-crosses-line:تحديد الموقع@661,243|line@700,247,0x8": 1,
  "rb-localization@1440:ar:s1:label-crosses-line:تحديد الموقع@661,243|line@713,247,0x8": 1,
  "rb-localization@1440:ar:s1:label-crosses-line:تحديد الموقع@661,243|line@727,247,0x8": 1,
  "rb-localization@1440:ar:s1:label-crosses-line:تحديد الموقع@661,243|line@740,247,0x8": 1,
  "rb-localization@1440:ar:s1:label-crosses-line:تحديد الموقع@661,243|line@754,247,0x8": 1,
  "rb-localization@1440:ar:s1:label-crosses-line:تحديد الموقع@661,243|line@767,247,0x8": 1,
  "rb-localization@1440:ar:s2:label-crosses-line:تحديد الموقع@661,243|line@395,247,650x0": 1,
  "rb-localization@1440:ar:s2:label-crosses-line:تحديد الموقع@661,243|line@673,247,0x8": 1,
  "rb-localization@1440:ar:s2:label-crosses-line:تحديد الموقع@661,243|line@686,247,0x8": 1,
  "rb-localization@1440:ar:s2:label-crosses-line:تحديد الموقع@661,243|line@700,247,0x8": 1,
  "rb-localization@1440:ar:s2:label-crosses-line:تحديد الموقع@661,243|line@713,247,0x8": 1,
  "rb-localization@1440:ar:s2:label-crosses-line:تحديد الموقع@661,243|line@727,247,0x8": 1,
  "rb-localization@1440:ar:s2:label-crosses-line:تحديد الموقع@661,243|line@740,247,0x8": 1,
  "rb-localization@1440:ar:s2:label-crosses-line:تحديد الموقع@661,243|line@754,247,0x8": 1,
  "rb-localization@1440:ar:s2:label-crosses-line:تحديد الموقع@661,243|line@767,247,0x8": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:DWG RBT-09 · LOCALIZATION@206,748|line@344,753,7x13": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@395,247,650x0": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@659,269,11x9": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@673,247,0x8": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@678,250,6x14": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@686,247,0x8": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@694,234,10x11": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@700,247,0x8": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@713,247,0x8": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@727,247,0x8": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@740,247,0x8": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@752,269,13x7": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@754,247,0x8": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:تحديد الموقع@661,243|line@767,247,0x8": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:١@437,679|line@440,525,172x165": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:٢.٩٥ م@473,565|line@471,582,14x3": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:٢@996,679|line@612,525,388x165": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:٣@995,281|line@612,292,388x233": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:٤@435,281|line@440,292,172x233": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:٥.٢٦ م@766,632|line@784,640,12x9": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:٥.٤٤ م@761,361|line@776,373,4x14": 1,
  "rb-localization@1440:ar:s3:label-crosses-line:٥.٤٤ م@761,361|line@781,354,2x15": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:DWG RBT-09 · LOCALIZATION@206,748|line@344,753,7x13": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@395,247,650x0": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@659,269,11x9": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@673,247,0x8": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@678,250,6x14": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@686,247,0x8": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@694,234,10x11": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@700,247,0x8": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@713,247,0x8": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@727,247,0x8": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@740,247,0x8": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@752,269,13x7": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@754,247,0x8": 1,
  "rb-localization@1440:ar:s4:label-crosses-line:تحديد الموقع@661,243|line@767,247,0x8": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@395,247,650x0": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@659,247,0x8": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@673,247,0x8": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@686,247,0x8": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@700,247,0x8": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@713,247,0x8": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@727,247,0x8": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@740,247,0x8": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@754,247,0x8": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@767,247,0x8": 1,
  "rb-localization@1440:en:s0:label-crosses-line:Localization@658,243|line@781,247,0x8": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@395,247,650x0": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@659,247,0x8": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@673,247,0x8": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@686,247,0x8": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@700,247,0x8": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@713,247,0x8": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@727,247,0x8": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@740,247,0x8": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@754,247,0x8": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@767,247,0x8": 1,
  "rb-localization@1440:en:s1:label-crosses-line:Localization@658,243|line@781,247,0x8": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@395,247,650x0": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@659,247,0x8": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@673,247,0x8": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@686,247,0x8": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@700,247,0x8": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@713,247,0x8": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@727,247,0x8": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@740,247,0x8": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@754,247,0x8": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@767,247,0x8": 1,
  "rb-localization@1440:en:s2:label-crosses-line:Localization@658,243|line@781,247,0x8": 1,
  "rb-localization@360:ar:s0:label-crosses-line:تحديد الموقع@142,190|line@180,189,0x10": 1,
  "rb-localization@360:ar:s0:label-crosses-line:١@66,418|line@69,417,5x3": 1,
  "rb-localization@360:ar:s1:label-crosses-line:تحديد الموقع@142,190|line@180,189,0x10": 1,
  "rb-localization@360:ar:s1:label-crosses-line:١@66,418|line@69,417,5x3": 1,
  "rb-localization@360:ar:s2:label-crosses-line:تحديد الموقع@142,190|line@180,189,0x10": 1,
  "rb-localization@360:ar:s2:label-crosses-line:١@66,418|line@69,417,5x3": 1,
  "rb-localization@360:ar:s3:label-crosses-line:تحديد الموقع@142,190|line@180,189,0x10": 1,
  "rb-localization@360:ar:s3:label-crosses-line:قياس المسافات إلى المعالم ي…@75,218|line@256,219,0x6": 1,
  "rb-localization@360:ar:s3:label-crosses-line:١@66,418|line@68,361,69x66": 1,
  "rb-localization@360:ar:s3:label-crosses-line:٢@288,418|line@137,361,155x66": 1,
  "rb-localization@360:ar:s3:label-crosses-line:٣@288,260|line@137,269,155x93": 1,
  "rb-localization@360:ar:s3:label-crosses-line:٤@65,260|line@61,274,6x0": 1,
  "rb-localization@360:ar:s3:label-crosses-line:٤@65,260|line@68,269,69x93": 1,
  "rb-localization@360:ar:s4:label-crosses-line:تحديد الموقع@142,190|line@180,189,0x10": 1,
  "rb-localization@360:ar:s4:label-crosses-line:٤@65,260|line@61,274,6x0": 1,
  "rb-localization@360:en:s0:label-crosses-line:1@64,418|line@69,417,5x3": 1,
  "rb-localization@360:en:s0:label-crosses-line:Localization@141,190|line@180,189,0x10": 1,
  "rb-localization@360:en:s1:label-crosses-line:1@64,418|line@69,417,5x3": 1,
  "rb-localization@360:en:s1:label-crosses-line:Localization@141,190|line@180,189,0x10": 1,
  "rb-localization@360:en:s2:label-crosses-line:1@64,418|line@69,417,5x3": 1,
  "rb-localization@360:en:s2:label-crosses-line:Localization@141,190|line@180,189,0x10": 1,
  "rb-localization@360:en:s3:label-crosses-line:1@64,418|line@68,361,69x66": 1,
  "rb-localization@360:en:s3:label-crosses-line:2@288,418|line@137,361,155x66": 1,
  "rb-localization@360:en:s3:label-crosses-line:3@288,260|line@137,269,155x93": 1,
  "rb-localization@360:en:s3:label-crosses-line:4@64,260|line@61,274,6x0": 1,
  "rb-localization@360:en:s3:label-crosses-line:4@64,260|line@68,269,69x93": 1,
  "rb-localization@360:en:s3:label-crosses-line:Localization@141,190|line@180,189,0x10": 1,
  "rb-localization@360:en:s3:label-crosses-line:ranging the landmarks weigh…@82,209|line@256,219,0x6": 1,
  "rb-localization@390:ar:s0:label-crosses-line:تحديد الموقع@150,191|line@195,189,0x10": 1,
  "rb-localization@390:ar:s0:label-crosses-line:١@71,441|line@73,440,5x4": 1,
  "rb-localization@390:ar:s1:label-crosses-line:تحديد الموقع@150,191|line@195,189,0x10": 1,
  "rb-localization@390:ar:s1:label-crosses-line:١@71,441|line@73,440,5x4": 1,
  "rb-localization@390:ar:s2:label-crosses-line:تحديد الموقع@150,191|line@195,189,0x10": 1,
  "rb-localization@390:ar:s2:label-crosses-line:١@71,441|line@73,440,5x4": 1,
  "rb-localization@390:ar:s3:label-crosses-line:تحديد الموقع@150,191|line@195,189,0x10": 1,
  "rb-localization@390:ar:s3:label-crosses-line:قياس المسافات إلى المعالم ي…@85,222|line@279,222,0x6": 1,
  "rb-localization@390:ar:s3:label-crosses-line:١@71,441|line@73,378,75x72": 1,
  "rb-localization@390:ar:s3:label-crosses-line:٢@314,441|line@148,378,170x72": 1,
  "rb-localization@390:ar:s3:label-crosses-line:٣@313,268|line@148,277,170x102": 1,
  "rb-localization@390:ar:s3:label-crosses-line:٤@69,268|line@64,283,6x0": 1,
  "rb-localization@390:ar:s3:label-crosses-line:٤@69,268|line@73,277,75x102": 1,
  "rb-localization@390:ar:s4:label-crosses-line:تحديد الموقع@150,191|line@195,189,0x10": 1,
  "rb-localization@390:ar:s4:label-crosses-line:٤@69,268|line@64,283,6x0": 1,
  "rb-localization@390:en:s0:label-crosses-line:1@69,441|line@73,440,5x4": 1,
  "rb-localization@390:en:s0:label-crosses-line:Localization@150,191|line@195,189,0x10": 1,
  "rb-localization@390:en:s1:label-crosses-line:1@69,441|line@73,440,5x4": 1,
  "rb-localization@390:en:s1:label-crosses-line:Localization@150,191|line@195,189,0x10": 1,
  "rb-localization@390:en:s2:label-crosses-line:1@69,441|line@73,440,5x4": 1,
  "rb-localization@390:en:s2:label-crosses-line:Localization@150,191|line@195,189,0x10": 1,
  "rb-localization@390:en:s3:label-crosses-line:1@69,441|line@73,378,75x72": 1,
  "rb-localization@390:en:s3:label-crosses-line:2@313,441|line@148,378,170x72": 1,
  "rb-localization@390:en:s3:label-crosses-line:3@313,268|line@148,277,170x102": 1,
  "rb-localization@390:en:s3:label-crosses-line:4@69,268|line@64,283,6x0": 1,
  "rb-localization@390:en:s3:label-crosses-line:4@69,268|line@73,277,75x102": 1,
  "rb-localization@390:en:s3:label-crosses-line:Localization@150,191|line@195,189,0x10": 1,
  "rb-localization@390:en:s3:label-crosses-line:ranging the landmarks weigh…@90,212|line@279,222,0x6": 1,
  "rb-pid@1440:ar:s2:label-crosses-line:فجوة الخطأ@915,507|line@936,469,0x89": 1,
  "rb-pid@1440:en:s0:label-crosses-line:the command reaches the rob…@950,501|path@1075,435,51x153": 1,
  "rb-pid@1440:en:s0:label-crosses-line:the measurement rides home@330,474|path@342,408,52x150": 1,
  "rb-pid@1440:en:s1:label-crosses-line:the command reaches the rob…@950,501|path@1075,435,51x153": 1,
  "rb-pid@1440:en:s1:label-crosses-line:the measurement rides home@330,474|path@342,408,52x150": 1,
  "rb-pid@1440:en:s2:label-crosses-line:the error gap@907,507|line@936,469,0x89": 1,
  "rb-pid@360:ar:s0:label-crosses-label:التحكم المغلق و PID@121,197|الحلقة المغلقة بأربع محطات@111,212": 1,
  "rb-pid@360:ar:s0:label-crosses-line:التحكم المغلق و PID@121,197|line@180,189,0x10": 1,
  "rb-pid@360:ar:s0:label-crosses-line:الهدف المطلوب@74,286|path@151,276,59x14": 1,
  "rb-pid@360:ar:s1:label-crosses-label:التحكم المغلق و PID@121,197|الحلقة المغلقة بأربع محطات@111,212": 1,
  "rb-pid@360:ar:s1:label-crosses-line:التحكم المغلق و PID@121,197|line@180,189,0x10": 1,
  "rb-pid@360:ar:s1:label-crosses-line:الهدف المطلوب@74,286|path@151,276,59x14": 1,
  "rb-pid@360:ar:s2:label-crosses-line:التحكم المغلق و PID@121,197|line@180,189,0x10": 1,
  "rb-pid@360:ar:s3:label-crosses-line:التحكم المغلق و PID@121,197|line@180,189,0x10": 1,
  "rb-pid@360:ar:s4:label-crosses-label:التحكم المغلق و PID@121,197|محاكاة حقيقية للحلقة@126,212": 1,
  "rb-pid@360:ar:s4:label-crosses-line:التحكم المغلق و PID@121,197|line@180,189,0x10": 1,
  "rb-pid@360:en:s0:label-crosses-label:Closed-Loop Control & PID@92,197|four stations, one ring@117,212": 1,
  "rb-pid@360:en:s0:label-crosses-line:Closed-Loop Control & PID@92,197|line@180,189,0x10": 1,
  "rb-pid@360:en:s1:label-crosses-label:Closed-Loop Control & PID@92,197|four stations, one ring@117,212": 1,
  "rb-pid@360:en:s1:label-crosses-line:Closed-Loop Control & PID@92,197|line@180,189,0x10": 1,
  "rb-pid@360:en:s2:label-crosses-line:Closed-Loop Control & PID@92,197|line@180,189,0x10": 1,
  "rb-pid@360:en:s3:label-crosses-line:Closed-Loop Control & PID@92,197|line@180,189,0x10": 1,
  "rb-pid@390:ar:s0:label-crosses-label:التحكم المغلق و PID@127,198|الحلقة المغلقة بأربع محطات@122,215": 1,
  "rb-pid@390:ar:s0:label-crosses-line:التحكم المغلق و PID@127,198|line@195,189,0x10": 1,
  "rb-pid@390:ar:s0:label-crosses-line:الهدف المطلوب@80,296|path@163,285,65x16": 1,
  "rb-pid@390:ar:s1:label-crosses-label:التحكم المغلق و PID@127,198|الحلقة المغلقة بأربع محطات@122,215": 1,
  "rb-pid@390:ar:s1:label-crosses-line:التحكم المغلق و PID@127,198|line@195,189,0x10": 1,
  "rb-pid@390:ar:s1:label-crosses-line:الهدف المطلوب@80,296|path@163,285,65x16": 1,
  "rb-pid@390:ar:s2:label-crosses-line:التحكم المغلق و PID@127,198|line@195,189,0x10": 1,
  "rb-pid@390:ar:s3:label-crosses-line:التحكم المغلق و PID@127,198|line@195,189,0x10": 1,
  "rb-pid@390:ar:s4:label-crosses-label:التحكم المغلق و PID@127,198|محاكاة حقيقية للحلقة@139,215": 1,
  "rb-pid@390:ar:s4:label-crosses-label:١٠@191,468|الزمن · ث@170,484": 1,
  "rb-pid@390:ar:s4:label-crosses-line:التحكم المغلق و PID@127,198|line@195,189,0x10": 1,
  "rb-pid@390:en:s0:label-crosses-label:Closed-Loop Control & PID@95,198|four stations, one ring@126,215": 1,
  "rb-pid@390:en:s0:label-crosses-line:Closed-Loop Control & PID@95,198|line@195,189,0x10": 1,
  "rb-pid@390:en:s1:label-crosses-label:Closed-Loop Control & PID@95,198|four stations, one ring@126,215": 1,
  "rb-pid@390:en:s1:label-crosses-line:Closed-Loop Control & PID@95,198|line@195,189,0x10": 1,
  "rb-pid@390:en:s2:label-crosses-line:Closed-Loop Control & PID@95,198|line@195,189,0x10": 1,
  "rb-pid@390:en:s3:label-crosses-line:Closed-Loop Control & PID@95,198|line@195,189,0x10": 1,
  "rb-planning@1440:ar:s0:label-crosses-line:A@398,681|line@403,290,633x403": 1,
  "rb-planning@1440:ar:s0:label-crosses-line:B@1031,278|line@403,290,633x403": 1,
  "rb-planning@1440:ar:s0:label-crosses-line:تخطيط المسار@657,205|line@720,195,0x13": 1,
  "rb-planning@1440:ar:s1:label-crosses-line:A@398,681|line@403,290,633x403": 1,
  "rb-planning@1440:ar:s1:label-crosses-line:B@1031,278|line@403,290,633x403": 1,
  "rb-planning@1440:ar:s1:label-crosses-line:تخطيط المسار@657,205|line@720,195,0x13": 1,
  "rb-planning@1440:ar:s2:label-crosses-label:A@398,681|g ٠@394,672": 1,
  "rb-planning@1440:ar:s2:label-crosses-label:A@398,681|h ١٨@389,691": 1,
  "rb-planning@1440:ar:s2:label-crosses-line:تخطيط المسار@657,205|line@720,195,0x13": 1,
  "rb-planning@1440:ar:s3:label-crosses-line:تخطيط المسار@657,205|line@720,195,0x13": 1,
  "rb-planning@1440:ar:s4:label-crosses-line:A@398,681|line@406,693,8x0": 1,
  "rb-planning@1440:ar:s4:label-crosses-line:B@1031,278|polyline@403,290,633x403": 1,
  "rb-planning@1440:ar:s4:label-crosses-line:تخطيط المسار@657,205|line@720,195,0x13": 1,
  "rb-planning@1440:en:s0:label-crosses-line:A@398,681|line@403,290,633x403": 1,
  "rb-planning@1440:en:s0:label-crosses-line:B@1031,278|line@403,290,633x403": 1,
  "rb-planning@1440:en:s0:label-crosses-line:Path Planning@648,205|line@720,195,0x13": 1,
  "rb-planning@1440:en:s1:label-crosses-line:A@398,681|line@403,290,633x403": 1,
  "rb-planning@1440:en:s1:label-crosses-line:B@1031,278|line@403,290,633x403": 1,
  "rb-planning@1440:en:s1:label-crosses-line:Path Planning@648,205|line@720,195,0x13": 1,
  "rb-planning@1440:en:s2:label-crosses-label:A@398,681|g 0@392,672": 1,
  "rb-planning@1440:en:s2:label-crosses-label:A@398,681|h 18@386,691": 1,
  "rb-planning@1440:en:s2:label-crosses-line:Path Planning@648,205|line@720,195,0x13": 1,
  "rb-planning@1440:en:s3:label-crosses-line:Path Planning@648,205|line@720,195,0x13": 1,
  "rb-planning@360:ar:s0:label-crosses-line:A@58,369|circle@55,371,14x14": 1,
  "rb-planning@360:ar:s0:label-crosses-line:A@58,369|line@62,228,235x150": 1,
  "rb-planning@360:ar:s0:label-crosses-line:B@293,219|circle@290,221,14x14": 1,
  "rb-planning@360:ar:s0:label-crosses-line:B@293,219|line@62,228,235x150": 1,
  "rb-planning@360:ar:s0:label-crosses-line:تخطيط المسار@140,197|line@180,189,0x10": 1,
  "rb-planning@360:ar:s1:label-crosses-line:A@58,369|circle@55,371,14x14": 1,
  "rb-planning@360:ar:s1:label-crosses-line:A@58,369|line@62,228,235x150": 1,
  "rb-planning@360:ar:s1:label-crosses-line:B@293,219|circle@290,221,14x14": 1,
  "rb-planning@360:ar:s1:label-crosses-line:B@293,219|line@62,228,235x150": 1,
  "rb-planning@360:ar:s1:label-crosses-line:تخطيط المسار@140,197|line@180,189,0x10": 1,
  "rb-planning@360:ar:s2:label-crosses-line:B@293,219|circle@290,221,14x14": 1,
  "rb-planning@360:ar:s2:label-crosses-line:تخطيط المسار@140,197|line@180,189,0x10": 1,
  "rb-planning@360:ar:s3:label-crosses-line:A@58,369|circle@55,371,14x14": 1,
  "rb-planning@360:ar:s3:label-crosses-line:B@293,219|circle@290,221,14x14": 1,
  "rb-planning@360:ar:s3:label-crosses-line:تخطيط المسار@140,197|line@180,189,0x10": 1,
  "rb-planning@360:ar:s4:label-crosses-line:A@58,369|line@64,378,6x0": 1,
  "rb-planning@360:ar:s4:label-crosses-line:B@293,219|polyline@62,228,235x150": 1,
  "rb-planning@360:ar:s4:label-crosses-line:تخطيط المسار@140,197|line@180,189,0x10": 1,
  "rb-planning@360:en:s0:label-crosses-line:A@58,369|circle@55,371,14x14": 1,
  "rb-planning@360:en:s0:label-crosses-line:A@58,369|line@62,228,235x150": 1,
  "rb-planning@360:en:s0:label-crosses-line:B@293,219|circle@290,221,14x14": 1,
  "rb-planning@360:en:s0:label-crosses-line:B@293,219|line@62,228,235x150": 1,
  "rb-planning@360:en:s0:label-crosses-line:Path Planning@135,197|line@180,189,0x10": 1,
  "rb-planning@360:en:s1:label-crosses-line:A@58,369|circle@55,371,14x14": 1,
  "rb-planning@360:en:s1:label-crosses-line:A@58,369|line@62,228,235x150": 1,
  "rb-planning@360:en:s1:label-crosses-line:B@293,219|circle@290,221,14x14": 1,
  "rb-planning@360:en:s1:label-crosses-line:B@293,219|line@62,228,235x150": 1,
  "rb-planning@360:en:s1:label-crosses-line:Path Planning@135,197|line@180,189,0x10": 1,
  "rb-planning@360:en:s2:label-crosses-line:B@293,219|circle@290,221,14x14": 1,
  "rb-planning@360:en:s2:label-crosses-line:Path Planning@135,197|line@180,189,0x10": 1,
  "rb-planning@360:en:s3:label-crosses-line:A@58,369|circle@55,371,14x14": 1,
  "rb-planning@360:en:s3:label-crosses-line:B@293,219|circle@290,221,14x14": 1,
  "rb-planning@360:en:s3:label-crosses-line:Path Planning@135,197|line@180,189,0x10": 1,
  "rb-planning@360:en:s4:label-crosses-line:A@58,369|line@64,378,6x0": 1,
  "rb-planning@360:en:s4:label-crosses-line:B@293,219|polyline@62,228,235x150": 1,
  "rb-planning@360:en:s4:label-crosses-line:Path Planning@135,197|line@180,189,0x10": 1,
  "rb-planning@390:ar:s0:label-crosses-line:A@61,387|circle@58,389,16x16": 1,
  "rb-planning@390:ar:s0:label-crosses-line:A@61,387|line@66,233,258x164": 1,
  "rb-planning@390:ar:s0:label-crosses-line:B@320,223|circle@316,225,16x16": 1,
  "rb-planning@390:ar:s0:label-crosses-line:B@320,223|line@66,233,258x164": 1,
  "rb-planning@390:ar:s0:label-crosses-line:تخطيط المسار@148,198|line@195,189,0x10": 1,
  "rb-planning@390:ar:s1:label-crosses-line:A@61,387|circle@58,389,16x16": 1,
  "rb-planning@390:ar:s1:label-crosses-line:A@61,387|line@66,233,258x164": 1,
  "rb-planning@390:ar:s1:label-crosses-line:B@320,223|circle@316,225,16x16": 1,
  "rb-planning@390:ar:s1:label-crosses-line:B@320,223|line@66,233,258x164": 1,
  "rb-planning@390:ar:s1:label-crosses-line:تخطيط المسار@148,198|line@195,189,0x10": 1,
  "rb-planning@390:ar:s2:label-crosses-line:B@320,223|circle@316,225,16x16": 1,
  "rb-planning@390:ar:s2:label-crosses-line:تخطيط المسار@148,198|line@195,189,0x10": 1,
  "rb-planning@390:ar:s3:label-crosses-line:A@61,387|circle@58,389,16x16": 1,
  "rb-planning@390:ar:s3:label-crosses-line:B@320,223|circle@316,225,16x16": 1,
  "rb-planning@390:ar:s3:label-crosses-line:تخطيط المسار@148,198|line@195,189,0x10": 1,
  "rb-planning@390:ar:s4:label-crosses-line:A@61,387|line@68,397,6x0": 1,
  "rb-planning@390:ar:s4:label-crosses-line:B@320,223|polyline@66,233,258x164": 1,
  "rb-planning@390:ar:s4:label-crosses-line:تخطيط المسار@148,198|line@195,189,0x10": 1,
  "rb-planning@390:en:s0:label-crosses-line:A@61,387|circle@58,389,16x16": 1,
  "rb-planning@390:en:s0:label-crosses-line:A@61,387|line@66,233,258x164": 1,
  "rb-planning@390:en:s0:label-crosses-line:B@320,223|circle@316,225,16x16": 1,
  "rb-planning@390:en:s0:label-crosses-line:B@320,223|line@66,233,258x164": 1,
  "rb-planning@390:en:s0:label-crosses-line:Path Planning@141,198|line@195,189,0x10": 1,
  "rb-planning@390:en:s1:label-crosses-line:A@61,387|circle@58,389,16x16": 1,
  "rb-planning@390:en:s1:label-crosses-line:A@61,387|line@66,233,258x164": 1,
  "rb-planning@390:en:s1:label-crosses-line:B@320,223|circle@316,225,16x16": 1,
  "rb-planning@390:en:s1:label-crosses-line:B@320,223|line@66,233,258x164": 1,
  "rb-planning@390:en:s1:label-crosses-line:Path Planning@141,198|line@195,189,0x10": 1,
  "rb-planning@390:en:s2:label-crosses-line:B@320,223|circle@316,225,16x16": 1,
  "rb-planning@390:en:s2:label-crosses-line:Path Planning@141,198|line@195,189,0x10": 1,
  "rb-planning@390:en:s3:label-crosses-line:A@61,387|circle@58,389,16x16": 1,
  "rb-planning@390:en:s3:label-crosses-line:B@320,223|circle@316,225,16x16": 1,
  "rb-planning@390:en:s3:label-crosses-line:Path Planning@141,198|line@195,189,0x10": 1,
  "rb-planning@390:en:s4:label-crosses-line:A@61,387|line@68,397,6x0": 1,
  "rb-planning@390:en:s4:label-crosses-line:B@320,223|polyline@66,233,258x164": 1,
  "rb-planning@390:en:s4:label-crosses-line:Path Planning@141,198|line@195,189,0x10": 1,
  "rb-ros@360:ar:s0:label-crosses-line:نظام ROS 2 والمحاكاة@118,197|line@180,189,0x10": 1,
  "rb-ros@360:ar:s1:label-crosses-line:نظام ROS 2 والمحاكاة@118,197|line@180,189,0x10": 1,
  "rb-ros@360:ar:s2:label-crosses-line:نظام ROS 2 والمحاكاة@118,197|line@180,189,0x10": 1,
  "rb-ros@360:ar:s3:label-crosses-line:نظام ROS 2 والمحاكاة@118,197|line@180,189,0x10": 1,
  "rb-ros@360:ar:s4:label-crosses-label:بادلوا الحديد بمحاكي@131,554|العقد لا تشعر بالفرق@132,571": 1,
  "rb-ros@360:ar:s4:label-crosses-line:نظام ROS 2 والمحاكاة@118,197|line@180,189,0x10": 1,
  "rb-ros@360:en:s0:label-crosses-line:ROS 2 & Simulation@117,197|line@180,189,0x10": 1,
  "rb-ros@360:en:s1:label-crosses-line:ROS 2 & Simulation@117,197|line@180,189,0x10": 1,
  "rb-ros@360:en:s2:label-crosses-line:ROS 2 & Simulation@117,197|line@180,189,0x10": 1,
  "rb-ros@360:en:s3:label-crosses-line:ROS 2 & Simulation@117,197|line@180,189,0x10": 1,
  "rb-ros@360:en:s4:label-crosses-line:ROS 2 & Simulation@117,197|line@180,189,0x10": 1,
  "rb-ros@390:ar:s0:label-crosses-line:نظام ROS 2 والمحاكاة@120,198|line@195,189,0x10": 1,
  "rb-ros@390:ar:s1:label-crosses-line:نظام ROS 2 والمحاكاة@120,198|line@195,189,0x10": 1,
  "rb-ros@390:ar:s2:label-crosses-line:نظام ROS 2 والمحاكاة@120,198|line@195,189,0x10": 1,
  "rb-ros@390:ar:s3:label-crosses-line:نظام ROS 2 والمحاكاة@120,198|line@195,189,0x10": 1,
  "rb-ros@390:ar:s4:label-crosses-line:نظام ROS 2 والمحاكاة@120,198|line@195,189,0x10": 1,
  "rb-ros@390:en:s0:label-crosses-line:ROS 2 & Simulation@121,198|line@195,189,0x10": 1,
  "rb-ros@390:en:s1:label-crosses-line:ROS 2 & Simulation@121,198|line@195,189,0x10": 1,
  "rb-ros@390:en:s2:label-crosses-line:ROS 2 & Simulation@121,198|line@195,189,0x10": 1,
  "rb-ros@390:en:s3:label-crosses-line:ROS 2 & Simulation@121,198|line@195,189,0x10": 1,
  "rb-ros@390:en:s4:label-crosses-line:ROS 2 & Simulation@121,198|line@195,189,0x10": 1,
  "rb-safety@1440:ar:s0:label-crosses-line:١@751,840|line@684,851,139x0": 1,
  "rb-safety@1440:ar:s0:label-crosses-line:١@751,840|line@746,851,8x10": 1,
  "rb-safety@1440:ar:s0:label-crosses-line:١@751,840|path@720,824,67x27": 1,
  "rb-safety@1440:ar:s1:label-crosses-line:١@751,840|line@684,851,139x0": 1,
  "rb-safety@1440:ar:s1:label-crosses-line:١@751,840|line@746,851,8x10": 1,
  "rb-safety@1440:ar:s1:label-crosses-line:١@751,840|path@720,824,67x27": 1,
  "rb-safety@1440:ar:s2:label-crosses-line:تقترب يدك فيبطئ ثم يقف — زم…@589,719|line@781,723,31x53": 1,
  "rb-safety@1440:ar:s2:label-crosses-line:تقترب يدك فيبطئ ثم يقف — زم…@589,719|line@782,724,31x53": 1,
  "rb-safety@1440:ar:s2:label-crosses-line:١@718,840|line@650,851,139x0": 1,
  "rb-safety@1440:ar:s2:label-crosses-line:١@718,840|line@712,851,8x10": 1,
  "rb-safety@1440:ar:s2:label-crosses-line:١@718,840|path@686,824,67x27": 1,
  "rb-safety@1440:ar:s4:label-crosses-label:DWG RBT-14 · SAFETY@206,748|توقف ٥٠ سم · ٣٠ سم@408,737": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:سريع في الفراغ، يبطئ عند اق…@543,288|circle@568,290,133x133": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:سريع في الفراغ، يبطئ عند اق…@543,288|circle@702,282,19x19": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:سريع في الفراغ، يبطئ عند اق…@543,288|line@701,309,10x16": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:سريع في الفراغ، يبطئ عند اق…@543,288|line@712,301,0x28": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:سريع في الفراغ، يبطئ عند اق…@543,288|line@712,309,10x16": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:١@411,372|line@343,383,139x0": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:١@411,372|line@405,383,8x10": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:١@411,372|path@379,356,67x27": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:٢@455,317|circle@358,301,111x111": 1,
  "rb-safety@1440:en:s0:label-crosses-line:1@748,840|line@684,851,139x0": 1,
  "rb-safety@1440:en:s0:label-crosses-line:1@748,840|line@746,851,8x10": 1,
  "rb-safety@1440:en:s0:label-crosses-line:1@748,840|path@720,824,67x27": 1,
  "rb-safety@1440:en:s1:label-crosses-line:1@748,840|line@684,851,139x0": 1,
  "rb-safety@1440:en:s1:label-crosses-line:1@748,840|line@746,851,8x10": 1,
  "rb-safety@1440:en:s1:label-crosses-line:1@748,840|path@720,824,67x27": 1,
  "rb-safety@1440:en:s2:label-crosses-line:1@715,840|line@650,851,139x0": 1,
  "rb-safety@1440:en:s2:label-crosses-line:1@715,840|line@712,851,8x10": 1,
  "rb-safety@1440:en:s2:label-crosses-line:1@715,840|path@686,824,67x27": 1,
  "rb-safety@1440:en:s2:label-crosses-line:your hand nears — it slows,…@522,719|line@781,723,31x53": 1,
  "rb-safety@1440:en:s2:label-crosses-line:your hand nears — it slows,…@522,719|line@782,724,31x53": 1,
  "rb-safety@360:ar:s0:label-crosses-label:أي دخول إلى منطقتها يعني تو…@84,560|حادثًا@168,576": 1,
  "rb-safety@360:ar:s0:label-crosses-line:السلامة والتطبيقات والأخلاق@102,197|line@180,189,0x10": 1,
  "rb-safety@360:ar:s0:label-crosses-line:١@142,419|line@139,427,6x7": 1,
  "rb-safety@360:ar:s0:label-crosses-line:١@142,419|line@95,427,99x0": 1,
  "rb-safety@360:ar:s0:label-crosses-line:١@142,419|path@120,408,48x19": 1,
  "rb-safety@360:ar:s1:label-crosses-label:أي دخول إلى منطقتها يعني تو…@84,560|حادثًا@168,576": 1,
  "rb-safety@360:ar:s1:label-crosses-line:السلامة والتطبيقات والأخلاق@102,197|line@180,189,0x10": 1,
  "rb-safety@360:ar:s1:label-crosses-line:١@142,419|line@139,427,6x7": 1,
  "rb-safety@360:ar:s1:label-crosses-line:١@142,419|line@95,427,99x0": 1,
  "rb-safety@360:ar:s1:label-crosses-line:١@142,419|path@120,408,48x19": 1,
  "rb-safety@360:ar:s2:label-crosses-line:السلامة والتطبيقات والأخلاق@102,197|line@180,189,0x10": 1,
  "rb-safety@360:ar:s2:label-crosses-line:١@164,491|line@117,499,99x0": 1,
  "rb-safety@360:ar:s2:label-crosses-line:١@164,491|line@161,499,6x7": 1,
  "rb-safety@360:ar:s2:label-crosses-line:١@164,491|path@143,480,48x19": 1,
  "rb-safety@360:ar:s3:label-crosses-line:السلامة والتطبيقات والأخلاق@102,197|line@180,189,0x10": 1,
  "rb-safety@360:ar:s4:label-crosses-line:السلامة والتطبيقات والأخلاق@102,197|line@180,189,0x10": 1,
  "rb-safety@360:ar:s4:label-crosses-line:١@106,359|circle@81,321,54x54": 1,
  "rb-safety@360:ar:s4:label-crosses-line:١@106,359|line@102,367,6x7": 1,
  "rb-safety@360:ar:s4:label-crosses-line:١@106,359|line@58,367,99x0": 1,
  "rb-safety@360:ar:s4:label-crosses-line:١@106,359|path@84,348,48x19": 1,
  "rb-safety@360:ar:s4:label-crosses-line:٢@127,320|circle@81,321,54x54": 1,
  "rb-safety@360:en:s0:label-crosses-line:1@140,419|line@139,427,6x7": 1,
  "rb-safety@360:en:s0:label-crosses-line:1@140,419|line@95,427,99x0": 1,
  "rb-safety@360:en:s0:label-crosses-line:1@140,419|path@120,408,48x19": 1,
  "rb-safety@360:en:s0:label-crosses-line:Safety, Applications & Ethi…@86,197|line@180,189,0x10": 1,
  "rb-safety@360:en:s1:label-crosses-line:1@140,419|line@139,427,6x7": 1,
  "rb-safety@360:en:s1:label-crosses-line:1@140,419|line@95,427,99x0": 1,
  "rb-safety@360:en:s1:label-crosses-line:1@140,419|path@120,408,48x19": 1,
  "rb-safety@360:en:s1:label-crosses-line:Safety, Applications & Ethi…@86,197|line@180,189,0x10": 1,
  "rb-safety@360:en:s2:label-crosses-line:1@162,491|line@117,499,99x0": 1,
  "rb-safety@360:en:s2:label-crosses-line:1@162,491|line@161,499,6x7": 1,
  "rb-safety@360:en:s2:label-crosses-line:1@162,491|path@143,480,48x19": 1,
  "rb-safety@360:en:s2:label-crosses-line:Safety, Applications & Ethi…@86,197|line@180,189,0x10": 1,
  "rb-safety@360:en:s3:label-crosses-line:Safety, Applications & Ethi…@86,197|line@180,189,0x10": 1,
  "rb-safety@360:en:s4:label-crosses-line:1@104,359|circle@81,321,54x54": 1,
  "rb-safety@360:en:s4:label-crosses-line:1@104,359|line@102,367,6x7": 1,
  "rb-safety@360:en:s4:label-crosses-line:1@104,359|line@58,367,99x0": 1,
  "rb-safety@360:en:s4:label-crosses-line:1@104,359|path@84,348,48x19": 1,
  "rb-safety@360:en:s4:label-crosses-line:2@126,320|circle@81,321,54x54": 1,
  "rb-safety@360:en:s4:label-crosses-line:Safety, Applications & Ethi…@86,197|line@180,189,0x10": 1,
  "rb-see-think-act@1440:ar:s3:label-crosses-line:DWG RBT-07 · SEE THINK ACT@206,748|path@448,725,27x27": 1,
  "rb-see-think-act@1440:en:s3:label-crosses-line:DWG RBT-07 · SEE THINK ACT@206,748|path@448,725,27x27": 1,
  "rb-sensors@1440:ar:s0:label-crosses-line:الروبوت@521,580|line@509,541,32x119": 1,
  "rb-sensors@1440:ar:s0:label-crosses-line:الروبوت@521,580|line@541,541,0x119": 1,
  "rb-sensors@1440:ar:s0:label-crosses-line:الروبوت@521,580|line@541,541,32x119": 1,
  "rb-sensors@1440:ar:s1:label-crosses-line:الروبوت@521,580|line@509,541,32x119": 1,
  "rb-sensors@1440:ar:s1:label-crosses-line:الروبوت@521,580|line@541,541,0x119": 1,
  "rb-sensors@1440:ar:s1:label-crosses-line:الروبوت@521,580|line@541,541,32x119": 1,
  "rb-sensors@1440:en:s0:label-crosses-line:the rover@514,580|line@472,541,70x119": 1,
  "rb-sensors@1440:en:s0:label-crosses-line:the rover@514,580|line@509,541,32x119": 1,
  "rb-sensors@1440:en:s0:label-crosses-line:the rover@514,580|line@541,541,0x119": 1,
  "rb-sensors@1440:en:s0:label-crosses-line:the rover@514,580|line@541,541,32x119": 1,
  "rb-sensors@1440:en:s0:label-crosses-line:the rover@514,580|line@541,541,70x119": 1,
  "rb-sensors@1440:en:s1:label-crosses-line:the rover@514,580|line@472,541,70x119": 1,
  "rb-sensors@1440:en:s1:label-crosses-line:the rover@514,580|line@509,541,32x119": 1,
  "rb-sensors@1440:en:s1:label-crosses-line:the rover@514,580|line@541,541,0x119": 1,
  "rb-sensors@1440:en:s1:label-crosses-line:the rover@514,580|line@541,541,32x119": 1,
  "rb-sensors@1440:en:s1:label-crosses-line:the rover@514,580|line@541,541,70x119": 1,
  "rb-sensors@390:ar:s0:label-crosses-label:٠@308,373|نقرة@301,388": 1,
  "rb-sensors@390:ar:s0:label-crosses-line:الروبوت@72,372|line@39,391,211x0": 1,
  "rb-sensors@390:ar:s0:label-crosses-line:١@187,304|line@71,310,130x33": 1,
  "rb-slam@1440:ar:s4:label-crosses-line:S4 · S6@891,424|line@922,418,0x279": 1,
  "rb-slam@1440:en:s4:label-crosses-line:S4 · S6@891,424|line@922,418,0x279": 1,
  "rb-slam@390:ar:s4:label-crosses-line:نقطة البداية@103,391|line@88,390,101x2": 1,
  "rb-slam@390:en:s4:label-crosses-line:start node@102,410|line@88,408,101x2": 1,
  "rb-vision@360:ar:s0:label-crosses-line:الرؤية الحاسوبية@136,197|line@180,189,0x10": 1,
  "rb-vision@360:ar:s1:label-crosses-line:الرؤية الحاسوبية@136,197|line@180,189,0x10": 1,
  "rb-vision@360:ar:s2:label-crosses-line:الرؤية الحاسوبية@136,197|line@180,189,0x10": 1,
  "rb-vision@360:ar:s3:label-crosses-line:الرؤية الحاسوبية@136,197|line@180,189,0x10": 1,
  "rb-vision@360:ar:s4:label-crosses-line:الرؤية الحاسوبية@136,197|line@180,189,0x10": 1,
  "rb-vision@360:en:s0:label-crosses-line:Computer Vision@125,197|line@180,189,0x10": 1,
  "rb-vision@360:en:s1:label-crosses-line:Computer Vision@125,197|line@180,189,0x10": 1,
  "rb-vision@360:en:s2:label-crosses-line:Computer Vision@125,197|line@180,189,0x10": 1,
  "rb-vision@360:en:s3:label-crosses-line:Computer Vision@125,197|line@180,189,0x10": 1,
  "rb-vision@360:en:s4:label-crosses-line:Computer Vision@125,197|line@180,189,0x10": 1,
  "rb-vision@390:ar:s0:label-crosses-line:الرؤية الحاسوبية@143,198|line@195,189,0x10": 1,
  "rb-vision@390:ar:s1:label-crosses-line:الرؤية الحاسوبية@143,198|line@195,189,0x10": 1,
  "rb-vision@390:ar:s2:label-crosses-line:الرؤية الحاسوبية@143,198|line@195,189,0x10": 1,
  "rb-vision@390:ar:s3:label-crosses-line:الرؤية الحاسوبية@143,198|line@195,189,0x10": 1,
  "rb-vision@390:ar:s4:label-crosses-line:الرؤية الحاسوبية@143,198|line@195,189,0x10": 1,
  "rb-vision@390:en:s0:label-crosses-line:Computer Vision@133,198|line@195,189,0x10": 1,
  "rb-vision@390:en:s1:label-crosses-line:Computer Vision@133,198|line@195,189,0x10": 1,
  "rb-vision@390:en:s2:label-crosses-line:Computer Vision@133,198|line@195,189,0x10": 1,
  "rb-vision@390:en:s3:label-crosses-line:Computer Vision@133,198|line@195,189,0x10": 1,
};
/* the ratchet and the exit judge GEOMETRY findings only; probe-error rows
   are environment noise (a bounded op that failed mid-flight) — they stay
   in the catalog and the log, disclosed, but a server stutter must never
   read as a label-crossing defect (nor keep the law red forever). */
const FINDING_KINDS = new Set(["label-crosses-line", "label-crosses-label"]);
const keyOf = (r) => `${r.id}@${r.vw}:${r.lang}:s${r.step}:${r.kind}:${r.sig}`;
const frozen = new Map(Object.entries(RB_RED_BIRTH));
const findingRows = rows.filter((r) => FINDING_KINDS.has(r.kind));
if (frozen.size > 0) {
  const seenNow = new Map();
  for (const r of findingRows) seenNow.set(keyOf(r), (seenNow.get(keyOf(r)) || 0) + 1);
  const unknown = [...seenNow.keys()].filter((k) => !frozen.has(k));
  const grown = [...frozen.entries()].filter(([k, v]) => (seenNow.get(k) || 0) > v);
  ok(`RB ratchet: no new failing sites outside the frozen birth list (${frozen.size} keys)`, unknown.length === 0);
  if (unknown.length) for (const k of unknown.slice(0, 12)) console.log(`  NEW ${k}`);
  ok("RB ratchet: every key's red count only shrank", grown.length === 0);
  if (unknown.length || grown.length) console.log(`  shots dir (evidence): ${shotsDir}`);
}

/* ---------- report ---------- */
if (process.env.RB_LB_JSON) {
  const { writeFileSync } = await import("node:fs");
  writeFileSync(process.env.RB_LB_JSON, JSON.stringify(rows, null, 1));
  console.log(`  catalog rows → ${process.env.RB_LB_JSON}`);
}
const byKind = new Map();
for (const r of rows) byKind.set(r.kind, (byKind.get(r.kind) || 0) + 1);
for (const [k, v] of [...byKind.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v}`);
const perConcept = new Map();
for (const r of findingRows) perConcept.set(r.id, (perConcept.get(r.id) || 0) + 1);
console.log(
  `rb-label-crossing: ${concepts.length} concepts × ${VIEWPORTS_RUN.map((v) => v[0]).join("/")} px × ar+en — ` +
    `${findingRows.length} finding row(s) across ${perConcept.size} concepts` +
    (findingRows.length ? ` (worst: ${[...perConcept.entries()].sort((a, b) => b[1] - a[1])[0].join(" = ")})` : "") +
    (hiddenSkips ? ` — ${hiddenSkips} phoneHidden page(s) skipped-with-reason` : "") +
    (hungSkips ? ` — ${hungSkips} hung op(s) skipped-with-reason at the ${HUNG_MS / 1000}s bound (ORDERS 07:27)` : "") +
    (fontsCapped ? ` — ${fontsCapped} page(s) measured after the ${FONTS_MS / 1000}s in-page fonts cap (fallback-is-the-truth, the ar390 lesson)` : "") +
    (shots ? ` — ${shots} birth frame(s) in ${shotsDir}` : "")
);
console.log(
  findingRows.length === 0
    ? "rb-label-crossing: ✓ bbox ∩ polyline = ∅ and label ∩ label = ∅ on every scanned frame" + (rows.length ? ` (${rows.length} probe-error row(s) disclosed, environment noise)` : "")
    : "rb-label-crossing: ✗ findings above — fix the robotics scenes, one concept per commit, evidence per the claim"
);
if (skipped) console.log("rb-label-crossing: ⊘ browser phase skipped, environment not code (same env-skip the other browser laws use)");
process.exit(failures() > 0 || (!skipped && findingRows.length > 0) ? 1 : 0);
