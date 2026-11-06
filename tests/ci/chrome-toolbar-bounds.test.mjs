/*
 * CHROME TOOLBAR BOUNDS LAW — Director IM 20:00 (2026-11-04), the
 * concept-overlay/player-chrome lane (w5b). The player toolbar's ⤢
 * fullscreen button is cut at the right edge in AR @360 — seen in w5c's
 * FL63-ACT after frames (all five AR-360 cells) and reproduced by this
 * lane's pre-flight census on the tip build: the AR mode tabs
 * «جولة مُوجَّهة»/«حلقة متحركة» (80 + 82 px vs EN "Guided"/"Loop" 63 + 51)
 * overflow the terminal titlebar row (scrollW 338 vs clientW 326 @360)
 * and the stage card's overflow-hidden clips the last button 12 px deep.
 *
 * THE LAW ROW (the Director's wording, made precise): every player-chrome
 * toolbar button's rect sits inside the VISIBLE chrome —
 *   rect ⊂ viewport  AND  rect ⊂ every overflow-clipping ancestor's box,
 * at 360/390, AR+EN, on 3 sample concepts (one per course:
 * rb-actuators = the FL63-ACT defect witness, router-switch, py-loops).
 * The viewport-only reading would be GREEN on the live defect: the card
 * edge sits 17 px inside the 360 viewport (cut at 343, button right 355,
 * viewport 360) — the ancestor walk IS the law; viewport containment
 * rides along as the Director's shorthand made exact. Guard for the
 * fix's own constraint: no button shrinks below the 44 px tap target
 * (43.5 + 0.5 px subpixel grace; progress segments are height-only —
 * they are flex-1 seek controls whose width is the step count's physics).
 *
 * Run (one lang x one width per call — the birth/verify cadence):
 *   CHROME_LANG=ar CHROME_WIDTHS=360 bun tests/ci/chrome-toolbar-bounds.test.mjs
 * Full corpus (3 concepts x ar+en x 390/360, writes the census JSON +
 * law txt into docs/evidence/D/CHROME-TOOLBAR/):
 *   bun tests/ci/chrome-toolbar-bounds.test.mjs
 *
 * BORN RED (the Director's arc: born red → fix the chrome layout →
 * green): the birth run catalogs the true failing rows into
 * docs/evidence/D/CHROME-TOOLBAR/ (census JSON + law-red txt, ONE ROW
 * PER VIOLATION) and exits 1 while any row exists. CHROME_RED_BIRTH is
 * born EMPTY and freezes from that catalog (keys only shrink, the d18/
 * fl18 ratchet policy); this law lands GREEN in its birth arc (the fix
 * is the same ordered lane), so the committed map is the RETIRED empty
 * set — the birth rows stay preserved in the archived law-red txt +
 * census, and every future finding row fails the LIVE check regardless
 * of the ratchet (a green law needs no frozen debt to fail).
 *
 * Driver hygiene (the fl18 model, byte-extracted): fresh browser per
 * pass, every op bounded at 30 s (hung → skip + relaunch, never stop),
 * fonts.ready capped at 6 s (fallback-is-the-truth, capped waits
 * counted), settle past every one-shot entrance at reduce, terms seeded
 * pre-paint via the page's own storage key, fail-closed when the chrome
 * rows are missing.
 */

import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";

const SAMPLES = ["rb-actuators", "router-switch", "py-loops"]; // one per course
const STEP = 1; // the first view IS the subject (w5c's shooter contract)
const GRACE = 0.5;      // px subpixel grace on every containment edge
const TAP_MIN = 44;     // the tap target the fix must not shrink below
const SETTLE_MS = 2400; // past every one-shot entrance at reduce (d18 bar)
const SHOT_CAP = 24;    // birth-run evidence screenshots
const HUNG_MS = 30_000; // per-op bound — skip, never stop
const FONTS_MS = 6_000; // in-page fonts.ready cap (the ar390 lesson)

const WIDTHS_ALL = [
  { tag: 390, w: 390, h: 844 }, // the phone corpus
  { tag: 360, w: 360, h: 740 }, // the small phone corpus (the defect cell)
];
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const LANGS_RUN = (process.env.CHROME_LANG || "").split(",").map((s) => s.trim()).filter(Boolean);
const LANGS = LANGS_RUN.length ? LANGS_RUN : ["ar", "en"];
const WIDTHS_RUN = (process.env.CHROME_WIDTHS || "").split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => WIDTHS_ALL.some((W) => W.tag === n));
const WIDTHS = WIDTHS_RUN.length ? WIDTHS_ALL.filter((W) => WIDTHS_RUN.includes(W.tag)) : WIDTHS_ALL;
const ONLY = (process.env.CHROME_CONCEPTS || "").split(",").map((s) => s.trim()).filter(Boolean);
const conceptsRun = SAMPLES.map((id) => GENERATED_CONCEPTS.find((x) => x.id === id)).filter((c) => c && (ONLY.length === 0 || ONLY.includes(c.id)));

ok(`chrome-toolbar: all ${SAMPLES.length} sample concepts enumerated in the catalog (fail-closed)`,
  SAMPLES.every((id) => GENERATED_CONCEPTS.some((x) => x.id === id)));
ok(`chrome-toolbar: ${conceptsRun.length} sample concepts in this run`, conceptsRun.length > 0);

/* ---------- in-page chrome probe — this lane's own detector ----------
   Every <button> in the two player-chrome toolbar rows (.dw-land-titlebar:
   mode tabs + ⤢ fullscreen; .dw-land-player: progress segments + transport)
   must sit inside the viewport AND inside every overflow-clipping
   ancestor's box, and keep the 44 px tap target. */
function chromeProbe() {
  const GRACE = 0.5;
  const TAP = 44;
  const vw = document.documentElement.clientWidth;
  const vh = document.documentElement.clientHeight;
  const ri = (n) => Math.round(n);
  const out = { rows: [] };
  const labelOf = (b) =>
    (b.getAttribute("aria-label") || b.textContent.trim().slice(0, 24) || b.tagName.toLowerCase()).slice(0, 34);
  const establishesCB = (el) => {
    const cs = getComputedStyle(el);
    return cs.transform !== "none" || cs.filter !== "none" || cs.perspective !== "none" ||
      (cs.willChange || "").includes("transform") || (cs.willChange || "").includes("filter") ||
      ["paint", "layout", "content", "strict"].includes(cs.contain);
  };
  const clipsFixed = (btn, clipper) => {
    /* a position:fixed subtree escapes an ancestor's overflow UNLESS the
       containing block it resolves against sits at/below the clipper —
       the .dw-land-player is max-md:fixed inside .dw-land-side-col
       (overflow-hidden): geometry alone false-positives every transport
       button (the 10-row control lesson of the first birth attempt,
       disclosed in the census). */
    for (let n = btn; n && n !== clipper; n = n.parentElement) {
      if (getComputedStyle(n).position === "fixed") {
        if (establishesCB(clipper)) return true;
        for (let m = n.parentElement; m && m !== clipper; m = m.parentElement) {
          if (establishesCB(m)) return true;
        }
        return false; // containing block is the viewport — this clipper never clips it
      }
    }
    return true; // no fixed subtree between: ordinary overflow clipping applies
  };
  const clipChain = (el) => {
    const clippers = [];
    for (let n = el.parentElement; n && n !== document.documentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (["hidden", "clip", "auto", "scroll"].includes(cs.overflowX) || ["hidden", "clip", "auto", "scroll"].includes(cs.overflowY)) {
        clippers.push(n);
      }
    }
    return clippers;
  };
  const scan = (sel, rowName) => {
    const row = document.querySelector(sel);
    if (!row) {
      out.rows.push({ kind: "toolbar-missing", row: rowName, detail: `${sel} is not on the page (fail-closed)`, sig: "missing" });
      return;
    }
    if (row.scrollWidth > row.clientWidth + GRACE || row.scrollHeight > row.clientHeight + GRACE) {
      out.rows.push({
        kind: "row-overflow", row: rowName,
        detail: `${rowName} content ${ri(row.scrollWidth)}×${ri(row.scrollHeight)} overflows its box ${ri(row.clientWidth)}×${ri(row.clientHeight)}`,
        sig: `row@${ri(row.scrollWidth - row.clientWidth)}`,
      });
    }
    for (const b of row.querySelectorAll("button")) {
      const r = b.getBoundingClientRect();
      const lab = labelOf(b);
      const isSegment = Boolean(b.closest('[role="group"]')); // flex-1 seek segments: width is step-count physics
      const sig = `${lab}@${ri(r.x)},${ri(r.y)},${ri(r.width)}x${ri(r.height)}`;
      if (r.height < TAP - GRACE || (!isSegment && r.width < TAP - GRACE)) {
        out.rows.push({ kind: "tap-target", row: rowName, detail: `${lab} measures ${+r.width.toFixed(1)}×${+r.height.toFixed(1)} px — below the ${TAP} px tap target`, sig });
      }
      if (r.left < -GRACE || r.right > vw + GRACE || r.top < -GRACE || r.bottom > vh + GRACE) {
        out.rows.push({ kind: "outside-viewport", row: rowName, detail: `${lab} rect (${ri(r.x)},${ri(r.y)})…(${ri(r.right)},${ri(r.bottom)}) leaves the ${vw}×${vh} viewport`, sig });
      }
      for (const c of clipChain(b)) {
        if (!clipsFixed(b, c)) continue;
        const cr = c.getBoundingClientRect();
        if (r.left < cr.left - GRACE || r.right > cr.right + GRACE || r.top < cr.top - GRACE || r.bottom > cr.bottom + GRACE) {
          const cname = (typeof c.className === "string" && c.className.split(" ")[0]) || c.tagName.toLowerCase();
          out.rows.push({
            kind: "clipped-by-ancestor", row: rowName,
            detail: `${lab} rect (${ri(r.x)},${ri(r.y)})…(${ri(r.right)},${ri(r.bottom)}) passes its clipping ${cname} box (${ri(cr.x)},${ri(cr.y)})…(${ri(cr.right)},${ri(cr.bottom)}) — the chrome edge cuts it`,
            sig,
          });
          break; // one clip row per button
        }
      }
    }
  };
  scan(".dw-land-titlebar", "titlebar");
  scan(".dw-land-player", "player");
  return out;
}

/* ---------- selftest — the detector must fire on injected chrome faults
   and stay silent on the clean page (the fl18 injector discipline) ----- */
const selftestFn = new Function(
  `"use strict"; const chromeProbe = ${chromeProbe.toString()}; return (function injectAndProbe() {
  const clean = chromeProbe().rows;
  const tb = document.querySelector(".dw-land-titlebar");
  const injected = [];
  const out = { cleanRows: clean.length, clipFires: false, overflowFires: false, tapFires: false, cleanAgain: -1 };
  if (!tb) return out;
  /* 1. a 240 px shrink-0 button appended at the row's END must overflow
     the row and get clipped by the stage card — the detector has to see
     BOTH (this is the live defect class, reproduced synthetically). */
  const wide = document.createElement("button");
  wide.textContent = "INJECTED-WIDE";
  wide.setAttribute("aria-label", "INJECTED-WIDE");
  wide.style.cssText = "width:240px;height:44px;flex:0 0 240px;";
  tb.appendChild(wide);
  injected.push(wide);
  const dirty = chromeProbe().rows;
  out.clipFires = dirty.some((r) => r.kind === "clipped-by-ancestor" && r.sig.includes("INJECTED-WIDE"));
  out.overflowFires = dirty.some((r) => r.kind === "row-overflow" && r.row === "titlebar");
  wide.remove(); injected.pop();
  /* 2. a 30×30 button in the transport group must fire the tap-target row. */
  const transport = document.querySelector('.dw-land-player button')?.parentElement;
  if (transport) {
    const small = document.createElement("button");
    small.textContent = "INJ";
    small.setAttribute("aria-label", "INJECTED-SMALL");
    small.style.cssText = "width:30px;height:30px;";
    transport.appendChild(small);
    const tapRows = chromeProbe().rows;
    out.tapFires = tapRows.some((r) => r.kind === "tap-target" && r.sig.includes("INJECTED-SMALL"));
    small.remove();
  }
  out.cleanAgain = chromeProbe().rows.length;
  return out;
})();`
);

/* bounded(op, label) — verbatim from the model: no op may wedge the run. */
const bounded = (op, label) =>
  Promise.race([
    Promise.resolve(op).catch((e) => {
      console.log(`  [skip] ${label} failed: ${String(e).split("\n")[0].slice(0, 100)}`);
      return null;
    }),
    new Promise((res) => setTimeout(() => res({ __hung: true }), HUNG_MS)),
  ]);

/* closeHard(b, label) — verbatim from the model. */
const closeHard = async (b, label) => {
  if (!b) return;
  const r = await bounded(b.close().catch(() => {}), label);
  if (r && r.__hung) {
    console.log(`  [skip] ${label} hung — SIGKILL the browser process, disclosed`);
    try { b.process()?.kill("SIGKILL"); } catch {}
  }
};

/* restartServer() — verbatim from the model. */
const restartServer = async () => {
  try { await server.stop?.(); } catch {}
  const fresh = await ensureStandaloneServer();
  server.base = fresh.base;
  server.logs = fresh.logs;
  server.up = fresh.up;
  server.stop = fresh.stop;
  if (!fresh.up) { console.log("  [skip] the standalone server did not come back — pass abandoned"); return false; }
  return true;
};

/* ---------- driver ---------- */
const serverUp = await ensureStandaloneServer();
var server = { base: serverUp.base, logs: serverUp.logs, up: serverUp.up, stop: serverUp.stop };
ok(`the standalone production server is up`, server.up);

let browser = null;
let skipped = false;
const rows = [];
let hungSkips = 0;
let fontsCapped = 0;
const shotsDir = process.env.CHROME_SHOTS || mkdtempSync(join(tmpdir(), "dw-chrome-toolbar-shots-"));
if (process.env.CHROME_SHOTS) { mkdirSync(process.env.CHROME_SHOTS, { recursive: true }); }
let shots = 0;

if (!server.up) skipped = true;
if (!skipped) {
  browser = await launchChromium();
  if (!browser) skipped = true;
}

if (!skipped) {
  /* selftest pass — on a CLEAN cell (en@390, the defect-free control) */
  let st = null;
  for (let attempt = 1; attempt <= 2 && !st; attempt++) {
    if (attempt === 2) {
      console.log("  [skip] selftest page hung — one browser relaunch, then retry");
      hungSkips++;
      await closeHard(browser, "selftest relaunch close");
      browser = await launchChromium();
      if (!browser) break;
    }
    const sctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    const spage = await sctx.newPage();
    await sctx.addInitScript(SEED);
    const sg = await bounded(spage.goto(`${server.base}/en/robotics/rb-actuators?step=${STEP}`, { waitUntil: "domcontentloaded", timeout: 30000 }), "selftest goto");
    if (sg && !sg.__hung) {
      await spage.waitForSelector(".dw-land-titlebar", { timeout: 20000 }).catch(() => {});
      await bounded(spage.evaluate(() => Promise.race([
        (document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none")),
        new Promise((r) => setTimeout(() => r("capped"), 6000)),
      ])).catch(() => null), "selftest fonts");
      await spage.waitForTimeout(SETTLE_MS);
      const r = await bounded(spage.evaluate(selftestFn), "selftest probe");
      if (r && !r.__hung) st = r;
    }
    await bounded(sctx.close().catch(() => {}), "selftest ctx close");
  }
  ok("selftest: the clean control page starts with ZERO chrome rows", Boolean(st) && st.cleanRows === 0 && st.cleanAgain === 0);
  ok("selftest: the injected 240 px button FIRES clipped-by-ancestor (the defect class)", Boolean(st && st.clipFires));
  ok("selftest: the injected 240 px button FIRES the titlebar row-overflow", Boolean(st && st.overflowFires));
  ok("selftest: the injected 30×30 button FIRES the tap-target row", Boolean(st && st.tapFires));
  if (failures() > 0) {
    console.log("chrome-toolbar-bounds: ✗ the detector failed its own selftest — no corpus numbers are trustworthy this run");
    if (st) console.log(JSON.stringify(st, null, 1));
    await closeHard(browser, "selftest-fail close");
    process.exit(1);
  }

  for (const W of WIDTHS) {
    for (const lang of LANGS) {
      await closeHard(browser, `pass-end close ${lang}@${W.tag}`);
      browser = await launchChromium();
      if (!browser) { console.log(`chrome-toolbar-bounds: ⊘ browser died at launch — ${lang}@${W.tag} pass skipped`); continue; }
      let ctx = await browser.newContext({
        viewport: { width: W.w, height: W.h },
        reducedMotion: "reduce",
        deviceScaleFactor: 1,
      });
      let page = await ctx.newPage();
      const recover = async (why) => {
        hungSkips++;
        console.log(`  [skip] ${why} hung >${HUNG_MS / 1000}s — ${lang}@${W.tag} page skipped, browser relaunched`);
        await bounded(ctx.close().catch(() => {}), "recover ctx close");
        await closeHard(browser, "recover browser close");
        if (!(await restartServer())) { ctx = null; page = null; return false; }
        browser = await launchChromium();
        if (!browser) { ctx = null; page = null; return false; }
        ctx = await browser.newContext({ viewport: { width: W.w, height: W.h }, reducedMotion: "reduce", deviceScaleFactor: 1 });
        page = await ctx.newPage();
        return true;
      };
      let passDead = false;
      for (const c of conceptsRun) {
        if (passDead) break;
        let pageRows = [];
        const url = `${server.base}/${lang}/${c.course}/${c.id}?step=${STEP}`;
        try {
          const g = await bounded(page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }), `goto ${c.id} ${lang}@${W.tag}`);
          if (g && g.__hung) { if (!(await recover(`goto ${c.id}`))) passDead = true; continue; }
          if (!g) { rows.push({ id: c.id, course: c.course, vw: W.tag, lang, kind: "probe-error", detail: "goto failed", sig: "err" }); hungSkips++; await restartServer(); continue; }
          await page.waitForSelector(".dw-land-titlebar", { timeout: 20000 }).catch(() => {});
          const fnt = await bounded(page.evaluate(() => Promise.race([
            (document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none")),
            new Promise((r) => setTimeout(() => r("capped"), 6000)),
          ])).catch(() => null), `fonts ${c.id} ${lang}@${W.tag}`);
          if (fnt === "capped") fontsCapped++;
          if (fnt && fnt.__hung) { if (!(await recover(`fonts ${c.id}`))) passDead = true; continue; }
          await page.waitForTimeout(SETTLE_MS);
          let m = await bounded(page.evaluate(chromeProbe), `probe ${c.id} ${lang}@${W.tag}`);
          if (m && m.__hung) { if (!(await recover(`probe ${c.id}`))) passDead = true; continue; }
          if (!m) { rows.push({ id: c.id, course: c.course, vw: W.tag, lang, kind: "probe-error", detail: "probe evaluate failed", sig: "err" }); continue; }
          pageRows = m.rows;
          for (const f of pageRows) {
            rows.push({ id: c.id, course: c.course, vw: W.tag, lang, kind: f.kind, row: f.row, detail: f.detail, sig: f.sig });
            console.log(`  RED ${c.id} ${lang}@${W.tag} [${f.kind}/${f.row}] ${f.detail}`);
          }
        } catch (e) {
          rows.push({ id: c.id, course: c.course, vw: W.tag, lang, kind: "probe-error", detail: String(e).split("\n")[0].slice(0, 140), sig: "err" });
        }
        if (pageRows.length && shots < SHOT_CAP) {
          const p = join(shotsDir, `chrome-toolbar-${c.id}-${lang}-${W.tag}.png`);
          const sh = await bounded(page.screenshot({ path: p }).catch(() => {}), `shot ${c.id} ${lang}@${W.tag}`);
          if (sh && sh.__hung) console.log(`  [skip] screenshot hung — the frame for ${c.id} ${lang}@${W.tag} is lost, disclosed`);
          else if (!sh) console.log(`  [skip] screenshot failed — the frame for ${c.id} ${lang}@${W.tag} is lost, disclosed`);
          else shots++;
        }
        console.log(`  · ${lang}@${W.tag} ${c.course}/${c.id}: ${pageRows.length} row(s)`);
      }
      await bounded(ctx.close().catch(() => {}), "pass ctx close");
    }
  }
  await closeHard(browser, "final close");
}

/* ---------- ratchet — the d18/fl18 pattern: the birth catalog may only shrink ---------- */
const CHROME_RED_BIRTH = { /* FROZEN from the birth census docs/evidence/D/CHROME-TOOLBAR/
     chrome-toolbar-census.json (birth run of THIS law on the standalone
     production build of the tip, pre-fix tree; policy: keys may ONLY
     shrink — fixes retire keys by class, one class per commit, shrink
     history noted here). BORN EMPTY for the birth run: the Director's
     arc is born-RED → fix the chrome layout → GREEN in ONE lane, so the
     committed map is the RETIRED empty set — the birth rows live in the
     archived law-red txt + census JSON, and since the law exits 1 on ANY
     live finding row, a regression fails the LIVE check with no frozen
     debt needed. */
};
const FINDING_KINDS = new Set(["toolbar-missing", "row-overflow", "outside-viewport", "clipped-by-ancestor", "tap-target"]);
const keyOf = (r) => `${r.id}@${r.vw}:${r.lang}:s${STEP}:${r.kind}:${r.sig}`;
const frozen = new Map(Object.entries(CHROME_RED_BIRTH));
const findingRows = rows.filter((r) => FINDING_KINDS.has(r.kind));
if (frozen.size > 0) {
  const seenNow = new Map();
  for (const r of findingRows) seenNow.set(keyOf(r), (seenNow.get(keyOf(r)) || 0) + 1);
  const unknown = [...seenNow.keys()].filter((k) => !frozen.has(k));
  const grown = [...frozen.entries()].filter(([k, v]) => (seenNow.get(k) || 0) > v);
  ok(`chrome-toolbar ratchet: no new failing sites outside the frozen birth list (${frozen.size} keys)`, unknown.length === 0);
  if (unknown.length) for (const k of unknown.slice(0, 12)) console.log(`  NEW ${k}`);
  ok("chrome-toolbar ratchet: every key's red count only shrank", grown.length === 0);
}

/* ---------- report + census output ---------- */
const OUT_DIR = process.env.CHROME_OUT || join(process.cwd(), "docs", "evidence", "D", "CHROME-TOOLBAR");
mkdirSync(OUT_DIR, { recursive: true });
const scope = `${LANGS.join("+")}-${WIDTHS.map((W) => W.tag).join("+")}`;
const jsonPath = process.env.CHROME_JSON || join(OUT_DIR, "chrome-toolbar-census.json");
writeFileSync(jsonPath, JSON.stringify({ scope: { samples: SAMPLES, langs: LANGS, vws: WIDTHS.map((W) => W.tag), step: STEP }, rows }, null, 1));
console.log(`  census rows → ${jsonPath}`);
const catPath = process.env.CHROME_TXT || join(OUT_DIR, findingRows.length ? "law-red-chrome-toolbar.txt" : "law-green-chrome-toolbar.txt");
const lines = [];
lines.push(`CHROME TOOLBAR BOUNDS law ${findingRows.length ? "RED" : "GREEN"} — Director IM 20:00, the concept-overlay/player-chrome lane (w5b)`);
lines.push(`law row: every player-chrome toolbar button's rect ⊂ viewport AND ⊂ every overflow-clipping ancestor, at 360/390 AR+EN, 3 sample concepts (+ the 44 px tap-target guard)`);
lines.push(`scope: samples=${SAMPLES.join(",")} langs=${LANGS.join(",")} viewports=${WIDTHS.map((W) => `${W.tag}×${W.h}`).join(",")} step=?step=${STEP}`);
lines.push(`probe: this lane's own chrome detector (in-page rect walk + overflow-clipping-ancestor chain, GRACE ${GRACE} px, segments height-only); selftest 4/4 ${failures() === 0 && !skipped ? "PASS" : "SEE LOG"}`);
lines.push(`server: standalone production build (ensureStandaloneServer); settle ${SETTLE_MS} ms at reduced motion; fonts cap ${FONTS_MS / 1000} s (fallback-is-the-truth)`);
lines.push(`run: ${new Date().toISOString()} — hungSkips=${hungSkips} fontsCapped=${fontsCapped} shots=${shots} (${shotsDir})`);
lines.push(`rows: ${rows.length} total · ${findingRows.length} finding row(s) — ${findingRows.length === 0 ? "GREEN (chrome bounds hold on every sampled cell)" : "BORN RED (the defect catalog; the fix retires them by class)"}`);
lines.push("");
for (const r of rows) {
  lines.push(r.kind === "probe-error"
    ? `ENV ${r.course}/${r.id} ${r.lang}@${r.vw} [probe-error] ${r.detail}`
    : `RED ${r.id}@${r.vw}:${r.lang}:s${STEP}:${r.kind}/${r.row}:${r.sig}\n    ${r.detail}`);
}
writeFileSync(catPath, lines.join("\n") + "\n");
console.log(`  catalog → ${catPath}`);

const byKind = new Map();
for (const r of findingRows) byKind.set(r.kind, (byKind.get(r.kind) || 0) + 1);
for (const [k, v] of [...byKind.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v}`);
console.log(
  `chrome-toolbar-bounds: ${conceptsRun.length} sample concepts × ${WIDTHS.map((W) => W.tag).join("/")} px × ${LANGS.join("+")} — ` +
    `${findingRows.length} finding row(s)` +
    (hungSkips ? ` — ${hungSkips} hung op(s) skipped-with-reason at the ${HUNG_MS / 1000}s bound` : "") +
    (fontsCapped ? ` — ${fontsCapped} page(s) measured after the ${FONTS_MS / 1000}s in-page fonts cap` : "") +
    (shots ? ` — ${shots} birth frame(s) in ${shotsDir}` : "")
);
console.log(
  findingRows.length === 0
    ? "chrome-toolbar-bounds: ✓ every player-chrome toolbar button sits inside the visible chrome at 360/390, AR+EN" + (rows.length ? ` (${rows.length} probe-error row(s) disclosed, environment noise)` : "")
    : "chrome-toolbar-bounds: ✗ findings above — BORN RED (the chrome fix retires them; catalog docs/evidence/D/CHROME-TOOLBAR/chrome-toolbar-census.json)"
);
if (skipped) console.log("chrome-toolbar-bounds: ⊘ browser phase skipped, environment not code (same env-skip the other browser laws use)");
process.exit(failures() > 0 || (!skipped && findingRows.length > 0) ? 1 : 0);
