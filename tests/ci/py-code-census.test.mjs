/* ============================================================
   PY-CODE-CENSUS — D15 code-line + vars-table truth on the REAL
   page (FINISH-LINE §1 line 20; ORDERS 03:20 to w1)
   ============================================================
   "Every Python concept shows the code line that is running and
   the variables table (D15)." The census drives the production
   standalone build with chromium over ALL 15 py concepts, at BOTH
   compositions (1440 desktop, 390 phone), BOTH locales (ar, en),
   EVERY guided step, and demands four rules per state:

     R1  code-shown     at least one visible `g[data-dw-code]` island
                        carrying non-empty text (the running line is
                        on stage);
     R2  active-mark    every MULTI-ROW code island (≥ 2 authored rows —
                        the shared PyCodePanel) carries the active-line
                        highlight bar, and the bar covers EXACTLY ONE
                        row (the py-lists s4 defect class: bar parked on
                        index 0 while the caption names [1:3]). Single-
                        row phone bands pass by construction — the band
                        IS the line the step is running;
     R3  vars-present   at least one visible `g[data-dw-vars]` table
                        with a name → value pair where every rendered
                        string is REAL (non-empty, no placeholder token
                        — the net-truth set, digits normalized);
     R4  caption-bind   the step's RUNNING line (bar-covered rows at
                        1440; the shown islands' union at 390) plus the
                        vars values shares at least one token with the
                        step's caption — the content model's narration,
                        where the authored code references ride the bidi
                        isolates (⁦…⁩). Digits normalized (٠↔0), matching
                        case-insensitive. A step whose caption names no
                        code/value the stage shows is a broken contract.

   BORN RED (ORDERS 03:20 "red first"): the birth run catalogued the
   failing cells verbatim into docs/evidence/D/D15/census/law-red-run.txt
   and the per-key counts are frozen below as PY_CENSUS_RED — the
   d18-phone ratchet. Counts may ONLY shrink; a new key or a grown
   count fails the law. Fixes land one concept per commit; the box on
   FINISH-LINE §1 line 20 may be ticked only at zero rows.
   ============================================================ */
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";

import { pyVariables } from "../../src/content/python/py-variables.ts";
import { pyTypes } from "../../src/content/python/py-types.ts";
import { pyConditions } from "../../src/content/python/py-conditions.ts";
import { pyLoops } from "../../src/content/python/py-loops.ts";
import { pyFunctions } from "../../src/content/python/py-functions.ts";
import { pyLists } from "../../src/content/python/py-lists.ts";
import { pyDicts } from "../../src/content/python/py-dicts.ts";
import { pySets } from "../../src/content/python/py-sets.ts";
import { pyTuples } from "../../src/content/python/py-tuples.ts";
import { pyOperators } from "../../src/content/python/py-operators.ts";
import { pyOop } from "../../src/content/python/py-oop.ts";
import { pyExceptions } from "../../src/content/python/py-exceptions.ts";
import { pyFiles } from "../../src/content/python/py-files.ts";
import { pyModules } from "../../src/content/python/py-modules.ts";
import { pyLibraries } from "../../src/content/python/py-libraries.ts";

const CONTENT = {
  "py-variables": pyVariables, "py-types": pyTypes, "py-conditions": pyConditions,
  "py-loops": pyLoops, "py-functions": pyFunctions, "py-lists": pyLists,
  "py-dicts": pyDicts, "py-sets": pySets, "py-tuples": pyTuples,
  "py-operators": pyOperators, "py-oop": pyOop, "py-exceptions": pyExceptions,
  "py-files": pyFiles, "py-modules": pyModules, "py-libraries": pyLibraries,
};

/* BIRTH CATALOG (law-red run, docs/evidence/D/D15/census/law-red-run.txt).
   Key `${id}@${w}:${lang}:${rule}` → max failing states observed.
   Counts may only shrink; a NEW key fails. */
/* BIRTH CATALOG (law-red run 4, 01 Nov — docs/evidence/D/D15/census/law-red-run.txt):
   236 failing states over 88 keys. Counts may only shrink; a NEW key fails. */
const PY_CENSUS_RED = {
 "py-functions@1440:ar:vars": 1,
 "py-modules@1440:ar:code": 1,
 "py-modules@1440:ar:vars": 1,
 "py-modules@1440:ar:bind": 1,
 "py-exceptions@1440:ar:vars": 1,
 "py-libraries@1440:ar:bind": 1,
 "py-functions@1440:en:vars": 1,
 "py-modules@1440:en:code": 1,
 "py-modules@1440:en:vars": 1,
 "py-modules@1440:en:bind": 1,
 "py-exceptions@1440:en:vars": 1,
 "py-variables@390:ar:code": 2,
 "py-variables@390:ar:vars": 5,
 "py-variables@390:ar:bind": 2,
 "py-types@390:ar:active": 3,
 "py-types@390:ar:vars": 5,
 "py-types@390:ar:code": 2,
 "py-types@390:ar:bind": 2,
 "py-operators@390:ar:active": 4,
 "py-operators@390:ar:vars": 5,
 "py-conditions@390:ar:vars": 5,
 "py-conditions@390:ar:active": 1,
 "py-loops@390:ar:active": 1,
 "py-loops@390:ar:vars": 5,
 "py-functions@390:ar:vars": 5,
 "py-functions@390:ar:active": 1,
 "py-lists@390:ar:vars": 5,
 "py-lists@390:ar:active": 1,
 "py-lists@390:ar:code": 1,
 "py-lists@390:ar:bind": 1,
 "py-dicts@390:ar:vars": 5,
 "py-dicts@390:ar:active": 3,
 "py-sets@390:ar:vars": 5,
 "py-sets@390:ar:active": 1,
 "py-sets@390:ar:code": 1,
 "py-sets@390:ar:bind": 1,
 "py-tuples@390:ar:vars": 5,
 "py-oop@390:ar:vars": 5,
 "py-oop@390:ar:active": 1,
 "py-modules@390:ar:vars": 4,
 "py-files@390:ar:vars": 5,
 "py-files@390:ar:bind": 2,
 "py-files@390:ar:code": 1,
 "py-exceptions@390:ar:vars": 5,
 "py-exceptions@390:ar:active": 2,
 "py-exceptions@390:ar:bind": 1,
 "py-libraries@390:ar:code": 2,
 "py-libraries@390:ar:vars": 5,
 "py-libraries@390:ar:bind": 2,
 "py-variables@390:en:code": 2,
 "py-variables@390:en:vars": 5,
 "py-variables@390:en:bind": 2,
 "py-types@390:en:active": 3,
 "py-types@390:en:vars": 5,
 "py-types@390:en:code": 2,
 "py-types@390:en:bind": 2,
 "py-operators@390:en:active": 4,
 "py-operators@390:en:vars": 5,
 "py-conditions@390:en:vars": 5,
 "py-conditions@390:en:active": 1,
 "py-loops@390:en:active": 1,
 "py-loops@390:en:vars": 5,
 "py-loops@390:en:bind": 1,
 "py-functions@390:en:vars": 5,
 "py-functions@390:en:active": 1,
 "py-lists@390:en:vars": 5,
 "py-lists@390:en:active": 1,
 "py-lists@390:en:code": 1,
 "py-lists@390:en:bind": 1,
 "py-dicts@390:en:vars": 5,
 "py-dicts@390:en:active": 3,
 "py-sets@390:en:vars": 5,
 "py-sets@390:en:active": 1,
 "py-sets@390:en:code": 1,
 "py-sets@390:en:bind": 1,
 "py-tuples@390:en:vars": 5,
 "py-oop@390:en:vars": 5,
 "py-oop@390:en:active": 1,
 "py-modules@390:en:vars": 4,
 "py-files@390:en:vars": 5,
 "py-files@390:en:bind": 2,
 "py-files@390:en:code": 1,
 "py-exceptions@390:en:vars": 5,
 "py-exceptions@390:en:active": 2,
 "py-exceptions@390:en:bind": 1,
 "py-libraries@390:en:code": 2,
 "py-libraries@390:en:vars": 5,
 "py-libraries@390:en:bind": 2
};

const VIEWPORTS = [[1440, 900], [390, 844]];
const LANGS = ["ar", "en"];
const PLACEHOLDERS = new Set([
  "?", "؟", "??", "؟؟", "???", "؟؟؟", "????", "؟؟؟؟",
  "...", "…", "-", "--", "—", "–", "N/A", "n/a", "TBD", "TODO", "xxx", "XX",
]);

/* ---------- text helpers (selftested below) ---------- */
const normDigits = (s) => s
  .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
  .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06F0));

/* the caption's code references: bidi-isolated literals first; a caption
   with no isolates falls back to its identifiers (≥3 chars) and numbers */
function captionTokens(narration) {
  const s = normDigits(String(narration));
  const isolates = [...s.matchAll(/\u2066([^\u2069]*)\u2069/g)].map((m) => m[1].trim()).filter(Boolean);
  if (isolates.length > 0) return isolates;
  return [...s.matchAll(/[A-Za-z_][A-Za-z0-9_]{2,}|\d+(?:\.\d+)?/g)].map((m) => m[0]);
}

const binds = (tokens, hay) => {
  const h = normDigits(hay).toLowerCase();
  return tokens.some((t) => {
    const tok = normDigits(t).replace(/^["'«»]+|["'«»]+$/g, "").trim().toLowerCase();
    return tok.length >= 1 && h.includes(tok);
  });
};

/* selftest — prove the detector (the scene-law house pattern) */
{
  const iso = "على المسرح \u2066fruits[1:3]\u2069 والتوقف قبل \u20663\u2069.";
  const toks = captionTokens(iso);
  ok("selftest: isolates are the caption tokens", toks.includes("fruits[1:3]") && toks.includes("3"));
  ok("selftest: arabic-indic digits normalize", normDigits("٣ من ٥") === "3 من 5");
  ok("selftest: binding fires on a real value", binds(captionTokens("\u2066x = 5\u2069"), "x = 5 · name"));
  ok("selftest: binding stays silent on an unrelated stage", !binds(captionTokens("\u2066squares[-1]\u2069"), "count = 4"));
}

/* ---------- the in-page collector ---------- */
const collect = () => {
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    let eff = 1, node = el;
    for (let i = 0; i < 10 && node && eff >= 0.05; i++) {
      eff *= parseFloat(getComputedStyle(node).opacity || "1");
      node = node.parentElement;
    }
    if (eff < 0.05) return null;
    return r;
  };
  const islands = [...document.querySelectorAll('g[data-dw-code="true"]')].map((g) => {
    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, r: visible(t) }))
      .filter((x) => x.r && x.t.textContent.trim() !== "");
    /* rows = y-CLUSTERS of text fragments (±6 px): a phone band draws one
       line as several hand-set Lbl fragments, a panel draws one row per
       line — either way one band is ONE row. Gutter line numbers (pure
       1–2-digit start-anchored texts) ride the band but are not rows. */
    const frags = texts
      .filter((x) => !( /^\d{1,2}$/.test(x.t.textContent.trim()) && x.t.getAttribute("text-anchor") === "start" ))
      .sort((a, b) => (a.r.y + a.r.height / 2) - (b.r.y + b.r.height / 2));
    const rows = [];
    for (const f of frags) {
      const cy = f.r.y + f.r.height / 2;
      const row = rows.find((c) => Math.abs(c.cy - cy) <= 6);
      if (row) { row.frags.push(f); row.cy = (row.cy + cy) / 2; }
      else rows.push({ cy, frags: [f] });
    }
    for (const row of rows) {
      row.frags.sort((a, b) => a.r.x - b.r.x);
      row.text = row.frags.map((f) => f.t.textContent).join("").trim();
    }
    const bars = [...g.querySelectorAll("rect")]
      .map((b) => ({ b, r: visible(b), op: parseFloat(getComputedStyle(b).opacity || "1") }))
      .filter((x) => x.r && x.op <= 0.35 && x.r.height >= 12 && x.r.height <= 40 && x.r.width >= 24)
      .map((x) => {
        const top = x.r.y - 4, bot = x.r.y + x.r.height + 4;
        return { ...x, covers: rows.filter((row) => row.cy >= top && row.cy <= bot) };
      });
    return { text: texts.map((x) => x.t.textContent).join(" "), rows, bars };
  });
  const varsTables = [...document.querySelectorAll('g[data-dw-vars="true"]')].map((g) => {
    const gr = g.getBoundingClientRect();
    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, r: visible(t) }))
      .filter((x) => x.r);
    /* name/value by GEOMETRY: names sit at the table's left edge, values
       at its right edge — text-anchor flips with the string's direction
       (Lbl rtl rule) so the attr is not a classifier; the x position is. */
    const names = [], values = [];
    for (const x of texts) {
      const cx = x.r.x + x.r.width / 2;
      (cx < gr.x + gr.width / 2 ? names : values).push(x.t.textContent.trim());
    }
    return { all: texts.map((x) => x.t.textContent.trim()), names, values };
  });
  const counter = (() => {
    for (const e of document.querySelectorAll("span,div")) {
      if (e.childElementCount !== 0) continue;
      const m = /^([1-9])\/([1-9])$/.exec((e.textContent || "").trim());
      if (m) return { n: Number(m[1]), total: Number(m[2]) };
    }
    return null;
  })();
  return { islands, varsTables, counter };
};

/* ---------- one state = concept × viewport × lang × step ---------- */
function judge(state, narration) {
  const reds = [];
  const { islands, varsTables } = state;

  /* R1 code-shown */
  const codeShown = islands.some((i) => i.text.trim() !== "");
  if (!codeShown) reds.push(["code", "no visible data-dw-code island with text"]);

  /* R2 active-mark: multi-row islands must bar exactly one row */
  for (const i of islands) {
    if (i.rows.length < 2) continue;
    const good = i.bars.find((b) => b.covers.length === 1);
    if (!good) {
      const det = i.bars.length === 0
        ? `${i.rows.length} rows, no highlight bar`
        : `${i.rows.length} rows, bar covers [${i.bars.map((b) => b.covers.length).join(",")}]`;
      reds.push(["active", det]);
    }
  }

  /* R3 vars-present: a table with a real name → value pair */
  const vt = varsTables.find((v) => v.names.some((n) => n.trim() !== "") && v.values.some((val) => val.trim() !== ""));
  if (!vt) reds.push(["vars", "no visible data-dw-vars table with a name/value pair"]);
  else {
    const fake = vt.all.filter((s) => PLACEHOLDERS.has(normDigits(s).trim()) || s.trim() === "");
    if (fake.length > 0) reds.push(["vars", `placeholder/blank cell: ${fake.map((s) => JSON.stringify(s)).join(", ")}`]);
  }

  /* R4 caption-bind: running line ∪ vars values carries a caption token */
  const running = islands.flatMap((i) => {
    const covered = i.bars.flatMap((b) => b.covers.map((r) => r.text));
    return covered.length > 0 ? covered : i.rows.map((r) => r.text);
  });
  const hay = [...running, ...(vt ? vt.values : [])].join(" · ");
  const toks = captionTokens(narration);
  if (toks.length > 0 && !binds(toks, hay))
    reds.push(["bind", `caption names ${toks.slice(0, 3).map((t) => JSON.stringify(t)).join("/")} — stage shows ${JSON.stringify(hay.slice(0, 90))}`]);

  return reds;
}

/* ---------- the census ---------- */
const server = await ensureStandaloneServer();
const shotsDir = mkdtempSync(join(tmpdir(), "dw-census-shots-"));
let browser = null;
let skipped = false;
const rows = []; // { id, w, lang, step, rule, detail }
const shotPaths = [];

/* PY_CODE_CENSUS_ONLY (comma-separated concept ids) narrows a LOCAL run
   to one concept per call — the §2 shard rule (the 600 s tool cap cannot
   fit a full 15-concept sweep; one shard per call, each shard's rows.json
   + shots saved to docs/evidence as it lands). Dev convenience only: CI
   never sets it — the wired gate always sweeps every concept. */
const ONLY = (process.env.PY_CODE_CENSUS_ONLY || "").split(",").map((s) => s.trim()).filter(Boolean);
const pyConcepts = GENERATED_CONCEPTS.filter((c) => c.course === "python" && (ONLY.length === 0 || ONLY.includes(c.id)));
const pyConceptsAll = GENERATED_CONCEPTS.filter((c) => c.course === "python");
ok(ONLY.length ? `census shard: ${ONLY.join(",")} (${pyConcepts.length} of ${pyConceptsAll.length} py concepts)` : "the manifest carries the 15 py concepts",
  ONLY.length ? pyConcepts.length === ONLY.length : pyConcepts.length === 15);
for (const id of Object.keys(CONTENT))
  ok(`${id}: content steps are 5×ar + 5×en`, CONTENT[id].steps.ar.length === 5 && CONTENT[id].steps.en.length === 5);

const stepLabel = (lang, n, total) => lang === "ar" ? `الخطوة ${n} من ${total}` : `Step ${n} of ${total}`;
const seekMisses = [];

try {
  browser = await launchChromium();
  ok("the standalone production server is up", server.up);
  if (!server.up || !browser) skipped = true;

  if (!skipped) {
    for (const [w, h] of VIEWPORTS) {
      for (const lang of LANGS) {
        for (const c of pyConcepts) {
          const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w <= 400, hasTouch: w <= 400 });
          const page = await ctx.newPage();
          const steps = CONTENT[c.id].steps[lang];
          try {
            await page.goto(`${server.base}/${lang}/${c.course}/${c.id}`, { waitUntil: "load", timeout: 45_000 });
            await page.waitForSelector("svg.dw-stage-svg", { timeout: 20_000 }).catch(() => {});
            await page.waitForTimeout(2600); /* entrances settle (D18 lesson) */

            for (let s = 0; s < steps.length; s++) {
              /* the census samples the step's SETTLED end state (stepT≈0.97,
                 the frame the learner rests on). The dots seek a fraction of
                 TOTAL time through the cumulative durations, so aim the
                 click at the exact time f* = (cum + 0.97·dur)/total and
                 decompose it onto whichever dot can carry it: f*·N = i + local. */
              const durs = steps.map((st) => st.duration || 10);
              const cum = durs.slice(0, s).reduce((a, b) => a + b, 0);
              const totalD = durs.reduce((a, b) => a + b, 0);
              const fStar = (cum + 0.97 * durs[s]) / totalD;
              let di = Math.floor(fStar * steps.length - 1e-4);
              let local = fStar * steps.length - di;
              if (local < 0.01) { di -= 1; local = 0.995; } /* boundary: click the previous dot's far edge */
              if (di < 0) { di = 0; local = Math.max(0.02, fStar * steps.length); }
              const dot = page.locator(`[aria-label="${stepLabel(lang, di + 1, steps.length)}"]`).first();
              try {
                const bb = await dot.boundingBox({ timeout: 3000 });
                if (bb) {
                  /* the dot maps the click x to a stepT fraction and FLIPS it
                     under RTL (the handler's isRtl rule): EN clicks the raw
                     local, AR clicks its mirror — both land the same time. */
                  const fx = lang === "ar" ? 1 - local : local;
                  await page.mouse.click(bb.x + bb.width * fx, bb.y + bb.height / 2);
                }
              } catch { /* keep the current state if the dot misses */ }
              await page.waitForTimeout(1300); /* step mount + entrance settle */

              /* three settled samples 700 ms apart — red only if failing in
                 ALL (the d18 transient rule: a mid-crossfade frame is not a
                 state) */
              const sa = await page.evaluate(collect);
              /* seek guard: the samples are only judged when the transport
                 really sits on this step — a missed seek is a diagnostic,
                 never a red (a wrong step would fake mismatches) */
              if (!sa.counter || sa.counter.n !== s + 1) {
                seekMisses.push(`${c.id}@${w}:${lang} s${s + 1} (counter ${sa.counter ? `${sa.counter.n}/${sa.counter.total}` : "none"})`);
                continue;
              }
              await page.waitForTimeout(700);
              const sb = await page.evaluate(collect);
              await page.waitForTimeout(700);
              const sc = await page.evaluate(collect);
              const ra = judge(sa, steps[s].narration);
              const rb = judge(sb, steps[s].narration);
              const rc = judge(sc, steps[s].narration);
              const both = ra.filter((x) => rb.some((y) => y[0] === x[0]) && rc.some((y) => y[0] === x[0]));
              for (const [rule, detail] of both) {
                rows.push({ id: c.id, w, lang, step: s + 1, rule, detail });
                const p = join(shotsDir, `census-${c.id}-${w}-${lang}-s${s + 1}.png`);
                if (!shotPaths.includes(p)) { await page.screenshot({ path: p }); shotPaths.push(p); }
              }
            }
          } catch (e) {
            rows.push({ id: c.id, w, lang, step: 0, rule: "code", detail: `navigation/eval failed: ${String(e).split("\n")[0].slice(0, 120)}` });
          }
          await ctx.close();
        }
      }
    }

    console.log(`CENSUS: ${rows.length} failing states across ${new Set(rows.map((r) => r.id)).size}/${pyConcepts.length} concepts (${seekMisses.length} seek misses skipped)`);
    for (const m of seekMisses.slice(0, 12)) console.log(`  ⊘ seek miss: ${m}`);
    for (const r of rows.slice(0, 80)) console.log(`  ✗ ${r.id}@${r.w}:${r.lang} s${r.step} ${r.rule}: ${r.detail}`);
    console.log(`shots: ${shotsDir}`);

    if (PY_CENSUS_RED) {
      const frozen = new Map(Object.entries(PY_CENSUS_RED));
      const now = new Map();
      for (const r of rows) {
        const k = `${r.id}@${r.w}:${r.lang}:${r.rule}`;
        now.set(k, (now.get(k) || 0) + 1);
      }
      const unknown = [...now.keys()].filter((k) => !frozen.has(k));
      ok(`census ratchet: no new failing sites outside the frozen birth catalog (${frozen.size} keys)`, unknown.length === 0);
      for (const u of unknown.slice(0, 10)) console.log(`  ✗ NEW: ${u}`);
      const grown = [...now.entries()].filter(([k, n]) => n > (frozen.get(k) || 0));
      ok("census ratchet: every key's red count only shrank", grown.length === 0);
      for (const [k, n] of grown.slice(0, 10)) console.log(`  ✗ GREW: ${k} ${n} > ${frozen.get(k)}`);
      ok(`census red list empty — every py concept shows its running line + vars table (birth had ${frozen.size} keys)`, rows.length === 0);
    } else {
      const cat = {};
      for (const r of rows) {
        const k = `${r.id}@${r.w}:${r.lang}:${r.rule}`;
        cat[k] = (cat[k] || 0) + 1;
      }
      console.log("BIRTH MODE — freeze this catalog into PY_CENSUS_RED next commit:");
      console.log(JSON.stringify(cat, null, 1));
      writeFileSync(join(shotsDir, "rows.json"), JSON.stringify(rows, null, 1));
      ok(`birth mode: ${rows.length} red states catalogued (freeze them, then fix one concept per commit)`, rows.length === 0);
    }
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
  try { writeFileSync(join(shotsDir, "rows.json"), JSON.stringify(rows, null, 1)); } catch { /* best effort */ }
}

const label = `py-code-census: ${rows.length === 0 ? "PASS" : `${rows.length} RED states (birth catalog / ratchet mode)`}${skipped ? " (env-skip)" : ""}`;
console.log(label);
process.exit(skipped ? 0 : failures() > 0 || rows.length > 0 ? 1 : 0);
