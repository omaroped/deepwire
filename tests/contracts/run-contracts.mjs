#!/usr/bin/env node

/* ============================================================
   Step 9 / Part 2 — Teaching-contract verifier.
   THE SEMANTIC TRUTH GATE (third CI gate).

   A contract (contracts/<conceptId>.json) is a machine-readable
   statement of what an animation must TEACH — causal clauses
   like "SYN-ACK departs only after SYN arrives", "seq numbers
   appear in order", "the lease bar drains monotonically".

   This verifier probes the LIVE built artifact through the
   deterministic /audit route (same freeze discipline as the
   geometry audit: pauseAnimations + setCurrentTime, fonts
   ready, settle) and asserts every clause against measured
   DOM state. Geometry + text + opacity are numbers — a clause
   passes or fails with evidence, never by assertion.

   Clause kinds:
     textPresent   { match, step?, stepT?, lang?, minOpacity? }
     textAbsent    { match, step?, stepT?, lang? }
     textOrder     { texts: [..], step?, stepT?, lang?, axis: "y"|"x" }
                    (axis ascending = reading/causal order)
     geometry      { a, b, rel: below|above|leftOf|rightOf, gap?, step?, stepT?, lang? }
     loopWindow    { match, from, to, minOpacity? }   (fractions of the
                    loop period; element visible ONLY inside [from,to])
     loopMonotonic { match, measure: x|y|w|h|o, from, to,
                     dir: nonIncreasing|nonDecreasing, tol? }
     loopOrder     { a, b }  (a's first-visible phase < b's —
                    "request departs before response departs")

   Matchers: { text: "SYN" } substring on element text;
             { cls: "flow-dot" } substring on class list;
             { tag: "circle" } exact tag. Composable:
             { text: "seq", tag: "text" }.

   Usage:
     node tests/contracts/run-contracts.mjs
     node tests/contracts/run-contracts.mjs --concepts=tcp-udp,dns
     node tests/contracts/run-contracts.mjs --dump   # evidence dump
   Env: AUDIT_BASE_URL (default http://localhost:3100)
   ============================================================ */

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";

/* ---------- CLI ---------- */
const argv = process.argv.slice(2);
const flag = (n) => argv.find((a) => a.startsWith(`--${n}=`));
const val = (n, d) => (flag(n) ? flag(n).split("=").slice(1).join("=") : d);
const DUMP = argv.includes("--dump");
const VACUOUS = argv.includes("--vacuous");
const COPYCHECK = argv.includes("--copycheck");
let VACUOUS_FAILURES = 0;
const CONCEPTS_FILTER = flag("concepts") ? val("concepts").split(",") : null;
const WORKERS = Number(val("workers", "2"));
/* loop timeline resolution: samples across the FULL period */
const LOOP_SAMPLES = Number(val("loopSamples", "24"));
/* stepMonotonic resolution: samples across a guided step's stepT window (S074) */
const STEP_SAMPLES = Number(val("stepSamples", "6"));
const OPACITY_FLOOR = 0.06; /* "visible" for clause purposes */
/* loop clauses default to a stricter floor: ambient scenes keep ghost
   (pre-fade) copies of chips at ~0.07-0.1 opacity — below 0.15 they
   are NOT on stage and must not count as "visible" (py-operators
   loopOrder false-positive class) */
const LOOP_OPACITY_FLOOR = 0.15;

/* ---------- manifest auto-discovery (no hand lists) ---------- */
const MANIFEST_PATH = path.join(__dirname, "..", "audit", "concept-manifest.json");
if (!fs.existsSync(MANIFEST_PATH)) {
  console.error("✗ concept-manifest.json missing — run bun run manifest:gen");
  process.exit(2);
}
const MANIFEST = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
const CONCEPT_META = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c]));

/* S164: --contracts-dir= override lets the must-fail corpus point the
   verifier at mutated contract fixtures WITHOUT ever touching the real
   contracts/ tree (the corpus must be able to break things safely). */
const CONTRACTS_DIR = flag("contracts-dir")
  ? path.resolve(val("contracts-dir"))
  : path.join(__dirname, "..", "..", "contracts");

/* ---------- in-page probe (self-contained — serialized;
   playwright evaluate() takes ONE argument — opts object) ---------- */
async function __probeContract(opts) {
  const o = opts || {};
  const phase = o.phase || 0;
  const guided = !!o.guided;
  const root = document.querySelector("[data-audit-root]");
  const stage = root && root.querySelector(":scope > svg");
  if (!stage) return { fatal: "no stage svg" };
  await document.fonts.ready;
  try {
    stage.pauseAnimations();
    stage.setCurrentTime(phase);
  } catch (e) { /* no SMIL timeline */ }
  const vb = stage.viewBox && stage.viewBox.baseVal;
  const W = (vb && vb.width) || 960;
  const svgRect0 = stage.getBoundingClientRect();
  const scale = svgRect0.width / W;

  /* settle wait for guided scenes: framer-motion entrance springs
     must finish before text/opacity evidence is extracted (same law
     as the geometry audit — probe early = chips still at opacity 0) */
  if (guided) {
    const RENDERABLE = new Set(["rect","circle","ellipse","line","polyline","polygon","path","text","image","use"]);
    const leaves = Array.from(stage.querySelectorAll("*")).filter((el) => RENDERABLE.has(el.tagName.toLowerCase()));
    /* opacity included: entrance-delayed chips sit at opacity 0 with
       STABLE geometry — a geometry-only snapshot settles too early and
       the evidence extraction misses them (rb-origins Unimate chip) */
    const snap = () => leaves.map((el) => {
      const r = el.getBoundingClientRect();
      let op = 1, n = el, hidden = false;
      while (n && n.nodeType === 1) {
        const cs = n.ownerDocument.defaultView.getComputedStyle(n);
        if (cs.display === "none" || cs.visibility === "hidden") { hidden = true; break; }
        const o = parseFloat(cs.opacity); if (!Number.isNaN(o)) op *= o;
        n = n.parentElement;
      }
      return Math.round(r.x * 4) + "," + Math.round(r.y * 4) + "," + Math.round(r.width * 4) + "," + Math.round(r.height * 4) + "," + (hidden ? 0 : Math.round(op * 100));
    }).join("|");
    let last = snap();
    let stable = 0;
    const t0 = Date.now();
    while (Date.now() - t0 < 6000) {
      await new Promise((res) => setTimeout(res, 110));
      const s = snap();
      if (s === last) { stable++; if (stable >= 3) break; } else { stable = 0; last = s; }
    }
  }
  const svgRect = stage.getBoundingClientRect();

  const NON = new Set(["defs","pattern","marker","clippath","mask","symbol","lineargradient","radialgradient","filter"]);
  const out = [];
  for (const el of stage.querySelectorAll("*")) {
    const tag = el.tagName.toLowerCase();
    if (!["rect","circle","ellipse","line","polyline","polygon","path","text","image","use"].includes(tag)) continue;
    let bad = false, node = el.parentElement;
    while (node && node !== stage) {
      if (NON.has(node.tagName.toLowerCase())) { bad = true; break; }
      node = node.parentElement;
    }
    if (bad) continue;
    let opacity = 1, node2 = el;
    let hidden = false;
    while (node2 && node2.nodeType === 1) {
      const cs = node2.ownerDocument.defaultView.getComputedStyle(node2);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse") { hidden = true; break; }
      const op = parseFloat(cs.opacity);
      if (!Number.isNaN(op)) opacity *= op;
      node2 = node2.parentElement;
    }
    if (hidden) { opacity = 0; }
    const r = el.getBoundingClientRect();
    if (r.width < 0.5 && r.height < 0.5 && opacity <= 0) continue;
    out.push({
      tag,
      cls: (el.getAttribute("class") || "").split(/\s+/).filter(Boolean).join("."),
      txt: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 64),
      x: Math.round(((r.left - svgRect.left) / scale) * 10) / 10,
      y: Math.round(((r.top - svgRect.top) / scale) * 10) / 10,
      w: Math.round((r.width / scale) * 10) / 10,
      h: Math.round((r.height / scale) * 10) / 10,
      o: Math.round(opacity * 1000) / 1000,
    });
  }
  return { phase, elements: out };
}

/* ---------- matcher ---------- */
function matches(el, m) {
  if (!m) return false;
  if (m.tag && el.tag !== m.tag) return false;
  if (m.cls && !(el.cls || "").includes(m.cls)) return false;
  if (m.text !== undefined) {
    if (m.exact) {
      if (el.txt !== m.text) return false;
    } else if (!(el.txt || "").includes(m.text)) return false;
  }
  if (m.clsOnly && (el.txt || "").length > 0) return false; /* shape w/o text */
  return true;
}
function findEls(elements, m, minOpacity) {
  return elements.filter((e) => matches(e, m) && e.o >= (minOpacity ?? OPACITY_FLOOR));
}
function bestFind(elements, m, minOpacity) {
  /* prefer most-opaque match (stable for overlapping ghosts) */
  const hits = findEls(elements, m, minOpacity);
  if (!hits.length) return null;
  return hits.reduce((a, b) => (b.o > a.o ? b : a));
}
function center(e) { return { cx: e.x + e.w / 2, cy: e.y + e.h / 2 }; }
function describeMatch(m) {
  return JSON.stringify(m);
}

/* ---------- clause evaluation ---------- */
const failures = []; /* { concept, clause, detail, evidence } */
const passes = [];   /* { concept, clause } */
let clausesRun = 0;

function fail(concept, clause, detail, evidence) {
  failures.push({ concept, clause: clause.id ?? "(unnamed)", kind: clause.kind, detail, evidence });
}
function pass(concept, clause) {
  passes.push({ concept, clause: clause.id ?? "(unnamed)", kind: clause.kind });
}

function checkContractShape(conceptId, contract) {
  const errs = [];
  if (!Array.isArray(contract.clauses) || contract.clauses.length === 0) errs.push("no clauses");
  const ids = new Set();
  for (const c of contract.clauses || []) {
    if (!c.id) errs.push("clause missing id");
    if (ids.has(c.id)) errs.push(`duplicate clause id ${c.id}`);
    ids.add(c.id);
    if (!c.kind) errs.push(`clause ${c.id} missing kind`);
    if (c.kind === "textOrder" && !Array.isArray(c.texts)) errs.push(`clause ${c.id}: textOrder needs texts[]`);
    if ((c.kind === "geometry" || c.kind === "loopOrder") && (!c.a || !c.b)) errs.push(`clause ${c.id}: needs a and b`);
    if (c.kind === "loopWindow" && (c.match === undefined || c.from === undefined || c.to === undefined)) {
      errs.push(`clause ${c.id}: loopWindow needs match, from, to`);
    }
    if (c.kind === "loopMonotonic" && (c.match === undefined || !c.measure || !c.dir)) {
      errs.push(`clause ${c.id}: loopMonotonic needs match, measure, dir`);
    }
    if (c.kind === "stepMonotonic" && (c.match === undefined || !c.measure || !c.dir || c.step === undefined)) {
      errs.push(`clause ${c.id}: stepMonotonic needs match, measure, dir, step`);
    }
    if (c.kind === "readoutEquals" && (c.match === undefined || !c.expr || c.step === undefined)) {
      errs.push(`clause ${c.id}: readoutEquals needs match, expr, step`);
    }
  }
  return errs;
}

/* ---------- probes orchestration ---------- */
async function probeGuided(page, concept, step, stepT, lang) {
  const url = `${BASE_URL}/audit?scene=${concept}&lang=${lang}&mode=guided&step=${step}&stepT=${stepT}`;
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
  return page.evaluate(__probeContract, { phase: 0, guided: true });
}
async function probeLoopTimeline(page, concept, lang, periodSec) {
  const url = `${BASE_URL}/audit?scene=${concept}&lang=${lang}&mode=loop`;
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction("window.__AUDIT_MOUNTED === true", null, { timeout: 60000 });
  const timeline = [];
  for (let i = 0; i <= LOOP_SAMPLES; i++) {
    const t = Math.round((periodSec * i) / LOOP_SAMPLES * 100) / 100;
    const snap = await page.evaluate(__probeContract, { phase: t, guided: false });
    if (snap.fatal) return { fatal: snap.fatal };
    timeline.push({ t, elements: snap.elements });
  }
  return { timeline };
}

/* ---------- clause evaluators ---------- */

function evalGuidedClause(concept, clause, probes, loopData) {
  /* probes: { "ar:2:0.5": elements, ... }; loopData = ambient timeline when probed */
  const stepT = clause.stepT ?? 0.5;
  const langs = clause.lang === "en" ? ["en"] : clause.lang === "ar" ? ["ar"] : ["ar"];
  for (const lang of langs) {
    const step = clause.step ?? 0;
    const key = `${lang}:${step}:${stepT}`;
    const elements = probes[key];
    if (!elements) return fail(concept, clause, `no probe for ${key} (contract step out of range?)`);

    if (clause.kind === "textPresent") {
      const hit = bestFind(elements, { text: clause.match }, clause.minOpacity);
      if (!hit) {
        return fail(concept, clause, `text "${clause.match}" not visible at ${key}`, visibleTexts(elements));
      }
      return pass(concept, clause);
    }
    if (clause.kind === "textAbsent") {
      const hit = findEls(elements, { text: clause.match }, clause.minOpacity).length > 0;
      if (hit) return fail(concept, clause, `text "${clause.match}" VISIBLE at ${key} but must be absent`, visibleTexts(elements));
      return pass(concept, clause);
    }
    if (clause.kind === "textOrder") {
      /* texts entries: "substring" or { text, exact } matchers */
      const asMatcher = (t) => (typeof t === "string" ? { text: t } : t);
      const found = clause.texts.map((t) => bestFind(elements, asMatcher(t)));
      const missing = clause.texts.filter((t, i) => !found[i]);
      if (missing.length) return fail(concept, clause, `missing texts at ${key}: ${missing.map((t) => JSON.stringify(t)).join(" | ")}`, visibleTexts(elements));
      const axis = clause.axis ?? "y";
      for (let i = 0; i < found.length - 1; i++) {
        const a = center(found[i]);
        const b = center(found[i + 1]);
        const av = axis === "y" ? a.cy : a.cx;
        const bv = axis === "y" ? b.cy : b.cx;
        const tol = clause.tol ?? 0.5;
        if (bv - av < -tol) {
          return fail(concept, clause, `order broken at ${key}: ${JSON.stringify(clause.texts[i])} ${axis}=${av.toFixed(1)} not before ${JSON.stringify(clause.texts[i + 1])} ${axis}=${bv.toFixed(1)}`,
            found.map((f, i) => `${JSON.stringify(clause.texts[i])} ${axis}=${(axis === "y" ? center(f).cy : center(f).cx).toFixed(1)}`).join(" | "));
        }
      }
      return pass(concept, clause);
    }
    if (clause.kind === "geometry") {
      /* S083: a geometry clause may target the AMBIENT loop stage with
         mode:"loop" + phase (fraction of the period); default = guided state */
      let elements;
      if (clause.mode === "loop") {
        if (!loopData) return fail(concept, clause, "mode:\"loop\" geometry but no loop timeline was probed (add a loop clause or set loopPeriodSec)");
        elements = loopData[Math.round((clause.phase ?? 0.5) * LOOP_SAMPLES)].elements;
      } else {
        elements = probes[key];
      }
      const ea = bestFind(elements, clause.a);
      const eb = bestFind(elements, clause.b);
      if (!ea || !eb) return fail(concept, clause, `matcher not found at ${key}: a=${describeMatch(clause.a)} b=${describeMatch(clause.b)}`, visibleTexts(elements));
      const gap = clause.gap ?? 0;
      let ok;
      let where;
      if (clause.rel === "below") { ok = eb.y + eb.h + gap <= ea.y + 1.5; where = `a.bottom=${(ea.y + ea.h).toFixed(1)} b.top=${eb.y.toFixed(1)}`; }
      else if (clause.rel === "above") { ok = eb.y >= ea.y + ea.h + gap - 1.5; where = `a.top=${ea.y.toFixed(1)} b.bottom=${(eb.y + eb.h).toFixed(1)}`; }
      else if (clause.rel === "rightOf") { ok = eb.x >= ea.x + ea.w + gap - 1.5; where = `a.right=${(ea.x + ea.w).toFixed(1)} b.left=${eb.x.toFixed(1)}`; }
      else if (clause.rel === "leftOf") { ok = eb.x + eb.w + gap <= ea.x + 1.5; where = `a.left=${ea.x.toFixed(1)} b.right=${(eb.x + eb.w).toFixed(1)}`; }
      else if (clause.rel === "inside") {
        /* S083: label sits fully inside its part's bbox, inset by `gap` (clearance) */
        const m = gap - 1.5;
        ok = ea.x >= eb.x + m && ea.y >= eb.y + m && ea.x + ea.w <= eb.x + eb.w - m && ea.y + ea.h <= eb.y + eb.h - m;
        where = `a=[${ea.x.toFixed(1)},${ea.y.toFixed(1)} ${ea.w.toFixed(1)}x${ea.h.toFixed(1)}] b=[${eb.x.toFixed(1)},${eb.y.toFixed(1)} ${eb.w.toFixed(1)}x${eb.h.toFixed(1)}] clearance=${gap}`;
      }
      else return fail(concept, clause, `unknown rel ${clause.rel}`);
      if (!ok) return fail(concept, clause, `geometry ${clause.rel} violated at ${key} (${where})`, { a: ea, b: eb });
      return pass(concept, clause);
    }
    return fail(concept, clause, `unknown guided clause kind ${clause.kind}`);
  }
}

/* stepMonotonic (S074): a property of ONE element must move monotonically
   across a guided step's stepT window — the guided counterpart of
   loopMonotonic (same semantics: ≥3 visible samples, per-interval breaks
   against tol). This is what catches a gauge whose displayed direction
   contradicts the domain law ("duty ↑ ⇒ average voltage ↑"). */
function evalStepMonotonic(concept, clause, probes, langsFor) {
  const from = clause.stepFrom ?? 0;
  const to = clause.stepTo ?? 1;
  const tol = clause.tol ?? 1.5;
  const seq = [];
  for (let i = 0; i <= STEP_SAMPLES; i++) {
    const stepT = from + ((to - from) * i) / STEP_SAMPLES;
    /* round to 2 decimals to match the probe-key space */
    const key = `${langsFor}:${clause.step ?? 0}:${Math.round(stepT * 100) / 100}`;
    const elements = probes[key];
    if (!elements) return fail(concept, clause, `no probe for ${key} (stepMonotonic window out of gathered range?)`);
    const hit = bestFind(elements, clause.match, clause.minOpacity ?? OPACITY_FLOOR);
    if (hit) seq.push({ key, v: hit[clause.measure] });
  }
  if (seq.length < 3) {
    return fail(concept, clause, `only ${seq.length}/${STEP_SAMPLES + 1} samples visible across stepT [${from}, ${to}] — measure ${clause.measure} not verifiable`, seq);
  }
  let breaks = 0;
  for (let i = 1; i < seq.length; i++) {
    const d = seq[i].v - seq[i - 1].v;
    if (clause.dir === "nonIncreasing" && d > tol) breaks++;
    if (clause.dir === "nonDecreasing" && d < -tol) breaks++;
  }
  if (breaks) {
    return fail(concept, clause, `${clause.measure} not ${clause.dir} across stepT [${from}, ${to}] of step ${clause.step}: ${breaks} breaks (tol ${tol})`, seq);
  }
  return pass(concept, clause);
}

/* ---------- readoutEquals (S075) ----------
   A DISPLAYED number must equal the domain formula. textPresent cannot
   catch a wrong number; this kind parses the trailing number from the
   element's text (Western digits per the content law) and evaluates the
   clause expression against the clause's constants with a SAFE recursive
   descent parser (numbers, + - * / % ( ), names bound to clause.consts —
   no eval, no functions). An unknown name fails loudly: a typo'd constant
   must never silently pass. */
const NUM_RE = /-?\d+(?:\.\d+)?/g;

function evalExpr(expr, consts) {
  let i = 0;
  const src = String(expr);
  const skip = () => {
    while (i < src.length && /\s/.test(src[i])) i++;
  };
  function parseExpr() {
    let v = parseTerm();
    for (;;) {
      skip();
      if (src[i] === "+") { i++; v += parseTerm(); }
      else if (src[i] === "-") { i++; v -= parseTerm(); }
      else return v;
    }
  }
  function parseTerm() {
    let v = parseFactor();
    for (;;) {
      skip();
      if (src[i] === "*") { i++; v *= parseFactor(); }
      else if (src[i] === "/") { i++; const d = parseFactor(); if (d === 0) throw new Error("division by zero"); v /= d; }
      else if (src[i] === "%") { i++; v %= parseFactor(); }
      else return v;
    }
  }
  function parseFactor() {
    skip();
    if (src[i] === "-") { i++; return -parseFactor(); }
    if (src[i] === "+") { i++; return parseFactor(); }
    if (src[i] === "(") {
      i++;
      const v = parseExpr();
      skip();
      if (src[i] !== ")") throw new Error(`expected ) at ${i}`);
      i++;
      return v;
    }
    const num = /^\d+(?:\.\d+)?/.exec(src.slice(i));
    if (num) { i += num[0].length; return parseFloat(num[0]); }
    const id = /^[A-Za-z_][A-Za-z0-9_]*/.exec(src.slice(i));
    if (id) {
      i += id[0].length;
      if (!(id[0] in consts)) throw new Error(`unknown constant "${id[0]}" (consts: ${Object.keys(consts).join(", ") || "none"})`);
      return consts[id[0]];
    }
    throw new Error(`unexpected character "${src[i]}" at ${i}`);
  }
  const v = parseExpr();
  skip();
  if (i < src.length) throw new Error(`trailing input at ${i}: "${src.slice(i)}"`);
  return v;
}

function evalReadoutEquals(concept, clause, probes, langsFor) {
  const key = `${langsFor}:${clause.step ?? 0}:${clause.stepT ?? 0.5}`;
  const elements = probes[key];
  if (!elements) return fail(concept, clause, `no probe for ${key}`);
  const hit = bestFind(elements, clause.match, clause.minOpacity ?? OPACITY_FLOOR);
  if (!hit) {
    return fail(concept, clause, `readout not found at ${key}: ${describeMatch(clause.match)}`, visibleTexts(elements));
  }
  const nums = String(hit.txt || "").match(NUM_RE);
  if (!nums || !nums.length) {
    return fail(concept, clause, `no number in readout text "${hit.txt}" at ${key}`);
  }
  const shown = parseFloat(nums[nums.length - 1]); /* trailing number = the asserted value */
  let expected;
  try {
    expected = evalExpr(clause.expr, clause.consts ?? {});
  } catch (err) {
    return fail(concept, clause, `expr "${clause.expr}" failed: ${err.message}`);
  }
  const tol = clause.tol ?? 0.051;
  if (Math.abs(shown - expected) > tol) {
    return fail(concept, clause, `readout "${hit.txt}" shows ${shown} but the domain law (${clause.expr} with ${JSON.stringify(clause.consts ?? {})}) says ${expected} (tol ${tol})`);
  }
  return pass(concept, clause);
}

function visibleTexts(elements) {
  const t = elements.filter((e) => e.o > 0.1 && (e.txt || "").length > 0).map((e) => e.txt);
  return t.slice(0, 24);
}

function evalLoopClause(concept, clause, timeline, periodSec) {
  const at = (frac) => timeline[Math.round(frac * LOOP_SAMPLES)];
  const fracOf = (t) => t / periodSec;

  if (clause.kind === "loopWindow") {
    const m = clause.match;
    const minOp = clause.minOpacity ?? LOOP_OPACITY_FLOOR;
    let firstVis = null, lastVis = null;
    let anyInside = false;
    for (const snap of timeline) {
      const hits = findEls(snap.elements, typeof m === "string" ? { text: m } : m, minOp);
      if (hits.length) {
        const f = fracOf(snap.t);
        if (firstVis === null) firstVis = f;
        lastVis = f;
        if (f >= clause.from - 0.02 && f <= clause.to + 0.02) anyInside = true;
      }
    }
    if (!anyInside && firstVis === null) {
      return fail(concept, clause, `matcher never visible across the full period`, describeMatch(typeof m === "string" ? { text: m } : m));
    }
    const tol = 0.08; /* one sample step */
    if (firstVis !== null && (firstVis < clause.from - tol || lastVis > clause.to + tol)) {
      return fail(concept, clause, `visibility window [${firstVis?.toFixed(2)}, ${lastVis?.toFixed(2)}] escapes declared [${clause.from}, ${clause.to}] (fractions)`);
    }
    if (!anyInside) {
      return fail(concept, clause, `matcher visible but never inside declared window [${clause.from}, ${clause.to}] (saw [${firstVis?.toFixed(2)}, ${lastVis?.toFixed(2)}])`);
    }
    return pass(concept, clause);
  }

  if (clause.kind === "loopMonotonic") {
    const m = clause.match;
    const minOp = clause.minOpacity ?? LOOP_OPACITY_FLOOR;
    const tol = clause.tol ?? 1.5;
    const seq = [];
    for (let i = 0; i <= LOOP_SAMPLES; i++) {
      const f = i / LOOP_SAMPLES;
      if (f < clause.from - 1e-9 || f > clause.to + 1e-9) continue;
      const snap = timeline[i];
      const hit = bestFind(snap.elements, typeof m === "string" ? { text: m } : m, minOp);
      if (hit) seq.push({ f, v: hit[clause.measure] });
    }
    if (seq.length < 3) return fail(concept, clause, `only ${seq.length} samples visible in window [${clause.from}, ${clause.to}] — measure ${clause.measure} not verifiable`, seq);
    let breaks = 0;
    for (let i = 1; i < seq.length; i++) {
      const d = seq[i].v - seq[i - 1].v;
      if (clause.dir === "nonIncreasing" && d > tol) breaks++;
      if (clause.dir === "nonDecreasing" && d < -tol) breaks++;
    }
    if (breaks) return fail(concept, clause, `${clause.measure} not ${clause.dir} over [${clause.from}, ${clause.to}]: ${breaks} breaks (tol ${tol})`, seq);
    return pass(concept, clause);
  }

  if (clause.kind === "loopClearance") {
    /* S098: a must keep at least `minGap` (viewBox units, edge-to-edge) from b
       at EVERY sampled instant where both are visible — "the drone marker
       never enters the no-fly circle". */
    const ma = typeof clause.a === "string" ? { text: clause.a } : clause.a;
    const mb = typeof clause.b === "string" ? { text: clause.b } : clause.b;
    let worst = null;
    let seen = 0;
    for (const snap of timeline) {
      const ea = bestFind(snap.elements, ma, clause.minOpacity ?? LOOP_OPACITY_FLOOR);
      const eb = bestFind(snap.elements, mb, clause.minOpacity ?? LOOP_OPACITY_FLOOR);
      if (!ea || !eb) continue; /* hidden phases don't carry the law */
      seen++;
      const dx = Math.max(0, Math.max(ea.x - (eb.x + eb.w), eb.x - (ea.x + ea.w)));
      const dy = Math.max(0, Math.max(ea.y - (eb.y + eb.h), eb.y - (ea.y + ea.h)));
      const dist = Math.hypot(dx, dy);
      if (!worst || dist < worst.dist) worst = { t: snap.t, dist };
    }
    if (seen < 3) return fail(concept, clause, `only ${seen} samples had both elements visible — clearance not verifiable`);
    if (worst.dist < (clause.minGap ?? 0)) {
      return fail(concept, clause, `minimum edge-to-edge distance ${worst.dist.toFixed(1)} < required ${clause.minGap} (worst at t=${worst.t})`, worst);
    }
    return pass(concept, clause);
  }

  if (clause.kind === "loopOrder") {
    const firstVis = (mm) => {
      const m = typeof mm === "string" ? { text: mm } : mm;
      for (const snap of timeline) {
        if (findEls(snap.elements, m, clause.minOpacity ?? LOOP_OPACITY_FLOOR).length) return fracOf(snap.t);
      }
      return null;
    };
    const fa = firstVis(clause.a);
    const fb = firstVis(clause.b);
    if (fa === null || fb === null) {
      return fail(concept, clause, `matcher not found in loop: a=${fa} b=${fb}`, { a: describeMatch(clause.a), b: describeMatch(clause.b) });
    }
    if (!(fa < fb)) {
      return fail(concept, clause, `causal order violated: a first at ${fa.toFixed(2)}, b first at ${fb.toFixed(2)} (a must precede b)`);
    }
    return pass(concept, clause);
  }

  return fail(concept, clause, `unknown loop clause kind ${clause.kind}`);
}

/* ---------- dump mode (evidence for authoring) ---------- */

/* copycheck (S079/S080): the copy-strings discipline made mechanical.
   Every text-matcher target (textPresent / textAbsent / textOrder texts /
   loopWindow match) must appear in the concept's dumped universe — the texts
   the live scene actually shows across ALL steps and the full loop period.
   A target that exists nowhere is a retype or a wrong-concept paste: it can
   never match honestly. absenceOnly mode (S079 --vacuous) checks just the
   textAbsent class. Solo second-read per protocol §0.15: the mechanical
   cross-check IS the review record, tagged agent. */
async function copycheck(browser, contractById, { absenceOnly = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
  const page = await ctx.newPage();
  console.log(absenceOnly
    ? "\n▶ vacuous-pass killer — every textAbsent target must exist somewhere"
    : "\n▶ copy-check — every text target must exist in the scene's live universe");
  for (const c of MANIFEST.concepts) {
    const contract = contractById[c.id];
    if (!contract) continue;
    const clauses = contract.clauses || [];
    const targets = [];
    for (const cl of clauses) {
      if (absenceOnly && cl.kind !== "textAbsent") continue;
      if (cl.kind === "textPresent" || cl.kind === "textAbsent" || cl.kind === "loopWindow") {
        const t = typeof cl.match === "string" ? cl.match : cl.match?.text;
        if (t) targets.push({ id: cl.id, kind: cl.kind, target: t });
      } else if (cl.kind === "textOrder") {
        for (const t of cl.texts || []) {
          const s2 = typeof t === "string" ? t : t?.text;
          if (s2) targets.push({ id: cl.id, kind: cl.kind, target: s2 });
        }
      }
    }
    if (!targets.length) continue;

    /* gather every text the concept ever shows (all steps + loop samples) */
    const universe = new Set();
    for (let s2 = 0; s2 < c.steps; s2++) {
      const snap = await probeGuided(page, c.id, s2, 0.5, "ar");
      for (const e of snap.elements || []) if (e.txt) universe.add(e.txt);
    }
    const tl = await probeLoopTimeline(page, c.id, "ar", c.loopPeriodSec);
    if (!tl.fatal) for (const snap of tl.timeline) for (const e of snap.elements) if (e.txt) universe.add(e.txt);
    const all = [...universe].join("\n");

    for (const { id, kind, target } of targets) {
      if (!all.includes(target)) {
        VACUOUS_FAILURES++;
        fail(c.id, { id, kind }, `target "${target}" appears in NO state of this concept (${kind}) — a retype or a wrong-concept paste; copy from --dump (S080)`);
      }
    }
    console.log(`  · ${c.id}: ${targets.length} text target(s) checked against ${universe.size} distinct texts`);
  }
  await ctx.close();
  if (VACUOUS_FAILURES) {
    console.error(`  ✗ copy-check: ${VACUOUS_FAILURES} target(s) assert text the scene never shows`);
  } else {
    console.log("  ✅ every text target exists in its scene's universe");
  }
}

async function dumpEvidence(browser) {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
  const page = await ctx.newPage();
  const out = {};
  for (const c of MANIFEST.concepts) {
    const entry = { steps: {}, loop: [] };
    for (let s = 0; s < c.steps; s++) {
      const snap = await probeGuided(page, c.id, s, 0.5, "ar");
      entry.steps[s] = (snap.elements || []).filter((e) => e.o > 0.1 && (e.txt || "").length > 0).map((e) => e.txt).slice(0, 40);
    }
    const tl = await probeLoopTimeline(page, c.id, "ar", c.loopPeriodSec);
    if (!tl.fatal) {
      for (const snap of tl.timeline) {
        entry.loop.push({
          t: snap.t,
          texts: snap.elements.filter((e) => e.o > 0.1 && (e.txt || "").length > 0).map((e) => e.txt).slice(0, 30),
          shapes: snap.elements.filter((e) => e.o > 0.1 && !(e.txt || "").length).slice(0, 24).map((e) => `${e.tag}${e.cls ? "." + e.cls : ""} ${Math.round(e.x)},${Math.round(e.y)} ${Math.round(e.w)}x${Math.round(e.h)} o=${e.o}`),
        });
      }
    }
    out[c.id] = entry;
    console.log(`  · ${c.id}: ${c.steps} steps, loop period ${c.loopPeriodSec}s`);
  }
  await ctx.close();
  const outPath = path.join(__dirname, "evidence", `dump-${Date.now()}.json`);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(out, null, 1));
  console.log(`✓ evidence dump → ${outPath}`);
  return outPath;
}

/* ---------- main ---------- */

async function main() {
  const t0 = Date.now();

  /* health check */
  try {
    const res = await fetch(`${BASE_URL}/audit?scene=ip-address`);
    if (res.status >= 500) throw new Error(String(res.status));
  } catch {
    console.error(`✗ server not healthy at ${BASE_URL}`);
    process.exit(2);
  }

  /* contract coverage law: EVERY concept in the manifest must have one */
  const contractFiles = fs.existsSync(CONTRACTS_DIR) ? fs.readdirSync(CONTRACTS_DIR).filter((f) => f.endsWith(".json")) : [];
  /* auto-discovery discriminates by SCHEMA, not filename: a contract JSON
     carries a `concept` field; data files living beside contracts
     (clause-menu.json, gauge-whitelist.json, …) do not and are skipped */
  const contractById = Object.fromEntries(
    contractFiles
      .map((f) => [f.replace(/\.json$/, ""), JSON.parse(fs.readFileSync(path.join(CONTRACTS_DIR, f), "utf8"))])
      .filter(([, json]) => json && typeof json === "object" && json.concept)
  );
  /* coverage law: the real tree must cover EVERY manifest concept. A
     --contracts-dir fixture (the must-fail corpus) holds only the concepts
     it was asked to verify, so its coverage scope is --concepts: without
     this, every fixture run exited 1 on "missing" alone and the corpus
     counted an unmutated contract as a caught defect (vacuous catch). */
  const coverageScope = flag("contracts-dir") && CONCEPTS_FILTER
    ? MANIFEST.concepts.filter((c) => CONCEPTS_FILTER.includes(c.id))
    : MANIFEST.concepts;
  const missing = coverageScope.filter((c) => !contractById[c.id]).map((c) => c.id);
  const orphan = Object.keys(contractById).filter((id) => !CONCEPT_META[id]);

  console.log(`\n▶ teaching-contract verifier — ${MANIFEST.concepts.length} concepts (auto-discovered)`);
  console.log(`  contracts present: ${Object.keys(contractById).length} / ${MANIFEST.concepts.length}`);
  if (missing.length) console.log(`  ✗ missing contracts: ${missing.join(", ")}`);
  if (orphan.length) console.log(`  ✗ orphan contracts (concept not in manifest): ${orphan.join(", ")}`);

  const browser = await chromium.launch();

  if (DUMP) {
    await dumpEvidence(browser);
    await browser.close();
    process.exit(0);
  }

  if (VACUOUS || COPYCHECK) {
    await copycheck(browser, contractById, { absenceOnly: VACUOUS });
    await browser.close();
    process.exit(VACUOUS_FAILURES ? 1 : 0);
  }

  const target = CONCEPTS_FILTER ?? MANIFEST.concepts.map((c) => c.id);

  /* shape validation first (cheap, no browser) */
  for (const id of target) {
    const contract = contractById[id];
    if (!contract) { continue; }
    for (const err of checkContractShape(id, contract)) {
      fail(id, { id: "(shape)", kind: "shape" }, err);
    }
  }

  const queue = [...target];
  const workers = Array.from({ length: Math.min(WORKERS, queue.length) }, async () => {
    const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
    const page = await ctx.newPage();
    while (queue.length) {
      const id = queue.shift();
      if (!id) break;
      const contract = contractById[id];
      if (!contract) continue; /* already failed as "missing" */
      const meta = CONCEPT_META[id];

      /* --- collect probes this contract needs --- */
      const guidedKeys = new Set();
      const needsLoop = (contract.clauses || []).some((c) => String(c.kind).startsWith("loop"));
      for (const c of contract.clauses || []) {
        if (String(c.kind).startsWith("loop")) continue;
        if (c.kind === "stepMonotonic") {
          const langs = ["ar"];
          const from = c.stepFrom ?? 0;
          const to = c.stepTo ?? 1;
          for (const lang of langs) {
            for (let i = 0; i <= STEP_SAMPLES; i++) {
              const stepT = Math.round((from + ((to - from) * i) / STEP_SAMPLES) * 100) / 100;
              guidedKeys.add(`${lang}:${c.step ?? 0}:${stepT}`);
            }
          }
          continue;
        }
        const stepT = c.stepT ?? 0.5;
        const langs = c.lang === "en" ? ["en"] : ["ar"];
        for (const lang of langs) guidedKeys.add(`${lang}:${c.step ?? 0}:${stepT}`);
      }
      const probes = {};
      let loopData = null;
      let loopDataLang = null;
      try {
        for (const key of guidedKeys) {
          const [lang, step, stepT] = key.split(":");
          const snap = await probeGuided(page, id, Number(step), Number(stepT), lang);
          if (snap.fatal) throw new Error(`probe fatal: ${snap.fatal}`);
          probes[key] = snap.elements;
        }
        if (needsLoop) {
          for (const lang of ["ar", "en"]) {
            if (!(contract.clauses || []).some((c) => String(c.kind).startsWith("loop") && (c.lang === "any" || c.lang === lang || !c.lang))) continue;
            const tl = await probeLoopTimeline(page, id, lang, meta.loopPeriodSec);
            if (tl.fatal) throw new Error(`loop probe fatal: ${tl.fatal}`);
            loopData = tl.timeline;
            loopDataLang = lang;
            break;
          }
          if (!loopData && needsLoop) {
            const tl = await probeLoopTimeline(page, id, "ar", meta.loopPeriodSec);
            if (tl.fatal) throw new Error(`loop probe fatal: ${tl.fatal}`);
            loopData = tl.timeline;
            loopDataLang = "ar";
          }
        }
      } catch (err) {
        fail(id, { id: "(probe)", kind: "probe" }, String(err.message || err));
        continue;
      }

      /* --- evaluate clauses --- */
      for (const c of contract.clauses || []) {
        clausesRun++;
        const isLoop = String(c.kind).startsWith("loop");
        if (isLoop) {
          if (!loopData) { fail(id, c, "no loop timeline (loopPeriodSec missing?)"); continue; }
          evalLoopClause(id, c, loopData, meta.loopPeriodSec);
        } else if (c.kind === "stepMonotonic") {
          evalStepMonotonic(id, c, probes, c.lang === "en" ? "en" : "ar");
        } else if (c.kind === "readoutEquals") {
          evalReadoutEquals(id, c, probes, c.lang === "en" ? "en" : "ar");
        } else {
          evalGuidedClause(id, c, probes, loopData);
        }
      }
    }
    await ctx.close();
  });
  await Promise.all(workers);
  await browser.close();

  /* ---------- report ---------- */
  const secs = ((Date.now() - t0) / 1000).toFixed(1);
  const byConcept = {};
  for (const f of failures) byConcept[f.concept] = (byConcept[f.concept] || 0) + 1;

  const reportDir = path.join(__dirname, "reports", `contracts-${ts()}`);
  fs.mkdirSync(reportDir, { recursive: true });
  const report = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    conceptsTotal: MANIFEST.concepts.length,
    contractsVerified: target.filter((id) => contractById[id]).length,
    missingContracts: missing,
    orphanContracts: orphan,
    clausesRun,
    clausesPassed: passes.length,
    clausesFailed: failures.length,
    durationSec: Number(secs),
    loopSamples: LOOP_SAMPLES,
    failures,
  };
  fs.writeFileSync(path.join(reportDir, "report.json"), JSON.stringify(report, null, 2));

  const md = [];
  md.push(`# Teaching-Contract Verification Report`);
  md.push(``);
  md.push(`- generated: ${report.generatedAt}`);
  md.push(`- concepts (manifest): ${report.conceptsTotal}`);
  md.push(`- contracts verified: ${report.contractsVerified}`);
  md.push(`- missing contracts: ${report.missingContracts.length ? report.missingContracts.join(", ") : "none"}`);
  md.push(`- clauses run: ${clausesRun} — passed ${passes.length}, failed ${failures.length}`);
  md.push(`- duration: ${secs}s`);
  md.push(``);
  if (failures.length) {
    md.push(`## Failed clauses`);
    md.push(``);
    for (const f of failures) {
      md.push(`- **${f.concept} / ${f.clause}** (${f.kind}) — ${f.detail}`);
      if (f.evidence) md.push(`  - evidence: ${JSON.stringify(f.evidence).slice(0, 400)}`);
    }
  } else {
    md.push(`## ✅ ALL CLAUSES PASS — every teaching contract holds`);
  }
  fs.writeFileSync(path.join(reportDir, "report.md"), md.join("\n") + "\n");

  console.log(`\n`);
  console.log(`══════════════════════════════════════════════`);
  console.log(`  CONTRACT VERIFICATION — ${report.contractsVerified}/${MANIFEST.concepts.length} concepts`);
  console.log(`  clauses: ${clausesRun} run — ${passes.length} passed, ${failures.length} failed`);
  if (missing.length) console.log(`  ✗ ${missing.length} concepts have NO contract: ${missing.slice(0, 12).join(", ")}${missing.length > 12 ? " …" : ""}`);
  for (const f of failures.slice(0, 40)) {
    console.log(`  ✗ [${f.concept}] ${f.clause} (${f.kind}) — ${f.detail}`);
  }
  if (!failures.length && !missing.length && !orphan.length) console.log(`  ✅ ${target.length}/${MANIFEST.concepts.length} SEMANTIC GATE GREEN`);
  console.log(`  report: ${reportDir}`);
  console.log(`══════════════════════════════════════════════\n`);

  process.exit(failures.length === 0 && missing.length === 0 && orphan.length === 0 ? 0 : 1);
}

function ts() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

main().catch((e) => { console.error(e); process.exit(2); });
