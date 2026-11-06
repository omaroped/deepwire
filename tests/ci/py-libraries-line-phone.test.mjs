/* ============================================================
   PY-LIBRARIES — the D15-LINE PHONE law (Director 00:22 on red map
   89bc6901: the 40 census rows, py-libraries first): the running
   code line AND the variables table are ON the phone stage at
   390 AND 360, AR and EN, EVERY step (1..5), zero interaction.
   ============================================================
   Director 05:59 (the 09ccbb0d reject) adds three pixel classes to
   THIS law, born RED on 09ccbb0d, then GREEN:

   R-CLIP — nothing may be clipped by the bounded frame: every
   rendered geometry bbox (text / rect / ellipse / circle / path)
   must sit inside the frame's visible band (the svg box clipped to
   the .dw-stage-frame inner bottom). The 09ccbb0d s2..s5 authored
   the 390x680 canvas the frame only shows ~270 u of — the shelf,
   crates, PyPI cloud, giant cards and star constellation all clip.

   R-OVERLAP — no two contents may cross: pairwise max-axis air
   >= 1 px over (text, filled rect) with containment skips (a text
   inside its own panel/table/shelf/card is ITS label; same-cy
   cells of one container still need >= 1 px so the vars overprint
   is caught; wrapped hint lines are one block) — the highlight bar
   (paint-under-glyph contract) and the DWG plate chrome are
   excluded. Catches the 09ccbb0d s1 requests/module overprint, the
   stair-cards over the coder card, the s2 tag-on-box and the s4
   chip over the pd row.

   R-HINT (s1) — the top-of-stage block joined must EQUAL the
   s1Hint label (the 09ccbb0d compact sliced the wrap at 2 lines:
   "...lifts you to the high" — the sentence died mid-clause).

   R-CAPTION (s1) — L.reachCap must be VISIBLE on the stage: the
   09ccbb0d shelf rendered empty (the chip rode a landed-gate that
   never fires in the settled deep-link frame).

   The census rows below are UNCHANGED (the py-code-line oracle).
   ============================================================
   The defect (the accepted red map): at @390 the 390x680 mobile
   composition shows NO highlight bar and NO data-dw-vars table
   on any step — the code lived only in MCode bands (no bar)
   and the readout card (no data-dw-vars), so every step reds
   the D15 census line+vars checks (py-libraries: 20 rows AR+EN).
   The fix (the accepted D15-line phone idiom, py-oop r13 /
   py-functions r12 / py-files c1cec281): the shared PyCodePanel
   (bar on the running statement, size 16) + PyVarsTable ride
   every step — the geometry re-stacks, nothing shrinks below
   16 u, nothing hides.

   Checks per (lang x width x step), fail-closed:
   - the guided stage svg exists (the non-amb-anim .dw-stage-svg);
   - the highlight bar row's normalized text EQUALS the census
     line for that step (the py-code-line oracle, same numbers);
   - the variables table equals the census rows EXACTLY
     (order-sensitive) — a step with variable state and no table
     is the born defect;
   - R-CLIP / R-OVERLAP per combo; R-HINT + R-CAPTION at s1.
   Real page on the standalone production build, ?step=N 1-based
   (the FL88 harness), terms consent seeded, fonts settled.

   Slices via PF_VW= PF_LOC= PF_STEPS= (driver knobs only).
   Census JSON via PF_OUT=<path>. Evidence:
   docs/evidence/D/D15-line/py-libraries/ (law-line-phone-red.txt /
   law-line-phone-green.txt, banked per verdict).

   Run: bun tests/ci/py-libraries-line-phone.test.mjs
   ============================================================ */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";
import { PY_LIBRARIES_SCENE_LABELS } from "../../src/components/animations/python/py-libraries-labels.ts";

const repo = path.resolve(import.meta.dirname, "..", "..");

/* ---------- the census oracle (py-code-line.test.mjs, py-libraries) ---------- */
const CENSUS = [
  { line: "import requests", vars: [["requests", "module"]] },
  { line: "print(math.sqrt(16))", vars: [["math", "module"]] },
  { line: "import requests", vars: [["requests", "module"]] },
  { line: "import numpy as np", vars: [["requests", "module"], ["np", "module"], ["pd", "module"]] },
  { line: "import numpy as np", vars: [["requests", "module"], ["np", "module"]] },
];

const WIDTHS = [390, 360];
const HEIGHTS = { 390: 844, 360: 740 };
const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

const vws = WIDTHS.filter((w) => !process.env.PF_VW || process.env.PF_VW.split(",").map(Number).includes(w));
const locs = LOCALES.filter((l) => !process.env.PF_LOC || process.env.PF_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.PF_STEPS || process.env.PF_STEPS.split(",").map(Number).includes(s));

/* ---------- in-page extraction (the py-code-line extract, trimmed
   to the bar rows + vars rows — no caption walk) ---------- */
const extractInPage = () => {
  const norm = (s) =>
    String(s)
      .replace(/[\u2066-\u2069\u200e\u200f\u202a-\u202e]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return false;
    let eff = 1, node = el;
    for (let i = 0; i < 10 && node && eff >= 0.05; i++) {
      eff *= parseFloat(getComputedStyle(node).opacity || "1");
      node = node.parentElement;
    }
    return eff >= 0.05;
  };
  const probe = document.createElement("span");
  probe.style.color = "var(--mod-python)";
  probe.style.display = "none";
  document.body.appendChild(probe);
  const barColor = getComputedStyle(probe).color;
  probe.remove();

  const lines = [];
  for (const g of document.querySelectorAll('g[data-dw-code="true"]')) {
    if (!visible(g)) continue;
    const bars = [...g.querySelectorAll("rect")].filter((r) => {
      if (getComputedStyle(r).fill !== barColor) return false;
      const h = r.getBoundingClientRect().height;
      return h > 6 && h <= 30;
    });
    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, box: t.getBoundingClientRect() }))
      .filter((e) => visible(e.t));
    for (const bar of bars) {
      const bb = bar.getBoundingClientRect();
      let best = null, bestOv = 0;
      for (const e of texts) {
        const ov = Math.min(bb.bottom, e.box.bottom) - Math.max(bb.top, e.box.top);
        if (ov > bestOv && e.box.height > 0 && ov > e.box.height * 0.5) {
          bestOv = ov; best = e;
        }
      }
      if (!best) continue;
      const conts = [...g.querySelectorAll("[data-dw-cont]")]
        .map((c) => ({ box: c.getBoundingClientRect(), txt: norm(c.textContent), el: c }))
        .filter((c) => c.txt.length > 0 && visible(c.el) && c.box.top >= bb.bottom - 6)
        .sort((a, b) => a.box.top - b.box.top)
        .map((c) => c.txt);
      lines.push([norm(best.t.textContent), ...conts].join(" "));
    }
  }
  const tables = [];
  for (const g of document.querySelectorAll('g[data-dw-vars="true"]')) {
    if (!visible(g)) continue;
    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, box: t.getBoundingClientRect() }))
      .filter((e) => visible(e.t) && norm(e.t.textContent).length > 0);
    const groups = [];
    for (const e of texts) {
      const cy = e.box.top + e.box.height / 2;
      const g0 = groups.find((gr) => Math.abs(gr.cy - cy) < 4);
      if (g0) { g0.items.push(e); g0.cy = (g0.cy + cy) / 2; }
      else groups.push({ cy, items: [e] });
    }
    const kept = [];
    for (const gr of [...groups].sort((a, b) => a.cy - b.cy)) {
      if (gr.items.length < 2) {
        if (kept.length) {
          const txt = norm(gr.items.map((e) => e.t.textContent).join(" "));
          if (txt.length > 0) kept[kept.length - 1][1] = `${kept[kept.length - 1][1]} ${txt}`.trim();
        }
        continue;
      }
      gr.items.sort((a, b) => (a.box.left + a.box.width / 2) - (b.box.left + b.box.width / 2));
      const name = norm(gr.items[0].t.textContent);
      const value = norm(gr.items[gr.items.length - 1].t.textContent);
      const row = [name, value];
      kept.push(row); tables.push(row);
    }
  }
  return { lines, tables };
};

/* ---------- the 05:59 pixel extraction: clip + overlap + the s1
   top block (all coordinates relative to the svg box) ---------- */
const geoInPage = () => {
  const norm = (s) =>
    String(s)
      .replace(/[\u2066-\u2069\u200e\u200f\u202a-\u202e]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const svg = document.querySelector("svg.dw-stage-svg");
  const sb = svg.getBoundingClientRect();
  const frame = svg.closest(".dw-stage-frame");
  let innerBottom = sb.bottom;
  if (frame) {
    const fb = frame.getBoundingClientRect();
    const cs = getComputedStyle(frame);
    innerBottom = Math.min(sb.bottom, fb.bottom - (parseFloat(cs.borderBottomWidth) || 0));
  }
  const probe = document.createElement("span");
  probe.style.color = "var(--mod-python)";
  probe.style.display = "none";
  document.body.appendChild(probe);
  const barColor = getComputedStyle(probe).color;
  probe.remove();
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1.5 || r.height < 1.5) return false;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return false;
    let eff = 1, node = el;
    for (let i = 0; i < 12 && node && node !== svg.parentElement && eff >= 0.05; i++) {
      eff *= parseFloat(getComputedStyle(node).opacity || "1");
      node = node.parentElement;
    }
    return eff >= 0.05;
  };
  const rel = (r) => ({ l: r.left - sb.left, t: r.top - sb.top, r: r.right - sb.left, b: r.bottom - sb.top });
  const texts = [], rects = [], geom = [];
  for (const t of svg.querySelectorAll("text")) {
    if (!visible(t)) continue;
    if (String(t.getAttribute("class") || "").includes("dwg-title")) continue;
    const b = rel(t.getBoundingClientRect());
    const e = { kind: "text", l: b.l, t: b.t, r: b.r, b: b.b, txt: norm(t.textContent), cy: (b.t + b.b) / 2 };
    if (e.txt.length > 0) { texts.push(e); geom.push(e); }
  }
  for (const rc of svg.querySelectorAll("rect")) {
    const bb = rc.getBoundingClientRect();
    if (bb.width >= sb.width - 4 && bb.height >= sb.height - 4) continue; /* backdrop strata */
    if (!visible(rc)) continue;
    const b = rel(bb);
    const fill = getComputedStyle(rc).fill;
    const e = { kind: "rect", l: b.l, t: b.t, r: b.r, b: b.b, fill };
    geom.push(e);
    /* the highlight bar is the paint-UNDER-glyph contract, not a wall */
    if (fill !== "none" && !(fill === barColor && bb.height <= 30)) rects.push(e);
  }
  for (const el of svg.querySelectorAll("ellipse, circle, path")) {
    if (!visible(el)) continue;
    const b = rel(el.getBoundingClientRect());
    geom.push({ kind: "shape", l: b.l, t: b.t, r: b.r, b: b.b });
  }
  /* the top block: texts above the first code card top (the
     title-card-air lane def) — the s1 hint lines */
  let cardTop = null;
  for (const g of svg.querySelectorAll('g[data-dw-code="true"]')) {
    const inner = g.querySelector("rect");
    if (inner && g.querySelector("text")) { cardTop = inner.getBoundingClientRect().top - sb.top; break; }
  }
  const topBlock = cardTop == null ? [] : texts.filter((e) => e.t < cardTop - 0.5).sort((a, b) => a.t - b.t);
  return { svgW: sb.width, svgH: sb.height, innerBottom: innerBottom - sb.top, texts, rects, geom, topBlock };
};

/* ---------- the overlap verdict, computed from the extraction ---------- */
const overlapRows = (G) => {
  const air = (a, b) => Math.max(Math.max(a.l - b.r, b.l - a.r), Math.max(a.t - b.b, b.t - a.b));
  const inside = (a, b, tol) => a.l >= b.l - tol && a.r <= b.r + tol && a.t >= b.t - tol && a.b <= b.b + tol;
  const bad = [];
  /* container: the smallest filled rect holding the text (tol 3 px) */
  const containerOf = (t) => {
    let best = null;
    for (const rc of G.rects) {
      if (inside(t, rc, 3) && (!best || rc.r - rc.l < best.r - best.l)) best = rc;
    }
    return best;
  };
  const conts = G.texts.map((t) => containerOf(t));
  /* (c) rect x rect */
  for (let i = 0; i < G.rects.length; i++) {
    for (let j = i + 1; j < G.rects.length; j++) {
      const a = G.rects[i], b = G.rects[j];
      if (inside(a, b, 2) || inside(b, a, 2)) continue;
      if (air(a, b) < 1) bad.push(`rect(${a.l.toFixed(0)},${a.t.toFixed(0)} ${(a.r - a.l).toFixed(0)}x${(a.b - a.t).toFixed(0)}) x rect(${b.l.toFixed(0)},${b.t.toFixed(0)} ${(b.r - b.l).toFixed(0)}x${(b.b - b.t).toFixed(0)}) air ${air(a, b).toFixed(1)}px`);
    }
  }
  /* (b) text x foreign rect */
  for (let i = 0; i < G.texts.length; i++) {
    const t = G.texts[i];
    for (const rc of G.rects) {
      if (inside(t, rc, 3)) continue;
      if (air(t, rc) < 1) bad.push(`text "${t.txt.slice(0, 24)}" x rect(${rc.l.toFixed(0)},${rc.t.toFixed(0)}) air ${air(t, rc).toFixed(1)}px`);
    }
  }
  /* (a) text x text: same container + same row (cy within 4 px) still
     needs >= 1 px (the vars overprint); otherwise same-block wrapped
     lines (v-overlap >= 2 px) are one label and skip */
  for (let i = 0; i < G.texts.length; i++) {
    for (let j = i + 1; j < G.texts.length; j++) {
      const a = G.texts[i], b = G.texts[j];
      const ca = conts[i], cb = conts[j];
      if (ca && cb && ca === cb && Math.abs(a.cy - b.cy) > 4) continue; /* separate rows of one container */
      if (!ca && !cb) {
        const vOv = Math.min(a.b, b.b) - Math.max(a.t, b.t);
        const xOv = Math.min(a.r, b.r) - Math.max(a.l, b.l);
        if (vOv >= 2 && xOv > 0) continue; /* one wrapped block */
      }
      if (air(a, b) < 1) bad.push(`text "${a.txt.slice(0, 20)}" x text "${b.txt.slice(0, 20)}" air ${air(a, b).toFixed(1)}px`);
    }
  }
  return bad;
};

/* ---------- main ---------- */
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

let failures = 0;
let rows = 0;
const redRows = [];

const server = await ensureStandaloneServer();
if (!server.up) { console.error("✗ the standalone server did not come up"); process.exit(1); }
const browser = await launchChromium();
if (!browser) { console.error("✗ chromium unavailable"); await server.stop(); process.exit(1); }

try {
  for (const lang of locs) {
    for (const w of vws) {
      let ctx = null;
      try {
        ctx = await browser.newContext({ viewport: { width: w, height: HEIGHTS[w] }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: "block" });
      } catch { failures++; redRows.push(`ctx ${lang} ${w}: browser context unavailable (env)`); console.log(`✗ ctx ${lang} ${w} — browser context unavailable (env)`); continue; }
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      for (const s of steps) {
        const name = `s${s} ${lang} ${w}`;
        const spec = CENSUS[s - 1];
        try {
          await page.goto(`${server.base}/${lang}/python/py-libraries?step=${s}`, { waitUntil: "load", timeout: 45_000 });
          await page.waitForSelector("svg.dw-stage-svg", { timeout: 30_000 });
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(2800); /* entrance settle — the first view, zero interaction */
          const m = await page.evaluate(extractInPage);
          const why = [];
          if (m.lines.length === 0) why.push("line: no highlighted code line anywhere on the stage");
          else if (!m.lines.includes(spec.line)) why.push(`line: highlighted [${m.lines.join(" ; ")}] ≠ census «${spec.line}»`);
          if (m.tables.length === 0) why.push("vars: no variables table on the stage");
          else if (JSON.stringify(m.tables) !== JSON.stringify(spec.vars)) why.push(`vars: table ${JSON.stringify(m.tables)} ≠ census ${JSON.stringify(spec.vars)}`);
          if (why.length) { failures++; redRows.push(`${name} census: ${why.join(" | ")}`); console.log(`✗ ${name} census — ${why.join(" | ")}`); }
          else console.log(`✓ ${name} census`);

          /* ---- the 05:59 pixel rows ---- */
          rows++;
          const G = await page.evaluate(geoInPage);
          const pwhy = [];
          for (const g of G.geom) {
            if (g.l < -1 || g.t < -1 || g.r > G.svgW + 1 || g.b > G.innerBottom + 1)
              { pwhy.push(`clip: ${g.kind} (${g.l.toFixed(0)},${g.t.toFixed(0)}..${g.r.toFixed(0)},${g.b.toFixed(0)}) outside the visible band (svg ${G.svgW.toFixed(0)}x${G.svgH.toFixed(0)}, innerBottom ${G.innerBottom.toFixed(0)})`); break; }
          }
          const obad = overlapRows(G);
          if (obad.length) pwhy.push(`overlap: ${obad.slice(0, 3).join(" | ")}${obad.length > 3 ? ` (+${obad.length - 3} more)` : ""}`);
          if (s === 1) {
            const joined = G.topBlock.map((e) => e.txt).join(" ");
            const want = String(PY_LIBRARIES_SCENE_LABELS[lang].s1Hint).replace(/[\u2066-\u2069\u200e\u200f\u202a-\u202e]/g, "").replace(/\s+/g, " ").trim();
            if (joined !== want) pwhy.push(`hint: the top block [${joined.slice(0, 60)}…] ≠ the s1Hint label («${want.slice(0, 60)}…»)`);
            const cap = String(PY_LIBRARIES_SCENE_LABELS[lang].reachCap).replace(/[\u2066-\u2069\u200e\u200f\u202a-\u202e]/g, "").replace(/\s+/g, " ").trim();
            /* the caption may wrap to two lines — its words must ALL be on stage */
            if (!G.texts.map((e) => e.txt).join(" ").includes(cap)) pwhy.push(`caption: L.reachCap («${cap}») is not visible on the stage — the high shelf renders empty`);
          }
          rows++;
          if (pwhy.length) { failures++; redRows.push(`${name} pixels: ${pwhy.join(" | ")}`); console.log(`✗ ${name} pixels — ${pwhy.join(" | ")}`); }
          else console.log(`✓ ${name} pixels`);
        } catch (e) {
          failures++; redRows.push(`${name}: ERROR ${String(e).slice(0, 120)}`);
          console.log(`✗ ${name} — ${String(e).slice(0, 120)}`);
        }
      }
      await ctx.close().catch(() => {});
    }
  }
} finally {
  await browser.close().catch(() => {});
  await server.stop().catch(() => {});
}

if (process.env.PF_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(process.env.PF_OUT)), { recursive: true });
  fs.writeFileSync(process.env.PF_OUT, JSON.stringify({ counted: rows, redRows: redRows.length, redRows }, null, 1) + "\n");
  console.log(`census → ${process.env.PF_OUT}`);
}
const outDir = path.join(repo, "docs/evidence/D/D15-line/py-libraries");
fs.mkdirSync(outDir, { recursive: true });
const verdict = failures ? "red" : "green";
fs.writeFileSync(path.join(outDir, `law-line-phone-${verdict}.txt`), [
  `# py-libraries line+vars phone law ${verdict} — ${new Date().toISOString()}`,
  `contract: the running line (highlight bar row == census) AND the variables table (exact census rows) are on the phone stage — 390+360 x AR+EN x s1..s5, zero interaction (D15-line, red map 89bc6901)`,
  `contract 05:59: no clip by the bounded frame, no content overlap (>= 1 px max-axis air), the s1 hint renders COMPLETE, L.reachCap visible — born RED on 09ccbb0d, then GREEN`,
  `slices: PF_VW=${process.env.PF_VW || "*"} PF_LOC=${process.env.PF_LOC || "*"} PF_STEPS=${process.env.PF_STEPS || "*"}`,
  `ROW COUNT: ${rows} rows, ${redRows.length} red`,
  ...redRows,
  "",
].join("\n"));
console.log(`\npy-libraries line+vars phone law: ${failures === 0 ? "PASS" : `FAIL (${failures}/${rows} red)`} — docs/evidence/D/D15-line/py-libraries/law-line-phone-${verdict}.txt`);
process.exitCode = failures ? 1 : 0;
