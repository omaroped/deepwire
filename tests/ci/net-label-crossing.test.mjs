/*
 * NET LABEL-CROSSING LAW — FINISH-LINE §1 box 2 (claim docs/team/claims/FL1-w2.md).
 *
 *   Run: bun tests/ci/net-label-crossing.test.mjs   (browser law; env-skip without chromium)
 *
 * THE BOX, verbatim: "No label crosses a line or another label, at 1440,
 * 390 and 360 (`bbox ∩ polyline = ∅`)." Networking concepts first — this
 * run covers the 15 networking concepts (the w2 lane); robotics/python
 * join the corpus in a later widening of this law, one lane at a time.
 *
 * METHOD — MEASURED, not modeled. The accepted static gates (scene-overlap)
 * model text boxes from authored literals, which is right for the phone
 * steps' source-level laws; a polyline crossing is a pixel question at
 * THREE viewports, so this law measures the REAL rendered frame: the
 * production standalone build + chromium, reduced-motion (the §7 still
 * frame), fonts ready, every guided step deep-linked (?step=N). In-page:
 *   A. label bbox ∩ stroke corridor — every visible SVG <text> bbox in the
 *      960×540 stage vs samples along every stroked path/line/polyline/
 *      polygon/ring at ~3 px; the stroke band may graze the glyph box by
 *      BAND_GRACE (0.75 px) before it is a crossing.
 *   B. label bbox ∩ label bbox — any two visible stage texts intruding
 *      > TEXT_TOL (2 px) on BOTH axes.
 *   C. line pass-through of a pill body — the dns-s4 w3 class: a stroke
 *      that ENTERS and EXITS a chip pill (rx≈h/2) instead of breaking
 *      behind it. A wire ENDING at the pill is a legitimate termination
 *      (run confined to the path-end 14 %).
 *   D. label bbox ∩ pill body — a foreign label riding another label's
 *      pill (> 2 px both axes; the pill's own label is center-exempt).
 *
 * BORN RED (law-first, ORDERS discipline): run 1 catalogs the true failing
 * list into docs/evidence/D/FL1/law-red.txt; the list is frozen into
 * FL1_RED below and may only shrink. NOT wired into test:ci until the
 * list is empty (d18-landscape / net-truth precedent: a red law on dev
 * would break every teammate's battery — it wires in the final commit).
 *
 * HONEST SCOPE NOTES (disclosed, not silent):
 *   - The GUIDED scene surface (5 steps) is the corpus; the ?mode=loop
 *     ambient variants are FINISH-LINE §2's lane and are not scanned.
 *   - Travelers: a packet pill riding its wire is the DESIGN (LAWS
 *     moving-element-corridor law). Under reduced motion framer settles
 *     one-shots at their FINAL pose (packets park by the server, off the
 *     wire), so the settled frame shows the design truth; if a design
 *     intent still lands a rider on a line, it gets a NAMED allow-list
 *     entry with why+owner — debt you can see, never a tolerance.
 *   - HTML panel text (MRow) fit is scene-overlap's wired domain (390);
 *     this law judges the STAGE (the 960×540 svg) at all three widths.
 *   - Selftest: the detector is proven on the live DOM by injecting a
 *     wire-through-label, an overlapping label pair and a pill
 *     pass-through on a real page, then asserting all three fire. The
 *     probe function source is string-embedded into the page function
 *     (evaluate cannot close over module scope).
 */
import { mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";

const COURSE = "networking";
const VIEWPORTS = [[1440, 900], [390, 844], [360, 740]];
/* DEEP-LINK CORRECTNESS (w8's 97741dc0 pattern, the rb-label-crossing twin):
   the concept island's ?step= grammar is 1-BASED (parseStepParam clamps <1 → 1
   — src/lib/deep-link.ts; concept-player onStepChange writes step1Based). The
   birth scans deep-linked ?step=0..4: step 0 clamped onto index 0 (a duplicate
   scan) and the LAST step (index 4 = ?step=5) of every networking concept was
   NEVER scanned. Rows' `step` field is the DEEP-LINKED ?step value (1-based;
   rendered index = step − 1). NET_STEP=<n> scans a single deep-linked step
   (the addendum driver knob, like w8's RB_STEP / the CONCEPTS filter). */
const NET_STEP = parseInt(process.env.NET_STEP || "0", 10);
const STEPS = [1, 2, 3, 4, 5].filter((s) => !NET_STEP || s === NET_STEP);
const NET_VW = parseInt(process.env.NET_VW || "0", 10);
const VIEWPORTS_RUN = VIEWPORTS.filter(([w]) => !NET_VW || w === NET_VW);
const TEXT_TOL = 2;      // px intrusion on BOTH axes → label∩label
const BAND_GRACE = 0.75; // px of stroke-band/glyph-box graze tolerated
const SETTLE_MS = 2400;  // past every one-shot entrance at reduce (d18 bar)
const SHOT_CAP = 80;     // birth-run evidence screenshots

/* ---------- in-page probe (runs in the page; self-contained) ---------- */
function probe() {
  /* page-side constants — the probe must be fully self-contained (evaluate
     cannot close over module scope) */
  const SAMPLE_PX = 3;     // sampling step along each path
  const MAX_SAMPLES = 700;
  const trim = (s) => (s.length > 28 ? s.slice(0, 27) + "…" : s);
  const ri = (n) => Math.round(n);
  const out = { texts: 0, lines: 0, pills: 0, findings: [] };
  const seen = new Set();
  const push = (kind, detail, sig) => {
    const k = kind + "|" + sig;
    if (seen.has(k)) return;
    seen.add(k);
    out.findings.push({ kind, detail, sig });
  };
  const VB = new Set(["0 0 960 540", "0 0 390 680"]); // landscape stage + nat's portrait phone stage (nat-scene-mobile.tsx)
  const stages = [...document.querySelectorAll("svg")].filter((s) => VB.has((s.getAttribute("viewBox") || "").replace(/\s+/g, " ")));
  const stage = stages.find((s) => (s.getBoundingClientRect().width || 0) > 80);
  const VBW = stage ? parseFloat(stage.getAttribute("viewBox").split(" ")[2]) : 960;
  if (!stage) {
    out.findings.push({ kind: "stage-missing", detail: "no rendered stage svg on the page (the concept may be phoneHidden — the CSS-swapped phone note renders instead)", sig: "stage" });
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
       height is 0) — the box floor is for text/pills only */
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

  /* pill classification in STAGE UNITS: authored rx≈h/2 must be compared
     against the unit height, not the rendered px height (the dns s3 probe
     caught the px version filtering out every chip). */
  const unit = stage.getBoundingClientRect().width / VBW || 1;
  const pills = [];
  const occluders = []; /* opaque boxes that HIDE what paints beneath them */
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
    const cs = getComputedStyle(rc);
    const opaque = alphaOf(cs.fill) >= 0.9;
    const rx = parseFloat(rc.getAttribute("rx") || "0");
    const hU = r.height / unit, wU = r.width / unit;
    if (hU >= 14 && hU <= 60 && wU > hU && Math.abs(rx - hU / 2) <= 1.2) pills.push({ r, el: rc, opaque });
    if (opaque) occluders.push({ r, el: rc });
  }
  out.pills = pills.length;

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
     sample inside such a box is not visible to the learner — the dns-s4
     defect class is the REVERSE paint order (stroke over pill), which
     stays a finding. The selftest pins both orders. */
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

  /* C. line pass-through of a pill body (enter AND exit ≠ termination).
      Occlusion-aware: a run the learner cannot see (hidden behind an
      opaque box painted after the line) is not a visible defect. */
  for (const P of pills) {
    const pr = { x: P.r.x + 1, y: P.r.y + 1, right: P.r.right - 1, bottom: P.r.bottom - 1 };
    for (const L of lines) {
      const runs = [];
      let cur = null;
      for (const s of pts(L.el, L.len)) {
        const inside = s.x >= pr.x && s.x <= pr.right && s.y >= pr.y && s.y <= pr.bottom && !hiddenBy(L.el, s.x, s.y);
        if (inside) { if (!cur) cur = { t0: s.t, t1: s.t }; else cur.t1 = s.t; }
        else if (cur) { runs.push(cur); cur = null; }
      }
      if (cur) runs.push(cur);
      for (const run of runs) {
        if (run.t0 > 0.14 && run.t1 < 0.86) {
          push(
            "line-through-pill",
            `a ${L.tag} sw=${L.sw.toFixed(1)} runs through a pill (${ri(P.r.x)},${ri(P.r.y)} ${ri(P.r.width)}×${ri(P.r.height)}) between t=${run.t0.toFixed(2)}..${run.t1.toFixed(2)} — break the stroke behind the pill (dns-s4 class)`,
            `pill@${ri(P.r.x)},${ri(P.r.y)}|${L.tag}@${ri(L.r.x)},${ri(L.r.y)},${ri(L.r.width)}x${ri(L.r.height)}`
          );
        }
      }
    }
  }

  /* D. label bbox ∩ pill body (the pill's own label is center-exempt) */
  for (const P of pills) {
    for (const T of texts) {
      const cx = T.r.x + T.r.width / 2, cy = T.r.y + T.r.height / 2;
      if (cx >= P.r.x && cx <= P.r.right && cy >= P.r.y && cy <= P.r.bottom) continue;
      const ox = Math.min(T.r.right, P.r.right) - Math.max(T.r.x, P.r.x);
      const oy = Math.min(T.r.bottom, P.r.bottom) - Math.max(T.r.y, P.r.y);
      if (ox > 2 && oy > 2) {
        push(
          "label-crosses-pill",
          `«${trim(T.str)}» (${ri(T.r.x)},${ri(T.r.y)}) rides a pill at (${ri(P.r.x)},${ri(P.r.y)}) by ${ox.toFixed(0)}×${oy.toFixed(0)} px`,
          `${trim(T.str)}@${ri(T.r.x)},${ri(T.r.y)}|pill@${ri(P.r.x)},${ri(P.r.y)}`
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
  /* 1. a wire straight through the target label's center */
  const p1 = document.createElementNS(NS, "path");
  p1.setAttribute("d", "M " + toStage(r.x - 80, r.y + r.height / 2) + " L " + toStage(r.right + 80, r.y + r.height / 2));
  p1.setAttribute("stroke", "#ff0000");
  p1.setAttribute("stroke-width", "2");
  p1.setAttribute("fill", "none");
  stage.appendChild(p1);
  /* 2. a cloned label overlapping the target by >2px both axes */
  const t2 = target.cloneNode(true);
  const sx = ctm.a ? 1 / ctm.a : 1, sy = ctm.d ? 1 / ctm.d : 1;
  const bx = parseFloat(target.getAttribute("x") || "0"), by = parseFloat(target.getAttribute("y") || "0");
  t2.setAttribute("x", String(bx + r.width * 0.4 * sx));
  t2.setAttribute("y", String(by + r.height * 0.35 * sy));
  stage.appendChild(t2);
  /* 3. a pill with a line entering and exiting its middle — the line
     paints AFTER the pill (the dns-s4 desktop order) → must FIRE */
  const g = document.createElementNS(NS, "g");
  const pr = document.createElementNS(NS, "rect");
  pr.setAttribute("x", "20"); pr.setAttribute("y", "500");
  pr.setAttribute("width", "160"); pr.setAttribute("height", "30");
  pr.setAttribute("rx", "15");
  pr.setAttribute("fill", "var(--card)"); pr.setAttribute("stroke", "var(--net-cyan)");
  const l1 = document.createElementNS(NS, "path");
  l1.setAttribute("d", "M -60 515 L 260 515");
  l1.setAttribute("stroke", "var(--net-cyan)"); l1.setAttribute("stroke-width", "2"); l1.setAttribute("fill", "none");
  g.appendChild(pr); g.appendChild(l1);
  stage.appendChild(g);
  /* 4. the SAME geometry with the REVERSE paint order — the line first,
     the opaque pill after (the occluded class) → must stay SILENT */
  const g2 = document.createElementNS(NS, "g");
  const l2 = document.createElementNS(NS, "path");
  l2.setAttribute("d", "M 240 555 L 520 555");
  l2.setAttribute("stroke", "var(--net-violet)"); l2.setAttribute("stroke-width", "2"); l2.setAttribute("fill", "none");
  const pr2 = document.createElementNS(NS, "rect");
  pr2.setAttribute("x", "300"); pr2.setAttribute("y", "540");
  pr2.setAttribute("width", "160"); pr2.setAttribute("height", "30");
  pr2.setAttribute("rx", "15");
  pr2.setAttribute("fill", "var(--card)"); pr2.setAttribute("stroke", "var(--net-violet)");
  g2.appendChild(l2); g2.appendChild(pr2);
  stage.appendChild(g2);
  const findings = probe().findings;
  const occludedSilent = !findings.some((f) => f.sig.startsWith("pill@300,540"));
  p1.remove(); t2.remove(); g.remove(); g2.remove();
  return { injected: true, findings, occludedSilent };
})();`
);

/* ---------- driver ---------- */
const server = await ensureStandaloneServer();
/* CONCEPTS=tcp-udp,tls — a per-concept filter for fix-round verification
   (the full corpus is the default; the ratchet still judges every run) */
const ONLY = (process.env.CONCEPTS || "").split(",").map((s) => s.trim()).filter(Boolean);
const concepts = GENERATED_CONCEPTS.filter((c) => c.course === COURSE && (ONLY.length === 0 || ONLY.includes(c.id)));
ok(`the standalone production server is up`, server.up);
ok(
  `the networking corpus is present (${GENERATED_CONCEPTS.filter((c) => c.course === COURSE).length} concepts, ${concepts.length} in this run)`,
  GENERATED_CONCEPTS.filter((c) => c.course === COURSE).length === 15 && concepts.length > 0
);

let browser = null;
let skipped = false;
const rows = []; // { id, vw, lang, step, kind, detail, sig }
let hiddenSkips = 0;
const shotsDir = mkdtempSync(join(tmpdir(), "dw-fl1-shots-"));
let shots = 0;

if (!server.up) skipped = true;
if (!skipped) {
  browser = await launchChromium();
  if (!browser) skipped = true;
}

if (!skipped) {
  /* selftest FIRST — a detector that cannot see an injected defect must
     fail the run in seconds, not after a 26-minute corpus pass. */
  const sctx0 = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const spage = await sctx0.newPage();
  await spage.goto(`${server.base}/ar/networking/dns?step=1`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await spage.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
  await spage.waitForTimeout(SETTLE_MS);
  const st = await spage.evaluate(selftestFn);
  const kinds = new Set((st.findings || []).map((f) => f.kind));
  await sctx0.close();
  ok("selftest: the injector ran on a live stage", Boolean(st.injected));
  ok("selftest: the injected wire-through-label FIRES", kinds.has("label-crosses-line"));
  ok("selftest: the injected overlapping-label pair FIRES", kinds.has("label-crosses-label"));
  ok("selftest: the injected pill pass-through (stroke over pill) FIRES", kinds.has("line-through-pill"));
  ok("selftest: the occluded pass-through (pill over stroke) stays SILENT", Boolean(st.occludedSilent));
  if (failures() > 0) {
    console.log("net-label-crossing: ✗ the detector failed its own selftest — no corpus numbers are trustworthy this run");
    await browser.close();
    process.exit(1);
  }

  for (const [w, h] of VIEWPORTS_RUN) {
    for (const lang of ["ar", "en"]) {
      /* a FRESH browser per pass: ~450 navigations degrade the renderers
         (the run-3 lesson — the en@360 pass flaked stage-after-stage on
         one long-lived browser); six short-lived browsers stay honest */
      await browser.close().catch(() => {});
      browser = await launchChromium();
      if (!browser) { console.log("net-label-crossing: ⊘ browser died mid-run — pass skipped"); continue; }
      const ctx = await browser.newContext({
        viewport: { width: w, height: h },
        reducedMotion: "reduce",
        deviceScaleFactor: 1,
      });
      const page = await ctx.newPage();
      for (const c of concepts) {
        for (const n of STEPS) {
          let pageFindings = [];
          try {
            await page.goto(`${server.base}/${lang}/${c.course}/${c.id}?step=${n}`, {
              waitUntil: "domcontentloaded",
              timeout: 30000,
            });
            await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
            await page.evaluate(() => (document.fonts ? document.fonts.ready : null)).catch(() => {});
            await page.waitForTimeout(SETTLE_MS);
            let m = await page.evaluate(probe);
            /* one retry on a missing stage: the stage chunk lazy-loads and
               a loaded box can miss the 20 s window once — a flake must
               not read as a finding (the packets@390 lesson) */
            if (m.findings.length === 1 && m.findings[0].kind === "stage-missing") {
              await page.goto(`${server.base}/${lang}/${c.course}/${c.id}?step=${n}`, {
                waitUntil: "domcontentloaded",
                timeout: 30000,
              });
              await page.waitForSelector("svg", { timeout: 25000 }).catch(() => {});
              await page.waitForTimeout(SETTLE_MS + 800);
              m = await page.evaluate(probe);
            }
            /* phoneHidden concepts swap the scene for the phone note below
               md (w3's un-hide lane) — no stage = nothing to judge on the
               phone; a DISCLOSED skip, never a red row */
            const hiddenPhone = c.phoneHidden && w < 640;
            pageFindings = m.findings.filter((f) => !(hiddenPhone && f.kind === "stage-missing"));
            if (hiddenPhone && m.findings.some((f) => f.kind === "stage-missing")) hiddenSkips++;
            for (const f of pageFindings) {
              rows.push({ id: c.id, vw: w, lang, step: n, kind: f.kind, detail: f.detail, sig: f.sig });
              console.log(`  RED ${c.id} s${n} ${lang}@${w} [${f.kind}] ${f.detail}`);
            }
          } catch (e) {
            rows.push({ id: c.id, vw: w, lang, step: n, kind: "probe-error", detail: String(e).split("\n")[0].slice(0, 140), sig: "err" });
          }
          if (pageFindings.length && shots < SHOT_CAP) {
            const p = join(shotsDir, `fl1-${c.id}-s${n}-${lang}-${w}.png`);
            await page.screenshot({ path: p }).catch(() => {});
            shots++;
          }
        }
        console.log(`  · ${lang}@${w} ${c.id}: done`);
      }
      await ctx.close();
    }
  }
  await browser.close().catch(() => {});
}

/* ---------- ratchet (d18-phone pattern): the birth catalog may only shrink ---------- */
const FL1_RED_BIRTH = {
  /* FROZEN at the s1-s4 phone-corpus addendum birth (w2c5, 2026-11-01T1910Z):
     132 defect rows over s1-s4 at 390+360, ar+en, cataloged in
     docs/evidence/D/FL1/addendum-s1-s4/ (rows-*.json + logs + birth/).
     The nat phone pass (390/360) hung the browser in both locales —
     disclosed environment rows (log-nat-*.txt), not frozen defects.
     The probe-error row (browser closed mid-wait) is an env flake, not
     a defect — not frozen. Keys only shrink as fixes land. */
  "dhcp@360:ar:s3:label-crosses-label:البوابة: ⁦192.168.1.1⁩@174,380|⁦DNS: 8.8.8.8 · 1.1.1.1⁩@156,393": 1,
  "dhcp@360:ar:s3:label-crosses-label:العنوان: ⁦192.168.1.50⁩@162,354|القناع: ⁦255.255.255.0⁩@161,367": 1,
  "dhcp@360:ar:s3:label-crosses-label:القناع: ⁦255.255.255.0⁩@161,367|البوابة: ⁦192.168.1.1⁩@174,380": 1,
  "dhcp@360:ar:s3:label-crosses-label:⁦DNS: 8.8.8.8 · 1.1.1.1⁩@156,393|مدة الإيجار: 24 ساعة@180,406": 1,
  "dhcp@360:ar:s4:label-crosses-line:DHCP@51,317|line@68,320,0x87": 1,
  "dhcp@360:en:s3:label-crosses-label:Address: 192.168.1.50@83,347|Mask: 255.255.255.0@83,360": 1,
  "dhcp@360:en:s3:label-crosses-label:DNS: 8.8.8.8 · 1.1.1.1@83,386|Lease: 24 hours@83,398": 1,
  "dhcp@360:en:s3:label-crosses-label:Gateway: 192.168.1.1@83,373|DNS: 8.8.8.8 · 1.1.1.1@83,386": 1,
  "dhcp@360:en:s3:label-crosses-label:Mask: 255.255.255.0@83,360|Gateway: 192.168.1.1@83,373": 1,
  "dhcp@360:en:s4:label-crosses-line:DHCP@276,310|line@292,313,0x87": 1,
  "dhcp@390:ar:s3:label-crosses-label:البوابة: ⁦192.168.1.1⁩@187,365|⁦DNS: 8.8.8.8 · 1.1.1.1⁩@169,380": 1,
  "dhcp@390:ar:s3:label-crosses-label:العنوان: ⁦192.168.1.50⁩@175,337|القناع: ⁦255.255.255.0⁩@173,351": 1,
  "dhcp@390:ar:s3:label-crosses-label:القناع: ⁦255.255.255.0⁩@173,351|البوابة: ⁦192.168.1.1⁩@187,365": 1,
  "dhcp@390:ar:s3:label-crosses-label:باقة العرض (Offer)@144,322|العنوان: ⁦192.168.1.50⁩@175,337": 1,
  "dhcp@390:ar:s3:label-crosses-label:⁦DNS: 8.8.8.8 · 1.1.1.1⁩@169,380|مدة الإيجار: 24 ساعة@192,394": 1,
  "dhcp@390:ar:s4:label-crosses-line:DHCP@54,296|line@72,301,0x95": 1,
  "dhcp@390:en:s3:label-crosses-label:Address: 192.168.1.50@89,356|Mask: 255.255.255.0@89,370": 1,
  "dhcp@390:en:s3:label-crosses-label:DNS: 8.8.8.8 · 1.1.1.1@89,398|Lease: 24 hours@89,412": 1,
  "dhcp@390:en:s3:label-crosses-label:Gateway: 192.168.1.1@89,384|DNS: 8.8.8.8 · 1.1.1.1@89,398": 1,
  "dhcp@390:en:s3:label-crosses-label:Mask: 255.255.255.0@89,370|Gateway: 192.168.1.1@89,384": 1,
  "dhcp@390:en:s3:label-crosses-label:the Offer bundle@145,340|Address: 192.168.1.50@89,356": 1,
  "dhcp@390:en:s4:label-crosses-line:DHCP@301,315|line@318,319,0x95": 1,
  "http-https@360:ar:s2:label-crosses-label:HTTP/1.1 200 OK@171,261|Content-Type: text/html@150,275": 1,
  "http-https@360:ar:s4:label-crosses-label:200@273,252|نجاح@291,275": 1,
  "http-https@360:ar:s4:label-crosses-label:301@125,252|تحويل دائم@114,275": 1,
  "http-https@360:ar:s4:label-crosses-label:404@273,319|لا وجود للعنوان@243,342": 1,
  "http-https@360:ar:s4:label-crosses-label:500@125,319|تعثر في الخادم@103,342": 1,
  "http-https@360:en:s2:label-crosses-label:HTTP/1.1 200 OK@79,258|Content-Type: text/html@79,272": 1,
  "http-https@360:en:s4:label-crosses-label:200@48,248|success@48,272": 1,
  "http-https@360:en:s4:label-crosses-label:301@196,248|permanent redirect@196,272": 1,
  "http-https@360:en:s4:label-crosses-label:404@48,316|not found@48,339": 1,
  "http-https@360:en:s4:label-crosses-label:500@196,316|server stumbled@196,339": 1,
  "http-https@390:ar:s1:label-crosses-label:Host: example.com@185,366|User-Agent: Firefox@186,381": 1,
  "http-https@390:ar:s1:label-crosses-label:User-Agent: Firefox@186,381|Accept-Language: ar@177,395": 1,
  "http-https@390:ar:s2:label-crosses-label:HTTP/1.1 200 OK@182,263|Content-Type: text/html@166,278": 1,
  "http-https@390:ar:s3:label-crosses-label:أفعال الطلب —@157,234|كل فعل تصرف مختلف على المور…@100,249": 1,
  "http-https@390:ar:s4:label-crosses-label:200@297,254|نجاح@315,278": 1,
  "http-https@390:ar:s4:label-crosses-label:301@135,254|تحويل دائم@124,278": 1,
  "http-https@390:ar:s4:label-crosses-label:404@297,328|لا وجود للعنوان@264,352": 1,
  "http-https@390:ar:s4:label-crosses-label:500@135,328|تعثر في الخادم@113,352": 1,
  "http-https@390:en:s1:label-crosses-label:Host: example.com@91,363|User-Agent: Firefox@91,377": 1,
  "http-https@390:en:s1:label-crosses-label:User-Agent: Firefox@91,377|Accept-Language: ar@91,392": 1,
  "http-https@390:en:s2:label-crosses-label:HTTP/1.1 200 OK@84,260|Content-Type: text/html@84,275": 1,
  "http-https@390:en:s3:label-crosses-label:the request verbs —@138,231|each a different action on …@67,246": 1,
  "http-https@390:en:s4:label-crosses-label:200@51,250|success@51,275": 1,
  "http-https@390:en:s4:label-crosses-label:301@213,250|permanent redirect@213,275": 1,
  "http-https@390:en:s4:label-crosses-label:404@51,324|not found@51,349": 1,
  "http-https@390:en:s4:label-crosses-label:500@213,324|server stumbled@213,349": 1,
  "ip-address@360:ar:s3:label-crosses-pill:32@192,282|pill@158,265": 1,
  "ip-address@360:ar:s3:label-crosses-pill:64@152,282|pill@158,265": 1,
  "ip-address@360:en:s3:label-crosses-pill:32@192,275|pill@158,258": 1,
  "ip-address@360:en:s3:label-crosses-pill:64@152,275|pill@158,258": 1,
  "ip-address@390:ar:s3:label-crosses-pill:32@209,285|pill@170,266": 1,
  "ip-address@390:ar:s3:label-crosses-pill:64@165,285|pill@170,266": 1,
  "ip-address@390:en:s3:label-crosses-pill:32@209,277|pill@170,259": 1,
  "ip-address@390:en:s3:label-crosses-pill:64@165,277|pill@170,259": 1,
  "mac-address@360:ar:s4:label-crosses-line:الهاتف@184,321|path@89,302,184x19": 1,
  "mac-address@360:en:s4:label-crosses-line:phone@184,318|path@89,299,184x19": 1,
  "mac-address@360:en:s4:label-crosses-line:switch@46,298|path@81,293,96x27": 1,
  "mac-address@390:ar:s4:label-crosses-label:MAC الهاتف → منفذ 2@125,289|MAC الحاسوب → منفذ 5@125,304": 1,
  "mac-address@390:ar:s4:label-crosses-line:الهاتف@199,329|path@95,309,202x21": 1,
  "mac-address@390:en:s4:label-crosses-label:phone MAC → port 2@125,286|laptop MAC → port 5@125,301": 1,
  "mac-address@390:en:s4:label-crosses-line:phone@199,326|path@95,306,202x21": 1,
  "mac-address@390:en:s4:label-crosses-line:switch@47,304|path@87,300,105x30": 1,
  "packets@390:ar:s2:label-crosses-label:192.168.1.10@49,326|الوجهة@49,341": 1,
  "packets@390:ar:s2:label-crosses-label:93.184.216.34@49,357|الترتيب@49,373": 1,
  "packets@390:en:s2:label-crosses-label:192.168.1.10@49,323|Destination@49,338": 1,
  "packets@390:en:s2:label-crosses-label:93.184.216.34@49,354|Sequence@49,370": 1,
  "ports@390:ar:s1:label-crosses-line:جهازكم@268,309|line@274,309,25x0": 1,
  "ports@390:ar:s1:label-crosses-line:جهازكم@268,309|line@280,304,0x5": 1,
  "ports@390:ar:s1:label-crosses-line:جهازكم@268,309|line@293,304,0x5": 1,
  "ports@390:en:s1:label-crosses-line:your device@202,306|line@225,306,25x0": 1,
  "ports@390:en:s1:label-crosses-line:your device@202,306|line@231,300,0x5": 1,
  "ports@390:en:s1:label-crosses-line:your device@202,306|line@243,300,0x5": 1,
  "router-switch@390:en:s3:label-crosses-line:broadcast-domain fence@194,314|line@223,231,0x82": 1,
  "subnetting@360:ar:s1:label-crosses-line:.11@156,310|circle@166,311,29x29": 1,
  "subnetting@360:ar:s1:label-crosses-line:.12@222,310|circle@138,284,83x83": 1,
  "subnetting@360:ar:s1:label-crosses-line:.15@156,352|circle@138,284,83x83": 1,
  "subnetting@360:ar:s1:label-crosses-line:.15@156,352|circle@151,297,58x58": 1,
  "subnetting@360:en:s1:label-crosses-line:.11@156,307|circle@166,308,29x29": 1,
  "subnetting@360:en:s1:label-crosses-line:.12@222,307|circle@138,281,83x83": 1,
  "subnetting@360:en:s1:label-crosses-line:.15@156,348|circle@138,281,83x83": 1,
  "subnetting@360:en:s1:label-crosses-line:.15@156,348|circle@151,293,58x58": 1,
  "subnetting@360:en:s1:label-crosses-line:one broadcast domain@55,272|circle@138,281,83x83": 1,
  "subnetting@390:ar:s1:label-crosses-line:.11@168,317|circle@163,303,63x63": 1,
  "subnetting@390:ar:s1:label-crosses-line:.11@168,317|circle@179,319,32x32": 1,
  "subnetting@390:ar:s1:label-crosses-line:.12@240,317|circle@149,289,92x92": 1,
  "subnetting@390:ar:s1:label-crosses-line:.15@168,363|circle@149,289,92x92": 1,
  "subnetting@390:ar:s1:label-crosses-line:.15@168,363|circle@163,303,63x63": 1,
  "subnetting@390:ar:s4:label-crosses-label:192.168.1.0@81,365|عنوان الشبكة@87,381": 1,
  "subnetting@390:ar:s4:label-crosses-label:192.168.1.63@229,365|عنوان البث@244,381": 1,
  "subnetting@390:ar:s4:label-crosses-label:محجوز@101,350|192.168.1.0@81,365": 1,
  "subnetting@390:ar:s4:label-crosses-label:محجوز@252,350|192.168.1.63@229,365": 1,
  "subnetting@390:en:s1:label-crosses-line:.11@168,314|circle@163,300,63x63": 1,
  "subnetting@390:en:s1:label-crosses-line:.11@168,314|circle@179,316,32x32": 1,
  "subnetting@390:en:s1:label-crosses-line:.12@240,314|circle@149,286,92x92": 1,
  "subnetting@390:en:s1:label-crosses-line:.15@168,359|circle@149,286,92x92": 1,
  "subnetting@390:en:s1:label-crosses-line:.15@168,359|circle@163,300,63x63": 1,
  "subnetting@390:en:s1:label-crosses-line:one broadcast domain@58,275|circle@149,286,92x92": 1,
  "subnetting@390:en:s4:label-crosses-label:192.168.1.0@81,362|network address@70,377": 1,
  "subnetting@390:en:s4:label-crosses-label:192.168.1.63@229,362|broadcast address@216,377": 1,
  "subnetting@390:en:s4:label-crosses-label:reserved@244,346|192.168.1.63@229,362": 1,
  "subnetting@390:en:s4:label-crosses-label:reserved@93,346|192.168.1.0@81,362": 1,
  "tcp-udp@360:ar:s2:label-crosses-line:الخادم@47,278|line@65,293,0x101": 1,
  "tcp-udp@360:ar:s2:label-crosses-line:العميل@278,278|line@296,293,0x101": 1,
  "tcp-udp@360:ar:s3:label-crosses-line:الخادم@50,272|line@65,287,0x110": 1,
  "tcp-udp@360:ar:s3:label-crosses-line:العميل@280,272|line@296,287,0x110": 1,
  "tcp-udp@360:ar:s4:label-crosses-line:datagram 1@96,293|line@65,303,231x0": 1,
  "tcp-udp@360:ar:s4:label-crosses-line:datagram 2@96,314|line@65,324,231x0": 1,
  "tcp-udp@360:ar:s4:label-crosses-line:datagram 4@96,355|line@65,365,231x0": 1,
  "tcp-udp@360:ar:s4:label-crosses-line:datagram 5@96,376|line@65,385,231x0": 1,
  "tcp-udp@360:ar:s4:label-crosses-line:الخادم@50,277|line@65,292,0x105": 1,
  "tcp-udp@360:ar:s4:label-crosses-line:العميل@280,277|line@296,292,0x105": 1,
  "tcp-udp@360:ar:s4:label-crosses-line:ضاعت — ولا إعادة إرسال@42,334|line@65,292,0x105": 1,
  "tcp-udp@390:ar:s2:label-crosses-line:الخادم@50,283|line@68,300,0x111": 1,
  "tcp-udp@390:ar:s2:label-crosses-line:العميل@303,283|line@322,300,0x111": 1,
  "tcp-udp@390:ar:s3:label-crosses-line:الخادم@51,276|line@68,293,0x120": 1,
  "tcp-udp@390:ar:s3:label-crosses-line:العميل@304,276|line@322,293,0x120": 1,
  "tcp-udp@390:ar:s4:label-crosses-line:datagram 1@108,300|line@68,310,254x0": 1,
  "tcp-udp@390:ar:s4:label-crosses-line:datagram 2@108,322|line@68,333,254x0": 1,
  "tcp-udp@390:ar:s4:label-crosses-line:datagram 4@108,367|line@68,378,254x0": 1,
  "tcp-udp@390:ar:s4:label-crosses-line:datagram 5@108,390|line@68,400,254x0": 1,
  "tcp-udp@390:ar:s4:label-crosses-line:الخادم@51,281|line@68,297,0x115": 1,
  "tcp-udp@390:ar:s4:label-crosses-line:العميل@304,281|line@322,297,0x115": 1,
  "tcp-udp@390:ar:s4:label-crosses-line:ضاعت — ولا إعادة إرسال@48,345|line@68,297,0x115": 1,
  "vpn@360:ar:s1:label-crosses-line:المتلصص@273,303|path@282,287,27x17": 1,
  "vpn@360:en:s1:label-crosses-line:the snoop@37,295|path@51,280,27x17": 1,
  "vpn@360:en:s4:label-crosses-line:VPN gateway@186,356|line@199,272,0x141": 1,
  "vpn@390:ar:s1:label-crosses-line:المتلصص@297,281|path@307,264,29x19": 1,
  "vpn@390:en:s1:label-crosses-line:the snoop@40,299|path@54,283,29x19": 1,
  "vpn@390:en:s4:label-crosses-line:VPN gateway@204,365|line@216,274,0x155": 1,
  "vpn@390:en:s4:label-crosses-line:the reply returns wrapped@96,417|line@216,274,0x155": 1
};
const keyOf = (r) => `${r.id}@${r.vw}:${r.lang}:s${r.step}:${r.kind}:${r.sig}`;
const frozen = new Map(Object.entries(FL1_RED_BIRTH));
if (frozen.size > 0) {
  const seenNow = new Map();
  for (const r of rows) seenNow.set(keyOf(r), (seenNow.get(keyOf(r)) || 0) + 1);
  const unknown = [...seenNow.keys()].filter((k) => !frozen.has(k));
  const grown = [...frozen.entries()].filter(([k, v]) => (seenNow.get(k) || 0) > v);
  ok(`FL1 ratchet: no new failing sites outside the frozen birth list (${frozen.size} keys)`, unknown.length === 0);
  if (unknown.length) for (const k of unknown.slice(0, 12)) console.log(`  NEW ${k}`);
  ok("FL1 ratchet: every key's red count only shrank", grown.length === 0);
  if (unknown.length || grown.length) console.log(`  shots dir (evidence): ${shotsDir}`);
}

/* ---------- report ---------- */
if (process.env.FL1_JSON) {
  const { writeFileSync } = await import("node:fs");
  writeFileSync(process.env.FL1_JSON, JSON.stringify(rows, null, 1));
  console.log(`  catalog rows → ${process.env.FL1_JSON}`);
}
const byKind = new Map();
for (const r of rows) byKind.set(r.kind, (byKind.get(r.kind) || 0) + 1);
for (const [k, v] of [...byKind.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v}`);
const perConcept = new Map();
for (const r of rows) perConcept.set(r.id, (perConcept.get(r.id) || 0) + 1);
console.log(
  `net-label-crossing: ${concepts.length} concepts × ${STEPS.length} steps × ${VIEWPORTS_RUN.map((v) => v[0]).join("/")} px × ar+en — ` +
    `${rows.length} finding row(s) across ${perConcept.size} concepts` +
    (rows.length ? ` (worst: ${[...perConcept.entries()].sort((a, b) => b[1] - a[1])[0].join(" = ")})` : "") +
    (hiddenSkips ? ` — ${hiddenSkips} phoneHidden page(s) skipped-with-reason (w3's un-hide lane)` : "") +
    (shots ? ` — ${shots} birth frame(s) in ${shotsDir}` : "")
);
console.log(
  rows.length === 0
    ? "net-label-crossing: ✓ bbox ∩ polyline = ∅ and label ∩ label = ∅ on every scanned frame"
    : "net-label-crossing: ✗ findings above — fix networking-first, one concept per commit, evidence per the claim"
);
if (skipped) console.log("net-label-crossing: ⊘ browser phase skipped, environment not code (same env-skip the other browser laws use)");
process.exit(failures() > 0 || (!skipped && rows.length > 0) ? 1 : 0);
