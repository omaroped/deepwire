/*
 * RB-KINEMATICS LABEL-CROSSING LAW — the labelx census rows this lane
 * fixed (w6d; the w3e census 6d798b18 rows for rb-kinematics re-probed
 * BORN RED on the tip per ORDERS 06:26/07:40): 36 geometry rows on tip
 * 52a2a6e6 — the desktop s1 l1-dimension class (the label em box grazed
 * its own DimLine + the link callout crossed the joint-2 badge), the
 * s3 angles-in leader class (the tip sat inside the base badge's digit
 * em box, BOTH canvases), the s4 Triad axis-letter class (x on the
 * pedestal corner, y on its own axis line, BOTH canvases), the phone
 * s5 R-dimension class (the MixedLbl crossed the glyph's ground line
 * + hatching + the dim line's corridor), and the 360 AR 3-line hint
 * self-overlap. Scope: rb-kinematics (6 steps) × 1440/390/360 × ar+en.
 * The probe is the VERBATIM fl18 model — copied BYTE-VERBATIM from
 * tests/ci/labelx-robotics-class-a.test.mjs (itself a byte-for-byte
 * census-runner/fl18 extraction: w3e ← rb-label-crossing ← w2c's net
 * law e4a0c030) — the detector math is NOT re-authored. BORN RED on
 * the pre-fix tree (law-red banked under
 * docs/evidence/D/LABELX/w6d/rb-kinematics/), GREEN on the fixed tree,
 * wired as a strict test:ci tail append. Exits 1 while any geometry
 * finding or probe-error exists (fail-closed: an unmeasurable page is
 * a red, never a pass). The shared-chrome tick class (stage.tsx) stays
 * OUT of scope: the chrome element belongs to the chrome owner.
 *
 *   bun tests/ci/rb-kinematics-label-crossing.test.mjs
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const BASE_CONCEPTS = [
  /* rb-kinematics is the corpus's SIX-step concept (the runtime step
     table derives 6 from the content record — this constant only feeds
     the loop bound; the deep-link ?step is 1-based) */
  { course: "robotics", id: "rb-kinematics", steps: 6 },
];
const ALL_WIDTHS = [
  { tag: 1440, w: 1440, h: 900 },
  { tag: 390, w: 390, h: 844 },
  { tag: 360, w: 360, h: 740 },
];
const ALL_LANGS = ["ar", "en"];
/* driver knobs (opt-in, the census-runner convention): CI runs the FULL
   corpus — a knob-scoped local run never banks a green claim wider than
   its scope (banked chunks say their scope in the filename). */
const wantC = (process.env.LABELX_CONCEPTS || "").split(",").map((x) => x.trim()).filter(Boolean);
const wantW = (process.env.LABELX_WIDTHS || "").split(",").map((x) => parseInt(x, 10)).filter((x) => x > 0);
const wantL = (process.env.LABELX_LANGS || "").split(",").map((x) => x.trim()).filter(Boolean);
const CONCEPTS = wantC.length ? BASE_CONCEPTS.filter((c) => wantC.includes(c.id)) : BASE_CONCEPTS;
const WIDTHS = wantW.length ? ALL_WIDTHS.filter((W) => wantW.includes(W.tag)) : ALL_WIDTHS;
const LANGS = wantL.length ? ALL_LANGS.filter((l) => wantL.includes(l)) : ALL_LANGS;
const SETTLE_MS = 2400;

async function closeHard(browser) {
  try { await browser?.close(); } catch {}
}

let failures = 0;
const lines = [];
const serverUp = await ensureStandaloneServer();
if (!serverUp?.up) { console.error("law: the standalone server is down — fail-closed"); process.exit(1); }
let browser = await launchChromium();
if (!browser) { console.error("law: chromium not launchable — fail-closed"); process.exit(1); }

for (const W of WIDTHS) {
  for (const lang of LANGS) {
    let ctx = await browser.newContext({ viewport: { width: W.w, height: W.h }, reducedMotion: "reduce", deviceScaleFactor: 1 });
    let page = await ctx.newPage();
    for (const c of CONCEPTS) {
      for (let n = 1; n <= c.steps; n++) {
        const url = serverUp.base + "/" + lang + "/" + c.course + "/" + c.id + "?step=" + n;
        try {
          await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
          await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
          await page.evaluate(() => Promise.race([
            (document.fonts ? document.fonts.ready : Promise.resolve()),
            new Promise((r) => setTimeout(r, 6000)),
          ])).catch(() => {});
          await page.waitForTimeout(SETTLE_MS);
          let m = await page.evaluate(PROBE, { xLetter: Array.isArray(c.xLetterSteps) && c.xLetterSteps.includes(n) });
          if (m.findings.length === 1 && m.findings[0].kind === "stage-missing") {
            await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
            await page.waitForTimeout(SETTLE_MS + 800);
            m = await page.evaluate(PROBE, { xLetter: Array.isArray(c.xLetterSteps) && c.xLetterSteps.includes(n) });
          }
          for (const f of m.findings) {
            failures++;
            lines.push((f.kind === "stage-missing" ? "STAGE-MISSING" : "RED") + " " + c.course + "/" + c.id + " s" + n + " " + lang + "@" + W.tag + " [" + f.kind + "] " + f.detail);
          }
        } catch (e) {
          failures++;
          lines.push("ENV-FAIL " + c.course + "/" + c.id + " s" + n + " " + lang + "@" + W.tag + ": " + String(e).split("\n")[0].slice(0, 120));
        }
      }
    }
    await ctx.close().catch(() => {});
    await closeHard(browser);
    browser = await launchChromium();
    if (!browser) { console.error("law: chromium died between passes — fail-closed"); process.exit(1); }
  }
}
await closeHard(browser);
await serverUp.stop().catch(() => {}); /* driver hygiene: the spawned standalone must not leak across runs */

const out = process.env.LABELX_LAW_OUT || null;
const report = "LABELX class-A law — " + failures + " failure row(s)\n" + lines.join("\n") + "\n";
if (out) {
  const fs = await import("fs");
  const path = await import("path");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, report);
}
console.log(report);
console.log(failures === 0 ? "law: GREEN — 0 rows, exit 0" : "law: RED — " + failures + " row(s), exit 1");
process.exit(failures === 0 ? 0 : 1);

/* ===== the probe, VERBATIM from the LABELX census runner (docs/evidence/D/LABELX/w5c/labelx-census.mjs, itself a byte-for-byte fl18 extraction) =====
   RESTORED (ORDERS d6476521 round): the fl18 signature is `function probe(optsArg)`
   (fl18-net line 100) — the wired copy had dropped the parameter, so the in-page
   body's `optsArg` reference threw on every call and no row could ever measure.
   The parameter is back; the call sites now pass the opts object. */
function PROBE(optsArg) {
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
    /* the header's chrome clause, implemented: the BlueprintFrame's DWG
       tag (stage.tsx — the title block and its own border) belongs to
       the CHROME OWNER's lane, not this law's; its crossings are the
       chrome owner's rows (flagged to the Director in REPORTS). */
    const cls = (t.getAttribute("class") || "").split(/\s+/);
    if (cls.includes("dwg-title")) continue;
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

  if (opts.xLetter) {
    /* ORDERS 22:37 REOPENED 1: a hide is not a fix — the world-frame x
       axis letter must RENDER on the stage (the phone composition had
       omitted it). Presence = a visible text node reading exactly "x". */
    const hasX = texts.some((T) => T.str === "x");
    if (!hasX) {
      push("x-letter-missing", "the world-frame x axis letter is missing from the stage (a hide is not a fix)", "xletter@missing");
    }
  }

  return out;}
