/*
 * visual-truth — the detectors that see what a learner sees (Q2.2–Q2.7).
 *
 *   bun scripts/visual-truth.mjs [--concepts ip-address,rb-origins|all]
 *        [--vp 390,1440] [--steps 1,2,3,4,5] [--checks clip,overlap]
 *        [--fixture path/to/page.html] [--ratchet docs/visual-truth-baseline.json]
 *        [--report DIR] [--max N]
 *
 * Checks (each was proven on a real or seeded defect before being trusted — R5.4):
 *   clip     foreignObject content taller/wider than its box (Q2.2)
 *   overlap  text-on-text bbox intersection > 20% of the smaller box (Q2.7)
 *   occlusion  elements tagged data-dw-key covered >30% by a later sibling (Q2.3)
 *   chrome   floating chrome (dock/hint) intersecting scene text (Q2.4)
 *   textsize effective font size < threshold at each viewport (Q2.5)
 *   bidi     Arabic text nodes must render rtl with an Arabic-capable font (Q2.6)
 *
 * --fixture runs the same checks against a local HTML file (file://) and
 * EXITS 0 when violations are found (the must-fail harness for tests).
 * --ratchet compares counts against a baseline: exit 1 on regression.
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { MODULES, moduleOfConcept, courseOfConcept } from "../src/content/modules.ts";
import { CONTENT_CONCEPT_IDS } from "../src/content/index.ts";

/* ---------- args ---------- */
const args = process.argv.slice(2);
const arg = (name, dflt) => {
  const a = args.find((x) => x === `--${name}` || x.startsWith(`--${name}=`));
  if (!a) return dflt;
  const i = args.indexOf(a);
  const v = a.includes("=") ? a.split("=").slice(1).join("=") : args[i + 1];
  return v ?? dflt;
};
const hasFlag = (name) => args.includes(`--${name}`);
const fixture = arg("fixture", null);
const conceptsArg = arg("concepts", fixture ? [] : ["ip-address", "rb-origins", "py-lists"]);
const shard = arg("shard", null); // "i/n" — split the catalog into n even shards
let CONCEPTS = fixture ? [] : conceptsArg === "all" ? CONTENT_CONCEPT_IDS : conceptsArg.split(",");
if (shard) {
  const [i, n] = shard.split("/").map(Number);
  CONCEPTS = CONTENT_CONCEPT_IDS.filter((_, idx) => idx % n === i);
}
const VPS = String(arg("vp", "1440")).split(",").map(Number);
const STEPS = String(arg("steps", "1,2,3,4,5")).split(",").map(Number);
/* Q3.8 — loop mode audits the ambient loops (mode=loop renders
   <ambient.Loop> inside the same role=dialog stage; no steps exist,
   so the step loop collapses to one visit per lang × viewport). */
const MODE = arg("mode", "guided");
const CHECKS = String(arg("checks", "clip,overlap")).split(",");
const RATCHET = arg("ratchet", null);
const REPORT = arg("report", null);
const MAX = Number(arg("max", "3"));
const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const LANGS = String(arg("lang", "ar,en")).split(",");
const SLEEP = Number(arg("sleep", "1800"));

/* ---------- in-page measurement ---------- */
function pageChecks(rootSelector) {
  const root = document.querySelector(rootSelector);
  if (!root) return { scope: "none", clips: [], overlaps: [], occlusions: [], chrome: [], textsize: [], bidi: [], stageclip: [] };
  /* Q4.4 — layer taxonomy (ADR-0014): resolve the declared layer of an
     element by walking up to the nearest [data-dw-layer] carrier; the
     "mid" fallback matches the primitives' default (structure). */
  const LAYER_RANK = { bg: 0, mid: 1, fg: 2, chrome: 3 };
  const layerOf = (el) => {
    const carrier = el && el.closest ? el.closest("[data-dw-layer]") : null;
    const v = carrier ? carrier.getAttribute("data-dw-layer") : null;
    return v && v in LAYER_RANK ? v : "mid";
  };

  const effOpacity = (el) => {
    let op = 1,
      n = el;
    while (n && n.nodeType === 1) {
      op *= Number(getComputedStyle(n).opacity);
      /* Q3.8 — SMIL honesty: ambient loops gate text with
         <animate attributeName="opacity"> keyframes (Timed windows,
         discrete swaps like py-variables' 5→7). Blink's
         getComputedStyle does not reflect SMIL presentation
         animation, so an invisible phase node reads opacity 1 and
         fires false overlaps. Multiply by the value the SMIL
         animation actually holds at the sampled instant — a strictly
         ≤ 1 factor, so the check can only stop counting INVISIBLE
         nodes, never hide a visible one. */
      const svg = n.ownerSVGElement;
      if (svg && typeof svg.getCurrentTime === "function") {
        for (const a of n.children) {
          if (a.tagName !== "animate" || a.getAttribute("attributeName") !== "opacity") continue;
          const vals = (a.getAttribute("values") ?? "").split(";").map(Number);
          const kts = (a.getAttribute("keyTimes") ?? "").split(";").map(Number);
          const dur = parseFloat(a.getAttribute("dur")) || 0;
          if (vals.length === 0 || kts.length !== vals.length || dur <= 0) continue;
          const t = ((svg.getCurrentTime() % dur) + dur) % dur;
          let v = vals[0];
          for (let i = 0; i < kts.length - 1; i++) {
            if (t >= kts[i] && t <= kts[i + 1]) {
              const f = (t - kts[i]) / Math.max(1e-6, kts[i + 1] - kts[i]);
              v = vals[i] + (vals[i + 1] - vals[i]) * f;
              break;
            }
          }
          op *= Math.max(0, Math.min(1, v));
        }
      }
      n = n.parentElement;
    }
    return op;
  };
  const txt = (el) => (el.textContent ?? "").trim();
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  };
  const area = (b) => b.w * b.h;
  const interFrac = (a, b) => {
    const ix = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
    const iy = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
    return (ix * iy) / Math.min(area(a), area(b) || 1);
  };

  /* Q2.2 — foreignObject clipping: content box exceeds the FO viewport */
  const clips = [...root.querySelectorAll("foreignObject")]
    .map((fo) => {
      const div = fo.querySelector("div");
      if (!div) return null;
      const foB = box(fo);
      const cB = box(div);
      return cB.h > foB.h + 1 || cB.w > foB.w + 1
        ? { kind: "clip", text: txt(div).slice(0, 44), fo: { w: Math.round(foB.w), h: Math.round(foB.h) }, content: { w: Math.round(cB.w), h: Math.round(cB.h) } }
        : null;
    })
    .filter(Boolean);

  /* Q2.7 — text-on-text overlap > 20% of the smaller box */
  const nodes = [...root.querySelectorAll("svg text, foreignObject > div")]
    .map((el) => ({ el, t: txt(el), b: box(el), op: effOpacity(el) }))
    .filter((n) => n.t.length > 0 && n.op >= 0.35 && area(n.b) > 1);
  /* wrapped lines of ONE caption: adjacent <text> siblings, same parent/x/anchor/size, dy 0.6–1.4 × size */
  const nextText = (el) => { let n = el.nextElementSibling; while (n && n.tagName.toLowerCase() !== "text") n = n.nextElementSibling; return n; };
  const num = (el, a) => parseFloat(el.getAttribute(a) ?? "NaN");
  const wrapPair = (a, b) => {
    const [p, q] = nextText(a) === b ? [a, b] : nextText(b) === a ? [b, a] : [null, null];
    if (!p || p.tagName.toLowerCase() !== "text") return false;
    const fs = num(p, "font-size"), dy = num(q, "y") - num(p, "y");
    return num(p, "x") === num(q, "x") && p.getAttribute("text-anchor") === q.getAttribute("text-anchor")
      && fs > 0 && fs === num(q, "font-size") && dy >= 0.6 * fs && dy <= 1.4 * fs;
  };
  const overlaps = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (wrapPair(nodes[i].el, nodes[j].el)) continue;
      const f = interFrac(nodes[i].b, nodes[j].b);
      if (f > 0.2) overlaps.push({ kind: "overlap", a: nodes[i].t.slice(0, 30), b: nodes[j].t.slice(0, 30), frac: Number(f.toFixed(2)) });
    }
  }

  /* Q2.3 — occlusion of key glyphs tagged data-dw-key (9-point sampling).
     Q4.4 — layer-aware: a coverer on a STRICTLY HIGHER layer is an
     intentional paint order (fg label over a mid card, chrome over
     anything) and is skipped; same-layer or lower-layer cover stays a
     violation (misdeclared layer or a real defect). */
  const occlusions = [];
  /* Q4.4 — only SCENE content can occlude: the coverer must live inside
     the stage svg. HTML above the stage (docks, banners) is the Q2.4
     chrome detector's jurisdiction, and container divs behind/around
     the svg are never scene content. */
  const svgRoot = root.querySelector("svg")?.closest("svg") ?? null;
  for (const el of root.querySelectorAll('[data-dw-key="true"]')) {
    const b = box(el);
    if (area(b) < 4) continue;
    const coveredLayer = layerOf(el);
    let covered = 0,
      total = 0,
      covererLayer = null;
    for (const fx of [0.1, 0.5, 0.9]) {
      for (const fy of [0.1, 0.5, 0.9]) {
        total++;
        const hitEl = document.elementsFromPoint(b.x + fx * b.w, b.y + fy * b.h)[0];
        if (hitEl && hitEl !== el && !el.contains(hitEl) && !hitEl.contains(el) && effOpacity(hitEl) >= 0.35 && hitEl.getAttribute("data-dw-overlay") !== "true") {
          /* HTML outside the stage svg is not scene content (Q2.4's job) */
          if (svgRoot && !svgRoot.contains(hitEl)) continue;
          /* intentional when the coverer's layer ranks strictly higher */
          if (LAYER_RANK[layerOf(hitEl)] > LAYER_RANK[coveredLayer]) continue;
          covered++;
          covererLayer = layerOf(hitEl);
        }
      }
    }
    if (total > 0 && covered / total > 0.3)
      occlusions.push({ kind: "occlusion", key: el.getAttribute("data-dw-key"), covered, total, coveredLayer, covererLayer });
  }

  /* Q2.4 — chrome over scene: floating dock/hint chips vs scene text nodes */
  const chromeEls = [...root.querySelectorAll(".absolute.bottom-2, .absolute.top-2")].filter((el) => effOpacity(el) >= 0.35);
  const chrome = [];
  for (const c of chromeEls) {
    const cb = box(c);
    for (const n of nodes) {
      if (c.contains(n.el)) continue;
      const f = interFrac(cb, n.b);
      if (f > 0.2) chrome.push({ kind: "chrome", chrome: c.className.slice(0, 40), text: n.t.slice(0, 30), frac: Number(f.toFixed(2)) });
    }
  }

  /* Q2.5 — effective text size: svg font-size × CTM scale */
  const textsize = [];
  for (const el of root.querySelectorAll("svg text")) {
    if (!txt(el) || effOpacity(el) < 0.35) continue;
    const fs = Number(getComputedStyle(el).fontSize.replace("px", ""));
    let scale = 1;
    try {
      const ctm = el.getScreenCTM();
      if (ctm) scale = Math.hypot(ctm.a, ctm.b);
    } catch {
      /* detached node */
    }
    const eff = fs * scale;
    if (eff < 12) textsize.push({ kind: "textsize", text: txt(el).slice(0, 30), eff: Number(eff.toFixed(1)) });
  }

  /* Q2.6 — bidi & font sanity: Arabic nodes must be rtl + Arabic font.
     Visibility filter (effOpacity >= 0.35) matches the other checks: the
     Note primitive's hidden measurement layer (opacity 0, offscreen) is
     never learner-visible, so it is not audited. Nodes inside
     [data-dw-code] are exempt: code/protocol content is intentionally
     LTR (Python source reads left-to-right even with Arabic string
     literals; the UBA shapes the runs correctly). The Q3.5 Code
     primitive owns this contract. */
  const bidi = [];
  for (const el of root.querySelectorAll("svg text, foreignObject > div")) {
    const t = txt(el);
    if (!/[\u0600-\u06FF]/.test(t)) continue;
    if (effOpacity(el) < 0.35) continue;
    if (el.closest("[data-dw-code]")) continue;
    const { direction: dir, fontFamily: fam } = getComputedStyle(el);
    const arabicFont = /arabic|tajawal|plex/i.test(fam);
    /* numerals only (U+0660-066D: Arabic-Indic digits + separators, UBA class AN, no strong direction): «٤٢°» is right in an ltr run; the font rule still holds */
    const rtlNeeded = /[\u0600-\u065F\u066E-\u06FF]/.test(t);
    if ((rtlNeeded && dir !== "rtl") || !arabicFont) bidi.push({ kind: "bidi", text: t.slice(0, 30), dir, font: fam.slice(0, 60) });
  }

  /* 12:20 verdict — text ⊂ stage: a visible svg text node whose bbox
     escapes its host svg's rect is clipped at the stage edge (the
     phone stages render the 960×540 viewBox full-width, so a label
     outside the rect reads as "dback…"/"ome robot" cut-offs) */
  const stageclip = [];
  for (const el of root.querySelectorAll("svg text")) {
    if (!txt(el) || effOpacity(el) < 0.35) continue;
    const svg = el.ownerSVGElement;
    if (!svg) continue;
    const sb = svg.getBoundingClientRect();
    const b = box(el);
    const TOL = 1.5;
    if (b.w === 0 && b.h === 0) continue;
    const outs = [sb.x - b.x, b.y - sb.y, b.x + b.w - (sb.x + sb.w), b.y + b.h - (sb.y + sb.h)];
    if (outs.some((v) => !Number.isFinite(v))) continue;
    const worst = Math.max(...outs);
    if (worst > TOL)
      stageclip.push({ kind: "stageclip", text: txt(el).slice(0, 30), out: Number(worst.toFixed(1)) });
  }

  /* ORDERS 18:04 — CODE-ORDER probe: a node under the data-dw-code
     contract must READ left-to-right — the first character's on-screen
     x must not sit right of the last character's. This is the RENDER
     truth (getStartPositionOfChar), not the source attribute: a
     direction:rtl leak or an isolate that never reached the text shows
     up here exactly as the learner sees it. */
  const codeorder = [];
  for (const el of root.querySelectorAll("svg text[data-dw-code]")) {
    const t = txt(el);
    if (!t) continue;
    if (effOpacity(el) < 0.35) continue;
    try {
      const first = el.getStartPositionOfChar(0).x;
      const last = el.getStartPositionOfChar(Math.max(0, t.length - 1)).x;
      if (first > last + 1)
        codeorder.push({ kind: "codeorder", text: t.slice(0, 30), first: Number(first.toFixed(1)), last: Number(last.toFixed(1)) });
    } catch {
      /* a detached/empty node — the bidi/textsize checks govern it */
    }
  }

  return { scope: rootSelector, clips, overlaps, occlusions, chrome, textsize: textsize, bidi, stageclip, codeorder };
}

/* ORDERS 12:12/12:24 — `checked` proves the full config coverage;
   the URLs are the app's [locale] routes — the retired root-URL +
   localStorage approach rendered AR on the EN visits (false
   evidence; the EN runs now verify bidi 0). */
const TOTALS = { clip: 0, overlap: 0, occlusion: 0, chrome: 0, textsize: 0, bidi: 0, stageclip: 0, codeorder: 0 };
function tally(page) {
  if (CHECKS.includes("clip")) TOTALS.clip += page.clips.length;
  if (CHECKS.includes("overlap")) TOTALS.overlap += page.overlaps.length;
  if (CHECKS.includes("occlusion")) TOTALS.occlusion += page.occlusions.length;
  if (CHECKS.includes("chrome")) TOTALS.chrome += page.chrome.length;
  if (CHECKS.includes("textsize")) TOTALS.textsize += page.textsize.length;
  if (CHECKS.includes("codeorder")) TOTALS.codeorder += (page.codeorder ?? []).length;
  if (CHECKS.includes("bidi")) TOTALS.bidi += page.bidi.length;
  if (CHECKS.includes("stageclip")) TOTALS.stageclip += (page.stageclip ?? []).length;
}
function print(page, tag, max) {
  for (const [key, list] of Object.entries(page)) {
    if (!Array.isArray(list) || list.length === 0) continue;
    for (const v of list.slice(0, max)) console.log(`  ${tag} ${v.kind ?? key}: ${JSON.stringify(v).slice(0, 400)}`);
  }
}

/* ---------- fixture mode (must-fail harness) ---------- */
if (fixture) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`file://${resolve(fixture)}`);
  await page.waitForTimeout(300);
  const result = await page.evaluate(pageChecks, "body");
  tally(result);
  print(result, "[fixture]", 10);
  await browser.close();
  const found = Object.entries(TOTALS).filter(([, n]) => n > 0);
  console.log(`fixture violations: ${JSON.stringify(TOTALS)}`);
  process.exit(found.length > 0 ? 0 : 2); // 0 = violations found (must-fail OK)
}

/* ---------- live catalog mode ---------- */
const browser = await chromium.launch();
const findings = [];
for (const conceptId of CONCEPTS) {
  const mod = moduleOfConcept(conceptId);
  if (!mod) continue;
  for (const vp of VPS) {
    for (const lang of LANGS) {
      const ctx = await browser.newContext({
        viewport: { width: vp, height: vp <= 500 ? 844 : 900 },
        hasTouch: vp <= 500,
        isMobile: vp <= 500,
      });
      const page = await ctx.newPage();
      for (const step of MODE === "loop" ? [1] : STEPS) {
        /* the URL is the source of truth for language (the app's
           [locale] routes) — the retired root-URL + localStorage
           approach rendered AR on the EN visits (false evidence) */
        const COURSE = courseOfConcept(conceptId);
        const url =
          MODE === "loop"
            ? `${BASE}/${lang}/${COURSE}/${conceptId}?mode=loop`
            : `${BASE}/${lang}/${COURSE}/${conceptId}?step=${step}`;
        await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
        await page.waitForTimeout(SLEEP);
        const result = await page.evaluate(pageChecks, '[role="dialog"]');
        const tag = `${conceptId}/${lang}/${vp}/${MODE === "loop" ? "loop" : `s${step}`}`;
        const n = (result.clips?.length ?? 0) + (result.overlaps?.length ?? 0) + (result.occlusions?.length ?? 0) + (result.chrome?.length ?? 0) + (result.textsize?.length ?? 0) + (result.bidi?.length ?? 0) + (result.stageclip?.length ?? 0);
        if (n > 0) {
          findings.push({ tag, result });
          print(result, tag, MAX);
        }
        tally(result);
      }
      await ctx.close();
    }
  }
}
await browser.close();

/* ---------- report + ratchet ---------- */
/* ORDERS 12:20 (rb-vision): "checked must be 30" — the file must prove
   the FULL config coverage (concepts × vps × langs × steps), so
   checked counts CONFIGS and the concept ids ride along (the lead's
   landed convention; w5 keeps the [locale] URL fix — see below). */
const summary = { checked: CONCEPTS.length * VPS.length * LANGS.length * STEPS.length, concepts: CONCEPTS, vps: VPS, langs: LANGS, steps: STEPS, mode: MODE, checks: CHECKS, totals: TOTALS, findings: findings.map((f) => ({ tag: f.tag, counts: { clip: f.result.clips.length, overlap: f.result.overlaps.length, occlusion: f.result.occlusions.length, chrome: f.result.chrome.length, textsize: f.result.textsize.length, bidi: f.result.bidi.length, stageclip: (f.result.stageclip ?? []).length } })) };
console.log(JSON.stringify(summary, null, 2));

if (REPORT) {
  mkdirSync(REPORT, { recursive: true });
  writeFileSync(resolve(REPORT, "visual-truth.json"), JSON.stringify(summary, null, 2));
}

if (RATCHET) {
  const rp = resolve(RATCHET);
  if (!existsSync(rp)) {
    writeFileSync(rp, JSON.stringify({ totals: TOTALS }, null, 2));
    console.log(`ratchet baseline created at ${rp}`);
  } else {
    const base = JSON.parse(readFileSync(rp, "utf8"));
    let regressed = false;
    for (const k of Object.keys(TOTALS)) {
      if ((base.totals[k] ?? 0) < TOTALS[k]) {
        console.error(`RATCHET REGRESSION: ${k} ${base.totals[k]} -> ${TOTALS[k]}`);
        regressed = true;
      }
    }
    if (!regressed) {
      // ratchets only tighten: record improvements
      for (const k of Object.keys(TOTALS)) if (TOTALS[k] < (base.totals[k] ?? 0)) base.totals[k] = TOTALS[k];
      writeFileSync(rp, JSON.stringify(base, null, 2));
    }
    process.exit(regressed ? 1 : 0);
  }
}
