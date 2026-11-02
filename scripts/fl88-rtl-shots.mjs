/* FL88-rtl w5b (ORDERS 18:40) — the ordered frames: AR+EN 390 s1/s3/s5
   on rb-frames + py-variables (12 full-viewport shots) over the
   STANDALONE production build of the tip (DW_BASE), the same surface
   the fl88-rtl-pills law measured at birth. Terms seeded pre-paint,
   the pill row given 2 s to settle, and a DOM probe dumps the measured
   pill geometry (dir, per-pill frac + fill edge gap) to
   pills-probe.json so VIEWED can quote the measurements behind the
   pixels. Env: DW_BASE (default http://127.0.0.1:3311), DW_CHROME.
   Output: docs/evidence/D/FL88/ + MD5SUMS.txt (append-only ledger). */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, appendFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3311";
const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/FL88");
const CHROME = process.env.DW_CHROME ?? "/home/user_skills/.deepwire/pw-browsers/chromium-1234/chrome-linux64/chrome";
const COURSE_OF = { "rb-frames": "robotics", "py-variables": "python" };
const STEPS = (process.env.DW_STEPS ?? "1,3,5").split(",").map(Number);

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

const browser = await chromium.launch({ executablePath: CHROME });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });

const report = { generatedAt: new Date().toISOString(), base: BASE, frames: [] };
const md5 = [];
let failed = 0;

async function pillProbe(page) {
  return page.evaluate(() => {
    const dir = document.documentElement.getAttribute("dir");
    const bar = document.querySelector(".dw-land-player");
    if (!bar) return { dir, err: "no-player" };
    const group = bar.querySelector('[role="group"]');
    if (!group) return { dir, err: "no-group" };
    const btns = [...group.querySelectorAll(":scope > button")];
    const pills = btns.map((b, i) => {
      const track = b.querySelector(":scope > span");
      const fill = track ? track.querySelector(":scope > span") : null;
      if (!track || !fill) return { i, err: "no-fill" };
      const tr = track.getBoundingClientRect();
      const fr = fill.getBoundingClientRect();
      return {
        i,
        label: (b.getAttribute("aria-label") || "").trim(),
        trackLeft: +tr.left.toFixed(1), trackRight: +tr.right.toFixed(1),
        fillLeft: +fr.left.toFixed(1), fillRight: +fr.right.toFixed(1),
        frac: tr.width ? +(fr.width / tr.width).toFixed(3) : 0,
        edgeGapRtl: +Math.abs(fr.right - tr.right).toFixed(1),
        edgeGapLtr: +Math.abs(fr.left - tr.left).toFixed(1),
      };
    });
    const counterEl = [...bar.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
    return { dir, counter: counterEl ? counterEl.textContent.trim() : null, pills };
  });
}

const CONCEPTS = process.env.DW_CONCEPTS ? process.env.DW_CONCEPTS.split(",") : Object.keys(COURSE_OF);
for (const concept of CONCEPTS) {
  for (const lang of process.env.DW_LANGS ? process.env.DW_LANGS.split(",") : ["ar", "en"]) {
    for (const step of STEPS) {
      const page = await context.newPage();
      const name = `fl88-${concept}-s${step}-${lang}-390`;
      try {
        await page.goto(`${BASE}/${lang}/${COURSE_OF[concept]}/${concept}?step=${step}`, {
          waitUntil: "domcontentloaded",
          timeout: 120000,
        });
        await page.waitForSelector("h2", { timeout: 120000 });
        for (const [k, v] of Object.entries(SEEDS)) {
          await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]);
        }
        await page.reload({ waitUntil: "domcontentloaded" });
        await page.waitForSelector("h2", { timeout: 120000 });
        const accept = page.locator(".terms-accept");
        if (await accept.isVisible().catch(() => false)) await accept.click().catch(() => {});
        await page.waitForSelector('.dw-land-player [role="group"] > button', { timeout: 60000 });
        await page.waitForTimeout(2000);
        const probe = await pillProbe(page);
        const shot = resolve(OUT, `${name}.png`);
        await page.screenshot({ path: shot, fullPage: false });
        const md5sum = createHash("md5").update(await import("node:fs").then((fs) => fs.readFileSync(shot))).digest("hex");
        md5.push(`${md5sum}  ${name}.png`);
        report.frames.push({ name, url: `${BASE}/${lang}/${COURSE_OF[concept]}/${concept}?step=${step}`, probe });
        console.log(`✓ ${name}`);
      } catch (e) {
        failed++;
        report.frames.push({ name, err: String(e).slice(0, 160) });
        console.log(`✗ ${name}: ${String(e).slice(0, 120)}`);
      } finally {
        await page.close();
      }
    }
  }
}

await browser.close();
writeFileSync(resolve(OUT, "pills-probe.json"), JSON.stringify(report, null, 1));
const ledger = resolve(OUT, "MD5SUMS.txt");
const block = md5.map((l) => `${l}\n`).join("");
if (existsSync(ledger)) {
  const cur = await import("node:fs").then((fs) => fs.readFileSync(ledger, "utf8"));
  const missing = md5.filter((l) => !cur.includes(l));
  appendFileSync(ledger, missing.map((l) => `${l}\n`).join(""));
  console.log(`MD5SUMS appended ${missing.length} new line(s)`);
} else {
  writeFileSync(ledger, block);
  console.log(`MD5SUMS created ${md5.length} lines`);
}
console.log(`fl88 shots: ${report.frames.length - failed} ok, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
