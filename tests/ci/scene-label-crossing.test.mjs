/*
 * SCENE LABEL-CROSSING law — FINISH-LINE §1 box 2 (ORDERS Oct 31 22:35
 * Berlin, trace 1a193e13f6d5ca6d; owner w2, claim FL1-box2-w2).
 *
 *   "No label crosses a line or another label, at 1440, 390 and 360
 *    (bbox ∩ polyline = ∅)."
 *
 * What counts, in the rendered stage SVG (the 960×540 viewBox stage —
 * the desktop Scene at 1440 AND the phone composition at 390/360 — both
 * author the same viewBox):
 *
 *   LINE   every label's ink box (getBBox mapped through the live CTM,
 *          trimmed to INK — see below) vs every OPEN STROKE (path / line /
 *          polyline / polygon whose computed fill is none and stroke
 *          paints) — the wires, leaders, connectors, flow routes, dashed
 *          frames. A label "crosses a line" when the stroke geometry
 *          pierces the label box inflated by half the stroke + a 0.75 px
 *          cap/antialias pad (touching ink is a defect too — the vpn s4
 *          pill precedent, ORDERS 02:16).
 *   LABEL  every label's ink box vs every other label's ink box on the
 *          same stage — fail when they overlap > 0.5 px on BOTH axes.
 *
 * INK, not em boxes: SVG getBBox on text returns the FONT CELL box
 * (ascent..descent). Normal leading makes consecutive rows' cells overlap
 * by a few units with ZERO ink contact (the dhcp s3 offer-bundle stack:
 * 39 u pitch, ~5 u cell overlap, ~4 u clear ink) — and chrome strings
 * without descenders (the DWG title-block tag) leave dead descent space
 * a corner bracket may legally pass through. The law therefore trims the
 * cell box vertically by 18 % of the font-size on top and bottom — the
 * cell-to-ink margin of the house font stack — and measures the ink
 * box. A glyph or stroke inside that trimmed band cannot CROSS visibly;
 * real ink collisions overlap far beyond it. Horizontal trim: none
 * (advance width ≈ ink for the house stack; horizontal contact is real).
 * Filled shapes (cards, zones, chip bodies, device glyphs, note cards)
 * are NOT lines here — they are w4's boxes (scene-overlap.test.mjs, the
 * containment law); this law is the polylines it cannot see. Arrow heads
 * and markers are filled → excluded; the stroke they sit on is checked.
 *
 * BROWSER LAW (the D21/a11y-chrome house pattern): rendered truth, not a
 * metric model — text boxes come from the live font engine, stroke
 * geometry from getPointAtLength sampling (≈ every 2.5 screen px, capped)
 * mapped through the same-frame CTM. Source laws cannot do this honestly.
 *
 * SCOPE (lane guard, ORDERS Oct 31: "fix the net concepts in your lane;
 * don't touch other lanes"): every networking concept in the generated
 * manifest — w2's 13 + nat (lead's D16-nat lane) + tcp-udp (w5's D16
 * slice). The net course is picked up automatically by the manifest scan;
 * robotics/python §1-box-2 work belongs to their lanes and is NOT
 * measured here (declared follow-up, not a silent gap — the net-truth
 * precedent, FINISH-LINE box 3).
 *
 * DETERMINISM: the learner's global pause is seeded ON (deepwire-settings
 * v1, the D21 SEED shape) so narration never auto-advances mid-measure;
 * steps are walked by the transport's own «الخطوة التالية»/"Next step"
 * button; every step is measured twice 600 ms apart and a pair is red
 * only if it pierces in BOTH samples (transient entrance states are not
 * reading surfaces); nodes under a RUNNING animation or with effective
 * opacity < 0.05 are skipped (the D18 effective-opacity walk).
 *
 * RED FIRST (the order: "Write the law first (red)"): the birth run is
 * the red evidence — catalog captured verbatim to
 * docs/evidence/D/FL1-box2/law-red-birth.txt before any fix lands. The
 * selftest below proves the DETECTOR on an authored fixture regardless
 * of how clean the live scenes are (the net-truth house pattern).
 *
 * RATCHET: FL1_RED freezes the birth catalog per
 *   key = `${course}/${id}@${w}:${check}`  (check: "line" | "label")
 * counts may only shrink; a NEW key or a grown count fails. Rows in
 * files another ACTIVE lane owns sit in DEBT below (owner + order ref,
 * the a11y-scene-keyboard pattern) and may only shrink; when the owner
 * lands the fix they delete their row and lower the total.
 *
 * Run: bun tests/ci/scene-label-crossing.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server; DW_ONLY=<id,id>
 *      re-runs a subset; DW_SKIP_SELFTEST=1 skips the fixture (debug).
 *      Skips (exit 0, env not code) when chromium is unavailable.
 */
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";

/* ---------- scope + ratchet (see header) ---------- */

const NET = GENERATED_CONCEPTS.filter((c) => c.course === "networking");
const ONLY = (process.env.DW_ONLY ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const CONCEPTS = ONLY.length ? NET.filter((c) => ONLY.includes(c.id)) : NET;

const WIDTHS = [
  { w: 1440, h: 900, mobile: false },
  { w: 390, h: 844, mobile: true },
  { w: 360, h: 740, mobile: true },
];
const LOCALES = ["ar", "en"];

/* frozen birth catalog — born from the RED run this lane started with;
 * counts may only shrink. null = birth mode (freeze me next commit). */
const FL1_RED = null;

/* debt rows: violations inside another ACTIVE lane's files (the lane
 * guard). owner + the order that carries the fix. Only shrinks. */
const DEBT = {
  // "networking/tcp-udp": "w5 — the D16 slice hand-off (ORDERS 02:16)",
  // "networking/nat": "lead — the D16-nat lane (nat-table.test.mjs)",
};

/* ---------- shared in-page harness ---------- */

/* The SEED: pause ON + hints dismissed + terms accepted (the D21/search-nav
 * seed shape) — the census must never race the narrator or a dialog. */
const SEED = `(function(){
  try { localStorage.setItem("deepwire-terms-v1", '{"state":{"accepted":true},"version":1}'); } catch {}
  localStorage.setItem("deepwire-settings-v1", '{"state":{"paused":true,"cameraHintDismissed":true,"tiltHintDismissed":true},"version":1}');
})();`;

/* in-page census for ONE stage at ONE settled step.
 * Returns { stage: bool, rows: [{check, site, detail}] } in VIEWPORT px. */
function censusInPage() {
  const svgs = [...document.querySelectorAll("svg")].filter((s) => {
    const vb = s.viewBox && s.viewBox.baseVal;
    return vb && vb.width >= 400 && vb.height >= 300 && s.querySelector("text.svg-lbl");
  });
  if (svgs.length === 0) return { stage: false, rows: [] };
  /* the guided stage: the candidate with the most authored labels */
  const stage = svgs
    .map((s) => ({ s, n: s.querySelectorAll("text.svg-lbl").length }))
    .sort((a, b) => b.n - a.n)[0].s;
  const stageBox = stage.getBoundingClientRect();
  if (stageBox.width < 40 || stageBox.height < 30) return { stage: false, rows: [] };

  const inDefs = (el) => {
    for (let n = el.parentElement; n && n !== stage; n = n.parentElement)
      if (n.tagName.toLowerCase() === "defs") return true;
    return false;
  };
  const effOpacity = (el) => {
    let eff = 1, node = el;
    for (let i = 0; i < 12 && node && eff >= 0.05; i++) {
      eff *= parseFloat(getComputedStyle(node).opacity || "1");
      node = node.parentElement;
    }
    return eff;
  };
  /* animation targets this frame (framer entrances hold moving groups) */
  const moving = new Set();
  for (const a of document.getAnimations()) {
    if (a.playState !== "running") continue;
    try { const t = a.effect && a.effect.target; if (t) moving.add(t); } catch { /* detached */ }
  }
  const atRest = (el) => {
    let node = el;
    for (let i = 0; i < 12 && node; i++) {
      if (moving.has(node)) return false;
      node = node.parentElement;
    }
    return true;
  };
  const visibleBox = (el) => {
    if (inDefs(el)) return null;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return null;
    if (effOpacity(el) < 0.05) return null;
    if (!atRest(el)) return null;
    let bb;
    try { bb = el.getBBox(); } catch { return null; }
    if (!bb || bb.width < 1 || bb.height < 1) return null;
    const ctm = el.getScreenCTM();
    if (!ctm) return null;
    const px = (x, y) => {
      const p = new DOMPoint(x, y).matrixTransform(ctm);
      return [p.x, p.y];
    };
    const pts = [px(bb.x, bb.y), px(bb.x + bb.width, bb.y), px(bb.x, bb.y + bb.height), px(bb.x + bb.width, bb.y + bb.height)];
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    /* cell → INK trim: 18 % of the rendered font-size off the top and
     * bottom (the ascent/descent dead band of the cell box — see header).
     * fontSize is authored px; ctm.a carries the viewBox → screen scale. */
    const fontSize = parseFloat(cs.fontSize) || 16;
    const trim = 0.18 * fontSize * Math.abs(ctm.a);
    return { x0: Math.min(...xs), y0: Math.min(...ys) + trim, x1: Math.max(...xs), y1: Math.max(...ys) - trim, ctm, local: bb };
  };

  /* ---------- labels ---------- */
  const labels = [];
  for (const el of stage.querySelectorAll("text")) {
    const txt = (el.textContent || "").trim();
    if (!txt) continue;
    const b = visibleBox(el);
    if (b) labels.push({ el, txt, ...b });
  }

  const rows = [];
  /* ---------- open strokes → sampled polylines (viewport px) ---------- */
  const lines = [];
  for (const el of stage.querySelectorAll("path, line, polyline, polygon")) {
    if (inDefs(el)) continue;
    const cs = getComputedStyle(el);
    if (!cs.stroke || cs.stroke === "none") continue;
    if (cs.fill && cs.fill !== "none") continue; /* filled shapes are w4's boxes */
    const sw = parseFloat(cs.strokeWidth) || 0;
    if (sw <= 0) continue;
    if (effOpacity(el) < 0.05) continue;
    let strokeOp = 1;
    try { strokeOp = parseFloat(cs.strokeOpacity); if (Number.isNaN(strokeOp)) strokeOp = 1; } catch { /* keep 1 */ }
    if (strokeOp < 0.05) continue;
    const ctm = el.getScreenCTM();
    if (!ctm) continue;
    const scale = Math.max(Math.abs(ctm.a), Math.abs(ctm.d), 1e-6);
    let pts = [];
    const tag = el.tagName.toLowerCase();
    try {
      if (tag === "line") {
        pts = [
          [el.getAttribute("x1") ?? 0, el.getAttribute("y1") ?? 0],
          [el.getAttribute("x2") ?? 0, el.getAttribute("y2") ?? 0],
        ].map(([x, y]) => new DOMPoint(Number(x), Number(y)).matrixTransform(ctm));
      } else if (tag === "polyline" || tag === "polygon") {
        const nums = (el.getAttribute("points") || "").match(/-?\d+(?:\.\d+)?/g) || [];
        for (let i = 0; i + 1 < nums.length; i += 2)
          pts.push(new DOMPoint(Number(nums[i]), Number(nums[i + 1])).matrixTransform(ctm));
      } else {
        const total = el.getTotalLength();
        if (!Number.isFinite(total) || total <= 0) continue;
        const stepLocal = Math.max(2.5 / scale, 1);
        const n = Math.min(Math.max(Math.ceil(total / stepLocal) + 1, 2), 600);
        for (let i = 0; i < n; i++) {
          const p = el.getPointAtLength(Math.min((i * total) / (n - 1), total));
          pts.push(new DOMPoint(p.x, p.y).matrixTransform(ctm));
        }
      }
    } catch { /* detached mid-walk */ }
    if (pts.length < 2) continue;
    const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
    lines.push({
      el, tag, sw, pts,
      x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys),
      head: (el.getAttribute("d") || el.getAttribute("points") || "").trim().slice(0, 44),
    });
  }

  /* ---------- segment vs rect (Liang–Barsky), pad = half stroke + cap ---------- */
  const segHitsRect = (p, q, r, pad) => {
    const x0 = r.x0 - pad, y0 = r.y0 - pad, x1 = r.x1 + pad, y1 = r.y1 + pad;
    let t0 = 0, t1 = 1;
    const dx = q.x - p.x, dy = q.y - p.y;
    const clip = (denom, num) => {
      if (Math.abs(denom) < 1e-12) return num >= 0; /* parallel: inside iff p is inside this boundary */
      const t = num / denom;
      if (denom < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
      else { if (t < t0) return false; if (t < t1) t1 = t; }
      return true;
    };
    return clip(-dx, p.x - x0) && clip(dx, x1 - p.x) && clip(-dy, p.y - y0) && clip(dy, y1 - p.y);
  };
  const inRect = (p, r, pad) => p.x >= r.x0 - pad && p.x <= r.x1 + pad && p.y >= r.y0 - pad && p.y <= r.y1 + pad;

  /* ---------- LINE check: label bbox ∩ polyline = ∅ ---------- */
  for (const L of labels) {
    for (const ln of lines) {
      /* cheap reject: box vs line hull */
      if (ln.x1 < L.x0 || ln.x0 > L.x1 || ln.y1 < L.y0 || ln.y0 > L.y1) continue;
      const pad = ln.sw / 2 + 0.75;
      let hit = false;
      for (let i = 1; i < ln.pts.length && !hit; i++) {
        hit = inRect(ln.pts[i], L, pad) || segHitsRect(ln.pts[i - 1], ln.pts[i], L, pad);
      }
      if (!hit) continue;
      const depth = Math.min(ln.sw / 2 + 0.75, 6);
      rows.push({
        check: "line",
        site: `«${L.txt.slice(0, 26)}» × <${ln.tag}> ${ln.head}`,
        detail: `${Math.round(L.x0)},${Math.round(L.y0)} ${Math.round(L.x1 - L.x0)}×${Math.round(L.y1 - L.y0)}px stroke ${ln.sw.toFixed(1)}`,
        depth,
      });
    }
  }

  /* ---------- LABEL check: bbox ∩ bbox = ∅ (>0.5 px both axes) ---------- */
  for (let i = 0; i < labels.length; i++) {
    for (let j = i + 1; j < labels.length; j++) {
      const a = labels[i], b = labels[j];
      const ix = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0);
      const iy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
      if (ix <= 0.5 || iy <= 0.5) continue;
      rows.push({
        check: "label",
        site: `«${a.txt.slice(0, 22)}» ∩ «${b.txt.slice(0, 22)}»`,
        detail: `${ix.toFixed(1)}×${iy.toFixed(1)}px @ ${Math.round(Math.max(a.x0, b.x0))},${Math.round(Math.max(a.y0, b.y0))}`,
        depth: 0,
      });
    }
  }
  return { stage: true, rows };
}

/* the step walker: read the transport counter, click «الخطوة التالية» */
async function walkSteps(page, lang) {
  const total = await page.evaluate(() => {
    const el = [...document.querySelectorAll("span")].find((s) => /^\d+\/\d+$/.test((s.textContent || "").trim()));
    return el ? Number(el.textContent.trim().split("/")[1]) : 1;
  });
  const nextSel = lang === "ar" ? 'button[aria-label="الخطوة التالية"]' : 'button[aria-label="Next step"]';
  const out = [];
  for (let step = 1; step <= Math.max(total, 1); step++) {
    /* settle: entrances ≤ 1.2 s on the slowest scene (the D18 budget) */
    await page.waitForTimeout(1500);
    const s1 = await page.evaluate(censusInPage);
    if (s1.rows.length) {
      await page.waitForTimeout(600);
      const s2 = await page.evaluate(censusInPage);
      const k = (r) => `${r.check}|${r.site}`;
      const second = new Set(s2.rows.map(k));
      for (const r of s1.rows) if (second.has(k(r))) out.push({ step, ...r });
    }
    if (step >= total) break;
    const btn = page.locator(nextSel).first();
    const disabled = await btn.getAttribute("disabled").catch(() => "absent");
    if (disabled !== null && disabled !== undefined) break;
    const vis = await btn.isVisible().catch(() => false);
    if (!vis) break;
    const clicked = await btn.click({ timeout: 5000 }).then(() => true).catch(() => false);
    if (!clicked) break;
  }
  return out;
}

/* ---------- detector fixture (red-first proof, the net-truth pattern) ---------- */
const FIXTURE = `<svg viewBox="0 0 960 540" width="960" height="540" xmlns="http://www.w3.org/2000/svg">
  <path d="M 100 100 L 500 100" fill="none" stroke="#222" stroke-width="2"/>
  <text class="svg-lbl" x="280" y="100" font-size="24" text-anchor="middle" dominant-baseline="middle">CROSSER</text>
  <text class="svg-lbl" x="280" y="150" font-size="24" text-anchor="middle" dominant-baseline="middle">NEIGHBOR</text>
  <polygon points="600,280 820,280 820,350 600,350" fill="none" stroke="#222" stroke-width="2"/>
  <text class="svg-lbl" x="650" y="315" font-size="24" dominant-baseline="middle">INSIDE-OK</text>
  <text class="svg-lbl" x="650" y="280" font-size="24" dominant-baseline="middle">EDGE-CROSS</text>
  <text class="svg-lbl" x="300" y="240" font-size="24" dominant-baseline="middle">OVERLAP-A</text>
  <text class="svg-lbl" x="316" y="246" font-size="24" dominant-baseline="middle">OVERLAP-B</text>
  <text class="svg-lbl" x="700" y="200" font-size="24" dominant-baseline="middle">STACKED-A</text>
  <text class="svg-lbl" x="700" y="222" font-size="24" dominant-baseline="middle">STACKED-B</text>
</svg>`;

async function runFixture(browser) {
  const page = await browser.newPage();
  await page.setContent(
    `<!doctype html><html><body style="margin:0">${FIXTURE}</body></html>`,
    { waitUntil: "load" }
  );
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const res = await page.evaluate(censusInPage);
  await page.close();
  return res;
}

/* ---------- main ---------- */

const server = process.env.AUDIT_BASE_URL
  ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), up: true, async stop() {} }
  : await ensureStandaloneServer();
const shotsDir = mkdtempSync(join(tmpdir(), "dw-fl1-shots-"));

let browser = null;
let skipped = false;
const rows = []; // { course, id, w, lang, step, check, site, detail }

try {
  browser = await launchChromium();
  if (!browser) { skipped = true; console.log("⊘ chromium unavailable — browser law env-skipped (environment, not code)"); }
  ok("the standalone production server is up", server.up || skipped);
  if (!server.up) skipped = true;

  if (!skipped && process.env.DW_SKIP_SELFTEST !== "1") {
    const fx = await runFixture(browser);
    const lineHits = fx.rows.filter((r) => r.check === "line");
    const labelHits = fx.rows.filter((r) => r.check === "label");
    ok("selftest: the CROSSER text crossing the 400u path fires (line)", lineHits.some((r) => r.site.includes("CROSSER")));
    ok("selftest: the EDGE-CROSS text poking the polygon's edge fires (line)", lineHits.some((r) => r.site.includes("EDGE-CROSS")));
    ok("selftest: INSIDE-OK inside the open rect stays silent (boxes are w4's law)", !lineHits.some((r) => r.site.includes("INSIDE-OK")));
    ok("selftest: NEIGHBOR beside the path stays silent", !lineHits.some((r) => r.site.includes("NEIGHBOR")));
    ok("selftest: OVERLAP-A ∩ OVERLAP-B fires (label)", labelHits.some((r) => r.site.includes("OVERLAP-A") && r.site.includes("OVERLAP-B")));
    ok("selftest: CROSSER vs NEIGHBOR stay silent (label)", !labelHits.some((r) => r.site.includes("CROSSER")));
    ok("selftest: the 22u-pitch STACKED pair stays silent — cell overlap, INK clear (the ink model)", !labelHits.some((r) => r.site.includes("STACKED")));
  }

  if (!skipped) {
    const t0 = Date.now();
    for (const { w, h, mobile } of WIDTHS) {
      for (const lang of LOCALES) {
        for (const c of CONCEPTS) {
          const ctx = await browser.newContext({
            viewport: { width: w, height: h },
            deviceScaleFactor: mobile ? 2 : 1,
            isMobile: mobile,
            hasTouch: mobile,
          });
          await ctx.addInitScript(SEED);
          const page = await ctx.newPage();
          const url = `${server.base}/${lang}/networking/${c.id}`;
          try {
            await page.goto(url, { waitUntil: "load", timeout: 45_000 });
          } catch {
            rows.push({ course: c.course, id: c.id, w, lang, step: 0, check: "load", site: "navigation timeout", detail: url });
            await ctx.close();
            continue;
          }
          await page.waitForSelector("svg.dw-stage-svg, svg[viewBox='0 0 960 540']", { timeout: 20_000 }).catch(() => {});
          await page.evaluate(() => document.fonts.ready).catch(() => {});
          const found = await walkSteps(page, lang);
          for (const f of found)
            rows.push({ course: c.course, id: c.id, w, lang, step: f.step, check: f.check, site: f.site, detail: f.detail });
          if (found.length) {
            const p = join(shotsDir, `fl1-${c.id}-${lang}-${w}-s${found[0].step}.png`);
            await page.screenshot({ path: p }).catch(() => {});
          }
          await ctx.close();
        }
      }
    }

    /* ranked worst-first work order (the D18 print) */
    const perConcept = new Map();
    for (const r of rows) {
      const k = `${r.course}/${r.id}`;
      perConcept.set(k, (perConcept.get(k) || 0) + 1);
    }
    const ranked = [...perConcept.entries()].sort((a, b) => b[1] - a[1]);
    console.log(`FL1-box2 census: ${rows.length} crossing rows across ${perConcept.size} concepts (${Math.round((Date.now() - t0) / 1000)}s)`);
    for (const [k, n] of ranked.slice(0, 24)) console.log(`   ${String(n).padStart(3)}  ${k}`);
    for (const r of rows.slice(0, 80))
      console.log(`   ✗ ${r.course}/${r.id}@${r.w}/${r.lang}/s${r.step} ${r.check}: ${r.site} — ${r.detail}`);
    if (rows.length > 80) console.log(`   … +${rows.length - 80} more`);
    console.log(`shots: ${shotsDir}`);

    /* ---------- ratchet ---------- */
    if (FL1_RED) {
      const frozen = new Map(Object.entries(FL1_RED));
      const now = new Map();
      for (const r of rows) {
        const k = `${r.course}/${r.id}@${r.w}:${r.check}`;
        now.set(k, (now.get(k) || 0) + 1);
      }
      const unknown = [...now.keys()].filter((k) => !frozen.has(k));
      ok(`ratchet: no new failing sites outside the frozen birth list (${frozen.size} keys)`, unknown.length === 0);
      for (const u of unknown.slice(0, 10)) console.log(`   ✗ NEW: ${u}`);
      const grown = [...now.entries()].filter(([k, n]) => n > (frozen.get(k) || 0));
      ok("ratchet: every key's red count only shrank", grown.length === 0);
      for (const [k, n] of grown.slice(0, 10)) console.log(`   ✗ GREW: ${k} ${n} > ${frozen.get(k)}`);
      /* debt rows (other lanes' files) may remain, inside their frozen counts */
      const debtKeys = new Map(); // course/id → rows
      for (const r of rows) {
        const k = `${r.course}/${r.id}`;
        debtKeys.set(k, (debtKeys.get(k) || 0) + 1);
      }
      const owed = [...debtKeys.keys()].filter((k) => DEBT[k]);
      const mine = rows.filter((r) => !DEBT[`${r.course}/${r.id}`]);
      ok(`w2's lane is clean: 0 crossing rows outside the ${owed.length} debt concept(s)`, mine.length === 0);
      for (const r of mine.slice(0, 20)) console.log(`   ✗ MINE: ${r.course}/${r.id}@${r.w}/${r.lang}/s${r.step} ${r.check}: ${r.site}`);
      for (const k of owed) console.log(`   ⚠ DEBT ${k} → ${DEBT[k]} (${debtKeys.get(k)} rows)`);
      ok(
        `FL1 red list resolved — every w2 concept passes box 2 (birth had ${frozen.size} keys; debt ${owed.length})`,
        mine.length === 0
      );
    } else if (rows.length > 0) {
      console.log("BIRTH MODE — freeze the catalog into FL1_RED next commit (red-first evidence: law-red-birth.txt)");
    }
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
  try { writeFileSync(join(shotsDir, "rows.json"), JSON.stringify(rows, null, 1)); } catch { /* best effort */ }
}

const label = `FL1-box2 label-crossing law: ${rows.length === 0 ? "PASS" : `${rows.length} rows (birth / ratchet mode)`}${skipped ? " (env-skip)" : ""}`;
console.log(label);
process.exit(skipped ? 0 : rows.length === 0 ? 0 : 1);
