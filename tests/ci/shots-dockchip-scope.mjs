/*
 * D18 dock-chip — the max-sm scoping shots (Director IM 12:53): the meta
 * strip's 15rem below-fold wait is phone-only (max-sm:mt-[15rem]), so at
 * 1440 the strip must follow the lesson row directly (no empty 15rem band)
 * while at 390 it still opens BELOW the fold at rest. Router-switch (the
 * dock-clearance family's canonical site), AR+EN, from the pushed tree.
 *
 *   node tests/ci/shots-dockchip-scope.mjs
 *
 * Writes the 4 frames + scope-measure.json into
 * docs/evidence/D/D18/dock-chip/scope/ ; exit code = failing rows.
 * The rest-state measures are read with scroller.scrollTop = 0; the 1440
 * frame is then scrolled so the row→strip seam is on screen (the band's
 * absence is the claim; at rest the seam may sit below the desktop fold).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const SHOTS = process.env.DW_SCOPE_DIR || "docs/evidence/D/D18/dock-chip/scope";
const CASES = [{ w: 1440, h: 900 }, { w: 390, h: 844 }];
const LOCALES = ["ar", "en"];

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const MEASURE = () => {
  const scroller = document.querySelector(".concept-overlay-dialog");
  scroller.scrollTop = 0;
  const urlProbe = document.querySelector(".concept-overlay-dialog span.lat-token");
  const strip = urlProbe ? urlProbe.closest(".flex-wrap") : null;
  const row = strip ? strip.previousElementSibling : null;
  const pill = document.querySelector("[data-feedback-fab]");
  const rr = (el) => (el ? el.getBoundingClientRect() : null);
  const s = rr(strip), r = rr(row), p = rr(pill);
  return {
    atRest: scroller.scrollTop === 0,
    vw: innerWidth, vh: innerHeight,
    stripTop: s ? Math.round(s.top) : null,
    stripBottom: s ? Math.round(s.bottom) : null,
    rowBottom: r ? Math.round(r.bottom) : null,
    gapRowToStrip: s && r ? Math.round(s.top - r.bottom) : null,
    pillTop: p ? Math.round(p.top) : null,
    pillBottom: p ? Math.round(p.bottom) : null,
    stripBelowFold: s ? s.top > innerHeight : null,
  };
};

let bad = 0;
const rows = [];
const server = await ensureStandaloneServer();
const browser = await launchChromium();
mkdirSync(SHOTS, { recursive: true });
try {
  for (const { w, h } of CASES) {
    for (const locale of LOCALES) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 800, hasTouch: w < 800 });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      await page.goto(`${server.base}/${locale}/networking/router-switch`, { waitUntil: "load", timeout: 45_000 });
      await page.waitForSelector("[data-feedback-fab]", { timeout: 15_000 }).catch(() => {});
      await page.waitForTimeout(900);
      const m = await page.evaluate(MEASURE);
      const shot = join(SHOTS, `scope-${w}-${locale}-router-switch.png`);
      if (w >= 800) {
        /* bring the row→strip seam on screen: the desktop claim is the
           absent 15rem band, not the strip's fold position */
        await page.evaluate(() => {
          const sc = document.querySelector(".concept-overlay-dialog");
          const probe = sc.querySelector("span.lat-token");
          const strip = probe ? probe.closest(".flex-wrap") : null;
          if (strip) sc.scrollTop = strip.offsetTop - innerHeight + strip.getBoundingClientRect().height + 120;
        });
        await page.waitForTimeout(400);
      }
      await page.screenshot({ path: shot });
      const checks = [
        ["at-rest", m.atRest],
        ["strip-renders", !!m.stripTop],
        w < 800 ? ["strip-below-fold", m.stripBelowFold === true] : ["no-15rem-band", m.gapRowToStrip !== null && m.gapRowToStrip < 96],
      ];
      const ok = checks.every(([, v]) => v);
      if (!ok) bad++;
      rows.push({ case: `${w}-${locale}`, ok, checks, m, shot });
      console.log(`${ok ? "✓" : "✗"} scope-${w}-${locale}: ` + checks.map(([k, v]) => `${k}=${v}`).join(" ") + ` | stripTop=${m.stripTop} vh=${m.vh} gapRowToStrip=${m.gapRowToStrip} pill=${m.pillTop}..${m.pillBottom}`);
      await ctx.close();
    }
  }
} finally {
  await browser.close().catch(() => {});
  await server.stop();
  writeFileSync(join(SHOTS, "scope-measure.json"), JSON.stringify({ bad, rows }, null, 1));
}
console.log(bad === 0 ? "SCOPE SHOTS: PASS (4 frames)" : `SCOPE SHOTS: ${bad} failing rows`);
process.exit(bad === 0 ? 0 : 1);
