/*
 * D18 — DOCK FEEDBACK-CHIP law (w7c) — the BETA feedback pill vs the
 * lesson's level chip and deepwire:// URL strip at 390/360, AR+EN, at rest.
 *
 *   Run: bun tests/ci/dock-feedback-chip.test.mjs   (browser law; env-skip without chromium)
 *
 * PROVENANCE (Director IM Nov 1 09:20, citing ORDERS 08:18): at 360 EN the
 * BETA feedback pill overlaps the 'Intermediate' chip (w0b's D18-fit caption
 * after frame) and the deepwire:// URL strip rides the launcher band / dock
 * edge (ORDERS 07:40). CONTRACT, verbatim from the order: "the feedback pill
 * bbox must not intersect the level chip ('Intermediate'/'متوسط') or the
 * deepwire:// URL strip" at 390/360 AR+EN. The meta strip sits in flow AFTER
 * the lesson row, which ends 202 px above the viewport bottom while the
 * lifted pill band reaches 188 px (pill top) on portrait phones — the chips
 * are born inside the pill's band at the learner's first screen.
 *
 * Checks per case:
 *   C1  anti-vacuous: pill, meta strip and the level chip all render, the
 *       level chip carries a real difficulty label, overlay scroll is 0;
 *   C2  pill bbox ∩ level chip bbox = ∅   (the order's named defect);
 *   C3  pill bbox ∩ deepwire:// URL chip bbox = ∅ (the order's second arm).
 *
 * SCOPING: guided mode (a .dw-land-player in the DOM), portrait phones only
 * (min-height 501 — landscape has its own law), at REST (the overlay dialog
 * is the page scroller; window.scrollY is inert inside it). Loop mode /
 * phoneHidden / desktop stay out of matrix, per family convention. The FAB,
 * the dock band and reading-position checks are the FIX round's extension —
 * this file holds exactly the ordered contract.
 *
 * Matrix: the dock-clearance family's 5 positive sites (router-switch,
 * vpn@s4, packets, py-loops, rb-pid) × {390×844, 360×740} × {ar, en} = 20
 * cases. BORN RED on dev 2475057a — UNWIRED while red per the Director's
 * order ("commit, push. Fix comes next turn."); wires at the END of
 * test:ci only once the fix turns it green (never wired red; the parent
 * dock-clearance and r4 wires are never dropped).
 *
 * Evidence: docs/evidence/D/D18/dock-chip/{law-red.txt,before/}.
 * Knobs: DW_FC_SHOT_DIR=<dir> pins the shot directory; DW_FC_SHOTS=all
 * saves EVERY case frame (after-capture uses it — by default only failing
 * cases are shot).
 */
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";

const VIEWPORTS = [[390, 844], [360, 740]];
const PILL_SEL = "[data-feedback-fab]";
const LEVEL_LABELS = ["Beginner", "Intermediate", "Advanced", "مبتدئ", "متوسط", "متقدم"];
/* the dock-clearance family's positive matrix — this law rides the same sites */
const POSITIVE = [
  { course: "networking", id: "router-switch", step: 0 },
  { course: "networking", id: "vpn", step: 4 },
  { course: "networking", id: "packets", step: 0 },
  { course: "python", id: "py-loops", step: 0 },
  { course: "robotics", id: "rb-pid", step: 0 },
];

for (const want of POSITIVE.map((p) => `${p.course}/${p.id}`)) {
  if (!GENERATED_CONCEPTS.some((c) => `${c.course}/${c.id}` === want)) {
    console.error(`✗ dock-feedback-chip: concept ${want} left the generated manifest — repoint the law matrix`);
    process.exit(1);
  }
}

/* d18-landscape's consent seed — without it the terms bar hides the pill
   and every pill assert fails vacuously. */
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const server = await ensureStandaloneServer();
const shotsDir = process.env.DW_FC_SHOT_DIR || mkdtempSync(join(tmpdir(), "dw-dock-fc-shots-"));
const allShots = process.env.DW_FC_SHOTS === "all";

let browser = null;
let skipped = false;
const rows = []; // { case, check, detail }
const shotPaths = [];

/* ---------- in-page measure: pill bbox vs level chip + URL chip ---------- */
const pillChipCheck = () => {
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
  const rr = (r) => ({ top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) });

  const scroller = document.querySelector(".concept-overlay-dialog");
  scroller.scrollTop = 0;
  const out = { atRest: scroller.scrollTop === 0, pill: null, level: null, url: null, levelText: "" };

  const pill = vis(document.querySelector("[data-feedback-fab]"));
  out.pill = pill ? rr(pill) : null;
  /* the strip is anchored on the URL chip (same node before AND after any
     relocation fix); children: [minutes, level, url] in DOM order */
  const urlProbe = document.querySelector(".concept-overlay-dialog span.lat-token");
  const stripEl = urlProbe ? urlProbe.closest(".flex-wrap") : null;
  if (stripEl) {
    const kids = [...stripEl.children].map((c) => ({ el: c, r: vis(c) })).filter((c) => c.r);
    const levelKid = kids[1] || null;
    const urlKid = kids.find((k) => (k.el.textContent || "").trim().startsWith("deepwire://")) || null;
    out.levelText = levelKid ? (levelKid.el.textContent || "").trim() : "";
    out.level = levelKid ? rr(levelKid.r) : null;
    out.url = urlKid ? rr(urlKid.r) : null;
    out.stripThere = true;
  } else {
    out.stripThere = false;
  }

  out.levelHit = null;
  if (out.pill && out.level && inter(out.pill, out.level))
    out.levelHit = `pill y ${out.pill.top}..${out.pill.bottom} x ${out.pill.left}..${out.pill.right} ∩ level chip «${out.levelText}» y ${out.level.top}..${out.level.bottom} x ${out.level.left}..${out.level.right}`;
  out.urlHit = null;
  if (out.pill && out.url && inter(out.pill, out.url))
    out.urlHit = `pill y ${out.pill.top}..${out.pill.bottom} x ${out.pill.left}..${out.pill.right} ∩ URL chip y ${out.url.top}..${out.url.bottom} x ${out.url.left}..${out.url.right}`;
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

          const m = await page.evaluate(pillChipCheck);
          ok(`${label}: overlay at rest, pill + strip + level chip render (anti-vacuous)`, m.atRest && m.stripThere && !!m.pill && !!m.level && LEVEL_LABELS.includes(m.levelText));
          if (!(m.atRest && m.stripThere && !!m.pill && !!m.level && LEVEL_LABELS.includes(m.levelText)))
            rows.push({ case: label, check: "fc-anti-vacuous", detail: `atRest=${m.atRest} strip=${m.stripThere} pill=${!!m.pill} level=${!!m.level} label=«${m.levelText}»` });
          ok(`${label}: feedback pill does NOT intersect the level chip`, !m.levelHit);
          if (m.levelHit) rows.push({ case: label, check: "fc-pill-level", detail: m.levelHit });
          ok(`${label}: feedback pill does NOT intersect the deepwire:// URL strip`, !m.urlHit);
          if (m.urlHit) rows.push({ case: label, check: "fc-pill-url", detail: m.urlHit });

          const bad = !m.atRest || !m.stripThere || !m.pill || !m.level || !LEVEL_LABELS.includes(m.levelText) || !!m.levelHit || !!m.urlHit;
          if (bad || allShots) {
            const shot = join(shotsDir, `dock-fc-${c.course}-${c.id}-${locale}-${w}.png`);
            await page.screenshot({ path: shot }).catch(() => {});
            shotPaths.push(shot);
          }
          await ctx.close();
        }
      }
    }

    const bad = rows.length;
    console.log(`dock-feedback-chip catalog: ${bad} failing rows`);
    for (const r of rows.slice(0, 40)) console.log(`   ✗ ${r.case} ${r.check}: ${r.detail}`);
    console.log(`shots: ${shotsDir} (${shotPaths.length} frames)`);
    ok("DOCK FEEDBACK-CHIP: the feedback pill intersects NEITHER the level chip NOR the deepwire:// URL strip (all viewports × locales, at rest)", bad === 0);
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
  try { writeFileSync(join(shotsDir, "rows.json"), JSON.stringify(rows, null, 1)); } catch { /* best effort */ }
}

const label = `Dock feedback-chip law: ${rows.length === 0 ? "PASS" : `${rows.length} RED rows`}${skipped ? " (env-skip)" : ""}`;
console.log(label);
process.exit(skipped ? 0 : rows.length === 0 ? 0 : 1);
