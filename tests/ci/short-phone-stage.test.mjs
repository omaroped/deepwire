/*
 * SHORT PHONE STAGE (phone test 2026-12-06) — on a portrait phone whose
 * visible height is under 740 px (iPhone 13/14 Safari with its toolbar:
 * 390×664; iPhone SE: 375×667) the whole slide must show at rest.
 *
 *   P1 the stage svg sits wholly inside the stage frame (no part cut
 *      off, the frame does not hide part of it behind an inner scroll)
 *   P2 the narration card is still reachable below the stage (it starts
 *      after the frame and has text)
 *   P3 nothing scrolls sideways
 *
 * The one-screen layout at 390×844 / 360×740 is pinned by d18-fit,
 * fl65-stage-band and dock-clearance-r4; this law only covers the
 * shorter screens they never open.
 *
 * Run: bun tests/ci/short-phone-stage.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server.
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

let failures = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try {
  localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))});
  localStorage.setItem("deepwire-settings-v1", JSON.stringify({ state: { paused: true, cameraHintDismissed: true, tiltHintDismissed: true }, version: 1 }));
} catch {}`;

const SIZES = [
  [390, 664],
  [375, 667],
];
const PAGES = ["python/py-loops", "robotics/rb-slam", "networking/dns", "networking/tcp-udp"];

const browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP short-phone-stage — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), up: true, async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    console.log("⊘ SKIP standalone server did not come up — environment, not code");
  } else {
    for (const [w, h] of SIZES) {
      for (const lang of ["ar", "en"]) {
        const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
        await ctx.addInitScript(SEED);
        const page = await ctx.newPage();
        for (const p of PAGES) {
          const tag = `${w}×${h} ${lang} ${p.split("/")[1]}`;
          try {
            await page.goto(`${server.base}/${lang}/${p}?step=2`, { waitUntil: "load", timeout: 30000 });
            await page.waitForSelector(".dw-stage-frame svg", { timeout: 15000 });
            await page.waitForTimeout(1200);
            const m = await page.evaluate(() => {
              const frame = document.querySelector(".concept-overlay-dialog .dw-stage-frame");
              const svg = frame?.querySelector("svg");
              const narr = document.querySelector(".concept-overlay-dialog .dw-narr-card");
              if (!frame || !svg) return null;
              const f = frame.getBoundingClientRect();
              const s = svg.getBoundingClientRect();
              const n = narr ? narr.getBoundingClientRect() : null;
              const doc = document.documentElement;
              const dlg = document.querySelector(".concept-overlay-dialog");
              return {
                frameTop: f.top, frameBottom: f.bottom, svgTop: s.top, svgBottom: s.bottom, svgH: s.height,
                innerScroll: frame.scrollHeight - frame.clientHeight,
                narrTop: n ? n.top : null, narrText: narr ? (narr.textContent || "").trim().length : 0,
                hscroll: doc.scrollWidth > doc.clientWidth + 1 || (dlg ? dlg.scrollWidth > dlg.clientWidth + 1 : false),
              };
            });
            const ok1 = !!m && m.svgTop >= m.frameTop - 1 && m.svgBottom <= m.frameBottom + 1 && m.innerScroll <= 1;
            expect(`P1 ${tag}: the whole slide shows inside the stage frame`, ok1, JSON.stringify(m));
            expect(`P2 ${tag}: the narration follows the stage`, !!m && m.narrTop !== null && m.narrTop >= m.frameBottom - 1 && m.narrText > 40, JSON.stringify(m));
            expect(`P3 ${tag}: nothing scrolls sideways`, !!m && !m.hscroll, JSON.stringify(m));
          } catch (e) {
            expect(`${tag}: run`, false, String(e).slice(0, 200));
          }
        }
        await ctx.close();
      }
    }
  }
  await browser.close();
  await server.stop();
}

console.log(failures ? `\n✗ short-phone-stage: ${failures} failure(s)` : "\n✓ short-phone-stage: all checks pass");
process.exit(failures ? 1 : 0);
