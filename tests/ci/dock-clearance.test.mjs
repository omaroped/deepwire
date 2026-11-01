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
 *
 * ----------
 * ROUND 4 (w7c, 2026-11-01 — ORDERS 00:40 item 1 + 02:40 item 5 + 03:00 item 1):
 * after the 3bc93a81 lift the launchers cleared the dock but landed INSIDE
 * the narration card's visible band (d3f222e6 made the card a bounded
 * internal scroller ending at the dock): at rest the pill + FAB cover the
 * body's lines 4–5 (w0's fit-after-390-ar-router-switch.png; the Director's
 * 00:40 frame: title cut, first body line hidden), and any internal scroll
 * of the card moves text under them (the footer hint «الشرح» ends in the
 * band). APPENDED checks (nothing above is weakened; same matrix):
 *   6. NARRATION TEXT RECTS — the launcher band may not intersect the
 *      narration card's rendered text rects: title h2, body p[aria-live],
 *      footer hint p — measured CLIP-BOUNDED (layout rect ∩ card scrollport,
 *      so text that can be scrolled into the band counts) at REST and at
 *      card scroll-end. Padding is not text; an empty region of card box
 *      under a floater is fine as long as no text rect reaches it.
 *   7. CARD BOX GUARANTEE (structural, anti-vacuous for 6) — the narration
 *      card's visible box ends ≥ 8 px above the topmost launcher, so NO
 *      scroll position can ever put text under the launchers.
 *   8. PLAY CENTRE-HIT (the real assertion ORDERS 03:00 asked for — the
 *      d18-fit F2 debtW7 attribution becomes enforceable here) — the
 *      elementFromPoint at the dock's play/pause button centre resolves
 *      inside that button; a floater occluder is red by name.
 * SCOPING DISCLOSURE: the open feedback PANEL keeps its ROUND 3 contract
 * (never over the dock/pill — check 3); it is a deliberately-opened sheet,
 * its relation to the narration text is NOT asserted in this round.
 * BORN RED round 4: checks 6/7 fail on all 20 positive cases (card box
 * 710 > launcher top 652−8 at 390; body lines 4–5 + scroll-end footer under
 * the launchers) — evidence docs/evidence/D/D18/dock-clearance/{before-r4,law-red-r4.txt}.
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
  { course: "networking", id: "nat", mode: "" }, /* phoneHidden — no dock below md */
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

/* ---------- ROUND 4 (w7c): narration text rects + card box + play centre-hit ----------
   In-page measure. Text rects are CLIP-BOUNDED (layout rect ∩ the card's own
   visible box) so text the learner can scroll into the launcher band counts;
   pure padding under a floater does not. */
const narrationChromeCheck = () => {
  const PILL_SEL = "[data-feedback-fab]";
  const FAB_SEL = "[data-tutor-fab]";
  const DOCK_SEL = ".dw-land-player";
  const PLAY_LABELS = ["تشغيل", "إيقاف مؤقت", "Play", "Pause"];
  const vis = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return null;
    return r;
  };
  const inter = (a, b) =>
    !(a.right <= b.left + 0.5 || b.right <= a.left + 0.5 || a.bottom <= b.top + 0.5 || b.bottom <= a.top + 0.5);
  const overlapRect = (a, b) =>
    inter(a, b)
      ? {
          left: Math.max(a.left, b.left),
          right: Math.min(a.right, b.right),
          top: Math.max(a.top, b.top),
          bottom: Math.min(a.bottom, b.bottom),
        }
      : null;

  const out = { cardThere: false, titleThere: false, bodyThere: false, footerThere: false, cardBoxClear: false, cardBoxDetail: "", restHits: [], endHits: [], playOk: false, playDetail: "" };

  const card = document.querySelector(".concept-overlay-dialog .dw-narr-card") || document.querySelector(".dw-narr-card");
  const cardR = vis(card);
  out.cardThere = !!cardR;
  if (!cardR) { out.cardBoxDetail = "narration card missing"; return out; }

  const pill = document.querySelector(PILL_SEL);
  const fab = document.querySelector(FAB_SEL);
  const pillR = vis(pill);
  const fabR = vis(fab);
  const floaters = [
    ["feedback-pill", pillR],
    ["tutor-fab", fabR],
  ].filter((f) => f[1]);
  if (floaters.length === 0) { out.cardBoxDetail = "no launchers on screen (anti-vacuous)"; return out; }

  const title = card.querySelector("h2");
  const body = card.querySelector('p[aria-live="polite"]');
  const footer = [...card.querySelectorAll("p")].pop();
  const texts = [
    ["title", title],
    ["body", body],
    ["footer", footer],
  ].map(([name, el]) => ({ name, el, r: vis(el) }));
  out.titleThere = !!texts.find((t) => t.name === "title" && t.r);
  out.bodyThere = !!texts.find((t) => t.name === "body" && t.r);
  out.footerThere = !!texts.find((t) => t.name === "footer" && t.r);

  /* the card's own visible box = the clip region for its inner scroller */
  const clipRect = cardR;
  const textHit = (hits, phase) => {
    for (const t of texts) {
      if (!t.r) continue;
      const vr = overlapRect(t.r, clipRect);
      if (!vr || vr.bottom - vr.top < 2 || vr.right - vr.left < 2) continue; /* not (yet) visible */
      for (const [fname, fr] of floaters) {
        const hit = overlapRect(vr, fr);
        if (hit)
          hits.push(
            `${t.name} «${(t.el.textContent || "").trim().slice(0, 16)}» visible ${Math.round(vr.top)}..${Math.round(vr.bottom)} under ${fname} (y ${Math.round(hit.top)}..${Math.round(hit.bottom)}) ${phase}`
          );
      }
    }
  };

  textHit(out.restHits, "at-rest");
  out.cardBoxClear = true;
  const topLauncher = Math.min(...floaters.map((f) => f[1].top));
  if (cardR.bottom > topLauncher - 8) {
    out.cardBoxClear = false;
    out.cardBoxDetail = `card box ends y=${Math.round(cardR.bottom)} below launcher top y=${Math.round(topLauncher)}−8 — text can scroll under the launchers`;
  }

  /* scroll the card's internal scroller to its end: the footer hint region */
  const prevTop = card.scrollTop;
  card.scrollTop = card.scrollHeight;
  textHit(out.endHits, "at-card-scroll-end");
  card.scrollTop = prevTop;

  /* 8. play centre-hit inside the dock */
  const dock = document.querySelector(DOCK_SEL);
  if (!dock) { out.playDetail = "dock missing"; return out; }
  const playBtn = [...dock.querySelectorAll("button")]
    .map((b) => ({ el: b, label: b.getAttribute("aria-label") || "" , r: vis(b) }))
    .find((b) => PLAY_LABELS.includes(b.label) && b.r);
  if (!playBtn) { out.playDetail = `play/pause button not found in dock (labels seen: ${[...dock.querySelectorAll("button")].map((b) => b.getAttribute("aria-label") || b.textContent.trim().slice(0, 8)).join("|").slice(0, 80)})`; return out; }
  const cx = playBtn.r.left + playBtn.r.width / 2;
  const cy = playBtn.r.top + playBtn.r.height / 2;
  const top = document.elementFromPoint(cx, cy);
  if (top && (top === playBtn.el || playBtn.el.contains(top))) {
    out.playOk = true;
  } else {
    const fl = top && top.closest ? top.closest(`${PILL_SEL},${FAB_SEL},[data-feedback-panel]`) : null;
    out.playDetail = `play centre (${Math.round(cx)},${Math.round(cy)}) resolves to ${top ? top.tagName : "null"}${fl ? ` — covered by ${fl.hasAttribute("data-feedback-fab") ? "feedback-pill" : fl.hasAttribute("data-tutor-fab") ? "tutor-fab" : "feedback-panel"}` : ""}`;
  }
  return out;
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

          /* ROUND 4 (w7c): 6. narration text rects · 7. card box guarantee · 8. play centre-hit.
             Runs BEFORE panelCheck — that check's Escape closes the whole concept
             overlay, and the narration contract must be measured on the LIVE
             lesson at rest (measure() above already restored scroll 0). */
          const nc = await page.evaluate(narrationChromeCheck);
          ok(`${label}: narration card + title/body/footer render (anti-vacuous r4)`, nc.cardThere && nc.titleThere);
          if (!(nc.cardThere && nc.titleThere))
            rows.push({ case: label, check: "r4-anti-vacuous", detail: `card=${nc.cardThere} title=${nc.titleThere} body=${nc.bodyThere} footer=${nc.footerThere}` });
          ok(`${label}: narration card box ends above the launcher band (structural r4)`, nc.cardBoxClear);
          if (!nc.cardBoxClear) rows.push({ case: label, check: "r4-card-box", detail: nc.cardBoxDetail });
          ok(`${label}: no launcher on visible narration text at rest (r4)`, nc.restHits.length === 0);
          for (const d of nc.restHits.slice(0, 4)) rows.push({ case: label, check: "r4-narr-rest", detail: d });
          ok(`${label}: no launcher on narration text at card scroll-end (r4)`, nc.endHits.length === 0);
          for (const d of nc.endHits.slice(0, 4)) rows.push({ case: label, check: "r4-narr-end", detail: d });
          ok(`${label}: dock play centre-hit lands inside the play button (r4)`, nc.playOk);
          if (!nc.playOk) rows.push({ case: label, check: "r4-play-hit", detail: nc.playDetail });

          const r4bad = !nc.cardThere || !nc.titleThere || !nc.cardBoxClear || nc.restHits.length + nc.endHits.length > 0 || !nc.playOk;
          if (r4bad) {
            const shot4 = join(shotsDir, `dock-round4-${c.course}-${c.id}-${locale}-${w}.png`);
            await page.screenshot({ path: shot4 }).catch(() => {});
            shotPaths.push(shot4);
          }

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
    /* ROUND 4 rows ride the same gate (rows[] above): narration title/body/footer
       text rects + card box clear of the launchers at rest and scroll-end, play centre-hit. */
    const r4rows = rows.filter((r) => String(r.check).startsWith("r4-")).length;
    console.log(`round-4 rows within the gate: ${r4rows}`);
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
  try { writeFileSync(join(shotsDir, "rows.json"), JSON.stringify(rows, null, 1)); } catch { /* best effort */ }
}

const label = `Dock clearance law: ${rows.length === 0 ? "PASS" : `${rows.length} RED rows`}${skipped ? " (env-skip)" : ""}`;
console.log(label);
process.exit(skipped ? 0 : rows.length === 0 ? 0 : 1);
