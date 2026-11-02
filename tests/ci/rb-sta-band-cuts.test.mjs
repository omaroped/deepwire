/*
 * RB-STA band cuts (w2c5) — ORDERS 16:00 (product findings on the
 * rb-see-think-act phone rows, 390 EN). Two clipping defects, one
 * per class, both born RED on the current tree:
 *
 *   CLASS A — the stage band clips the scene bottom: the MStaStage
 *   section (header + svg + border) is taller than the .dw-stage-
 *   frame visible band (240 px @390 / 184 px @360; frame overflow-y
 *   auto sits at scrollTop 0), so the svg's bottom slice is cut at
 *   rest — the s1 feedback plate ("feedback — the whole secret")
 *   renders with its second line sliced mid-glyph @390 EN and fully
 *   hidden @360. The law pins the ORDER's contract per lang × vw:
 *
 *       plate ⊂ svg ∩ frame visible box        (the plate is INSIDE
 *                                               the VISIBLE stage)
 *       every plate text line ⊂ plate inset
 *         by ≥ 4 px on all four sides          (the plate is sized
 *                                               to its text with
 *                                               ≥ 4 px air)
 *
 *   CLASS B — the narration card slices a line box mid-glyph: the
 *   .dw-narr-card visible band (200 px @390 / 152 px @360) ends
 *   mid-line of the aria-live narration paragraph (EN s1/s3 @390:
 *   1.5 px sliver; @360: ~10 px of the next line) — the paragraph
 *   reads as cut mid-sentence. The law pins the ORDER's contract
 *   ("make it fit or scroll") per lang × step × vw:
 *
 *       no <p> line box in the card straddles the band bottom
 *       (every rendered line is fully visible or fully hidden)
 *       AND when the card overflows it really scrolls
 *         (overflow-y auto + scrollHeight > clientHeight)
 *
 *   The d18-fit F3 floor (narration ≥ 4 lines @390 / 3 @360 against
 *   the dock) is untouched geometry — the fix must keep it green.
 *
 * Fail-closed: a missing stage frame / plate / card is red; a load
 * error is red. Slices via STA_VW= STA_LOC= STA_STEPS= (driver knobs
 * only — the unset default runs the full 8-row grid, the detector
 * math never changes). Census JSON via STA_OUT=<path>.
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after both classes are green.
 * The fix is LAYOUT, never text shrinking (the ≥ 12 px scene-text
 * floor and the authored viewBox units are untouched).
 *
 * Run: AUDIT_BASE_URL=http://localhost:4311 bun tests/ci/rb-sta-band-cuts.test.mjs
 */
import { launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

let failures = 0;
let rows = 0;
const redRows = [];
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 360, height: 740 },
];
const LOCALES = ["ar", "en"];
const STEPS = [1, 3]; /* s1 carries the feedback plate; s1+s3 are the ordered caption rows */

const vws = VIEWPORTS.filter((v) => !process.env.STA_VW || process.env.STA_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.STA_LOC || process.env.STA_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.STA_STEPS || process.env.STA_STEPS.split(",").map(Number).includes(s));

const MEASURE = () => {
  const out = {};
  const frame = document.querySelector(".dw-stage-frame");
  if (!frame) return { noFrame: true };
  const fr = frame.getBoundingClientRect();
  const svg = frame.querySelector("svg");
  if (!svg) return { noSvg: true };
  const sr = svg.getBoundingClientRect();
  /* the VISIBLE stage box = svg ∩ frame (the frame clips at scrollTop 0) */
  const vis = {
    t: Math.max(sr.top, fr.top), b: Math.min(sr.bottom, fr.bottom),
    l: Math.max(sr.left, fr.left), r: Math.min(sr.right, fr.right),
  };
  out.vis = { t: +vis.t.toFixed(1), b: +vis.b.toFixed(1), l: +vis.l.toFixed(1), r: +vis.r.toFixed(1) };
  /* the s1 feedback plate: the card-filled rect whose box holds the
     plate text zone (stage y 380..541, x ≤ 350) — the two feedback
     lines live inside it (the act node label sits at x ≈ 590, out) */
  const ux = (v) => (v - sr.left) / (sr.width / 960);
  const uy = (v) => (v - sr.top) / (sr.height / 540);
  const zone = (r) => uy(r.top) >= 380 && uy(r.bottom) <= 541 && ux(r.left) <= 350;
  let plate = null;
  const fbLines = [];
  for (const el of svg.querySelectorAll("rect")) {
    /* identify in STAGE units (getBBox): the plate is a w 200..360 ×
       h 90..160 card rect in the plate zone (post-fix h ≈ 134) */
    const b = el.getBBox();
    if (b.width < 200 || b.width > 360 || b.height < 90 || b.height > 160) continue;
    if (b.x < 0 || b.x > 100 || b.y < 380 || b.y > 420) continue;
    const fill = getComputedStyle(el).fill;
    if (fill === "none") continue;
    const r = el.getBoundingClientRect();
    plate = { t: +r.top.toFixed(1), b: +r.bottom.toFixed(1), l: +r.left.toFixed(1), r: +r.right.toFixed(1) };
  }
  for (const el of svg.querySelectorAll("text")) {
    const txt = (el.textContent || "").trim();
    if (!txt || el.getAttribute("x") === "-2000") continue;
    const r = el.getBoundingClientRect();
    if (r.height <= 0 || r.width <= 0) continue;
    if (!zone(r)) continue;
    fbLines.push({ txt: txt.slice(0, 30), t: +r.top.toFixed(1), b: +r.bottom.toFixed(1), l: +r.left.toFixed(1), r: +r.right.toFixed(1) });
  }
  out.plate = plate;
  out.fbLines = fbLines;
  /* class B: the narration card + every <p> line box vs every clip
     edge — a line is SLICED when a clipping ancestor's bottom edge
     cuts through its box (line.t + 1 < edge < line.b − 1). The edges
     start at the card band; the fix (a whole-line flow clamp) clips
     at its own boundary INSIDE the band, so the detector walks the
     real paint order instead of assuming the band is the only cut.
     ORDERS 20:00: overflow-y CLIP counts too — a clip ancestor cuts
     paint at its bottom exactly like hidden/auto/scroll (it just
     cannot scroll), so `visible` is the only non-edge. */
  const dlg = document.querySelector(".concept-overlay-dialog");
  const card = dlg ? dlg.querySelector(".dw-narr-card") : null;
  if (!card) return { ...out, noCard: true };
  const cr = card.getBoundingClientRect();
  const bandB = cr.bottom;
  const paras = [];
  for (const p of card.querySelectorAll("p")) {
    /* the clip edges this paragraph paints under: card band + every
       clipping ancestor up to the dialog (the flow wrapper included;
       auto/scroll/hidden/clip all cut paint — only visible does not) */
    const edges = [bandB];
    let anc = p.parentElement;
    while (anc && anc !== dlg && anc !== document.body) {
      const st = getComputedStyle(anc);
      if (st.overflowY !== "visible") {
        edges.push(anc.getBoundingClientRect().bottom);
      }
      anc = anc.parentElement;
    }
    const range = document.createRange();
    range.selectNodeContents(p);
    const rects = [...range.getClientRects()].filter((r) => r.width > 2 && r.height > 2);
    const lines = [];
    for (const r of rects) {
      const last = lines[lines.length - 1];
      if (last && Math.abs(last.t - r.top) < 3) last.b = Math.max(last.b, r.bottom);
      else lines.push({ t: r.top, b: r.bottom });
    }
    const sliced = [];
    /* the line paints inside the INTERSECTION of all ancestor clips:
       only the tightest (lowest) clip bottom can cut it — a line
       fully below an upper clip edge paints nothing at all */
    const minEdge = Math.min(...edges);
    for (const l of lines) {
      if (l.t + 1 < minEdge && minEdge < l.b - 1) { sliced.push({ t: +l.t.toFixed(1), b: +l.b.toFixed(1), edge: +minEdge.toFixed(1) }); }
    }
    if (lines.length) {
      paras.push({
        txt: (p.textContent || "").trim().slice(0, 34),
        lines: lines.length,
        sliced,
      });
    }
  }
  out.card = { t: +cr.top.toFixed(1), b: +bandB.toFixed(1) };
  out.paras = paras;
  const st = getComputedStyle(card);
  out.cardScroll = { oy: st.overflowY, sh: card.scrollHeight, ch: card.clientHeight };
  return out;
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP rb-sta-band-cuts — chromium unavailable in this environment");
  process.exit(0);
}
let server;
if (process.env.AUDIT_BASE_URL) {
  server = { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} };
} else {
  const ss = await import("./standalone-server.mjs");
  server = await ss.ensureStandaloneServer();
}
if (!server.up && !process.env.AUDIT_BASE_URL) {
  console.log("⊘ SKIP standalone server did not come up — environment, not code");
  process.exit(0);
}
const BASE = server.base;
const census = { rows: [] };

for (const vp of vws) {
  for (const loc of locs) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const step of steps) {
      const key = `rbsta-${loc}-${vp.width}-s${step}`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-see-think-act?step=${step}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(2200);
        const m = await page.evaluate(MEASURE);
        const row = { key, m };
        let ok = true;
        const why = [];
        if (m.noFrame || m.noSvg) { ok = false; why.push("no stage frame/svg (fail-closed)"); }
        else {
          /* CLASS A — the feedback plate (s1 only) */
          if (step === 1) {
            if (!m.plate) { ok = false; why.push("no feedback plate found (fail-closed)"); }
            else if (m.fbLines.length < 2) { ok = false; why.push(`plate text lines ${m.fbLines.length} < 2 (fail-closed)`); }
            else {
              if (!(m.plate.l >= m.vis.l - 0.5 && m.plate.r <= m.vis.r + 0.5 && m.plate.t >= m.vis.t - 0.5 && m.plate.b <= m.vis.b + 0.5)) {
                ok = false;
                why.push(`plate ${m.plate.t}..${m.plate.b} escapes visible stage ${m.vis.t}..${m.vis.b}`);
              }
              for (const ln of m.fbLines) {
                const air = {
                  l: +(ln.l - m.plate.l).toFixed(1), r: +(m.plate.r - ln.r).toFixed(1),
                  t: +(ln.t - m.plate.t).toFixed(1), b: +(m.plate.b - ln.b).toFixed(1),
                };
                const min = Math.min(air.l, air.r, air.t, air.b);
                if (min < 4) { ok = false; why.push(`"${ln.txt}" air ${min}px < 4 (${JSON.stringify(air)})`); }
              }
            }
          }
          /* CLASS B — the narration card's band */
          if (m.noCard) { ok = false; why.push("no narration card (fail-closed)"); }
          else {
            for (const p of m.paras) {
              if (p.sliced.length) {
                ok = false;
                why.push(`band ${m.card.b} slices ${p.sliced.length} line box(es) of "${p.txt}" ${JSON.stringify(p.sliced)}`);
              }
            }
            if (!(m.cardScroll.oy === "auto" || m.cardScroll.oy === "scroll")) { ok = false; why.push(`card overflow-y ${m.cardScroll.oy} — must scroll`); }
            if (m.cardScroll.sh <= m.cardScroll.ch + 1) { ok = false; why.push("card does not overflow but content sits below — inconsistent"); }
          }
        }
        if (!ok) {
          redRows.push(`${key}: ${why.join(" | ")}`);
          expect(key, false, `— ${why.join(" | ")}`);
        } else {
          expect(key, true);
        }
        census.rows.push(row);
      } catch (e) {
        redRows.push(`${key}: ERROR ${String(e).slice(0, 100)}`);
        expect(key, false, String(e).slice(0, 100));
      }
    }
    await ctx.close();
  }
}

if (process.env.STA_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.STA_OUT)), { recursive: true });
  fs.writeFileSync(process.env.STA_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.STA_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/RB-STA-BAND");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.STA_TAG || "both";
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-${verdict}-${tag}.txt`), [
  `# rb-sta-band-cuts ${verdict} — ${new Date().toISOString()}`,
  `class A: plate ⊂ visible stage ∧ every plate line ⊂ plate inset ≥ 4 px — s1 × AR+EN × 390+360`,
  `class B: no narration-card <p> line box straddles the band bottom ∧ the overflowing card scrolls — s1+s3 × AR+EN × 390+360`,
  `slices: STA_VW=${process.env.STA_VW || "*"} STA_LOC=${process.env.STA_LOC || "*"} STA_STEPS=${process.env.STA_STEPS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nrb-sta-band-cuts: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/RB-STA-BAND/law-${verdict}-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
