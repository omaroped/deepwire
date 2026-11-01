/* FL23 (FINISH-LINE §2 line 23, w6c) — birth frames for the loop-one-clock
   law: every OFF-CLOCK concept (the law's red rows) shot in ?mode=loop at
   the full {ar, en} × {1440, 390} matrix, one frame per cell, the loop
   description (the caption the frame is read against) recorded per frame.

   Output: <OUT>/<concept>-loop-<loc>-<vw>.png (7 concepts × 4 = 28)
   + fl23-birth-frames.json manifest + MD5SUMS.txt.

   Env: DW_BASE (default http://127.0.0.1:3100),
        FL23_OUT (default docs/evidence/D/D14/one-clock/birth),
        FL23_CONCEPTS (comma list; default the 7 born-red loops).
*/
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve(process.env.FL23_OUT ?? "docs/evidence/D/D14/one-clock/birth");
const ONLY = process.env.FL23_CONCEPTS ?? "rb-see-think-act,rb-frames,rb-kinematics,rb-vision,rb-ros,rb-ai,rb-safety";
mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { tag: "1440", width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  { tag: "390", width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];
const LOCALES = ["ar", "en"];
const COURSE_OF = (id) => (id.startsWith("rb-") ? "robotics" : id.startsWith("py-") ? "python" : "networking");

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({
    version: "beta-1",
    hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
    acceptedAt: "2026-10-30T00:00:00.000Z",
  }),
  /* pause OFF — the loop must run */
  "deepwire-settings-v1": JSON.stringify({
    state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true },
    version: 1,
  }),
};

const browser = await chromium.launch();
const report = { generatedAt: new Date().toISOString(), base: BASE, frames: [] };
const md5 = [];

for (const id of ONLY.split(",").map((s) => s.trim()).filter(Boolean)) {
  const course = COURSE_OF(id);
  for (const loc of LOCALES) {
    for (const vp of VIEWPORTS) {
      const name = `${id}-loop-${loc}-${vp.tag}.png`;
      const url = `${BASE}/${loc}/${course}/${id}?mode=loop`;
      const entry = { name, concept: id, course, locale: loc, viewport: vp.tag, url };
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch,
      });
      await ctx.addInitScript((seeds) => { for (const [k, v] of Object.entries(seeds)) localStorage.setItem(k, v); }, SEEDS);
      const page = await ctx.newPage();
      try {
        await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
        await page.waitForTimeout(3200); // the overlay boots, the loop mounts, SMIL runs

        const stage = page.locator(".dw-stage-frame").first();
        const stageBox = await stage.boundingBox();
        if (!stageBox || stageBox.height < 60) throw new Error("stage box missing/too small");
        const svgCount = await page.locator(".dw-stage-frame svg").count();
        if (svgCount < 1) throw new Error("no loop svg in the stage frame");
        entry.stageBox = { x: Math.round(stageBox.x), y: Math.round(stageBox.y), w: Math.round(stageBox.width), h: Math.round(stageBox.height) };

        /* the caption the frame is read against: the LoopPanel desc */
        const desc = await page.locator("[aria-live=\"polite\"]").last().textContent().catch(() => null);
        entry.desc = (desc ?? "").trim() || "(desc not found)";

        /* the SMIL clock is live: the <animate> count inside the stage */
        entry.animateElements = await page.locator(".dw-stage-frame svg animate, .dw-stage-frame svg animateMotion, .dw-stage-frame svg animateTransform").count();

        await page.screenshot({ path: resolve(OUT, name) });
        entry.ok = true;
        console.log(`${name}: stage ${entry.stageBox.w}x${entry.stageBox.h}, ${entry.animateElements} SMIL sites, desc "${entry.desc.slice(0, 60)}"`);
      } catch (e) {
        entry.ok = false;
        entry.error = String(e && e.message || e).slice(0, 200);
        console.log(`${name}: ERROR ${entry.error}`);
      } finally {
        await ctx.close().catch(() => {});
      }
      report.frames.push(entry);
    }
  }
}

writeFileSync(resolve(OUT, "fl23-birth-frames.json"), JSON.stringify(report, null, 2));
const okFrames = report.frames.filter((f) => f.ok);
for (const f of okFrames) {
  const buf = await import("node:fs").then((m) => m.readFileSync(resolve(OUT, f.name)));
  md5.push(`${createHash("md5").update(buf).digest("hex")}  ${f.name}`);
}
writeFileSync(resolve(OUT, "MD5SUMS.txt"), md5.join("\n") + "\n");
console.log(`DONE: ${okFrames.length}/${report.frames.length} frames, ${md5.length} md5 lines`);
await browser.close();
process.exit(okFrames.length === report.frames.length ? 0 : 1);
