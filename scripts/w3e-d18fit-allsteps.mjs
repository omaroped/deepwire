/* w3e D18-ONESCREEN all-steps census (ORDERS b61d3577) — READ-ONLY driver.
   The d18-fit law (tests/ci/d18-fit.test.mjs) deep-links ?step=3 only; the
   Director ordered the same F1-F5 census on EVERY step s1..s5 x 44
   phone-visible concepts x 390x844/360x740 x ar/en = 880 rows on the dev
   tip. This driver LIFTS the law's MEASURE probes + verdicts VERBATIM
   (same consent seed, same warm-up/second-read protocol, same floors,
   same F2 feedback-fab allow-list disclosure, same narration scoping) and
   changes exactly one variable: the step (s1..s5). No src bytes, no law
   bytes — banking per-row JSON only.

   Knobs: AUDIT_BASE_URL (external server; else ensureStandaloneServer),
   W3E_ONLY=csv (concept shard), W3E_LOCALES=ar,en, W3E_STEPS=1,2,3,4,5,
   W3E_OUT=<path> (census JSON), W3E_TAG=<label>.

   Usage: AUDIT_BASE_URL=http://127.0.0.1:4319 W3E_OUT=... W3E_ONLY=... \
     node scripts/w3e-d18fit-allsteps.mjs
*/
import { launchChromium } from "../tests/ci/standalone-server.mjs";
import path from "node:path";
import fs from "node:fs";

const repo = path.resolve(import.meta.dirname, "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));
const { isPhoneHidden } = await import("file://" + path.join(repo, "src/content/modules.ts"));

const STEPS = (process.env.W3E_STEPS || "1,2,3,4,5").split(",").map(Number);
const LOCALES = (process.env.W3E_LOCALES || "ar,en").split(",");
const OUT = process.env.W3E_OUT || null;
const TAG = process.env.W3E_TAG || "allsteps";
const IDS = Object.keys(CONCEPT_SEEDS).filter((x) => !isPhoneHidden(x)
  && (!process.env.W3E_ONLY || process.env.W3E_ONLY.split(",").includes(x)));

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;
/* per-locale dock-player labels — VERBATIM from the law (the exact
   catalog strings the player renders; exact-match byLabel in both) */
const LOCALE_LABELS = {
  ar: { prev: "الخطوة السابقة", next: "الخطوة التالية", play: "تشغيل", pause: "إيقاف مؤقت" },
  en: { prev: "Previous step", next: "Next step", play: "Play", pause: "Pause" },
};
const VIEWPORTS = [
  { width: 390, height: 844, narrationFloor: 4 },
  { width: 360, height: 740, narrationFloor: 3 },
];

/* ---- MEASURE: verbatim lift of the law's page probes ---- */
const MEASURE = ({ PREV, NEXT, PLAY, PAUSE }) => {
  const vw = window.innerWidth, vh = window.innerHeight;
  const de = document.documentElement;
  const dlg = document.querySelector(".concept-overlay-dialog");
  const out = { vw, vh };
  const inVp = (r) => r.top >= -1 && r.left >= -1 && r.right <= vw + 1 && r.bottom <= vh + 1;

  const dlgEl = document.querySelector('[role="dialog"]');
  const btns = dlgEl ? [...dlgEl.querySelectorAll("button")] : [];
  const byLabel = (l) => btns.find((b) => (b.getAttribute("aria-label") || "").trim() === l);
  const controls = {};
  for (const [key, label] of [["prev", PREV], ["next", NEXT], ["play", PLAY], ["pause", PAUSE]]) {
    const b = byLabel(label);
    if (!b) continue;
    const r = b.getBoundingClientRect();
    const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const hit = !!el && !!el.closest("button") && el.closest("button").getAttribute("aria-label") === label;
    let cover = null;
    if (!hit && el) {
      const fab = el.closest("[data-tutor-fab],[data-feedback-fab]");
      cover = fab ? (fab.hasAttribute("data-tutor-fab") ? "tutor" : "feedback") : String(el.tagName);
    }
    controls[key === "play" || key === "pause" ? "playpause" : key] = {
      found: true,
      inVp: inVp(r),
      hit,
      cover,
      rect: { t: +r.top.toFixed(1), b: +r.bottom.toFixed(1) },
    };
  }
  out.controls = controls;

  const frame = document.querySelector(".dw-stage-frame");
  if (frame) {
    const fr = frame.getBoundingClientRect();
    const svg = frame.querySelector("svg.dw-stage-svg") || frame.querySelector("svg");
    const sr = svg ? svg.getBoundingClientRect() : fr;
    const cs = getComputedStyle(frame);
    const card = frame.closest(".dw-stage-card");
    const col = frame.closest(".dw-land-stage-col");
    const row = document.querySelector(".dw-land-row");
    out.stage = {
      t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1), l: +fr.left.toFixed(1), r: +fr.right.toFixed(1), inVp: inVp(fr),
      svgW: +sr.width.toFixed(1), svgH: +sr.height.toFixed(1), frameH: +fr.height.toFixed(1),
      svgFitsW: (sr.width <= fr.width + 1) ? 1 : 0,
      svgScrolls: (sr.height > fr.height + 1) ? 1 : 0,
      dbg: {
        rowH: row ? +row.getBoundingClientRect().height.toFixed(0) : null,
        rowDisplay: row ? getComputedStyle(row).display : null,
        colDisplay: col ? getComputedStyle(col).display : null,
        colFlex: col ? getComputedStyle(col).flex : null,
        cardDisplay: card ? getComputedStyle(card).display : null,
        cardFlex: card ? getComputedStyle(card).flex : null,
        frameFlex: cs.flex, frameOverflow: cs.overflowY,
        frameParent: (() => { const q = frame.parentElement; return q ? { tag: q.tagName, cls: (q.className || "").toString().slice(0, 50), disp: getComputedStyle(q).display, h: +q.getBoundingClientRect().height.toFixed(0) } : null; })(),
      },
    };
  } else {
    out.stage = { missing: true };
  }

  const para = (document.querySelector('.dw-land-side-col p[aria-live="polite"]')
    || document.querySelector('[role="dialog"] p[aria-live="polite"]'));
  if (para) {
    const pr = para.getBoundingClientRect();
    const dockEl = document.querySelector(".dw-land-player");
    const dockTop = dockEl ? dockEl.getBoundingClientRect().top : vh;
    const visTop = Math.max(pr.top, 0);
    const visBot = Math.min(pr.bottom, dockTop, vh);
    const visH = Math.max(0, visBot - visTop);
    const lh = parseFloat(getComputedStyle(para).lineHeight) || 1;
    out.narration = {
      t: +pr.top.toFixed(1), b: +pr.bottom.toFixed(1),
      visibleH: +visH.toFixed(1), lineHeight: +lh.toFixed(1),
      lines: +(visH / lh).toFixed(2),
      dockTop: +dockTop.toFixed(1),
    };
  } else {
    out.narration = { missing: true };
  }
  out.hscroll = { doc: de.scrollWidth - de.clientWidth, dlg: dlg ? dlg.scrollWidth - dlg.clientWidth : null };
  return out;
};

/* ---- verdicts: verbatim lift of the law's F1-F5 (incl. the F2
   feedback-fab allow-list disclosure as debt, never silent) ---- */
const verdicts = (m, vp, row) => {
  const c = {};
  c.F1_stageOnScreen = !!(m.stage && !m.stage.missing && m.stage.inVp && m.stage.svgFitsW === 1 && m.stage.frameH >= 120);
  if (m.stage && !m.stage.missing && m.stage.svgScrolls === 1) row.debtTallComp = `svg ${m.stage.svgW}x${m.stage.svgH} in frame h ${m.stage.frameH} — scrolls at full scale (scene redraw owed)`;
  const ctl = m.controls || {};
  const f2fails = [];
  const f2debt = [];
  for (const k of ["prev", "next", "playpause"]) {
    const c2 = ctl[k];
    if (!c2) { f2fails.push(`${k}:missing`); continue; }
    if (!c2.inVp) f2fails.push(`${k}:below-fold`);
    else if (!c2.hit) {
      if (c2.cover === "feedback") f2debt.push(`${k}:covered-by-feedback-fab`);
      else f2fails.push(`${k}:covered-by-${c2.cover}`);
    }
  }
  c.F2_controlsOnScreen = f2fails.length === 0;
  if (f2debt.length) row.debtW7 = f2debt.join(",");
  if (f2fails.length) row.f2fails = f2fails.join(",");
  c.F3_textOnScreen = !!(m.narration && !m.narration.missing && m.narration.t >= -1 && m.narration.lines >= vp.narrationFloor);
  c.F4_noOverlap = !!(m.stage && !m.stage.missing && m.narration && !m.narration.missing &&
    (m.stage.b <= m.narration.t + 1) &&
    (m.narration.t < m.narration.dockTop));
  c.F5_noHScroll = (m.hscroll.doc <= 1) && (m.hscroll.dlg === null || m.hscroll.dlg <= 1);
  return c;
};

/* ---- drive ---- */
const browser = await launchChromium();
if (!browser) { console.error("chromium unavailable"); process.exit(1); }

const base = (process.env.AUDIT_BASE_URL || "").replace(/\/+$/, "");
if (!base) { console.error("AUDIT_BASE_URL required (read-only driver — no build here)"); process.exit(1); }

const census = { tag: TAG, steps: STEPS, locales: LOCALES, rows: [] };
let redRows = 0;
const t0 = Date.now();

for (const loc of LOCALES) {
  const L = LOCALE_LABELS[loc];
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();

    for (const id of IDS) {
      const course = CONCEPT_SEEDS[id].module;
      for (const step of STEPS) {
        const row = { id, step, loc, vp: `${vp.width}x${vp.height}`, checks: {} };
        census.rows.push(row);
        try {
          await page.goto(`${base}/${loc}/${course}/${id}?step=${step}`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          await page.waitForTimeout(2200);
          /* warm-up read (FOUC guard), then the verdict read — verbatim */
          await page.evaluate(MEASURE, { PREV: L.prev, NEXT: L.next, PLAY: L.play, PAUSE: L.pause });
          await page.waitForTimeout(900);
          const m = await page.evaluate(MEASURE, { PREV: L.prev, NEXT: L.next, PLAY: L.play, PAUSE: L.pause });
          row.m = m;
          row.checks = verdicts(m, vp, row);
          const bad = Object.entries(row.checks).filter(([, ok]) => !ok).map(([k]) => k);
          if (bad.length) {
            redRows++;
            row.red = bad.join(",");
            console.log(`✗ ${loc} ${vp.width}x${vp.height} s${step} ${id}: ${row.red}`);
          }
        } catch (e) {
          redRows++;
          row.red = "ERROR";
          row.error = String(e).slice(0, 120);
          console.log(`✗ ${loc} ${vp.width}x${vp.height} s${step} ${id}: ERROR ${row.error}`);
        }
      }
      process.stdout.write(`  ... ${id} done (${census.rows.length} rows, ${redRows} red, ${((Date.now() - t0) / 1000).toFixed(0)}s)\n`);
    }
    await ctx.close();
  }
}
await browser.close();

if (OUT) {
  fs.mkdirSync(path.dirname(path.resolve(OUT)), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(census, null, 1) + "\n");
  console.log(`census → ${OUT}`);
}
console.log(`w3e-allsteps[${TAG}]: ${census.rows.length} rows, ${redRows} red, ${((Date.now() - t0) / 1000).toFixed(0)}s — ${redRows === 0 ? "ALL GREEN" : "RED ROWS BANKED"}`);
process.exit(0);
