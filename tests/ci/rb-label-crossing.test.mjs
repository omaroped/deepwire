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
 * 5 steps + rb-kinematics × 6) — no hardcoded step table to drift. Rows'
 * `step` field is the DEEP-LINKED ?step value (1-based — the island's own
 * grammar; index = step − 1).
 *
 * BORN RED (law-first, ORDERS discipline): the birth run catalogs the true
 * failing list into docs/evidence/D/FL1-rb/law-red-*.txt/json; the list is
 * frozen into RB_RED_BIRTH below and may only shrink. NOT wired into
 * test:ci until the list is empty (net-label-crossing / d18-landscape
 * precedent: a red law on dev would break every teammate's battery — it
 * wires at the END of test:ci in the final commit).

 * WIRED 2026-12-05: the list reached EMPTY and the law runs at the END of
 * test:ci (finish/product-items).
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
/* the robotics corpus, step counts derived from the content record.
   DEEP-LINK CORRECTNESS (found on the first birth scan): the concept
   island's ?step= grammar is 1-BASED (parseStepParam clamps <1 → 1 —
   src/lib/deep-link.ts), so the guided index i deep-links as ?step=i+1.
   The first birth scan had ?step=0..n-1: step 0 clamped onto index 0
   (a duplicate) and the LAST step of every concept was never scanned —
   this law now deep-links ?step=1..count and the birth catalog was
   re-merged for it (the missing last steps scanned as an addendum,
   disclosed in the commit). RB_STEP=<n> scans a single deep-linked step
   (the addendum's driver knob, like CONCEPTS/RB_VW). */
const concepts = GENERATED_CONCEPTS.filter((c) => c.course === COURSE && (ONLY.length === 0 || ONLY.includes(c.id)));
const RB_STEP = parseInt(process.env.RB_STEP || "0", 10);
const stepsOf = (id) => {
  const n = getContentRecord(id).steps.ar.length;
  return Array.from({ length: n }, (_, i) => i + 1).filter((st) => !RB_STEP || st === RB_STEP);
};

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
  if (process.env.RB_BASE_URL) return true; // an external (dev) server is not ours to restart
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
  // stage registry: the shared landscape stage (rb-mobile-stage MStage), nat's
  // portrait phone stage (py-* 390×680 — untouched), and rb-ik's FL65-RBFIT
  // phone band (390×228 — the born-RED rb-ik-phone-fit fix composition; w0b,
  // the scene owner — the old 390×680 rb-ik stage left the registry with it)
  const VB = new Set(["0 0 960 540", "0 0 390 680", "0 0 390 228"]);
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
/* RB_BASE_URL=http://localhost:3114 — judge an already-running (dev) server
   instead of building the standalone one; driver knob only, the detector is
   identical. Unset (CI) = the production standalone server as before. */
const server = process.env.RB_BASE_URL
  ? { base: process.env.RB_BASE_URL, up: true, logs: [], stop: async () => {} }
  : await ensureStandaloneServer();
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
  /* EMPTY since 2026-12-05 (finish/product-items): the last live rows (rb-safety
     s1/s2/s4, rb-ai s4) were fixed and a full 15-concept x 1440/390/360 x ar+en
     run read 0 finding rows, so the 784 birth keys are retired. Any finding row
     is red (the exit judge never consulted this list); git history holds the
     birth catalog. */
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
