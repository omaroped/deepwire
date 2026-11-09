import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GENERATED_CONCEPTS } from "../src/generated/manifest.ts";
import { getContentRecord } from "../src/content/index.ts";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = (process.env.AUDIT_BASE_URL || "http://localhost:3103").replace(/\/+$/, "");
const ONLY = (process.env.CONCEPTS || "").split(",").map((s) => s.trim()).filter(Boolean);
const OUT_FILE = process.env.LABELX_OUT || (ONLY.length ? "/tmp/labelx-check.json" : path.join(REPO, "docs/evidence/D/agy/labelx/census-before.json"));
const CONCURRENCY = parseInt(process.env.CONCURRENCY || "4", 10);
const SETTLE_MS = 2400;

const WIDTHS_ALL = [
  { tag: 1440, w: 1440, h: 900 },
  { tag: 390, w: 390, h: 844 },
  { tag: 360, w: 360, h: 740 },
];

const LANGS_RUN = (process.env.LABELX_LANG || "").split(",").map((s) => s.trim()).filter(Boolean);
const LANGS = LANGS_RUN.length ? LANGS_RUN : ["ar", "en"];
const WIDTHS_RUN = (process.env.LABELX_WIDTHS || "").split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => WIDTHS_ALL.some((W) => W.tag === n));
const WIDTHS = WIDTHS_RUN.length ? WIDTHS_ALL.filter((W) => WIDTHS_RUN.includes(W.tag)) : WIDTHS_ALL;

const conceptsRun = GENERATED_CONCEPTS.filter((c) => ONLY.length === 0 || ONLY.includes(c.id) || ONLY.includes(`${c.course}/${c.id}`));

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
  const VB = new Set(["0 0 960 540", "0 0 390 680", "0 0 390 230"]);
  const stages = [...document.querySelectorAll("svg")].filter((s) => VB.has((s.getAttribute("viewBox") || "").replace(/\s+/g, " ")));
  const stage = stages.find((s) => (s.getBoundingClientRect().width || 0) > 80);
  if (!stage) {
    out.findings.push({ kind: "stage-missing", detail: "no rendered stage svg on the page (the scene chunk may be lazy — the driver retries once)", sig: "stage" });
    return out;
  }
  const frame = stage.closest(".dw-stage-frame") || document.querySelector(".dw-stage-frame") || stage;
  const fr = frame ? frame.getBoundingClientRect() : stage.getBoundingClientRect();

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

  // (a) shape-crosses-shape: cards/chips/tables/badges whose boxes intersect when not parent/child
  const shapes = [];
  for (const el of stage.querySelectorAll("rect, circle")) {
    if (el.closest("defs") || el.closest('[aria-hidden="true"]') || el.getAttribute("pointer-events") === "none") continue;
    const r = vis(el, 4);
    if (!r) continue;
    if (r.width >= fr.width * 0.95 && r.height >= fr.height * 0.95) continue;
    const fill = (el.getAttribute("fill") || "").toLowerCase();
    if (fill.startsWith("url(#dw-") || fill === "var(--stage-bg)") continue;
    shapes.push({ el, r, tag: el.tagName.toLowerCase() });
  }

  for (let i = 0; i < shapes.length; i++) {
    for (let j = i + 1; j < shapes.length; j++) {
      const a = shapes[i], b = shapes[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      if (a.el.parentElement === b.el.parentElement) continue;
      const ca = a.el.closest("[data-dw-code], [data-dw-vars]");
      const cb = b.el.closest("[data-dw-code], [data-dw-vars]");
      if (ca && ca === cb) continue;

      const ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.x, b.r.x);
      const oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.y, b.r.y);
      if (ox > 1 && oy > 1) {
        const bInA = b.r.x >= a.r.x - 0.5 && b.r.right <= a.r.right + 0.5 && b.r.y >= a.r.y - 0.5 && b.r.bottom <= a.r.bottom + 0.5;
        const aInB = a.r.x >= b.r.x - 0.5 && a.r.right <= b.r.right + 0.5 && a.r.y >= b.r.y - 0.5 && a.r.bottom <= b.r.bottom + 0.5;
        if (!bInA && !aInB) {
          push(
            "shape-crosses-shape",
            `${a.tag} (${ri(a.r.x)},${ri(a.r.y)} ${ri(a.r.width)}x${ri(a.r.height)}) ∩ ${b.tag} (${ri(b.r.x)},${ri(b.r.y)} ${ri(b.r.width)}x${ri(b.r.height)}) by ${ox.toFixed(0)}×${oy.toFixed(0)} px`,
            `${a.tag}@${ri(a.r.x)},${ri(a.r.y)}|${b.tag}@${ri(b.r.x)},${ri(b.r.y)}`
          );
        }
      }
    }
  }

  // (b) element-leaves-stage: any content element whose box leaves the stage frame
  if (fr && fr.width > 20 && fr.height > 20) {
    for (const el of stage.querySelectorAll("rect, text, circle, ellipse, path")) {
      if (el.closest("defs") || el.closest('[aria-hidden="true"]') || el.getAttribute("pointer-events") === "none") continue;
      const r = vis(el, 2);
      if (!r) continue;
      if (el.tagName.toLowerCase() === "rect" && r.width >= fr.width * 0.95 && r.height >= fr.height * 0.95) continue;
      const fill = (el.getAttribute("fill") || "").toLowerCase();
      if (fill.startsWith("url(#dw-") || fill === "var(--stage-bg)") continue;

      const TOL = 2.5;
      const leavesBottom = r.bottom > fr.bottom + TOL;
      const leavesTop = r.top < fr.top - TOL;
      const leavesLeft = r.left < fr.left - TOL;
      const leavesRight = r.right > fr.right + TOL;
      if (leavesBottom || leavesTop || leavesLeft || leavesRight) {
        const edge = leavesBottom ? `bottom ${ri(r.bottom)} > frameBottom ${ri(fr.bottom)}` :
                     leavesTop ? `top ${ri(r.top)} < frameTop ${ri(fr.top)}` :
                     leavesRight ? `right ${ri(r.right)} > frameRight ${ri(fr.right)}` :
                     `left ${ri(r.left)} < frameLeft ${ri(fr.left)}`;
        const str = el.textContent ? ` «${trim(el.textContent.trim())}»` : "";
        push(
          "element-leaves-stage",
          `${el.tagName.toLowerCase()}${str} (${ri(r.x)},${ri(r.y)} ${ri(r.width)}x${ri(r.height)}) leaves stage frame: ${edge}`,
          `${el.tagName.toLowerCase()}@${ri(r.x)},${ri(r.y)}|${edge}`
        );
      }
    }
  }

  return out;
}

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

const SEED = `(function(){
  try { localStorage.setItem("deepwire-terms-v1", '{"state":{"accepted":true},"version":1}'); } catch {}
  localStorage.setItem("deepwire-settings-v1", '{"state":{"paused":true,"cameraHintDismissed":true,"tiltHintDismissed":true},"version":1}');
})();`;

async function main() {
  console.log(`Connecting to server at ${BASE}`);
  const browser = await chromium.launch();

  // Run selftest
  const sctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await sctx.addInitScript(SEED);
  const spage = await sctx.newPage();
  await spage.goto(`${BASE}/ar/robotics/rb-kinematics?step=0`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await spage.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
  await spage.waitForTimeout(SETTLE_MS);
  const st = await spage.evaluate(selftestFn);
  await sctx.close();

  if (!st || !st.injected || !st.wireFires || !st.pairFires || !st.occludedSilent) {
    console.error("Selftest failed:", st);
    await browser.close();
    process.exit(1);
  }
  console.log("✓ Selftest 4/4 PASS");

  // Build task list
  const tasks = [];
  for (const c of conceptsRun) {
    const record = getContentRecord(c.id);
    const nSteps = record.steps.ar.length;
    for (let step = 1; step <= nSteps; step++) {
      for (const W of WIDTHS) {
        for (const lang of LANGS) {
          tasks.push({ course: c.course, id: c.id, step, W, lang });
        }
      }
    }
  }

  console.log(`Planned ${tasks.length} pages across ${conceptsRun.length} concepts (${CONCURRENCY} workers)...`);
  const t0 = Date.now();
  const rows = [];
  let doneCount = 0;

  async function worker(workerId, taskQueue) {
    const ctx = await browser.newContext({ reducedMotion: "reduce", deviceScaleFactor: 1 });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();

    while (taskQueue.length > 0) {
      const task = taskQueue.shift();
      if (!task) break;
      const { course, id, step, W, lang } = task;
      await page.setViewportSize({ width: W.w, height: W.h });
      const url = `${BASE}/${lang}/${course}/${id}?step=${step}`;
      try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
        await page.evaluate(() => Promise.race([
          (document.fonts ? document.fonts.ready : Promise.resolve()),
          new Promise((r) => setTimeout(r, 6000)),
        ])).catch(() => {});
        await page.waitForTimeout(SETTLE_MS);

        const btn = await page.$(`button[aria-label^="الخطوة ${step} من"], button[aria-label^="Step ${step} of"]`);
        if (btn) await btn.click().catch(() => {});

        let m = await page.evaluate(probe);
        if (m.findings.length === 1 && m.findings[0].kind === "stage-missing") {
          await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
          const retryBtn = await page.$(`button[aria-label^="الخطوة ${step} من"], button[aria-label^="Step ${step} of"]`);
          if (retryBtn) await retryBtn.click().catch(() => {});
          await page.waitForTimeout(SETTLE_MS + 800);
          m = await page.evaluate(probe);
        }

        for (const f of m.findings) {
          rows.push({
            course,
            id,
            vw: W.tag,
            lang,
            step,
            kind: f.kind,
            detail: f.detail,
            sig: f.sig,
          });
          if (f.kind === "label-crosses-line" || f.kind === "label-crosses-label" || f.kind === "shape-crosses-shape" || f.kind === "element-leaves-stage") {
            console.log(`  RED ${course}/${id} s${step} ${lang}@${W.tag} [${f.kind}] ${f.detail}`);
          }
        }
      } catch (e) {
        rows.push({
          course,
          id,
          vw: W.tag,
          lang,
          step,
          kind: "probe-error",
          detail: String(e).split("\n")[0].slice(0, 140),
          sig: "err",
        });
      }
      doneCount++;
      if (doneCount % 50 === 0 || doneCount === tasks.length) {
        const elapsed = Math.round((Date.now() - t0) / 1000);
        console.log(`  [progress] ${doneCount}/${tasks.length} pages done (${elapsed}s)`);
      }
    }
    await ctx.close();
  }

  const queue = [...tasks];
  const workers = Array.from({ length: CONCURRENCY }, (_, i) => worker(i, queue));
  await Promise.all(workers);
  await browser.close();

  const findingRows = rows.filter((r) => r.kind === "label-crosses-line" || r.kind === "label-crosses-label" || r.kind === "shape-crosses-shape" || r.kind === "element-leaves-stage");
  const stageMissingRows = rows.filter((r) => r.kind === "stage-missing");
  const probeErrorRows = rows.filter((r) => r.kind === "probe-error");

  const byConcept = {};
  for (const r of findingRows) {
    const k = `${r.course}/${r.id}`;
    byConcept[k] = (byConcept[k] || 0) + 1;
  }

  const result = {
    meta: {
      order: "labelx census (all lessons)",
      timestamp: new Date().toISOString(),
      base: BASE,
      pagesPlanned: tasks.length,
      rowsMeasured: rows.length,
      findingRows: findingRows.length,
      stageMissingRows: stageMissingRows.length,
      probeErrorRows: probeErrorRows.length,
      byConcept,
    },
    rows,
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(result, null, 2) + "\n");
  console.log(`\nCensus complete in ${Math.round((Date.now() - t0) / 1000)}s!`);
  console.log(`Saved to ${OUT_FILE}`);
  console.log(`Findings: ${findingRows.length} across ${Object.keys(byConcept).length} concepts`);
  console.log("By concept:", byConcept);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
