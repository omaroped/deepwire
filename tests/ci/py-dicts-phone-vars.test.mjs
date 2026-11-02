/* ============================================================
   PY-DICTS/PHONE-VARS — the §8 phone law (Director ORDERS 20:58,
   item 2, born RED): the py-dicts VARS CELL is visible in the
   FIRST VIEW at the phone widths — 390 AND 360, AR and EN, EVERY
   step (1..5) — zero interaction.
   ============================================================
   The defect (what the birth proves): the 390×680 mobile
   composition renders NO data-dw-vars table on ANY step — the
   dict state lived only in the code lane (MCode) and the drawer
   cells. The 19:40 frames were shot that way and the Director
   ruled them PARTIAL: "the 390 composition has no variables
   table, and FINISH-LINE line 20 covers phones" ("Every Python
   concept shows the code line that is running and the variables
   table").
   "First view" (the law's contract): the lesson surface as
   LOADED at ?step=N with zero interaction — no fullscreen focus
   toggle, no scrolling. The unfocused stage card is the
   overflow-hidden window that clips the 680 u composition
   (measured: below svg y≈296 at 390), so the cell must sit
   INSIDE that window: the probe walks up from the guided svg,
   finds the nearest vertically-clipping ancestor, and asserts
   the cell's client rect is fully inside BOTH that window AND
   the viewport. A cell that only exists in the fullscreen focus
   mode does NOT pass this law.
   How: the REAL page on the standalone build (the FL88 harness —
   the dev server cannot sustain 20 hydrated loads in this 3 GB
   sandbox), ?step=N 1-based, settle ≥ 2.5 s, guided svg = the
   non-amb-anim .dw-stage-svg.
   Run: bun tests/ci/py-dicts-phone-vars.test.mjs
   ============================================================ */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const WIDTHS = [390, 360];
const HEIGHTS = { 390: 844, 360: 740 };
const STEPS = [1, 2, 3, 4, 5];

const server = await ensureStandaloneServer();
if (!server.up) { console.error("✗ the standalone server did not come up"); process.exit(1); }
console.log("server", server.base);

const browser = await launchChromium();
if (!browser) { console.error("✗ chromium unavailable"); await server.stop(); process.exit(1); }

let failures = 0;
const rows = [];

/* the in-page first-view probe: guided svg → vars cell → clip window */
const probe = () => {
  const svgs = [...document.querySelectorAll("svg.dw-stage-svg")];
  const svg = svgs.find((s) => !s.classList.contains("amb-anim"))
    ?? svgs.find((s) => s.querySelector('g[data-dw-vars="true"]'))
    ?? null;
  if (!svg) return { why: "no guided stage svg" };
  const g = svg.querySelector('g[data-dw-vars="true"]');
  if (!g) return { why: "no vars cell (g[data-dw-vars]) in the mobile composition" };
  const r = g.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return { why: `vars cell empty ${Math.round(r.width)}x${Math.round(r.height)}` };
  /* the nearest ancestor that actually clips vertically (the stage
     card's overflow-hidden window) */
  let clip = null;
  for (let el = svg.parentElement; el && el !== document.body; el = el.parentElement) {
    const ov = getComputedStyle(el).overflowY;
    if (ov === "visible" || ov === "clip" && el.scrollHeight <= el.clientHeight) continue;
    const cr = el.getBoundingClientRect();
    if (cr.height < svg.getBoundingClientRect().height - 2) { clip = cr; break; }
  }
  const vh = window.innerHeight;
  const out = {
    cell: { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) },
    clip: clip ? { top: Math.round(clip.top), bottom: Math.round(clip.bottom) } : null,
    vh,
  };
  if (clip && (r.top < clip.top - 0.5 || r.bottom > clip.bottom + 0.5))
    return { why: `vars cell clipped by the stage window ${JSON.stringify(out)}`, ...out };
  if (r.top < 0 || r.bottom > vh || r.left < 0 || r.right > window.innerWidth)
    return { why: `vars cell outside the viewport ${JSON.stringify(out)}`, ...out };
  return { ok: true, ...out };
};

try {
  for (const lang of ["ar", "en"]) {
    for (const w of WIDTHS) {
      for (const step of STEPS) {
        const name = `s${step} ${lang} ${w}`;
        const ctx = await browser.newContext({ viewport: { width: w, height: HEIGHTS[w] }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
        const page = await ctx.newPage();
        try {
          await page.goto(`${server.base}/${lang}/python/py-dicts?step=${step}`, { waitUntil: "load", timeout: 120_000 });
          await page.waitForSelector("svg.dw-stage-svg", { timeout: 60_000 });
          const accept = page.locator(".terms-accept");
          if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
          await page.waitForTimeout(2500); /* fonts + framer entrance settle — the FIRST VIEW, zero interaction */
          const res = await page.evaluate(probe);
          const ok = !!res.ok;
          rows.push({ name, ok, why: res.why ?? "", cell: res.cell ?? null });
          console.log(`${ok ? "✓" : "✗"} ${name}${ok ? ` vars@${res.cell.top}..${res.cell.bottom} clip@${res.clip?.top}..${res.clip?.bottom}` : ` — ${res.why}`}`);
          if (!ok) failures++;
        } catch (e) {
          rows.push({ name, ok: false, why: String(e).slice(0, 140) });
          console.log(`✗ ${name} — ${String(e).slice(0, 140)}`);
          failures++;
        }
        await ctx.close();
      }
    }
  }
} finally {
  await browser.close().catch(() => {});
  await server.stop().catch(() => {});
}

console.log(failures === 0
  ? `py-dicts phone-vars: PASS (${rows.length}/rows — the vars cell is in the first view at 390+360, AR+EN, every step)`
  : `py-dicts phone-vars: ${failures}/${rows.length} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
