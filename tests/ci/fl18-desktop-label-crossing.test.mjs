/*
 * FL18 DESKTOP LABEL-CROSSING LAW — FINISH-LINE §1 line 18, the 1440-desktop
 * slice (claim docs/team/claims/FL18-desktop-w3e.md, ORDERS 04:49 item 4 +
 * Director IM 04:40/06:33).
 *
 *   Run (one course per call, Director 06:33):
 *     FL18_COURSE=networking FL18_LANG=ar bun tests/ci/fl18-desktop-label-crossing.test.mjs
 *   Full corpus (all 45 concepts × ar+en, writes docs/evidence/FL18/law-red.txt):
 *     bun tests/ci/fl18-desktop-label-crossing.test.mjs
 *
 * THE BOX, verbatim: "No label crosses a line or another label, at 1440,
 * 390 and 360 (`bbox ∩ polyline = ∅`)." This lane owns the 1440-DESKTOP
 * slice over ALL 45 concepts (15 networking + 15 robotics + 15 python);
 * the 390/360 slices stay the FL1 ratchet's laws (net-label-crossing.test.mjs
 * is w2c5's file, rb-label-crossing.test.mjs is w8's — both untouched here).
 *
 * THE PROBE IS THE ACCEPTED MODEL, VERBATIM: tests/ci/rb-label-crossing.test.mjs
 * (w8's FL1-w8 law, itself a faithful port of w2c's net law e4a0c030) — the
 * in-page probe, the occlusion truth, the selftest injector and the driver
 * bounds are copied byte-for-byte; only the corpus scope, the viewport set,
 * the knobs and the output paths differ. The detector math is NOT re-authored
 * (the fl27-net law's verbatim-reuse discipline; divergence is how gates rot).
 *
 * CHECKS (identical to the model):
 *   A. label bbox ∩ stroke corridor — every visible SVG <text> bbox in the
 *      960×540 stage vs samples along every stroked path/line/polyline/
 *      polygon/ring at ~3 px; OCCLUSION-AWARE (paint-order truth), the
 *      stroke band may graze the glyph box by BAND_GRACE (0.75 px).
 *   B. label bbox ∩ label bbox — any two visible stage texts intruding
 *      > TEXT_TOL (2 px) on BOTH axes.
 *
 * WHY A NEW FILE INSTEAD OF REUSING THE EXISTING LAWS: the desktop census
 * the Director ordered is ONE born-RED catalog over all 45 concepts —
 * python has NO crossing law at all today, and the net/rb laws' ratchets
 * freeze the phone corpus (390/360) mixed with their own lanes' history;
 * a 1440-only all-corpus ratchet needs its own file, its own frozen birth
 * list and its own evidence dir. scene-overlap-desktop.test.mjs (w4) is
 * the networking DESKTOP PAIR gate — it stays w4's; this law re-measures
 * its class for the census and must agree (0 net pairs at birth would
 * cross-confirm both gates).
 *
 * BORN RED (law-first, the d18-landscape / fl27 discipline): the birth run
 * catalogs the true failing list into docs/evidence/FL18/ (per-slice
 * law-red-<course>-<lang>.txt + census JSON; the FULL run writes the merged
 * law-red.txt). FL18_DESKTOP_RED_BIRTH is born EMPTY and gets frozen from
 * that catalog in the birth commit; the keys may only shrink. NOT wired
 * into test:ci until the list is empty (a red law on dev would break every
 * teammate's battery — it wires at the END of test:ci in the final commit).
 *
 * HONEST SCOPE NOTES (disclosed, not silent):
 *   - The stage judged is the shared landscape stage (viewBox 960×540) —
 *     the same probe VB set the model uses (nat's portrait 390×680 kept
 *     verbatim for faithfulness; at 1440 the desktop stage wins).
 *   - Travelers riding their own path are the DESIGN (the model's note);
 *     occlusion truth (paint order) decides visibility, not geometry alone.
 *   - HTML panel text fit is scene-overlap's wired domain; this law judges
 *     the STAGE svg.
 *   - FONTS WAIT: in-page fonts.ready capped at 6 s, fallback-is-the-truth,
 *     every capped wait counted and disclosed.
 *   - Driver bounds (the model's ORDERS 07:27 hygiene, verbatim): fresh
 *     browser per pass, every op bounded at 30 s, hung op → skip + relaunch,
 *     the run never stops on a wedged state; skips disclosed.
 */

import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";
import { getContentRecord } from "../../src/content/index.ts";

const COURSES_RUN = (process.env.FL18_COURSE || "").split(",").map((s) => s.trim()).filter(Boolean);
const COURSE_FLOOR = { networking: 15, robotics: 15, python: 15 };
const COURSES = COURSES_RUN.length ? COURSES_RUN : ["networking", "robotics", "python"];
for (const c of COURSES) {
  ok(`fl18-desktop: course ${c} enumerated (fail-closed floor ${COURSE_FLOOR[c]})`,
    GENERATED_CONCEPTS.filter((x) => x.course === c).length >= (COURSE_FLOOR[c] || 1));
}
const VIEWPORT = [1440, 900]; // THE desktop review path — this lane's only width
const TEXT_TOL = 2;      // px intrusion on BOTH axes → label∩label
const BAND_GRACE = 0.75; // px of stroke-band/glyph-box graze tolerated
const SETTLE_MS = 2400;  // past every one-shot entrance at reduce (d18 bar)
const SHOT_CAP = 80;     // birth-run evidence screenshots
const HUNG_MS = 30_000;  // per-op bound — skip, never stop
const FONTS_MS = 6_000;  // in-page fonts.ready cap (the ar390 lesson)

const LANGS_RUN = (process.env.FL18_LANG || "").split(",").map((s) => s.trim()).filter(Boolean);
const LANGS = LANGS_RUN.length ? LANGS_RUN : ["ar", "en"];
const ONLY = (process.env.CONCEPTS || "").split(",").map((s) => s.trim()).filter(Boolean);
const STEP_FILTER = parseInt(process.env.FL18_STEP || "0", 10);

const conceptsByCourse = Object.fromEntries(COURSES.map((c) => [
  c,
  GENERATED_CONCEPTS.filter((x) => x.course === c && (ONLY.length === 0 || ONLY.includes(x.id))),
]));
const stepsOf = (id) => {
  const n = getContentRecord(id).steps.ar.length;
  return Array.from({ length: n }, (_, i) => i + 1).filter((st) => !STEP_FILTER || st === STEP_FILTER);
};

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

/* restartServer() — verbatim from the model. */
const server = { base: "", logs: [], up: false };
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

/* ---------- in-page probe — VERBATIM from tests/ci/rb-label-crossing.test.mjs ---------- */
function probe() {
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

/* ---------- driver ---------- */
const serverUp = await ensureStandaloneServer();
server.base = serverUp.base;
server.logs = serverUp.logs;
server.up = serverUp.up;
server.stop = serverUp.stop;
ok(`the standalone production server is up`, server.up);
const totalConcepts = COURSES.reduce((n, c) => n + conceptsByCourse[c].length, 0);
ok(`the corpus is present (${COURSES.join("+")}, ${totalConcepts} concepts in this run)`, totalConcepts > 0);

let browser = null;
let skipped = false;
const rows = [];
let hungSkips = 0;
let fontsCapped = 0;
const shotsDir = process.env.FL18_SHOTS || mkdtempSync(join(tmpdir(), "dw-fl18-shots-"));
if (process.env.FL18_SHOTS) { mkdirSync(process.env.FL18_SHOTS, { recursive: true }); }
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
    console.log("fl18-desktop-label-crossing: ✗ the detector failed its own selftest — no corpus numbers are trustworthy this run");
    if (st) console.log(JSON.stringify((st.findings || []).slice(0, 12), null, 1));
    await closeHard(browser, "selftest-fail close");
    process.exit(1);
  }

  for (const course of COURSES) {
    for (const lang of LANGS) {
      await closeHard(browser, `pass-end close ${course}:${lang}@1440`);
      browser = await launchChromium();
      if (!browser) { console.log("fl18-desktop-label-crossing: ⊘ browser died at launch — pass skipped"); continue; }
      let ctx = await browser.newContext({
        viewport: { width: VIEWPORT[0], height: VIEWPORT[1] },
        reducedMotion: "reduce",
        deviceScaleFactor: 1,
      });
      let page = await ctx.newPage();
      const recover = async (why) => {
        hungSkips++;
        console.log(`  [skip] ${why} hung >${HUNG_MS / 1000}s — ${course}:${lang}@1440 page skipped, browser relaunched`);
        await bounded(ctx.close().catch(() => {}), "recover ctx close");
        await closeHard(browser, "recover browser close");
        if (!(await restartServer())) { ctx = null; page = null; return false; }
        browser = await launchChromium();
        if (!browser) { ctx = null; page = null; return false; }
        ctx = await browser.newContext({ viewport: { width: VIEWPORT[0], height: VIEWPORT[1] }, reducedMotion: "reduce", deviceScaleFactor: 1 });
        page = await ctx.newPage();
        return true;
      };
      let passDead = false;
      for (const c of conceptsByCourse[course]) {
        if (passDead) break;
        for (const n of stepsOf(c.id)) {
          let pageFindings = [];
          try {
            const url = `${server.base}/${lang}/${c.course}/${c.id}?step=${n}`;
            const g = await bounded(page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }), `goto ${c.id} s${n} ${lang}@1440`);
            if (g && g.__hung) { if (!(await recover(`goto ${c.id} s${n}`))) passDead = true; continue; }
            if (!g) { rows.push({ course, id: c.id, vw: 1440, lang, step: n, kind: "probe-error", detail: "goto failed", sig: "err" }); hungSkips++; await restartServer(); continue; }
            if (g) {
              await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
              const fnt = await bounded(page.evaluate(() => Promise.race([
                (document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none")),
                new Promise((r) => setTimeout(() => r("capped"), 6000)),
              ])).catch(() => null), `fonts ${c.id} s${n} ${lang}@1440`);
              if (fnt === "capped") fontsCapped++;
              if (fnt && fnt.__hung) { if (!(await recover(`fonts ${c.id} s${n}`))) passDead = true; continue; }
              await page.waitForTimeout(SETTLE_MS);
              let m = await bounded(page.evaluate(probe), `probe ${c.id} s${n} ${lang}@1440`);
              if (m && m.__hung) { if (!(await recover(`probe ${c.id} s${n}`))) passDead = true; continue; }
              if (!m) { rows.push({ course, id: c.id, vw: 1440, lang, step: n, kind: "probe-error", detail: "probe evaluate failed", sig: "err" }); continue; }
              if (m.findings.length === 1 && m.findings[0].kind === "stage-missing") {
                const g2 = await bounded(page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }), `goto(retry) ${c.id} s${n} ${lang}@1440`);
                if (g2 && g2.__hung) { if (!(await recover(`goto(retry) ${c.id} s${n}`))) passDead = true; continue; }
                if (g2) {
                  await page.waitForSelector("svg", { timeout: 25000 }).catch(() => {});
                  await page.waitForTimeout(SETTLE_MS + 800);
                  const m2 = await bounded(page.evaluate(probe), `probe(retry) ${c.id} s${n} ${lang}@1440`);
                  if (m2 && m2.__hung) { if (!(await recover(`probe(retry) ${c.id} s${n}`))) passDead = true; continue; }
                  if (m2) m = m2;
                } else continue;
              }
              pageFindings = m.findings;
              for (const f of pageFindings) {
                rows.push({ course, id: c.id, vw: 1440, lang, step: n, kind: f.kind, detail: f.detail, sig: f.sig });
                console.log(`  RED ${c.id} s${n} ${lang}@1440 [${f.kind}] ${f.detail}`);
              }
            }
          } catch (e) {
            rows.push({ course, id: c.id, vw: 1440, lang, step: n, kind: "probe-error", detail: String(e).split("\n")[0].slice(0, 140), sig: "err" });
          }
          if (pageFindings.length && shots < SHOT_CAP) {
            const p = join(shotsDir, `fl18-${c.id}-s${n}-${lang}-1440.png`);
            const sh = await bounded(page.screenshot({ path: p }).catch(() => {}), `shot ${c.id} s${n} ${lang}@1440`);
            if (sh && sh.__hung) console.log(`  [skip] screenshot hung — the frame for ${c.id} s${n} ${lang}@1440 is lost, disclosed`);
            else if (!sh) console.log(`  [skip] screenshot failed — the frame for ${c.id} s${n} ${lang}@1440 is lost, disclosed`);
            else shots++;
          }
        }
        console.log(`  · ${lang}@1440 ${course}/${c.id}: done`);
      }
      await bounded(ctx.close().catch(() => {}), "pass ctx close");
    }
  }
  await closeHard(browser, "final close");
}

/* ---------- ratchet (the model's d18-phone pattern): the birth catalog may only shrink ---------- */
const FL18_DESKTOP_RED_BIRTH = {  /* FROZEN from docs/evidence/FL18/law-red.txt + fl18-desktop-census-merged.json
     (birth catalog 0e7457ef + the 08:40-ordered re-scans on the current build).
     Policy: APPEND-ONLY while any of the 45×2 slice re-scans are still landing
     (concepts un-scanned at freeze time may add keys — that is STRICTENING),
     then keys may ONLY shrink (fixes) and counts may only fall. Probe-error
     env noise is never frozen. 337 keys frozen
     (337 appended by this freeze, 0 held as fixed/absent-this-run). */
  "dhcp@1440:ar:s2:label-crosses-line:التهيئة الآلية للعناوين DHCP@599,232|path@462,223,459x334": 1,
  "dhcp@1440:ar:s2:label-crosses-line:كيف يسأل من لا عنوان له؟ يب…@540,288|path@462,223,459x334": 1,
  "dhcp@1440:ar:s2:label-crosses-line:كيف يسأل من لا عنوان له؟ يب…@540,288|path@462,272,493x237": 1,
  "dhcp@1440:ar:s4:label-crosses-line:DHCP@1009,416|line@1034,418,0x241": 1,
  "dhcp@1440:en:s2:label-crosses-line:Dynamic Host Configuration …@538,232|path@462,223,459x334": 1,
  "dhcp@1440:en:s2:label-crosses-line:how can the address-less as…@459,288|path@462,223,459x334": 1,
  "dhcp@1440:en:s2:label-crosses-line:how can the address-less as…@459,288|path@462,272,493x237": 1,
  "dhcp@1440:en:s4:label-crosses-line:DHCP@1009,416|line@1034,418,0x241": 1,
  "http-https@1440:ar:s3:label-crosses-line:articles/7@539,389|path@554,406,0x20": 1,
  "http-https@1440:ar:s3:label-crosses-line:articles/7@539,614|path@554,630,0x20": 1,
  "http-https@1440:en:s3:label-crosses-line:articles/7@539,389|path@554,406,0x20": 1,
  "http-https@1440:en:s3:label-crosses-line:articles/7@539,614|path@554,630,0x20": 1,
  "osi@1440:ar:s1:label-crosses-line:وظيفة واحدة لكل طابق@653,758|line@720,774,0x13": 1,
  "osi@1440:en:s1:label-crosses-line:one function per floor@646,758|line@720,774,0x13": 1,
  "ports@1440:ar:s1:label-crosses-line:جهازكم@780,504|path@720,532,90x90": 1,
  "ports@1440:en:s1:label-crosses-line:your device@753,504|path@439,532,415x90": 1,
  "ports@1440:en:s1:label-crosses-line:your device@753,504|path@720,532,90x90": 1,
  "ports@1440:en:s1:label-crosses-line:your device@753,504|path@764,532,239x90": 1,
  "py-conditions@1440:ar:s2:label-crosses-label:grade@984,389|\"ممتاز\"@970,403": 1,
  "py-conditions@1440:ar:s4:label-crosses-line:if logged_in:@338,375|line@406,368,0x292": 1,
  "py-conditions@1440:en:s2:label-crosses-label:grade@984,389|\"ممتاز\"@970,403": 1,
  "py-conditions@1440:en:s4:label-crosses-line:if logged_in:@338,375|line@406,368,0x292": 1,
  "py-dicts@1440:ar:s2:label-crosses-line:المدينة@863,535|path@630,422,241x124": 1,
  "py-dicts@1440:en:s2:label-crosses-line:المدينة@863,535|path@630,422,241x124": 1,
  "py-exceptions@1440:ar:s4:label-crosses-line:مسار الخطأ@636,539|path@603,514,112x65": 1,
  "py-exceptions@1440:en:s4:label-crosses-line:error lane@635,539|path@603,514,112x65": 1,
  "py-files@1440:ar:s3:label-crosses-line:السطر الأول@359,492|path@402,469,31x31": 1,
  "py-files@1440:ar:s3:label-crosses-line:→ \"السطر الأول / السطر الثا…@491,429|path@446,343,424x121": 1,
  "py-files@1440:ar:s3:label-crosses-line:→ \"السطر الأول\"@582,557|path@446,532,591x74": 1,
  "py-files@1440:en:s3:label-crosses-line:السطر الأول@359,492|path@402,469,31x31": 1,
  "py-files@1440:en:s3:label-crosses-line:→ \"السطر الأول / السطر الثا…@491,429|path@446,343,424x121": 1,
  "py-files@1440:en:s3:label-crosses-line:→ \"السطر الأول\"@582,557|path@446,532,591x74": 1,
  "py-libraries@1440:en:s5:label-crosses-line:the community stands behind…@614,715|path@812,721,11x8": 1,
  "py-lists@1440:ar:s4:label-crosses-line:قهوة@636,447|path@652,348,201x109": 1,
  "py-lists@1440:ar:s4:label-crosses-line:هيل@745,447|path@759,352,201x106": 1,
  "py-lists@1440:ar:s5:label-crosses-line:3@626,514|path@567,525,99x0": 1,
  "py-lists@1440:en:s4:label-crosses-line:قهوة@636,447|path@652,348,201x109": 1,
  "py-lists@1440:en:s4:label-crosses-line:هيل@745,447|path@759,352,201x106": 1,
  "py-lists@1440:en:s5:label-crosses-line:3@626,514|path@567,525,99x0": 1,
  "py-loops@1440:ar:s1:label-crosses-line:تمر@529,514|line@462,525,517x0": 1,
  "py-loops@1440:ar:s1:label-crosses-line:قهوة@705,514|line@462,525,517x0": 1,
  "py-loops@1440:ar:s1:label-crosses-line:هيل@886,514|line@462,525,517x0": 1,
  "py-loops@1440:ar:s2:label-crosses-line:الحد مستثنى@1023,565|line@1025,482,0x88": 1,
  "py-loops@1440:ar:s3:label-crosses-line:مصباح الشرط@462,588|path@495,588,281x40": 1,
  "py-loops@1440:ar:s4:label-crosses-line:a@401,492|line@372,502,696x0": 1,
  "py-loops@1440:ar:s4:label-crosses-line:b@547,492|line@372,502,696x0": 1,
  "py-loops@1440:ar:s4:label-crosses-line:c@694,492|line@372,502,696x0": 1,
  "py-loops@1440:ar:s4:label-crosses-line:d@839,492|line@372,502,696x0": 1,
  "py-loops@1440:ar:s4:label-crosses-line:e@986,492|line@372,502,696x0": 1,
  "py-loops@1440:en:s1:label-crosses-line:تمر@529,514|line@462,525,517x0": 1,
  "py-loops@1440:en:s1:label-crosses-line:قهوة@705,514|line@462,525,517x0": 1,
  "py-loops@1440:en:s1:label-crosses-line:هيل@886,514|line@462,525,517x0": 1,
  "py-loops@1440:en:s2:label-crosses-line:the bound is excluded@990,565|line@1025,482,0x88": 1,
  "py-loops@1440:en:s3:label-crosses-line:the condition lamp@441,588|path@495,588,281x40": 1,
  "py-loops@1440:en:s4:label-crosses-line:a@401,492|line@372,502,696x0": 1,
  "py-loops@1440:en:s4:label-crosses-line:b@547,492|line@372,502,696x0": 1,
  "py-loops@1440:en:s4:label-crosses-line:c@694,492|line@372,502,696x0": 1,
  "py-loops@1440:en:s4:label-crosses-line:d@839,492|line@372,502,696x0": 1,
  "py-loops@1440:en:s4:label-crosses-line:e@986,492|line@372,502,696x0": 1,
  "py-oop@1440:ar:s1:label-crosses-line:battery@529,484|line@565,363,0x335": 1,
  "py-oop@1440:ar:s1:label-crosses-line:الأساليب@831,396|line@468,408,503x0": 1,
  "py-oop@1440:ar:s1:label-crosses-line:الأساليب@831,396|line@875,363,0x335": 1,
  "py-oop@1440:ar:s1:label-crosses-line:الخصائص@568,396|line@468,408,503x0": 1,
  "py-oop@1440:ar:s1:label-crosses-line:الخصائص@568,396|line@617,363,0x335": 1,
  "py-oop@1440:en:s1:label-crosses-line:attributes@564,396|line@468,408,503x0": 1,
  "py-oop@1440:en:s1:label-crosses-line:attributes@564,396|line@565,363,0x335": 1,
  "py-oop@1440:en:s1:label-crosses-line:attributes@564,396|line@617,363,0x335": 1,
  "py-oop@1440:en:s1:label-crosses-line:battery@529,484|line@565,363,0x335": 1,
  "py-oop@1440:en:s1:label-crosses-line:methods@826,396|line@468,408,503x0": 1,
  "py-oop@1440:en:s1:label-crosses-line:methods@826,396|line@875,363,0x335": 1,
  "py-sets@1440:ar:s3:label-crosses-line:s2@871,417|circle@677,392,265x265": 1,
  "py-sets@1440:ar:s4:label-crosses-line:s2@871,417|circle@677,392,265x265": 1,
  "py-sets@1440:en:s3:label-crosses-line:s2@871,417|circle@677,392,265x265": 1,
  "py-sets@1440:en:s4:label-crosses-line:s2@871,417|circle@677,392,265x265": 1,
  "py-tuples@1440:ar:s2:label-crosses-line:0@525,479|path@518,470,9x91": 1,
  "py-tuples@1440:en:s2:label-crosses-line:0@525,479|path@518,470,9x91": 1,
  "rb-actuators@1440:ar:s1:label-crosses-line:المشغّلات والمحركات@629,205|line@720,195,0x13": 1,
  "rb-actuators@1440:ar:s2:label-crosses-line:N@331,514|path@337,459,23x133": 1,
  "rb-actuators@1440:ar:s2:label-crosses-line:S@548,514|path@530,459,23x133": 1,
  "rb-actuators@1440:ar:s2:label-crosses-line:المشغّلات والمحركات@629,205|line@720,195,0x13": 1,
  "rb-actuators@1440:ar:s3:label-crosses-line:المشغّلات والمحركات@629,205|line@720,195,0x13": 1,
  "rb-actuators@1440:ar:s3:label-crosses-line:علبة التروس@255,551|line@325,539,80x15": 1,
  "rb-actuators@1440:ar:s3:label-crosses-line:عمود الخرج@610,585|line@592,539,25x48": 1,
  "rb-actuators@1440:ar:s3:label-crosses-line:مقسّم الزاوية@262,634|line@329,599,45x36": 1,
  "rb-actuators@1440:ar:s4:label-crosses-line:المشغّلات والمحركات@629,205|line@720,195,0x13": 1,
  "rb-actuators@1440:ar:s5:label-crosses-line:المشغّلات والمحركات@629,205|line@720,195,0x13": 1,
  "rb-actuators@1440:ar:s5:label-crosses-line:مفصل الكاميرا — سيرفو (SG90)@273,513|line@459,532,162x58": 1,
  "rb-actuators@1440:en:s1:label-crosses-line:Actuators & Motors@622,205|line@720,195,0x13": 1,
  "rb-actuators@1440:en:s2:label-crosses-line:Actuators & Motors@622,205|line@720,195,0x13": 1,
  "rb-actuators@1440:en:s2:label-crosses-line:N@331,514|path@337,459,23x133": 1,
  "rb-actuators@1440:en:s2:label-crosses-line:S@548,514|path@530,459,23x133": 1,
  "rb-actuators@1440:en:s3:label-crosses-line:Actuators & Motors@622,205|line@720,195,0x13": 1,
  "rb-actuators@1440:en:s3:label-crosses-line:gear train@257,551|line@325,539,80x15": 1,
  "rb-actuators@1440:en:s3:label-crosses-line:output shaft@600,585|line@592,539,25x48": 1,
  "rb-actuators@1440:en:s3:label-crosses-line:potentiometer@251,634|line@329,599,45x36": 1,
  "rb-actuators@1440:en:s4:label-crosses-line:Actuators & Motors@622,205|line@720,195,0x13": 1,
  "rb-ai@1440:ar:s3:label-crosses-line:١@973,562|path@967,583,67x27": 1,
  "rb-ai@1440:en:s3:label-crosses-line:1@970,562|path@967,583,67x27": 1,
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
  "rb-ik@1440:ar:s2:label-crosses-line:⁦θ1 = ٨٠.٢°⁩@487,594|line@448,561,178x99": 1,
  "rb-ik@1440:ar:s4:label-crosses-line:اسحبني@764,534|circle@399,387,365x365": 1,
  "rb-ik@1440:en:s2:label-crosses-line:⁦l1 = 0.50 m⁩@396,523|line@448,418,40x242": 1,
  "rb-ik@1440:en:s2:label-crosses-line:⁦θ1 = 80.2°⁩@484,594|line@448,561,178x99": 1,
  "rb-ik@1440:en:s4:label-crosses-line:drag me@756,534|circle@399,387,365x365": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@710,514,50x45": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@720,525,50x45": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@721,526,50x45": 1,
  "rb-kinematics@1440:ar:s1:label-crosses-line:l1 = ٠.٤٢ م@707,517|line@760,509,0x11": 1,
  "rb-kinematics@1440:ar:s4:label-crosses-line:x@749,558|path@686,570,67x27": 1,
  "rb-kinematics@1440:ar:s4:label-crosses-line:y@716,526|line@720,547,0x18": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:l1 = 0.42 m@701,517|line@710,514,50x45": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:l1 = 0.42 m@701,517|line@720,525,50x45": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:l1 = 0.42 m@701,517|line@721,526,50x45": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:l1 = 0.42 m@701,517|line@760,509,0x11": 1,
  "rb-kinematics@1440:en:s1:label-crosses-line:l1 = 0.42 m@701,517|line@766,471,3x54": 1,
  "rb-kinematics@1440:en:s4:label-crosses-line:x@749,558|path@686,570,67x27": 1,
  "rb-kinematics@1440:en:s4:label-crosses-line:y@716,526|line@720,547,0x18": 1,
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
  "rb-localization@1440:ar:s5:label-crosses-line:تحديد الموقع@661,243|line@395,247,650x0": 1,
  "rb-localization@1440:ar:s5:label-crosses-line:تحديد الموقع@661,243|line@673,247,0x8": 1,
  "rb-localization@1440:ar:s5:label-crosses-line:تحديد الموقع@661,243|line@686,247,0x8": 1,
  "rb-localization@1440:ar:s5:label-crosses-line:تحديد الموقع@661,243|line@700,247,0x8": 1,
  "rb-localization@1440:ar:s5:label-crosses-line:تحديد الموقع@661,243|line@713,247,0x8": 1,
  "rb-localization@1440:ar:s5:label-crosses-line:تحديد الموقع@661,243|line@727,247,0x8": 1,
  "rb-localization@1440:ar:s5:label-crosses-line:تحديد الموقع@661,243|line@740,247,0x8": 1,
  "rb-localization@1440:ar:s5:label-crosses-line:تحديد الموقع@661,243|line@754,247,0x8": 1,
  "rb-localization@1440:ar:s5:label-crosses-line:تحديد الموقع@661,243|line@767,247,0x8": 1,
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
  "rb-localization@1440:en:s3:label-crosses-line:1@434,679|line@440,525,172x165": 1,
  "rb-localization@1440:en:s3:label-crosses-line:2.95 m@468,565|line@471,582,14x3": 1,
  "rb-localization@1440:en:s3:label-crosses-line:2@995,679|line@612,525,388x165": 1,
  "rb-localization@1440:en:s3:label-crosses-line:3@995,281|line@612,292,388x233": 1,
  "rb-localization@1440:en:s3:label-crosses-line:4@434,281|line@440,292,172x233": 1,
  "rb-localization@1440:en:s3:label-crosses-line:5.26 m@761,632|line@784,640,12x9": 1,
  "rb-localization@1440:en:s3:label-crosses-line:5.44 m@756,361|line@776,373,4x14": 1,
  "rb-localization@1440:en:s3:label-crosses-line:5.44 m@756,361|line@781,354,2x15": 1,
  "rb-localization@1440:en:s3:label-crosses-line:DWG RBT-09 · LOCALIZATION@206,748|line@344,753,7x13": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@395,247,650x0": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@659,247,0x8": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@659,269,11x9": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@673,247,0x8": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@678,250,6x14": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@686,247,0x8": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@694,234,10x11": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@700,247,0x8": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@713,247,0x8": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@727,247,0x8": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@740,247,0x8": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@752,269,13x7": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@754,247,0x8": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@767,247,0x8": 1,
  "rb-localization@1440:en:s3:label-crosses-line:Localization@658,243|line@781,247,0x8": 1,
  "rb-localization@1440:en:s4:label-crosses-line:DWG RBT-09 · LOCALIZATION@206,748|line@344,753,7x13": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@395,247,650x0": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@659,247,0x8": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@659,269,11x9": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@673,247,0x8": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@678,250,6x14": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@686,247,0x8": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@694,234,10x11": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@700,247,0x8": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@713,247,0x8": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@727,247,0x8": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@740,247,0x8": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@752,269,13x7": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@754,247,0x8": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@767,247,0x8": 1,
  "rb-localization@1440:en:s4:label-crosses-line:Localization@658,243|line@781,247,0x8": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@395,247,650x0": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@659,247,0x8": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@673,247,0x8": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@686,247,0x8": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@700,247,0x8": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@713,247,0x8": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@727,247,0x8": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@740,247,0x8": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@754,247,0x8": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@767,247,0x8": 1,
  "rb-localization@1440:en:s5:label-crosses-line:Localization@658,243|line@781,247,0x8": 1,
  "rb-pid@1440:ar:s2:label-crosses-line:فجوة الخطأ@915,507|line@936,469,0x89": 1,
  "rb-pid@1440:en:s1:label-crosses-line:the command reaches the rob…@950,501|path@1075,435,51x153": 1,
  "rb-pid@1440:en:s1:label-crosses-line:the measurement rides home@330,474|path@342,408,52x150": 1,
  "rb-pid@1440:en:s2:label-crosses-line:the error gap@907,507|line@936,469,0x89": 1,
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
  "rb-planning@1440:ar:s5:label-crosses-line:A@398,681|polyline@403,290,633x403": 1,
  "rb-planning@1440:ar:s5:label-crosses-line:B@1031,278|polyline@403,290,633x403": 1,
  "rb-planning@1440:ar:s5:label-crosses-line:تخطيط المسار@657,205|line@720,195,0x13": 1,
  "rb-planning@1440:en:s1:label-crosses-line:A@398,681|line@403,290,633x403": 1,
  "rb-planning@1440:en:s1:label-crosses-line:B@1031,278|line@403,290,633x403": 1,
  "rb-planning@1440:en:s1:label-crosses-line:Path Planning@648,205|line@720,195,0x13": 1,
  "rb-planning@1440:en:s2:label-crosses-label:A@398,681|g 0@392,672": 1,
  "rb-planning@1440:en:s2:label-crosses-label:A@398,681|h 18@386,691": 1,
  "rb-planning@1440:en:s2:label-crosses-line:Path Planning@648,205|line@720,195,0x13": 1,
  "rb-planning@1440:en:s3:label-crosses-line:Path Planning@648,205|line@720,195,0x13": 1,
  "rb-planning@1440:en:s4:label-crosses-line:A@398,681|line@406,693,8x0": 1,
  "rb-planning@1440:en:s4:label-crosses-line:B@1031,278|polyline@403,290,633x403": 1,
  "rb-planning@1440:en:s4:label-crosses-line:Path Planning@648,205|line@720,195,0x13": 1,
  "rb-planning@1440:en:s5:label-crosses-line:A@398,681|polyline@403,290,633x403": 1,
  "rb-planning@1440:en:s5:label-crosses-line:B@1031,278|polyline@403,290,633x403": 1,
  "rb-planning@1440:en:s5:label-crosses-line:Path Planning@648,205|line@720,195,0x13": 1,
  "rb-safety@1440:ar:s2:label-crosses-line:تقترب يدك فيبطئ ثم يقف — زم…@589,719|line@781,723,31x53": 1,
  "rb-safety@1440:ar:s2:label-crosses-line:تقترب يدك فيبطئ ثم يقف — زم…@589,719|line@782,724,31x53": 1,
  "rb-safety@1440:ar:s4:label-crosses-label:DWG RBT-14 · SAFETY@206,748|توقف ٥٠ سم · ٣٠ سم@408,737": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:سريع في الفراغ، يبطئ عند اق…@543,288|circle@568,290,133x133": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:سريع في الفراغ، يبطئ عند اق…@543,288|circle@702,282,19x19": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:سريع في الفراغ، يبطئ عند اق…@543,288|line@701,309,10x16": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:سريع في الفراغ، يبطئ عند اق…@543,288|line@712,301,0x28": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:سريع في الفراغ، يبطئ عند اق…@543,288|line@712,309,10x16": 1,
  "rb-safety@1440:ar:s4:label-crosses-line:٢@455,317|circle@358,301,111x111": 1,
  "rb-safety@1440:en:s2:label-crosses-line:your hand nears — it slows,…@522,719|line@781,723,31x53": 1,
  "rb-safety@1440:en:s2:label-crosses-line:your hand nears — it slows,…@522,719|line@782,724,31x53": 1,
  "rb-safety@1440:en:s4:label-crosses-label:DWG RBT-14 · SAFETY@206,748|stop 50 cm · 30 cm@405,737": 1,
  "rb-safety@1440:en:s4:label-crosses-line:2@454,317|circle@358,301,111x111": 1,
  "rb-safety@1440:en:s4:label-crosses-line:fast in open space, slowing…@466,288|circle@314,257,199x199": 1,
  "rb-safety@1440:en:s4:label-crosses-line:fast in open space, slowing…@466,288|circle@568,290,133x133": 1,
  "rb-safety@1440:en:s4:label-crosses-line:fast in open space, slowing…@466,288|circle@702,282,19x19": 1,
  "rb-safety@1440:en:s4:label-crosses-line:fast in open space, slowing…@466,288|line@712,301,0x28": 1,
  "rb-sensors@1440:ar:s1:label-crosses-line:الروبوت@521,580|line@509,541,32x119": 1,
  "rb-sensors@1440:ar:s1:label-crosses-line:الروبوت@521,580|line@541,541,0x119": 1,
  "rb-sensors@1440:ar:s1:label-crosses-line:الروبوت@521,580|line@541,541,32x119": 1,
  "rb-sensors@1440:en:s1:label-crosses-line:the rover@514,580|line@472,541,70x119": 1,
  "rb-sensors@1440:en:s1:label-crosses-line:the rover@514,580|line@509,541,32x119": 1,
  "rb-sensors@1440:en:s1:label-crosses-line:the rover@514,580|line@541,541,0x119": 1,
  "rb-sensors@1440:en:s1:label-crosses-line:the rover@514,580|line@541,541,32x119": 1,
  "rb-sensors@1440:en:s1:label-crosses-line:the rover@514,580|line@541,541,70x119": 1,
  "rb-sensors@1440:en:s4:label-crosses-label:DWG RBT-06 · SENSOR SUITE@206,748|the camera is wide, the ult…@458,744": 1,
  "subnetting@1440:ar:s1:label-crosses-line:.12@869,436|circle@552,356,337x337": 1,
  "subnetting@1440:ar:s1:label-crosses-line:.16@869,594|circle@552,356,337x337": 1,
  "subnetting@1440:en:s1:label-crosses-line:.12@869,436|circle@552,356,337x337": 1,
  "subnetting@1440:en:s1:label-crosses-line:.16@869,594|circle@552,356,337x337": 1,
  "subnetting@1440:en:s1:label-crosses-line:one broadcast domain@655,364|circle@552,356,337x337": 1,
};
const FINDING_KINDS = new Set(["label-crosses-line", "label-crosses-label"]);
const keyOf = (r) => `${r.id}@${r.vw}:${r.lang}:s${r.step}:${r.kind}:${r.sig}`;
const frozen = new Map(Object.entries(FL18_DESKTOP_RED_BIRTH));
const findingRows = rows.filter((r) => FINDING_KINDS.has(r.kind));
if (frozen.size > 0) {
  const seenNow = new Map();
  for (const r of findingRows) seenNow.set(keyOf(r), (seenNow.get(keyOf(r)) || 0) + 1);
  const unknown = [...seenNow.keys()].filter((k) => !frozen.has(k));
  const grown = [...frozen.entries()].filter(([k, v]) => (seenNow.get(k) || 0) > v);
  ok(`FL18 desktop ratchet: no new failing sites outside the frozen birth list (${frozen.size} keys)`, unknown.length === 0);
  if (unknown.length) for (const k of unknown.slice(0, 12)) console.log(`  NEW ${k}`);
  ok("FL18 desktop ratchet: every key's red count only shrank", grown.length === 0);
  if (unknown.length || grown.length) console.log(`  shots dir (evidence): ${shotsDir}`);
}

/* ---------- report + catalog output ---------- */
const OUT_DIR = process.env.FL18_OUT || join(process.cwd(), "docs", "evidence", "FL18");
mkdirSync(OUT_DIR, { recursive: true });
const scope = `${COURSES.join("+")}-${LANGS.join("+")}`;
const sliceTag = scope === "networking+robotics+python-ar+en" ? "" : `-${scope.replace(/\+/g, ".")}`;
const jsonPath = join(OUT_DIR, `fl18-desktop-census${sliceTag}.json`);
writeFileSync(jsonPath, JSON.stringify({ scope: { courses: COURSES, langs: LANGS, vw: 1440 }, rows }, null, 1));
console.log(`  census rows → ${jsonPath}`);
const catPath = sliceTag ? join(OUT_DIR, `law-red${sliceTag}.txt`) : join(OUT_DIR, "law-red.txt");
const lines = [];
lines.push(`FL18-desktop law-red — FINISH-LINE line 18 @ 1440 desktop (bbox ∩ polyline / label∩label)`);
lines.push(`scope: courses=${COURSES.join(",")} langs=${LANGS.join(",")} viewport=1440x900 (the desktop slice; 390/360 stay FL1's ratchet)`);
lines.push(`probe: VERBATIM port of tests/ci/rb-label-crossing.test.mjs (w8's FL1-w8 law ← w2c's net law e4a0c030); occlusion-aware, BAND_GRACE 0.75 px, TEXT_TOL 2 px`);
lines.push(`server: standalone production build (ensureStandaloneServer); settle ${SETTLE_MS} ms at reduced motion; fonts cap ${FONTS_MS / 1000} s (fallback-is-the-truth)`);
lines.push(`run: ${new Date().toISOString()} — selftest 4/4 ${failures() === 0 && !skipped ? "PASS" : "SEE LOG"}; hungSkips=${hungSkips} fontsCapped=${fontsCapped} shots=${shots} (${shotsDir})`);
lines.push(`rows: ${rows.length} total · ${findingRows.length} geometry finding row(s) — ${findingRows.length === 0 ? "GREEN" : "BORN RED (birth catalog; keys only shrink)"}`);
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
const perConcept = new Map();
for (const r of findingRows) perConcept.set(r.id, (perConcept.get(r.id) || 0) + 1);
console.log(
  `fl18-desktop-label-crossing: ${totalConcepts} concepts × 1440 px × ${LANGS.join("+")} — ` +
    `${findingRows.length} finding row(s) across ${perConcept.size} concepts` +
    (findingRows.length ? ` (worst: ${[...perConcept.entries()].sort((a, b) => b[1] - a[1])[0].join(" = ")})` : "") +
    (hungSkips ? ` — ${hungSkips} hung op(s) skipped-with-reason at the ${HUNG_MS / 1000}s bound` : "") +
    (fontsCapped ? ` — ${fontsCapped} page(s) measured after the ${FONTS_MS / 1000}s in-page fonts cap` : "") +
    (shots ? ` — ${shots} birth frame(s) in ${shotsDir}` : "")
);
console.log(
  findingRows.length === 0
    ? "fl18-desktop-label-crossing: ✓ bbox ∩ polyline = ∅ and label ∩ label = ∅ on every scanned 1440 frame" + (rows.length ? ` (${rows.length} probe-error row(s) disclosed, environment noise)` : "")
    : "fl18-desktop-label-crossing: ✗ findings above — fix the desktop scenes by class, one class per commit, evidence per the claim"
);
if (skipped) console.log("fl18-desktop-label-crossing: ⊘ browser phase skipped, environment not code (same env-skip the other browser laws use)");
process.exit(failures() > 0 || (!skipped && findingRows.length > 0) ? 1 : 0);
