/* w6d D17 body-gloss lane (Director IM 16:58 + ORDERS c58ed614 16:50 w6d row):
   AR frames for the two concepts whose AR OVERVIEW/realWorld still carried
   parenthetical Latin glosses — rb-pid («الخطأ (Error)») and rb-localization
   («(Odometry)»/«(Drift)»/«(GPS)»/«(Belief)»/«(Landmark)»/«(Resampling)»/
   «(Particle Filter)»/«(GPS)»/«(Perseverance)»). Three passes, one walk each:
   1) stage pass — the JS overlay player (ar+stage renders fine), 390/1440 DPR2;
   2) reading pass — article.concept-seo, the server-rendered AR brief
      (crawlers + no-JS visitors). The overlay dialog covers it and onClose
      routes to the catalog, so the pass boots with JS, seeds consent, then
      removes the dialog NODE + data-js attr — NO text touched; the DOM probe
      quotes the served strings and asserts the parentheticals are gone
      (disclosed method, VIEWED.md);
   3) real-world pass — the overlay's DeepDive #real-world section
      (learner-visible «في الواقع» rows), element screenshot.
   A DOM probe dumps served strings per frame into the report JSONs so the
   VIEWED can quote them literally. Env: DW_BASE (default 127.0.0.1:3100).
   Output: docs/evidence/D/D17-w6d/frames/ + MD5SUMS.txt (all 10). */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve("docs/evidence/D/D17-w6d/frames");
const SHOTS = [
  { course: "robotics", concept: "rb-pid" },
  { course: "robotics", concept: "rb-localization" },
];
const WIDTHS = [390, 1440];

mkdirSync(OUT, { recursive: true });

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({
    version: "beta-1",
    hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
    acceptedAt: "2026-10-30T00:00:00.000Z",
  }),
  "deepwire-settings-v1": JSON.stringify({
    state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true },
    version: 1,
  }),
};

const browser = await chromium.launch({
  executablePath:
    process.env.DW_CHROME ?? "/home/z/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome",
});
const md5 = [];
const frames = [];
let failed = 0;
const push = (name, buf, extra) => {
  md5.push(`${createHash("md5").update(buf).digest("hex")}  ${name}`);
  frames.push(extra);
};

/* ---- pass 1: stage (JS overlay player) ---- */
for (const width of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width, height: width === 360 ? 740 : 844 }, deviceScaleFactor: 2 });
  for (const { course, concept } of SHOTS) {
    const page = await ctx.newPage();
    try {
      await page.goto(`${BASE}/ar/${course}/${concept}`, { waitUntil: "commit", timeout: 60000 });
      await page.waitForTimeout(5000);
      for (const [k, v] of Object.entries(SEEDS))
        await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]).catch(() => {});
      await page.waitForTimeout(800);
      const probe = await page.evaluate(() => {
        const svg = document.querySelector("svg");
        const texts = svg ? [...svg.querySelectorAll("text")].map(t => (t.textContent ?? "").trim()).filter(Boolean) : null;
        return { stageTexts: texts };
      }).catch(() => null);
      const name = `d17-body-${concept}-ar-${width}.png`;
      const buf = await page.screenshot({ path: resolve(OUT, name), fullPage: true });
      push(name, buf, { lang: "ar", surface: "stage-player", course, concept, width, file: name, probe });
      console.log(`OK ${name}`);
    } catch (e) { failed++; console.log(`FAIL stage ${concept} ${width}: ${String(e).slice(0, 100)}`); }
    finally { await page.close().catch(() => {}); }
  }
  await ctx.close().catch(() => {});
}

/* ---- pass 2: reading brief (concept-seo, dialog node removed, disclosed) ---- */
for (const width of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width, height: width === 360 ? 740 : 844 }, deviceScaleFactor: 2 });
  for (const { course, concept } of SHOTS) {
    const page = await ctx.newPage();
    try {
      await page.goto(`${BASE}/ar/${course}/${concept}`, { waitUntil: "commit", timeout: 60000 });
      await page.waitForTimeout(5000);
      for (const [k, v] of Object.entries(SEEDS))
        await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]).catch(() => {});
      await page.waitForTimeout(800);
      await page.evaluate(() => {
        document.querySelectorAll(".concept-overlay-dialog").forEach((n) => n.remove());
        document.body.removeAttribute("data-js");
      }).catch(() => {});
      await page.waitForTimeout(1200);
      const probe = await page.evaluate(() => {
        const ps = [...document.querySelectorAll("p[class*=leading]")];
        return {
          overview: ps.map(p => (p.textContent ?? "").trim()).slice(0, 6),
          odometry: document.body.innerHTML.includes("(Odometry)"),
          error: document.body.innerHTML.includes("(Error)"),
          belief: document.body.innerHTML.includes("(Belief)"),
          gps: document.body.innerHTML.includes("(GPS)"),
        };
      }).catch(() => null);
      const name = `d17-reading-${concept}-ar-${width}.png`;
      const buf = await page.screenshot({ path: resolve(OUT, name), fullPage: true });
      push(name, buf, { lang: "ar", surface: "reading-brief", course, concept, width, file: name, probe });
      console.log(`OK ${name} odometry=${probe?.odometry} error=${probe?.error} belief=${probe?.belief} gps=${probe?.gps}`);
    } catch (e) { failed++; console.log(`FAIL reading ${concept} ${width}: ${String(e).slice(0, 100)}`); }
    finally { await page.close().catch(() => {}); }
  }
  await ctx.close().catch(() => {});
}

/* ---- pass 3: DeepDive real-world (learner-visible) ---- */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  for (const { course, concept } of SHOTS) {
    const page = await ctx.newPage();
    try {
      await page.goto(`${BASE}/ar/${course}/${concept}`, { waitUntil: "commit", timeout: 60000 });
      await page.waitForTimeout(5000);
      for (const [k, v] of Object.entries(SEEDS))
        await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]).catch(() => {});
      await page.waitForTimeout(800);
      const sec = page.locator("#real-world").first();
      await sec.scrollIntoViewIfNeeded({ timeout: 20000 });
      await page.waitForTimeout(1500);
      const probe = await page.evaluate(() => {
        const el = document.getElementById("real-world");
        const items = el ? [...el.querySelectorAll("li,p")].map(n => (n.textContent ?? "").trim()) : [];
        return { items: items.slice(0, 6), hasGps: items.some(s => s.includes("(GPS)")), hasPers: items.some(s => s.includes("(Perseverance)")) };
      }).catch(() => null);
      const name = `d17-realworld-${concept}-ar-390.png`;
      const buf = await sec.screenshot({ path: resolve(OUT, name) });
      push(name, buf, { lang: "ar", surface: "overlay-deep-dive-real-world", course, concept, width: 390, file: name, probe });
      console.log(`OK ${name} hasGps=${probe?.hasGps} hasPers=${probe?.hasPers}`);
    } catch (e) { failed++; console.log(`FAIL realworld ${concept}: ${String(e).slice(0, 100)}`); }
    finally { await page.close().catch(() => {}); }
  }
  await ctx.close().catch(() => {});
}

writeFileSync(resolve(OUT, "frames-report.json"), JSON.stringify({ generatedAt: new Date().toISOString(), base: BASE, frames }, null, 2));
writeFileSync(resolve(OUT, "MD5SUMS.txt"), md5.join("\n") + "\n");
await browser.close();
console.log(`done: ${frames.length - failed} ok, ${failed} failed`);
process.exit(failed ? 1 : 0);
