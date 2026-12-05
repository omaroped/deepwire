/*
 * D18 — DOCK CLEARANCE law (ORDERS 00:56 item 1 / Director IM Oct 31 23:05).
 *
 *   Run: bun tests/ci/dock-clearance.test.mjs   (browser law; env-skip without chromium)
 *
 * Below md the guided player bar docks FIXED to the bottom edge
 * (max-md:fixed bottom-0 inset-x-0 z-30, ~124 px + safe-area). The floating
 * launchers — feedback pill (fixed bottom-5 start-5 z-[60]) and tutor FAB
 * (fixed bottom-5 end-5 z-40) — sit INSIDE that band and covered its
 * controls (Director, w2-rs-m-ar-s2-390.png: «the tutor FAB sits on the
 * 1x/step counter and the feedback pill sits on the play button in the
 * bottom dock»). ORDERS 00:56: «At 390 the pills must sit above the dock
 * or inside it, never over its controls.»
 *
 * The tutor FAB lift is w0's (b5699cec, globals.css 8.75rem band). The
 * feedback pill + its slide-out panel are w7's half. This law pins the
 * WHOLE contract so neither half can regress:
 *
 *   1. ANTI-VACUOUS — the docked bar exists with ≥ 5 visible controls,
 *      both launchers are on-screen (removing the dock or the FABs
 *      cannot turn this law green);
 *   2. NO CONTROL COVERED — no floater rect intersects any dock control
 *      rect, AND elementFromPoint at every control centre resolves inside
 *      that control (the w0 fabdock probe shape; only floater occluders
 *      count — unrelated overlays are other lanes' laws);
 *   3. PANEL NEVER OVER THE DOCK — the feedback slide-out panel
 *      ([data-feedback-panel]) opens above the pill, clear of every dock
 *      control and of the pill itself;
 *   4. CONTENT STAYS READABLE — scrolled to the bottom, no rendered text
 *      sits under either floater (the lift only works with the matching
 *      scroll clearance; svg scene text is d18-phone's domain);
 *   5. SCOPING IS EXACT — loop mode (no player) and phoneHidden concepts
 *      (side column hidden) render NO dock and keep the launchers at
 *      bottom-5 (the lift must not engage where the dock cannot).
 *
 * Matrix: the Director-named sites (router-switch, vpn at ?step=4) plus
 * packets / py-loops / rb-pid across courses, BOTH 390×844 and 360×740,
 * AR (RTL mirror) and EN (LTR). The floater/dock geometry is shared
 * chrome (one PlayerBar component), so a representative concept set is
 * exhaustive for the invariant; d18-phone owns the per-concept floors.
 *
 * BORN RED (law first): the pre-fix run fails (2) on the pill∩play button
 * and (3) panel missing/covering — evidence docs/evidence/D/D18/dock-clearance/.
 * NOT wired into test:ci until green.
 */
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";

const VIEWPORTS = [[390, 844], [360, 740]];
const DOCK_SEL = ".dw-land-player";
const PILL_SEL = "[data-feedback-fab]";
const FAB_SEL = "[data-tutor-fab]";
const PANEL_SEL = "[data-feedback-panel]";
/* Director-named failing sites first; vpn pinned at the named step (1-based ?step=4). */
const POSITIVE = [
  { course: "networking", id: "router-switch", step: 0 },
  { course: "networking", id: "vpn", step: 4 },
  { course: "networking", id: "packets", step: 0 },
  { course: "python", id: "py-loops", step: 0 },
  { course: "robotics", id: "rb-pid", step: 0 },
];
const NEGATIVE = [
  /* the phoneHidden negative (nat) retired 2026-12-02: nat got its phone scene
     (nat-scene-phone.tsx) and no concept is phoneHidden any more */
  { course: "networking", id: "router-switch", mode: "loop" }, /* loop — no player bar */
];

for (const want of [...POSITIVE.map((p) => `${p.course}/${p.id}`), ...NEGATIVE.map((n) => `${n.course}/${n.id}`)]) {
  if (!GENERATED_CONCEPTS.some((c) => `${c.course}/${c.id}` === want)) {
    console.error(`✗ dock-clearance: concept ${want} left the generated manifest — repoint the law matrix`);
    process.exit(1);
  }
}

/* d18-landscape's consent seed — without it html[data-terms="1"] hides BOTH
   floaters (terms bar up) and every launcher assert fails vacuously. */
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const server = await ensureStandaloneServer();
const shotsDir = mkdtempSync(join(tmpdir(), "dw-dock-shots-"));

let browser = null;
let skipped = false;
const rows = []; // { case, check, detail }
const shotPaths = [];

/* ---------- in-page measurement ---------- */
const measure = () => {
  const PILL_SEL = "[data-feedback-fab]";
  const FAB_SEL = "[data-tutor-fab]";
  const PANEL_SEL = "[data-feedback-panel]";
  const DOCK_SEL = ".dw-land-player";
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return null;
    return r;
  };
  const inter = (a, b) =>
    !(a.right <= b.left + 0.5 || b.right <= a.left + 0.5 || a.bottom <= b.top + 0.5 || b.bottom <= a.top + 0.5);

  const pill = document.querySelector(PILL_SEL);
  const fab = document.querySelector(FAB_SEL);
  const pillR = pill ? vis(pill) : null;
  const fabR = fab ? vis(fab) : null;
  const out = {
    pillThere: !!pillR, fabThere: !!fabR,
    pillBottom: pillR ? pillR.bottom : null,
    dockThere: false, dockButtons: 0, covered: [], occluders: [], panelProblems: [], textCover: [],
  };
  const floaters = [["feedback-pill", pillR], ["tutor-fab", fabR]].filter((f) => f[1]);

  const dock = document.querySelector(DOCK_SEL);
  const dockR = dock ? vis(dock) : null;
  if (!dockR) return out; /* negative case: no dock below md */
  out.dockThere = true;

  const controls = [...dock.querySelectorAll("button")]
    .map((b) => ({ el: b, r: vis(b), name: b.getAttribute("aria-label") || b.textContent.trim().slice(0, 20) }))
    .filter((x) => x.r);
  out.dockButtons = controls.length;

  /* 2a. geometric: no floater rect intersects any control rect */
  for (const [fname, fr] of floaters)
    for (const c of controls)
      if (inter(fr, c.r)) out.covered.push(`${fname}∩${c.name}`);

  /* 2b. occlusion: elementFromPoint at each control centre must land
     inside that control — a floater on top resolves to itself */
  for (const c of controls) {
    const cx = c.r.left + c.r.width / 2, cy = c.r.top + c.r.height / 2;
    const top = document.elementFromPoint(cx, cy);
    if (top && top !== c.el && !c.el.contains(top)) {
      const fl = top.closest && top.closest(`${PILL_SEL},${FAB_SEL},${PANEL_SEL}`);
      if (fl) out.occluders.push(`${c.name} covered by ${fl === pill ? "feedback-pill" : fl === fab ? "tutor-fab" : "feedback-panel"}`);
    }
  }

  /* 4. scrolled to the bottom, no rendered text under a floater
     (svg scene text excluded — d18-phone's domain) */
  const scrollers = [document.scrollingElement, ...document.querySelectorAll('[role="dialog"].concept-overlay-dialog')];
  for (const s of scrollers) if (s && s.scrollHeight) s.scrollTop = s.scrollHeight;
  window.scrollTo(0, document.documentElement.scrollHeight);
  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode;
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    if (!el || el.closest("svg,script,style,noscript")) continue;
    if (el.closest(`${DOCK_SEL},${PILL_SEL},${FAB_SEL},${PANEL_SEL},[data-terms-bar]`)) continue;
    const r = vis(el);
    if (!r || r.width < 8 || r.height < 8) continue;
    texts.push({ r, s: t.textContent.trim().slice(0, 18) });
  }
  for (const t of texts)
    for (const [fname, fr] of floaters)
      if (inter(t.r, fr)) out.textCover.push(`«${t.s}» under ${fname}`);
  for (const s of scrollers) if (s && s.scrollHeight) s.scrollTop = 0;
  window.scrollTo(0, 0);
  return out;
};

/* ---------- panel sub-check (feedback panel never over the dock) ---------- */
const panelCheck = async (page) => {
  await page.click(PILL_SEL, { timeout: 4000 }).catch(() => {});
  await page.waitForSelector(PANEL_SEL, { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(450);
  return page.evaluate(() => {
    const PANEL_SEL = "[data-feedback-panel]";
    const PILL_SEL = "[data-feedback-fab]";
    const DOCK_SEL = ".dw-land-player";
    const vis = (el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return null;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none") return null;
      return r;
    };
    const inter = (a, b) =>
      !(a.right <= b.left + 0.5 || b.right <= a.left + 0.5 || a.bottom <= b.top + 0.5 || b.bottom <= a.top + 0.5);
    const panel = document.querySelector(PANEL_SEL);
    const pill = document.querySelector(PILL_SEL);
    const dock = document.querySelector(DOCK_SEL);
    const out = { panelThere: !!panel, problems: [] };
    if (!panel) return out;
    const pr = vis(panel);
    if (!pr) { out.panelThere = false; return out; }
    if (dock) {
      const dr = vis(dock);
      if (dr) {
        for (const b of dock.querySelectorAll("button")) {
          const br = vis(b);
          if (br && inter(pr, br))
            out.problems.push(`panel∩${b.getAttribute("aria-label") || b.textContent.trim().slice(0, 20)}`);
        }
      }
    }
    if (pill) {
      const pir = vis(pill);
      if (pir && inter(pr, pir)) out.problems.push("panel∩feedback-pill");
    }
    return out;
  });
};

/* ---------- run ---------- */
try {
  browser = await launchChromium();
  ok("the standalone production server is up", server.up);
  if (!server.up) skipped = true;

  if (!skipped) {
    for (const [w, h] of VIEWPORTS) {
      for (const locale of ["ar", "en"]) {
        /* positive: dock present — nothing may float over its controls */
        for (const c of POSITIVE) {
          const label = `${c.course}/${c.id}${c.step ? `@s${c.step}` : ""}@${w}:${locale}`;
          const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
          await ctx.addInitScript(SEED);
          const page = await ctx.newPage();
          const stepQ = c.step ? `?step=${c.step}` : "";
          try {
            await page.goto(`${server.base}/${locale}/${c.course}/${c.id}${stepQ}`, { waitUntil: "load", timeout: 45_000 });
          } catch {
            rows.push({ case: label, check: "load", detail: "navigation timeout" });
            await ctx.close();
            continue;
          }
          await page.waitForSelector(PILL_SEL, { timeout: 15_000 }).catch(() => {});
          await page.waitForTimeout(900);
          const m = await page.evaluate(measure);

          ok(`${label}: docked player present with ≥5 controls (anti-vacuous)`, m.dockThere && m.dockButtons >= 5);
          if (!m.dockThere || m.dockButtons < 5) rows.push({ case: label, check: "anti-vacuous", detail: `dock=${m.dockThere} buttons=${m.dockButtons}` });
          ok(`${label}: feedback pill on screen (anti-vacuous)`, m.pillThere);
          if (!m.pillThere) rows.push({ case: label, check: "anti-vacuous", detail: "feedback pill missing" });
          ok(`${label}: tutor FAB on screen (anti-vacuous)`, m.fabThere);
          if (!m.fabThere) rows.push({ case: label, check: "anti-vacuous", detail: "tutor FAB missing" });

          ok(`${label}: no floater rect covers any dock control`, m.covered.length === 0);
          for (const d of m.covered.slice(0, 6)) rows.push({ case: label, check: "covered", detail: d });
          ok(`${label}: elementFromPoint at every control centre lands in the control`, m.occluders.length === 0);
          for (const d of m.occluders.slice(0, 6)) rows.push({ case: label, check: "occluder", detail: d });

          /* 3. the slide-out panel opens above the dock, never over it */
          const p = await panelCheck(page).catch(() => ({ panelThere: false, problems: ["panel-check threw"] }));
          ok(`${label}: feedback panel renders with the data hook (anti-vacuous)`, p.panelThere);
          if (!p.panelThere) rows.push({ case: label, check: "panel-missing", detail: "[data-feedback-panel] absent" });
          ok(`${label}: open feedback panel covers no dock control and not the pill`, p.problems.length === 0);
          for (const d of p.problems.slice(0, 4)) rows.push({ case: label, check: "panel-covered", detail: d });
          await page.keyboard.press("Escape").catch(() => {});
          await page.waitForTimeout(250);

          /* 4. scrolled to the bottom, text stays clear of the floaters */
          ok(`${label}: no rendered text under the floaters at scroll-bottom`, m.textCover.length === 0);
          for (const d of m.textCover.slice(0, 4)) rows.push({ case: label, check: "text-covered", detail: d });

          if (m.covered.length + m.occluders.length + p.problems.length + m.textCover.length > 0 || !p.panelThere) {
            const shot = join(shotsDir, `dock-${c.course}-${c.id}-${locale}-${w}.png`);
            await page.screenshot({ path: shot }).catch(() => {});
            shotPaths.push(shot);
          }
          await ctx.close();
        }

        /* negative (once per viewport, AR): no dock → no lift, pill stays put */
        if (locale === "ar") {
          for (const n of NEGATIVE) {
            const label = `${n.course}/${n.id}${n.mode ? `?mode=${n.mode}` : ""}@${w}:ar`;
            const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
            await ctx.addInitScript(SEED);
            const page = await ctx.newPage();
            const modeQ = n.mode ? `?mode=${n.mode}` : "";
            try {
              await page.goto(`${server.base}/ar/${n.course}/${n.id}${modeQ}`, { waitUntil: "load", timeout: 45_000 });
            } catch {
              rows.push({ case: label, check: "load", detail: "navigation timeout" });
              await ctx.close();
              continue;
            }
            await page.waitForSelector(PILL_SEL, { timeout: 15_000 }).catch(() => {});
            await page.waitForTimeout(700);
            const m = await page.evaluate(measure);
            ok(`${label}: no docked player renders (scoping)`, !m.dockThere);
            if (m.dockThere) rows.push({ case: label, check: "scoping", detail: "dock rendered where none may" });
            ok(`${label}: feedback pill stays at bottom-5 (lift must not engage without the dock)`, m.pillThere && m.pillBottom !== null && m.pillBottom >= h - 45);
            if (!(m.pillThere && m.pillBottom !== null && m.pillBottom >= h - 45))
              rows.push({ case: label, check: "scoping", detail: `pillBottom=${m.pillBottom} (expected ≥ ${h - 45}, i.e. ≈ vh−20)` });
            await ctx.close();
          }
        }
      }
    }

    const bad = rows.length;
    console.log(`dock-clearance catalog: ${bad} failing rows`);
    for (const r of rows.slice(0, 40)) console.log(`   ✗ ${r.case} ${r.check}: ${r.detail}`);
    console.log(`shots: ${shotsDir}`);
    ok("DOCK CLEARANCE: no floater ever covers a dock control (all viewports × locales)", bad === 0);
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
  try { writeFileSync(join(shotsDir, "rows.json"), JSON.stringify(rows, null, 1)); } catch { /* best effort */ }
}

const label = `Dock clearance law: ${rows.length === 0 ? "PASS" : `${rows.length} RED rows`}${skipped ? " (env-skip)" : ""}`;
console.log(label);
process.exit(skipped ? 0 : rows.length === 0 ? 0 : 1);
