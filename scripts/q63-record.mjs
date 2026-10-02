/* ============================================================
   Q6.3 — motion-review video recorder (Playwright chromium recordVideo)

   For each flagship concept:
   1. open /en/<course>/<concept>  (lang=en cookie + localStorage)
   2. wait for the guided player (dialog + stage svg)
   3. click "Next step" through every guided step, ~2.5s dwell each
      (player starts PAUSED on load — deterministic stepping)
   4. click the "Loop" mode tab, wait for the ambient SMIL stage,
      record ~6s of the ambient loop
   5. close page → video saved as <out>/<id>-<phase>.webm

   chromium recordVideo writes VP8 webm directly — no ffmpeg needed.
   Usage: node scripts/q63-record.mjs <before|after> [baseURL]
   ============================================================ */

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const PHASE = process.argv[2] ?? "before";
const BASE = process.argv[3] ?? "http://localhost:3000";

/* flagship 10 — file names follow the task's flagship ids; the route
   uses the catalog id (nw-dns is the P09 shorthand for the dns concept,
   course = its module). course = module of the id (content catalog). */
const FLAGSHIPS = [
  { id: "nw-dns", course: "networking", concept: "dns" },
  { id: "py-sets", course: "python", concept: "py-sets" },
  { id: "py-exceptions", course: "python", concept: "py-exceptions" },
  { id: "dr-flight-time", course: "drones", concept: "dr-flight-time" },
  { id: "dr-radio-link", course: "drones", concept: "dr-radio-link" },
  { id: "dr-four-forces", course: "drones", concept: "dr-four-forces" },
  { id: "rb-laws", course: "robotics", concept: "rb-laws" },
  { id: "rb-see-think-act", course: "robotics", concept: "rb-see-think-act" },
  { id: "rb-cognition", course: "robotics", concept: "rb-cognition" },
  { id: "dr-gcs", course: "drones", concept: "dr-gcs" },
];

const STEP_DWELL_MS = 2500; /* ~2.5s per guided step */
const AMBIENT_MS = 6000; /* ~6s of the ambient loop */
const VIEWPORT = { width: 960, height: 540 };
const VIDEO_SIZE = { width: 640, height: 360 }; /* review-size webm */

const OUT_DIR = path.resolve("docs/qa/motion-review/videos");
fs.mkdirSync(OUT_DIR, { recursive: true });

/* lang=en for the client (zustand persist v1) + the middleware cookie */
const EN_INIT = `
  localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
  localStorage.setItem("deepwire-settings-v1", JSON.stringify({ state: { cameraHintDismissed: true, tiltHintDismissed: true, defaultSpeed: 1, defaultMode: "guided", paused: false }, version: 1 }));
`;

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: VIEWPORT,
  recordVideo: { dir: OUT_DIR, size: VIDEO_SIZE },
});
await ctx.addCookies([{ name: "lang", value: "en", url: BASE }]);
await ctx.addInitScript(EN_INIT);

let failures = 0;

for (const F of FLAGSHIPS) {
  const out = path.join(OUT_DIR, `${F.id}-${PHASE}.webm`);
  const page = await ctx.newPage();
  const video = page.video();
  try {
    /* 1 — the guided player */
    await page.goto(`${BASE}/en/${F.course}/${F.concept}`, {
      waitUntil: "domcontentloaded",
      timeout: 120000,
    });
    await page.waitForSelector('[role="dialog"]', { timeout: 90000 });
    await page.waitForSelector("svg.dw-stage-svg:not(.amb-anim)", { timeout: 90000 });
    await page.waitForTimeout(1200); /* entrance fades settle */

    /* 2 — step count from the segmented progress bar (one button per step).
       P10-B1: the container is role="group" now (was role="progressbar" —
       axe nested-interactive: a progressbar may not hold focusable buttons). */
    const steps = await page.evaluate(
      () => document.querySelectorAll('[role="group"] > button').length || 5
    );

    /* 3 — dwell on each step, then click Next (player is paused) */
    for (let i = 0; i < steps; i++) {
      await page.waitForTimeout(STEP_DWELL_MS);
      if (i < steps - 1) {
        await page.click('[role="dialog"] button[aria-label="Next step"]', { timeout: 10000 });
        await page.waitForTimeout(150); /* step fade handoff */
      }
    }

    /* 4 — ambient loop: the Loop mode tab, then hold ~6s */
    await page.click('[role="dialog"] [role="tab"]:has-text("Loop")', { timeout: 10000 });
    await page.waitForSelector("svg.amb-anim", { timeout: 30000 });
    await page.waitForTimeout(AMBIENT_MS);

    console.log(`OK  ${F.id}  (${steps} steps)`);
  } catch (e) {
    failures++;
    console.log(`FAIL ${F.id}: ${String(e.message).split("\n")[0]}`);
  }
  await page.close();
  if (video) {
    await video.saveAs(out);
    const kb = (fs.statSync(out).size / 1024).toFixed(0);
    console.log(`    → ${out} (${kb} KB)`);
  }
}

await ctx.close();
await browser.close();
console.log(failures === 0 ? "\nQ63-RECORD: ALL OK" : `\nQ63-RECORD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
