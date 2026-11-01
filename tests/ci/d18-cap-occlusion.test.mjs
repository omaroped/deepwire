/*
 * D18 cap-occlusion (w0b) — ORDERS 08:58 (systemic finding, w0b lane;
 * Director IM 09:45): at 390/360 the IN-SCENE caption card hides the
 * scene — dns s3 (at 390 only the resolver shows; at 360 the card fills
 * the whole stage), tcp-udp s2 (at 360 the card covers all three
 * handshake arrows; at 390 it clips the ACK pill), router-switch (the
 * 08:18 finding), and w5's RB3 frames measured the same defect on the
 * rb-fsm chips (card 323..427 vs chip 345..363 at the pulse peak).
 *
 * ONE law over EVERY phone-visible concept × EVERY guided step (1–5)
 * at BOTH portrait viewports (390×844, 360×740) in AR AND EN:
 *
 *     card bbox ∩ (nodes ∪ connectors ∪ labels) = ∅
 *
 *   card   = the scene's own caption card, the shared MPanel teaching
 *            panel (marker class dw-scene-cap). The law finds it in
 *            EITHER home: inside the stage frame (the born-red
 *            geometry, f5e4034e's catalog) or docked below the stage
 *            in the narration card (the ORDERS 08:58 fix, §7b r2) —
 *            so a regression that pulls the card back over the scene
 *            is measured again.
 *   nodes ∪ connectors ∪ labels = every rendered shape/text in the
 *            scene svg(s) inside the stage frame — circle, ellipse,
 *            line, path, polyline, polygon, rect, text, use — except:
 *            defs descendants, invisible paint (fill+stroke none,
 *            opacity 0, display none), degenerate zero boxes, and the
 *            full-bleed backdrop plates (≥ 94 % of the svg box in BOTH
 *            axes and anchored to its origin — the StageBg sheet and
 *            hairline frame; background is not content). Everything
 *            else that is drawn — including DWG plates, fences, zones
 *            — is content and must stay visible.
 *   ∩      = screen-rect overlap with a 1 px grace on the card's box
 *            (the F6 ±1 convention). A row is red when ANY of the two
 *            settled reads shows an overlap (animated chips pulsing
 *            under the card are caught at either sample).
 *
 * Fail-closed: a missing stage frame is red; a load error is red. A
 * composition with NO in-scene card has nothing that can hide the
 * scene — the row passes and is DISCLOSED as "no-card" in the census
 * (never silent): today the python compositions (pure-SVG, their
 * readout card is drawn inside the svg at authored coordinates) and
 * every other non-MPanel scene.
 *
 * BORN RED, UNWIRED (this commit): package.json untouched; the law
 * wires at the END of test:ci only after the layout fix lands and the
 * full catalog is green. The fix is LAYOUT (the card leaves the stage
 * — ORDERS 08:58: «put the card below the stage or collapse it on
 * phones»), never text shrinking (the ≥ 12 px scene-text floor and
 * w2c's authored viewBox units are untouched) and never skipped cases.
 *
 * Census JSON via CAP_OUT=<path>; concept/step/viewport/locale slices
 * via CAP_ONLY=, CAP_STEPS=, CAP_VW=, CAP_LOC= (driver knobs only —
 * the unset default always runs the full catalog, the detector math
 * never changes). Evidence: docs/evidence/D/D18-cap-occlusion/.
 *
 * Run: bun tests/ci/d18-cap-occlusion.test.mjs
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));
const { isPhoneHidden } = await import("file://" + path.join(repo, "src/content/modules.ts"));

let failures = 0;
let rows = 0;
let noCardRows = 0;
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
const STEPS = [1, 2, 3, 4, 5]; /* the ?step= grammar is 1-based (deep-link.ts) */

const ids = Object.keys(CONCEPT_SEEDS).filter((x) => !isPhoneHidden(x)
  && (!process.env.CAP_ONLY || process.env.CAP_ONLY.split(",").includes(x)));
const vws = VIEWPORTS.filter((v) => !process.env.CAP_VW || process.env.CAP_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.CAP_LOC || process.env.CAP_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.CAP_STEPS || process.env.CAP_STEPS.split(",").map(Number).includes(s));

/* in-page measurement — runs twice per row (read A after settle, read B
   ~0.7 s later); the union and the overlap math are identical in both */
const MEASURE = () => {
  const frame = document.querySelector(".dw-stage-frame");
  if (!frame) return { noFrame: true };
  const dlgEl = document.querySelector(".concept-overlay-dialog");
  const cap = document.querySelector(".dw-stage-frame .dw-scene-cap")
    || (dlgEl ? dlgEl.querySelector(".dw-narr-card .dw-scene-cap") : null);
  if (!cap) return { noCard: true };
  const rr = (el) => {
    const r = el.getBoundingClientRect();
    return { t: r.top, b: r.bottom, l: r.left, r: r.right };
  };
  const card = rr(cap);
  /* 1 px grace on the card's painted box — touching edges are not a cover */
  const box = { t: card.t + 1, b: card.b - 1, l: card.l + 1, r: card.r - 1 };
  const out = {
    where: frame.contains(cap) ? "in-frame" : "docked",
    card: { t: +card.t.toFixed(1), b: +card.b.toFixed(1), l: +card.l.toFixed(1), r: +card.r.toFixed(1) },
    svgCount: 0,
    shapes: 0,
    hits: [],
  };
  const SEL = "circle,ellipse,line,path,polyline,polygon,rect,text,use";
  for (const svg of frame.querySelectorAll("svg")) {
    const vb = (svg.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
    if (vb.length !== 4 || !(vb[2] > 0) || !(vb[3] > 0)) continue; /* chrome icons are not the scene */
    out.svgCount++;
    const sr = svg.getBoundingClientRect();
    if (sr.width <= 0 || sr.height <= 0) continue;
    for (const el of svg.querySelectorAll(SEL)) {
      if (el.closest("defs")) continue;
      const st = getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden") continue;
      const fillNone = st.fill === "none" || (st.fill === "transparent");
      const strokeNone = st.stroke === "none" || (st.stroke === "transparent");
      if (fillNone && strokeNone && el.tagName.toLowerCase() !== "text") continue;
      if (+st.opacity === 0) continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 && r.height <= 0) continue;
      /* full-bleed backdrop plates: ≥ 94 % of the svg box in BOTH axes,
         anchored to the svg origin (StageBg sheet + hairline frame) —
         background is not content */
      const covW = r.width / sr.width, covH = r.height / sr.height;
      const offX = Math.abs(r.left - sr.left) / sr.width, offY = Math.abs(r.top - sr.top) / sr.height;
      if (covW >= 0.94 && covH >= 0.94 && offX <= 0.02 && offY <= 0.02) continue;
      out.shapes++;
      if (r.left < box.r && r.right > box.l && r.top < box.b && r.bottom > box.t) {
        out.hits.push({
          tag: el.tagName.toLowerCase(),
          txt: el.tagName.toLowerCase() === "text" ? (el.textContent || "").trim().slice(0, 24) : undefined,
          r: { t: +r.top.toFixed(1), b: +r.bottom.toFixed(1), l: +r.left.toFixed(1), r: +r.right.toFixed(1) },
        });
      }
    }
  }
  return out;
};

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP d18-cap-occlusion — chromium unavailable in this environment");
  process.exit(0);
}
const server = process.env.AUDIT_BASE_URL
  ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
  : await ensureStandaloneServer();
if (!server.up && !process.env.AUDIT_BASE_URL) {
  console.log("⊘ SKIP standalone server did not come up — environment, not code");
  process.exit(0);
}
const BASE = server.base;
const census = { rows: [] };

for (const vp of vws) {
  for (const loc of locs) {
    /* serviceWorkers blocked: the offline SW must never serve a stale
       build to the law — the measurement is always the CURRENT tree */
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const id of ids) {
      const course = CONCEPT_SEEDS[id].module;
      for (const step of steps) {
        const key = `${loc}-${vp.width}-s${step}-${id}`;
        rows++;
        try {
          await page.goto(`${BASE}/${loc}/${course}/${id}?step=${step}`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          /* settled enough for the layout rects: entrance delays ≤ ~0.5 s;
             read A, then read B after a beat — a row is red when EITHER
             read catches an overlap (animated chips pulse under the card) */
          await page.waitForTimeout(1800);
          const a = await page.evaluate(MEASURE);
          await page.waitForTimeout(700);
          const b = await page.evaluate(MEASURE);
          const m = { a, b };
          let ok;
          if (a.noFrame || b.noFrame) {
            ok = false;
            redRows.push(`${key}: no .dw-stage-frame`);
            expect(key, false, "— no .dw-stage-frame (fail-closed)");
          } else if (a.noCard && b.noCard) {
            ok = true;
            noCardRows++;
            census.rows.push({ key, verdict: "no-card" });
            console.log(`· ${key} no-card (nothing in-scene that could hide the scene)`);
          } else {
            const hits = [...(a.hits || []), ...(b.hits || [])];
            const dedup = new Map(hits.map((h) => [`${h.tag}:${h.r.t}:${h.r.l}:${h.txt ?? ""}`, h]));
            ok = dedup.size === 0;
            const row = {
              key,
              verdict: ok ? "ok" : "COVERED",
              where: a.where || b.where,
              card: (a.card || b.card),
              svgCount: (a.svgCount ?? b.svgCount),
              shapes: Math.max(a.shapes || 0, b.shapes || 0),
            };
            if (!ok) {
              row.hits = [...dedup.values()].slice(0, 8);
              const hitStr = [...dedup.values()].slice(0, 3).map((h) => `${h.tag}${h.txt ? `"${h.txt}"` : ""}@${h.r.t}..${h.r.b}`).join(", ");
              redRows.push(`${key}: card ${row.card.t}..${row.card.b} covers ${dedup.size} shape(s) — ${hitStr}`);
              expect(key, false, `— card ${row.card.t}..${row.card.b} covers ${dedup.size} shape(s): ${hitStr}`);
            } else {
              expect(key, true);
            }
            census.rows.push(row);
          }
        } catch (e) {
          redRows.push(`${key}: ERROR ${String(e).slice(0, 100)}`);
          expect(key, false, String(e).slice(0, 100));
        }
      }
    }
    await ctx.close();
  }
}

if (process.env.CAP_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.CAP_OUT)), { recursive: true });
  fs.writeFileSync(process.env.CAP_OUT, JSON.stringify({ counted: rows, noCardRows, redRows: redRows.length, rows: census.rows }, null, 1) + "\n");
  console.log(`census → ${process.env.CAP_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/D18-cap-occlusion");
fs.mkdirSync(outDir, { recursive: true });
const tag = process.env.CAP_TAG || "both";
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-${verdict}-${tag}.txt`), [
  `# d18-cap-occlusion ${verdict} — ${new Date().toISOString()}`,
  `law: card bbox ∩ (nodes ∪ connectors ∪ labels) = ∅ — every phone-visible concept × step 1–5 × 390×844 + 360×740 × AR+EN`,
  `slices: CAP_ONLY=${process.env.CAP_ONLY || "*"} CAP_STEPS=${process.env.CAP_STEPS || "*"} CAP_VW=${process.env.CAP_VW || "*"} CAP_LOC=${process.env.CAP_LOC || "*"}`,
  `ROW COUNT: ${rows} rows (${noCardRows} no-card disclosed, ${redRows.length} red)`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));
console.log(`\nd18-cap-occlusion: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows (${noCardRows} no-card) — docs/evidence/D/D18-cap-occlusion/law-${verdict}-${tag}.txt`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
