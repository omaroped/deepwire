/* ============================================================
   PY-DICTS/CELL-ORDER — the DICT-CELL law (Director ORDERS
   15:02, the py-dicts slice of the D15-py mirror class): every
   multi-pair dict value cell AND every dict code line in the
   py-dicts compositions must read in CODE order, in BOTH
   locales — the left-to-right GLYPH order of the key/value
   clusters equals the code order.
   ============================================================
   The defect (born RED on the fixed tree 6fe94c75): the desktop
   s1 vars cell renders `user = {"الاسم": "سارة"}` as ONE plain
   string under Lbl carries direction:rtl (textDir — any strong
   Arabic char flips the cell). UAX#9 N1 merges the `": "` and
   the quotes between the TWO Arabic quoted literals into one
   RTL run and the cell prints the mirror:
   {"سارة": "الاسم"} for code {"الاسم": "سارة"} — a dict cell
   that swaps the pair is a false code line on stage. The same
   class was proven on py-tuples s5 (38dfd3b3, ACCEPTED fix in
   6fe94c75/ebbf2493).
   The treatment (the accepted desktop pattern): the cell rides
   PyVarsTable's valueNode path — cell-level direction:ltr +
   unicode-bidi:isolate — and every quoted literal rides its own
   CodeTspan island, so the UBA can never merge the key/value
   runs. Plain-string dict cells cannot pass this law. The
   code-line assertion covers the already-islanded lines
   (desktop PyCodePanel + mobile MCode) so a regression that
   drops an island is caught too.
   How: server-render the REAL scene compositions (the
   py-code-ltr-render harness pattern) — py-dicts desktop s1/s4/s5,
   py-dicts mobile s1–s4, both locales — plus a MUST-FAIL control
   (the exact pre-fix mirror), then measure per-character x
   (getStartPositionOfChar — the render truth, not the source):
     (a) value cells (data-dw-vars, ≥2 Arabic clusters): the
         leftmost visible glyph is the opening brace `{`;
     (b) every Arabic cluster's left-edge order == the logical
         (code) order — cells AND code lines.
   Fixture dir matches the page truth (AR under dir=rtl — the
   live-page environment the lists law hardened).
   CONTINUATION-ROWS AMENDMENT (ORDERS 20:58 build, disclosed):
   the phone s4 table renders ONE variable (user, the grown dict)
   ACROSS continuation rows — the full 3-pair value cannot fit one
   358 u row at size 16. A continuation row ("المدينة": "الرياض",)
   carries NO brace, so the {‑first rule cannot bind it; the
   amendment: (a) the {‑first rule binds every brace-carrying vars
   text exactly as before; (b) NEW: within one data-dw-vars group,
   if ANY text carries a brace, the TOPMOST collected text must be
   the brace-carrier (the fragment set must OPEN with its brace
   row) — equally strict, never a gate weakening.
   EN-KEYS CONTRACT (ORDERS 18:00, born RED): the EN locale carries
   ENGLISH dict keys (name/city/age/phone) — no Arabic key literal
   on any EN surface; the Arabic keys are the AR truth only, while
   the Arabic VALUES (سارة، الرياض، 27) stay in BOTH locales (the
   accepted lists/tuples class). The AR truth row guards the mirror
   from over-rotating (AR must keep الاسم).
   BRACE-CARRIER RULE (Director ORDERS 23:24 item 5, selftest):
   every FRAGMENT SET — a vars group whose rows continue one dict
   value (rows ending with the insertion comma or opening with `{`)
   — must carry at least ONE brace carrier. A group whose every row
   is a brace-less fragment ({‑less continuations) would otherwise
   ride entirely outside the {‑first rule (each fragment passes as
   "not braced") and outside the topmost rule when its texts never
   reach the Arabic-cluster filters (an EN-fragment group: one
   Arabic cluster per row). Complete SINGLE values are outside the
   rule on purpose: the s2/s3 fresh lookup results ("الرياض",
   "—") are strings — bracing them would print false Python (a
   set literal). The probe tracks, per vars group, whether ANY text
   (raw content, before the Arabic filters) carries { or } and
   whether the group is a fragment set (any row ending `,` or
   starting `{`), and emits a group FAIL row for a brace-less
   fragment set. The selftest control CONTROL-BRACE (a fake group
   of brace-less fragment rows) MUST be flagged — the check is not
   vacuous, and the loosening can never return silently.
   Run: bun tests/ci/py-dicts-cell-order.test.mjs
   ============================================================ */
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chromium } from "playwright";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");

/* the real scenes, server-rendered exactly as the site renders them */
import { PyDictsScene } from "../../src/components/animations/python/py-dicts-scene";
import { PyDictsMobileScene } from "../../src/components/animations/python/py-dicts-scene-mobile";
import { PY_DICTS_SCENE_LABELS } from "../../src/components/animations/python/py-dicts-labels";
import { PY_DICTS_SCENE_T1, PY_DICTS_SCENE_T2 } from "../../src/components/animations/python/py-dicts-scene-texts";

/* steps that ride a MULTI-literal dict cell or dict code line
   (0-based): desktop s1 the composed user cell + code line, s4 the
   grown user table (valueNode), s5 the comprehension code line;
   mobile s1–s4 the islanded dict code lines */
const DESK_STEPS = [0, 3, 4];
const MOB_STEPS = [0, 1, 2, 3];

const sections = [];
let tables = 0;

for (const lang of ["ar", "en"]) {
  const L = PY_DICTS_SCENE_LABELS[lang];
  for (const step of DESK_STEPS) {
    const html = renderToStaticMarkup(React.createElement(PyDictsScene, { step, stepT: 1, labels: L }));
    tables += (html.match(/data-dw-vars="true"/g) || []).length;
    /* dir matches the page truth: the AR site renders <html dir="rtl"> */
    sections.push(`<div data-scene="dicts-d-s${step + 1}-${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">${html}</div>`);
  }
  for (const step of MOB_STEPS) {
    const html = renderToStaticMarkup(React.createElement(PyDictsMobileScene, { step, stepT: 1, labels: L }));
    tables += (html.match(/data-dw-vars="true"/g) || []).length;
    sections.push(`<div data-scene="dicts-m-s${step + 1}-${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">${html}</div>`);
  }
}
if (tables < 4) throw new Error(`the SSR carried only ${tables} data-dw-vars tables — the §8 tables are gone`);

/* the MUST-FAIL control: the exact pre-fix rendering — the dict pair
   value as one plain string under the Lbl style (direction:rtl). The
   probe MUST flag it, proving the check sees the mirror a learner
   sees (the in-run red-on-old-behaviour proof). */
const control = `<div data-scene="CONTROL"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 46" width="360" height="46">
  <rect width="360" height="46" fill="#fff"/>
  <g data-dw-vars="true"><rect x="0" y="0" width="360" height="46" fill="#eee"/>
  <text x="16" y="23" font-size="14" text-anchor="start" dominant-baseline="middle" fill="#111">user</text>
  <text x="344" y="23" font-size="16" text-anchor="end" dominant-baseline="middle" fill="#111" style="direction:rtl;unicode-bidi:isolate;white-space:pre">{${PY_DICTS_SCENE_T1}: ${PY_DICTS_SCENE_T2}}</text></g>
</svg></div>`;

const control2 = `<div data-scene="CONTROL-BRACE"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 92" width="360" height="92">
  <rect width="360" height="92" fill="#fff"/>
  <g data-dw-vars="true"><rect x="0" y="0" width="360" height="92" fill="#eee"/>
  <text x="16" y="16" font-size="14" text-anchor="start" dominant-baseline="middle" fill="#111">user fragments</text>
  <text x="16" y="44" font-size="14" text-anchor="start" dominant-baseline="middle" fill="#111">${PY_DICTS_SCENE_T2.replace(/[{}]/g, "")}: Sara,</text>
  <text x="16" y="72" font-size="14" text-anchor="start" dominant-baseline="middle" fill="#111">city: Riyadh,</text></g>
</svg></div>`;

const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;display:flex;flex-wrap:wrap}div{margin:2px}</style>${control}${control2}${sections.join("\n")}`;

const dir = mkdtempSync(join(tmpdir(), "dw-dictorder-"));
const file = join(dir, "fixture.html");
writeFileSync(file, html);

/* ---------- the in-page cell-order probe ---------- */
const probe = () => {
  const AR = /[\u0600-\u06FF]/;
  const CTRL = /[\u200E-\u200F\u202A-\u202E\u2066-\u2069]/;
  const BRACE = /[{}]/;
  /* NOTE: no opacity gate — the static SSR fixture carries the
     framer-motion entrance styles (initial opacity 0); this law measures
     bidi GEOMETRY (per-character x), not paint visibility. The real-page
     visibility truth is the census's job (R3 walks the settled page). */
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width < 2 || r.height < 2 ? null : r;
  };
  const cells = [];
  for (const g of document.querySelectorAll('g[data-dw-vars="true"], g[data-dw-code="true"]')) {
    const kind = g.hasAttribute("data-dw-vars") ? "vars" : "code";
    const scene = g.closest("div[data-scene]")?.getAttribute("data-scene") ?? "?";
    const gkey = `${scene}|${kind}|${[...g.querySelectorAll("text")].map((t) => t.textContent).join("\u0001")}`;
    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, r: visible(t) }))
      .filter((x) => x.r && x.t.textContent.trim() !== "");
    let groupFirstBrace = null;
    /* the brace-carrier rule: EVERY vars group must carry at least
       one text with { or } — tracked on the RAW content, before the
       Arabic-cluster filters (an EN-fragment group never reaches
       them) */
    let groupSawText = false;
    let groupAnyBraced = false;
    let groupFragmentSet = false;
    for (const { t, r } of texts) {
      const raw = t.textContent;
      const n = raw.length;
      groupSawText = true;
      if (BRACE.test(raw)) groupAnyBraced = true;
      const trimmed = raw.trim();
      if (trimmed.endsWith(",") || trimmed.startsWith("{")) groupFragmentSet = true;
      if (![...raw].some((ch) => AR.test(ch))) continue;
      const x = [];
      for (let i = 0; i < n; i++) {
        try { x.push(Math.min(t.getStartPositionOfChar(i).x, t.getEndPositionOfChar(i).x)); }
        catch { x.push(NaN); }
      }
      const vis = raw.split("").map((ch, i) => ({ ch, x: x[i] }))
        .filter((c) => !Number.isNaN(c.x) && !CTRL.test(c.ch));
      if (vis.length < 4) continue;
      const clusters = [];
      for (let i = 0; i < n; i++) {
        if (AR.test(raw[i]) && !Number.isNaN(x[i])) {
          if (clusters.length && clusters[clusters.length - 1].end === i - 1) clusters[clusters.length - 1].end = i;
          else clusters.push({ start: i, end: i });
        }
      }
      if (clusters.length < 2) continue; /* the law governs MULTI-PAIR dict cells/lines */
      const lefts = clusters.map((c) => Math.min(...Array.from(
        { length: c.end - c.start + 1 }, (_, k) => x[c.start + k])));
      const order = clusters.map((_, k) => k).sort((a, b) => lefts[a] - lefts[b]);
      const firstGlyph = [...vis].sort((a, b) => a.x - b.x)[0].ch;
      const braced = BRACE.test(raw);
      /* group-level: the TOPMOST collected text of a brace-set must
         carry the brace (the fragment set opens with its brace row) */
      if (kind === "vars" && groupFirstBrace === null) groupFirstBrace = braced;
      cells.push({
        scene, kind, gkey,
        text: raw.slice(0, 44),
        itemOrder: order.join("<"),
        firstGlyph,
        braced,
        opens: kind === "vars" ? (firstGlyph === "{" || !braced) : true,
        inOrder: order.every((v, k) => v === k),
      });
    }
    if (kind === "vars" && groupFirstBrace !== null) {
      /* groupFirstBrace holds whether the TOPMOST text was the brace
         carrier (null → no multi-cluster text in this group) */
      if (!groupFirstBrace) {
        cells.push({ scene, kind, gkey, text: "(group order)", itemOrder: "", firstGlyph: "", braced: true, opens: false, inOrder: true });
      }
    }
    if (kind === "vars" && groupSawText && groupFragmentSet && !groupAnyBraced) {
      /* the brace-carrier rule: a FRAGMENT SET (rows continuing one
         dict value — comma-ended or brace-opened rows) with NO brace
         carrier would ride outside both the {‑first rule (each
         fragment passes as not braced) and the topmost rule (its
         texts may never reach the Arabic-cluster filters). Complete
         single values (the s2/s3 fresh strings) are not fragment
         sets and stay outside — bracing them would be false Python. */
      cells.push({ scene, kind, gkey, text: "(group brace carrier)", itemOrder: "", firstGlyph: "", braced: false, opens: false, inOrder: true });
    }
  }
  return cells;
};

const browser = await chromium.launch();
let failures = 0;
const expect = (name, cond, det = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : ` — ${det}`}`);
  if (!cond) failures++;
};
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`file://${file}`, { waitUntil: "load", timeout: 60_000 });
  await page.waitForTimeout(400);
  const cells = await page.evaluate(probe);

  /* ---------- the EN-keys contract rows (ORDERS 18:00, born RED) ----------
     SSR-level: the rendered EN sections carry ENGLISH dict keys; the
     Arabic keys survive only on the AR surfaces. Values stay Arabic in
     both locales. */
  const enSecs = sections.filter((s) => s.includes('data-scene="dicts-') && s.includes('-en"'));
  const arSecs = sections.filter((s) => s.includes('data-scene="dicts-') && s.includes('-ar"'));
  const AR_KEYS = ["الاسم", "المدينة", "العمر", "الهاتف"];
  expect(`the EN fixtures rendered (${enSecs.length} sections)`, enSecs.length >= 4);
  expect("EN dict keys are English — no Arabic key literal on any EN surface",
    enSecs.length > 0 && enSecs.every((s) => !AR_KEYS.some((k) => s.includes(k))),
    `first offender: ${enSecs.find((s) => AR_KEYS.some((k) => s.includes(k)))?.match(/data-scene="([^"]+)"/)?.[1] ?? "none"}`);
  expect("EN carries the English keys name/city/age/phone",
    enSecs.some((s) => s.replace(/&quot;/g, '"').includes('"name"'))
      && enSecs.some((s) => s.replace(/&quot;/g, '"').includes('"city"'))
      && enSecs.some((s) => s.replace(/&quot;/g, '"').includes('"age"'))
      && enSecs.some((s) => s.replace(/&quot;/g, '"').includes('"phone"')));
  expect("AR keeps the Arabic key truth (الاسم on the AR surfaces)",
    arSecs.length > 0 && arSecs.some((s) => s.includes("الاسم")));

  /* the control MUST be flagged — the probe is not vacuous */
  const ctl = cells.find((c) => c.scene === "CONTROL");
  expect("the MUST-FAIL control (the pre-fix plain-string dict cell) is flagged",
    !!ctl && !(ctl.opens && ctl.inOrder), JSON.stringify(ctl));

  /* the BRACE-CARRIER selftest MUST fire — the loosening can never
     return silently (ORDERS 23:24 item 5) */
  const ctlBrace = cells.filter((c) => c.scene === "CONTROL-BRACE");
  expect("the brace-carrier selftest (a fake vars group of ALL brace-less fragments) is flagged",
    ctlBrace.some((c) => c.text === "(group brace carrier)" && !c.opens),
    JSON.stringify(ctlBrace));

  /* every REAL dict cell reads { first, in code order; every dict code
     line keeps its key/value clusters in code order */
  const real = cells.filter((c) => c.scene !== "CONTROL" && c.scene !== "CONTROL-BRACE");
  const varCells = real.filter((c) => c.kind === "vars");
  expect(`the fixture yielded real dict surfaces (${real.length} over ${tables} tables; ${varCells.length} value cells)`,
    real.length >= 6 && varCells.length >= 2);
  const bad = real.filter((c) => !(c.opens && c.inOrder));
  for (const b of bad.slice(0, 12))
    console.log(`  ✗ ${b.scene} [${b.kind}]: "${b.text}" items ${b.itemOrder} first ${JSON.stringify(b.firstGlyph)}`);
  expect("every dict cell/line reads in code order — AR+EN, both compositions",
    real.length > 0 && bad.length === 0, `${bad.length} mirrored surfaces`);
  /* the BRACE-CARRIER rule over the REAL scenes: every vars group
     carries at least one brace carrier (ORDERS 23:24 item 5) */
  const braceless = real.filter((c) => c.kind === "vars" && c.text === "(group brace carrier)");
  for (const b of braceless.slice(0, 8)) console.log(`  ✗ ${b.scene}: a vars group with NO brace carrier`);
  expect("every real vars FRAGMENT SET carries at least one brace carrier",
    real.length > 0 && braceless.length === 0, `${braceless.length} brace-less fragment sets`);
  await ctx.close();
} finally {
  await browser.close().catch(() => {});
  try { rmSync(dir, { recursive: true, force: true }); } catch { /* best effort */ }
}

console.log(failures === 0
  ? `py-dicts cell-order: PASS (${tables} vars tables, every dict cell/line in code order)`
  : `py-dicts cell-order: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
