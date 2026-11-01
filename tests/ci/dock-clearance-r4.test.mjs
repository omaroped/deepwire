/*
 * D18 ROUND 4 — DOCK CLEARANCE r4 law (w7c) — the lifted launchers vs the
 * narration text at 390/360, AR+EN.
 *
 *   Run: bun tests/ci/dock-clearance-r4.test.mjs   (browser law; env-skip without chromium)
 *
 * PROVENANCE (ORDERS 05:38 item 1(b), Director IM 05:40): these are checks
 * 6–8 of the dock-clearance law, MOVED here out of
 * tests/ci/dock-clearance.test.mjs. The parent law is restored BYTE-IDENTICAL
 * to ea9da7ed^ (checks 1–5 only) and stays wired into test:ci exactly where
 * it always was — unwiring it was the gate weakening ORDERS 05:38 reopened.
 * THIS file is the r4 half: UNWIRED while it is red; it wires at the END of
 * test:ci only once the placement fix turns it green (never wired red, the
 * parent's wire is never dropped again).
 *
 * Contract (verbatim from the birth, ea9da7ed):
 *   6. NARRATION TEXT RECTS — the launcher band may not intersect the
 *      narration card's rendered text rects: title h2, body p[aria-live],
 *      footer hint p — measured CLIP-BOUNDED (layout rect ∩ card scrollport,
 *      so text the learner can scroll into the band counts) at REST and at
 *      card scroll-end. Padding is not text; an empty region of card box
 *      under a floater is fine as long as no text rect reaches it.
 *   7. CARD BOX GUARANTEE (structural, anti-vacuous for 6) — the narration
 *      card's visible box ends ≥ 8 px above the topmost launcher, so NO
 *      scroll position can ever put text under the launchers.
 *   8. PLAY CENTRE-HIT (the real assertion ORDERS 03:00 asked for — the
 *      d18-fit F2 debtW7 attribution becomes enforceable here) — the
 *      elementFromPoint at the dock's play/pause button centre resolves
 *      inside that button; a floater occluder is red by name.
 * SCOPING DISCLOSURE: the open feedback PANEL keeps its ROUND 3 contract in
 * the PARENT law (check 3 — never over the dock/pill); it is a
 * deliberately-opened sheet, its relation to the narration text is NOT
 * asserted here. Dock-control clearance (checks 1–5) lives in the parent
 * law only. Loop mode / phoneHidden scoping stays in the parent law too.
 *
 * Matrix: the parent's 5 positive sites (router-switch, vpn@s4, packets,
 * py-loops, rb-pid) × {390×844, 360×740} × {ar, en} = 20 cases.
 *
 * BORN RED: 100 rows on all 20 positive cases at ea9da7ed (card box ends
 * y=710 vs launcher top 652−8 at 390; y=606 vs 548−8 at 360; body lines 4–5
 * under both launchers at rest, scroll-end footer under them too) — evidence
 * docs/evidence/D/D18/dock-clearance/{before-r4,law-red-r4.txt}. This split
 * file re-proves red on the same tree: law-red-r4-split.txt.
 * Evidence knobs: DW_R4_SHOT_DIR=<dir> pins the shot directory;
 * DW_R4_SHOTS=all saves EVERY case frame (used for the after-r4 capture —
 * by default only failing cases are shot).
 */
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";

const VIEWPORTS = [[390, 844], [360, 740]];
const DOCK_SEL = ".dw-land-player";
const PILL_SEL = "[data-feedback-fab]";
const FAB_SEL = "[data-tutor-fab]";
/* the parent law's positive matrix — r4 rides the same sites */
const POSITIVE = [
  { course: "networking", id: "router-switch", step: 0 },
  { course: "networking", id: "vpn", step: 4 },
  { course: "networking", id: "packets", step: 0 },
  { course: "python", id: "py-loops", step: 0 },
  { course: "robotics", id: "rb-pid", step: 0 },
];

for (const want of POSITIVE.map((p) => `${p.course}/${p.id}`)) {
  if (!GENERATED_CONCEPTS.some((c) => `${c.course}/${c.id}` === want)) {
    console.error(`✗ dock-clearance-r4: concept ${want} left the generated manifest — repoint the law matrix`);
    process.exit(1);
  }
}

/* d18-landscape's consent seed — without it html[data-terms="1"] hides BOTH
   floaters (terms bar up) and every launcher assert fails vacuously. */
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const server = await ensureStandaloneServer();
const shotsDir = process.env.DW_R4_SHOT_DIR || mkdtempSync(join(tmpdir(), "dw-dock-r4-shots-"));
const allShots = process.env.DW_R4_SHOTS === "all";

let browser = null;
let skipped = false;
const rows = []; // { case, check, detail }
const shotPaths = [];

/* ---------- ROUND 4 (w7c): narration text rects + card box + play centre-hit ----------
   In-page measure. Text rects are CLIP-BOUNDED (layout rect ∩ the card's own
   visible box) so text the learner can scroll into the launcher band counts;
   pure padding under a floater does not. Verbatim from the ea9da7ed birth. */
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

          /* checks 6/7/8 on the LIVE lesson at rest (same state the parent's
             r4 block measured — its measure() restored scroll 0 first) */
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
          if (r4bad || allShots) {
            const shot4 = join(shotsDir, `dock-round4-${c.course}-${c.id}-${locale}-${w}.png`);
            await page.screenshot({ path: shot4 }).catch(() => {});
            shotPaths.push(shot4);
          }
          await ctx.close();
        }
      }
    }

    const bad = rows.length;
    console.log(`dock-clearance-r4 catalog: ${bad} failing rows`);
    for (const r of rows.slice(0, 40)) console.log(`   ✗ ${r.case} ${r.check}: ${r.detail}`);
    console.log(`shots: ${shotsDir} (${shotPaths.length} frames)`);
    ok("DOCK CLEARANCE R4: no launcher ever covers the narration text, the card box clears the launcher band, play centre-hit lands in play (all viewports × locales)", bad === 0);
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
  try { writeFileSync(join(shotsDir, "rows.json"), JSON.stringify(rows, null, 1)); } catch { /* best effort */ }
}

const label = `Dock clearance r4 law: ${rows.length === 0 ? "PASS" : `${rows.length} RED rows`}${skipped ? " (env-skip)" : ""}`;
console.log(label);
process.exit(skipped ? 0 : rows.length === 0 ? 0 : 1);
