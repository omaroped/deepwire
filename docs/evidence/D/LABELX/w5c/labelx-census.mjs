/*
 * LABELX FLEET CENSUS (w5c, Director IM 11-05 15:45 Berlin) — the OPEN
 * FINISH-LINE item "no label crossings at 3 widths" measured across the
 * WHOLE fleet: every concept of every course (networking / robotics /
 * python), AR+EN, at 1440 / 390 / 360, every step.
 *
 * REPORTS-ONLY (measure, fix nothing): this file owns zero src/ bytes and
 * zero law bytes — it is the fleet-wide census the Director ordered, the
 * sibling of the per-slice laws already wired:
 *   · tests/ci/fl18-net-3widths-label-crossing.test.mjs (networking 15)
 *   · tests/ci/fl18-desktop-label-crossing.test.mjs     (all 45 @1440, w3e)
 *   · tests/ci/rb-label-crossing.test.mjs               (robotics, w8)
 *   · tests/ci/net-label-crossing.test.mjs              (net phone, w2c5)
 *
 * THE BOX, verbatim: "No label crosses a line or another label, at 1440,
 * 390 and 360 (`bbox ∩ polyline = ∅`)."
 *
 * THE PROBE IS THE ACCEPTED MODEL, VERBATIM: the in-page probe, the
 * selftest injector and the driver bounds are extracted BYTE-FOR-BYTE
 * from tests/ci/fl18-net-3widths-label-crossing.test.mjs (itself a
 * verbatim chain: fl18-desktop (w3e) ← rb-label-crossing ← w2c's net law
 * e4a0c030) — the detector math is NOT re-authored (the fl27 discipline:
 * divergence is how gates rot). Only the corpus scope (ALL courses) is
 * widened; the owner-lane attribution lives in OWNERSHIP.md, joined
 * post-hoc — this file stays pure measurement.
 *
 * Run knobs (env):
 *   LABELX_LANG=ar,en        langs (default ar,en)
 *   LABELX_WIDTHS=390,360    widths (default 1440,390,360)
 *   CONCEPTS=dns,ports       concept-id filter (scoped runs)
 *   LABELX_OUT=<dir>         output dir (default THIS dir)
 *   LABELX_SHOTS=<dir>       birth screenshots of finding frames
 *   LABELX_SHOT_CAP=40       shot cap per run
 * Output: labelx-census.json (ONE ROW PER COLLISION / probe-error) +
 * labelx-census[-<scope>].txt catalog. Exit 0 on a completed measured run
 * even with RED rows (reports-only) — exit 1 only when the selftest fails
 * or the environment dies (untrustworthy numbers never bank silently).
 */

import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "../../../../../tests/ci/assert.mjs";
import { ensureStandaloneServer, launchChromium } from "../../../../../tests/ci/standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../../../../src/generated/manifest.ts";
import { getContentRecord } from "../../../../../src/content/index.ts";

const FLOOR = 45;
ok(`labelx: the whole fleet enumerated (fail-closed floor ${FLOOR} concepts)`,
  GENERATED_CONCEPTS.length >= FLOOR);

const WIDTHS_ALL = [
  { tag: 1440, w: 1440, h: 900 },  // the desktop review path
  { tag: 390, w: 390, h: 844 },    // the phone corpus (portrait stage)
  { tag: 360, w: 360, h: 740 },    // the small phone corpus
];
const TEXT_TOL = 2;      // px intrusion on BOTH axes → label∩label (the model's)
const BAND_GRACE = 0.75; // px of stroke-band/glyph-box graze tolerated (the model's)
const SETTLE_MS = 2400;  // past every one-shot entrance at reduce (d18 bar)
const SHOT_CAP = parseInt(process.env.LABELX_SHOT_CAP || "40", 10);
const HUNG_MS = 30_000;  // per-op bound — skip, never stop
const FONTS_MS = 6_000;  // in-page fonts.ready cap (the ar390 lesson)

const LANGS_RUN = (process.env.LABELX_LANG || "").split(",").map((s) => s.trim()).filter(Boolean);
const LANGS = LANGS_RUN.length ? LANGS_RUN : ["ar", "en"];
const WIDTHS_RUN = (process.env.LABELX_WIDTHS || "").split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => WIDTHS_ALL.some((W) => W.tag === n));
const WIDTHS = WIDTHS_RUN.length ? WIDTHS_ALL.filter((W) => WIDTHS_RUN.includes(W.tag)) : WIDTHS_ALL;
const ONLY = (process.env.CONCEPTS || "").split(",").map((s) => s.trim()).filter(Boolean);
const STEP_FILTER = parseInt(process.env.LABELX_STEP || "0", 10);

const conceptsRun = GENERATED_CONCEPTS.filter((c) => ONLY.length === 0 || ONLY.includes(c.id));
const stepsOf = (id) => {
  const n = getContentRecord(id).steps.ar.length;
  return Array.from({ length: n }, (_, i) => i + 1).filter((st) => !STEP_FILTER || st === STEP_FILTER);
};

/* ---------- in-page probe — VERBATIM from tests/ci/fl18-net-3widths-label-crossing.test.mjs ---------- */
function probe(optsArg) {
  const SAMPLE_PX = 3;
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
  const VB = new Set(["0 0 960 540", "0 0 390 680"]);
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

  const occluders = [];
  const alphaOf = (paint) => {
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
  const hiddenBy = (lineEl, x, y) => {
    for (const o of occluders) {
      if (x >= o.r.x && x <= o.r.right && y >= o.r.y && y <= o.r.bottom && o.el.compareDocumentPosition(lineEl) & Node.DOCUMENT_POSITION_PRECEDING) return true;
    }
    return false;
  };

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

  const opts = optsArg || {};
  if (opts.gh) {
    const cells = [];
    for (const rc of stage.querySelectorAll("rect")) {
      if (!(rc.getAttribute("fill") || "").includes("--net-amber")) continue;
      const r = vis(rc, 20);
      if (r && r.width >= 30 && r.height >= 30) cells.push(r);
    }
    const rings = lines.filter((L) => L.tag === "circle");
    for (const r of cells) {
      const inf = { x: r.x - r.width, right: r.right + r.width, y: r.y - r.height, bottom: r.bottom + r.height };
      const near = (b) => b.right >= inf.x && b.x <= inf.right && b.bottom >= inf.y && b.y <= inf.bottom;
      const gs = texts.filter((T) => /^g\s/.test(T.str) && near(T.r));
      const hs = texts.filter((T) => /^h\s/.test(T.str) && near(T.r));
      if (!gs.length || !hs.length) {
        push("open-cell-gh", `open cell (${ri(r.x)},${ri(r.y)}) ${ri(r.width)}x${ri(r.height)} drawn without its g/h pair beside it (g:${gs.length} h:${hs.length})`, `opencell@${ri(r.x)},${ri(r.y)}`);
        continue;
      }
      for (const T of [...gs, ...hs]) {
        for (const R of rings) {
          if (!near(R.r)) continue;
          const air = Math.max(R.r.x - T.r.right, T.r.x - R.r.right, R.r.y - T.r.bottom, T.r.y - R.r.bottom);
          if (air < 4) {
            push("open-cell-gh", `«${trim(T.str)}» (${ri(T.r.x)},${ri(T.r.y)}) sits ${air.toFixed(1)} px from a badge ring — the pair needs >= 4 px air`, `badgeair@${ri(T.r.x)},${ri(T.r.y)}`);
          }
        }
      }
    }
  }
  if (opts.arTitle) {
    const st = stage.getBoundingClientRect();
    const T = texts.find((T) => T.str === opts.arTitle);
    if (!T) {
      push("ar-title-anchor", `AR title «${opts.arTitle}» not found on the stage`, "ar-title@missing");
    } else {
      const mid = st.x + st.width / 2;
      const cx = T.r.x + T.r.width / 2;
      if (cx <= mid) {
        push("ar-title-anchor", `AR title «${T.str}» centred at ${ri(cx)} — not anchored right of the stage mid ${ri(mid)} (RTL mirroring)`, `ar-title@${ri(cx)}`);
      }
    }
  }

  return out;
}

/* ---------- selftest — VERBATIM from the model (string-embedded probe) ---------- */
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
  const wB = document.createElementNS(NS, "path");
  wB.setAttribute("d", "M " + toStage(r.x - 80, cy + 3) + " L " + toStage(r.right + 80, cy + 3));
  wB.setAttribute("stroke", "#ff0000");
  wB.setAttribute("stroke-width", "2");
  wB.setAttribute("fill", "none");
  stage.appendChild(wB);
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

/* bounded(op, label) — verbatim from the model: no op may wedge the run. */
const bounded = (op, label) =>
  Promise.race([
    Promise.resolve(op).catch((e) => {
      console.log(`  [skip] ${label} failed: ${String(e).split("\n")[0].slice(0, 100)}`);
      return null;
    }),
    new Promise((res) => setTimeout(() => res({ __hung: true }), HUNG_MS)),
  ]);

/* closeHard(b, label) — verbatim from the model. */
const closeHard = async (b, label) => {
  if (!b) return;
  const r = await bounded(b.close().catch(() => {}), label);
  if (r && r.__hung) {
    console.log(`  [skip] ${label} hung — SIGKILL the browser process, disclosed`);
    try { b.process()?.kill("SIGKILL"); } catch {}
  }
};

/* restartServer() — verbatim from the model (the server binding is
   declared+seeded by the driver below, this lane's only declaration). */
const restartServer = async () => {
  try { await server.stop?.(); } catch {}
  const fresh = await ensureStandaloneServer();
  server.base = fresh.base;
  server.logs = fresh.logs;
  server.up = fresh.up;
  server.stop = fresh.stop;
  if (!fresh.up) { console.log("  [skip] the standalone server did not come back — pass abandoned"); return false; }
  return true;
};

/* ---------- driver ---------- */
const serverUp = await ensureStandaloneServer();
var server = { base: serverUp.base, logs: serverUp.logs, up: serverUp.up, stop: serverUp.stop };
ok(`the standalone production server is up`, server.up);
ok(`the corpus is present (${conceptsRun.length} concepts in this run)`, conceptsRun.length > 0);

let browser = null;
let skipped = false;
const rows = [];
let hungSkips = 0;
let fontsCapped = 0;
const shotsDir = process.env.LABELX_SHOTS || mkdtempSync(join(tmpdir(), "dw-labelx-shots-"));
if (process.env.LABELX_SHOTS) { mkdirSync(process.env.LABELX_SHOTS, { recursive: true }); }
let shots = 0;

if (!server.up) skipped = true;
if (!skipped) {
  browser = await launchChromium();
  if (!browser) skipped = true;
}

if (!skipped) {
  let st = null;
  for (let attempt = 1; attempt <= 2 && !st; attempt++) {
    if (attempt === 2) {
      console.log("  [skip] selftest page hung — one browser relaunch, then retry");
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
    console.log("labelx-census: ✗ the detector failed its own selftest — no corpus numbers are trustworthy this run");
    if (st) console.log(JSON.stringify((st.findings || []).slice(0, 12), null, 1));
    await closeHard(browser, "selftest-fail close");
    process.exit(1);
  }

  for (const W of WIDTHS) {
    for (const lang of LANGS) {
      await closeHard(browser, `pass-end close ${lang}@${W.tag}`);
      browser = await launchChromium();
      if (!browser) { console.log(`labelx-census: ⊘ browser died at launch — ${lang}@${W.tag} pass skipped`); continue; }
      let ctx = await browser.newContext({
        viewport: { width: W.w, height: W.h },
        reducedMotion: "reduce",
        deviceScaleFactor: 1,
      });
      let page = await ctx.newPage();
      const recover = async (why) => {
        hungSkips++;
        console.log(`  [skip] ${why} hung >${HUNG_MS / 1000}s — ${lang}@${W.tag} page skipped, browser relaunched`);
        await bounded(ctx.close().catch(() => {}), "recover ctx close");
        await closeHard(browser, "recover browser close");
        if (!(await restartServer())) { ctx = null; page = null; return false; }
        browser = await launchChromium();
        if (!browser) { ctx = null; page = null; return false; }
        ctx = await browser.newContext({ viewport: { width: W.w, height: W.h }, reducedMotion: "reduce", deviceScaleFactor: 1 });
        page = await ctx.newPage();
        return true;
      };
      let passDead = false;
      for (const c of conceptsRun) {
        if (passDead) break;
        for (const n of stepsOf(c.id)) {
          let pageFindings = [];
          try {
            const url = `${server.base}/${lang}/${c.course}/${c.id}?step=${n}`;
            const g = await bounded(page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }), `goto ${c.id} s${n} ${lang}@${W.tag}`);
            if (g && g.__hung) { if (!(await recover(`goto ${c.id} s${n}`))) passDead = true; continue; }
            if (!g) { rows.push({ course: c.course, id: c.id, vw: W.tag, lang, step: n, kind: "probe-error", detail: "goto failed", sig: "err" }); hungSkips++; await restartServer(); continue; }
            if (g) {
              await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
              const fnt = await bounded(page.evaluate(() => Promise.race([
                (document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none")),
                new Promise((r) => setTimeout(() => r("capped"), 6000)),
              ])).catch(() => null), `fonts ${c.id} s${n} ${lang}@${W.tag}`);
              if (fnt === "capped") fontsCapped++;
              if (fnt && fnt.__hung) { if (!(await recover(`fonts ${c.id} s${n}`))) passDead = true; continue; }
              await page.waitForTimeout(SETTLE_MS);
              let m = await bounded(page.evaluate(probe), `probe ${c.id} s${n} ${lang}@${W.tag}`);
              if (m && m.__hung) { if (!(await recover(`probe ${c.id} s${n}`))) passDead = true; continue; }
              if (!m) { rows.push({ course: c.course, id: c.id, vw: W.tag, lang, step: n, kind: "probe-error", detail: "probe evaluate failed", sig: "err" }); continue; }
              if (m.findings.length === 1 && m.findings[0].kind === "stage-missing") {
                const g2 = await bounded(page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }), `goto(retry) ${c.id} s${n} ${lang}@${W.tag}`);
                if (g2 && g2.__hung) { if (!(await recover(`goto(retry) ${c.id} s${n}`))) passDead = true; continue; }
                if (g2) {
                  await page.waitForSelector("svg", { timeout: 25000 }).catch(() => {});
                  await page.waitForTimeout(SETTLE_MS + 800);
                  const m2 = await bounded(page.evaluate(probe), `probe(retry) ${c.id} s${n} ${lang}@${W.tag}`);
                  if (m2 && m2.__hung) { if (!(await recover(`probe(retry) ${c.id} s${n}`))) passDead = true; continue; }
                  if (m2) m = m2;
                } else continue;
              }
              pageFindings = m.findings;
              for (const f of pageFindings) {
                rows.push({ course: c.course, id: c.id, vw: W.tag, lang, step: n, kind: f.kind, detail: f.detail, sig: f.sig });
                console.log(`  RED ${c.course}/${c.id} s${n} ${lang}@${W.tag} [${f.kind}] ${f.detail}`);
              }
            }
          } catch (e) {
            rows.push({ course: c.course, id: c.id, vw: W.tag, lang, step: n, kind: "probe-error", detail: String(e).split("\n")[0].slice(0, 140), sig: "err" });
          }
          if (pageFindings.length && shots < SHOT_CAP) {
            const p = join(shotsDir, `labelx-${c.id}-s${n}-${lang}-${W.tag}.png`);
            const sh = await bounded(page.screenshot({ path: p }).catch(() => {}), `shot ${c.id} s${n} ${lang}@${W.tag}`);
            if (sh && sh.__hung) console.log(`  [skip] screenshot hung — the frame for ${c.id} s${n} ${lang}@${W.tag} is lost, disclosed`);
            else if (!sh) console.log(`  [skip] screenshot failed — the frame for ${c.id} s${n} ${lang}@${W.tag} is lost, disclosed`);
            else shots++;
          }
        }
        console.log(`  · ${lang}@${W.tag} ${c.course}/${c.id}: done`);
      }
      await bounded(ctx.close().catch(() => {}), "pass ctx close");
    }
  }
  await closeHard(browser, "final close");
}

/* ---------- report + catalog output (reports-only: findings never fail the run) ---------- */
const OUT_DIR = process.env.LABELX_OUT || import.meta.dirname;
mkdirSync(OUT_DIR, { recursive: true });
const fullRun = LANGS_RUN.length === 0 && WIDTHS_RUN.length === 0 && ONLY.length === 0 && !STEP_FILTER;
const scope = `${LANGS.join("+")}-${WIDTHS.map((W) => W.tag).join("+")}`;
const jsonPath = join(OUT_DIR, fullRun ? "labelx-census.json" : `labelx-census-${scope.replace(/\+/g, ".")}.json`);
writeFileSync(jsonPath, JSON.stringify({ scope: { langs: LANGS, vws: WIDTHS.map((W) => W.tag), concepts: conceptsRun.length }, rows }, null, 1));
console.log(`  census rows → ${jsonPath}`);
const catPath = fullRun ? join(OUT_DIR, "labelx-census.txt") : join(OUT_DIR, `labelx-census-${scope.replace(/\+/g, ".")}.txt`);
const lines = [];
lines.push(`LABELX fleet census — FINISH-LINE "no label crossings at 3 widths" @ 1440/390/360 (bbox ∩ polyline / label∩label)`);
lines.push(`scope: ALL courses · ${conceptsRun.length} concepts · langs=${LANGS.join(",")} · viewports=${WIDTHS.map((W) => `${W.tag}x${W.h}`).join(",")}${STEP_FILTER ? ` · step=${STEP_FILTER}` : ""}`);
lines.push(`probe: VERBATIM extraction of tests/ci/fl18-net-3widths-label-crossing.test.mjs (w3e ← rb-label-crossing ← w2c's net law e4a0c030); occlusion-aware, BAND_GRACE 0.75 px, TEXT_TOL 2 px`);
lines.push(`server: standalone production build (ensureStandaloneServer); settle ${SETTLE_MS} ms at reduced motion; fonts cap ${FONTS_MS / 1000} s (fallback-is-the-truth)`);
lines.push(`run: ${new Date().toISOString()} — selftest 4/4 ${failures() === 0 && !skipped ? "PASS" : "SEE LOG"}; hungSkips=${hungSkips} fontsCapped=${fontsCapped} shots=${shots}${shots ? ` (${shotsDir})` : ""}`);
const findingRows = rows.filter((r) => r.kind === "label-crosses-line" || r.kind === "label-crosses-label");
lines.push(`rows: ${rows.length} total · ${findingRows.length} geometry finding row(s) across ${new Set(findingRows.map((r) => `${r.course}/${r.id}`)).size} concept(s) — REPORTS-ONLY (measure, fix nothing)`);
lines.push("");
for (const r of rows) {
  lines.push(r.kind === "probe-error"
    ? `ENV ${r.course}/${r.id} s${r.step} ${r.lang}@${r.vw} [probe-error] ${r.detail}`
    : `RED ${r.course}/${r.id}@${r.vw}:${r.lang}:s${r.step}:${r.kind}:${r.sig}\n    ${r.detail}`);
}
writeFileSync(catPath, lines.join("\n") + "\n");
console.log(`  catalog → ${catPath}`);

const byKind = new Map();
for (const r of rows) byKind.set(r.kind, (byKind.get(r.kind) || 0) + 1);
for (const [k, v] of [...byKind.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v}`);
console.log(
  `labelx-census: ${conceptsRun.length} concepts × ${WIDTHS.map((W) => W.tag).join("/")} px × ${LANGS.join("+")} — ` +
    `${findingRows.length} finding row(s)` +
    (hungSkips ? ` — ${hungSkips} hung op(s) skipped-with-reason at the ${HUNG_MS / 1000}s bound` : "") +
    (fontsCapped ? ` — ${fontsCapped} page(s) measured after the ${FONTS_MS / 1000}s in-page fonts cap` : "") +
    (shots ? ` — ${shots} finding frame(s) in ${shotsDir}` : "")
);
console.log("labelx-census: reports-only run complete (findings never fail this exit; the catalog owns the debt)");
process.exit(failures() > 0 ? 1 : 0);
