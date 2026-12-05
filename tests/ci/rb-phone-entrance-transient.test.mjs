/*
 * RB phone ENTRANCE transient (PR #3, agent/rb-phonefit) — the two
 * phone-fit laws (rb-actuators-phone-fit, rb-localization-phone-fit)
 * measure the stage frame only AT REST (2.2 s after the dialog). This
 * law samples the same predicates on EVERY animation frame from the
 * first paint of the dialog, so a step entrance that pushes the svg out
 * of the bounded .dw-stage-frame window, or an inline teaching panel
 * that overflows the frame before it docks, is red even when the
 * settled view is green.
 *
 *     per lang × vw × step, over the first 90 painted frames that show
 *     the stage: svg bottom ≤ frame bottom + 0.5 px, and
 *     frame scrollHeight ≤ clientHeight + 1
 *
 * Measured on 351063bf (before the fix): 40/40 rows red — at 360 the
 * 14 px INTRO lift puts the svg 4.3 px below the frame; at 390 the
 * not-yet-docked MPanel makes the frame overflow 101–369 px.
 *
 * Fail-closed: no stage seen, a load error, or a server that does not
 * come up is red. Slices via TR_VW= TR_LOC= TR_CONCEPT= (driver knobs only).
 *
 * Run: bun tests/ci/rb-phone-entrance-transient.test.mjs
 */
import { launchChromium } from "./standalone-server.mjs";

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;
const pick = (env, all, key = (x) => x) =>
  all.filter((x) => !process.env[env] || process.env[env].split(",").includes(String(key(x))));
const CONCEPTS = pick("TR_CONCEPT", ["rb-actuators", "rb-localization"]);
const VIEWPORTS = pick("TR_VW", [{ width: 390, height: 844 }, { width: 360, height: 740 }], (v) => v.width);
const LOCS = pick("TR_LOC", ["ar", "en"]);
const STEPS = [1, 2, 3, 4, 5];
const FRAMES = 90;

/* runs in the page: one sample per animation frame until FRAMES frames
   showed the stage (or 9 s passed) — returns the worst values seen */
const SAMPLE = (frames) => new Promise((resolve) => {
  let maxOver = -Infinity;
  let maxClip = -Infinity;
  let seen = 0;
  const t0 = performance.now();
  const tick = () => {
    const frame = document.querySelector(".concept-overlay-dialog .dw-stage-frame");
    const svg = frame?.querySelector("svg");
    if (frame && svg) {
      seen++;
      maxOver = Math.max(maxOver, svg.getBoundingClientRect().bottom - frame.getBoundingClientRect().bottom);
      maxClip = Math.max(maxClip, frame.scrollHeight - frame.clientHeight);
    }
    if (seen < frames && performance.now() - t0 < 9000) requestAnimationFrame(tick);
    else resolve({ seen, maxOver: +maxOver.toFixed(1), maxClip });
  };
  requestAnimationFrame(tick);
});

let failures = 0;
let rows = 0;

const browser = await launchChromium();
if (!browser) {
  console.log("✗ chromium unavailable — this law cannot pass without a browser");
  process.exit(1);
}
let server;
if (process.env.AUDIT_BASE_URL) {
  server = { up: true, base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} };
} else {
  const ss = await import("./standalone-server.mjs");
  server = await ss.ensureStandaloneServer();
}
if (!server.up) {
  console.log("✗ standalone server did not come up — red, never a skip");
  await browser.close();
  process.exit(1);
}

for (const concept of CONCEPTS) {
  for (const vp of VIEWPORTS) {
    for (const loc of LOCS) {
      const ctx = await browser.newContext({ viewport: vp, isMobile: true, hasTouch: true, serviceWorkers: "block" });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      for (const step of STEPS) {
        const key = `${concept}-${loc}-${vp.width}-s${step}`;
        rows++;
        try {
          /* "commit": sampling starts before the dialog's first paint */
          await page.goto(`${server.base}/${loc}/robotics/${concept}?step=${step}`, { waitUntil: "commit", timeout: 45000 });
          const m = await page.evaluate(SAMPLE, FRAMES);
          const why = [];
          if (m.seen < FRAMES) why.push(`stage seen on ${m.seen}/${FRAMES} frames (fail-closed)`);
          if (m.maxOver > 0.5) why.push(`svg ${m.maxOver} px below the frame during the entrance`);
          if (m.maxClip > 1) why.push(`frame overflows ${m.maxClip} px during the entrance`);
          console.log(`${why.length ? "✗" : "✓"} ${key}${why.length ? " — " + why.join(" | ") : ""}`);
          if (why.length) failures++;
        } catch (e) {
          console.log(`✗ ${key} — ERROR ${String(e).split("\n")[0].slice(0, 120)}`);
          failures++;
        }
      }
      await ctx.close();
    }
  }
}

console.log(`\nrb-phone-entrance-transient: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows`);
await server.stop();
await browser.close();
process.exitCode = failures || rows === 0 ? 1 : 0;
