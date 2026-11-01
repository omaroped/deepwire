/* FL29 (FINISH-LINE §2 line 29, w8b) — the §11 pixel audit: "learnable
   from the pages alone". Per concept, per locale, per viewport, every
   guided step gets a full-viewport still:
   - 1440×900: one shot framing the stage+panel grid from the top.
   - 390×844: two shots — `-stage` (top of page: header + stage) and
     `-panel` (narration card anchored below the sticky header, the L21
     framing) — because a phone viewport cannot hold both honestly.
   The shot is full viewport, never an element crop (Director law).
   Env: DW_BASE (default http://127.0.0.1:3100),
        FL29_OUT (default docs/evidence/D/FL29/guided),
        FL29_CONCEPTS (comma list; default rb-localization,rb-slam),
        DW_COURSE (default robotics).
   Output: PNGs + fl29-audit-frames.json manifest + MD5SUMS.txt. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve(process.env.FL29_OUT ?? "docs/evidence/D/FL29/guided");
const COURSE = process.env.DW_COURSE ?? "robotics";
const ONLY = process.env.FL29_CONCEPTS ?? "rb-localization,rb-slam";
const STEPS = process.env.DW_STEPS ? process.env.DW_STEPS.split(",").map(Number) : [1, 2, 3, 4, 5];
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

const browser = await chromium.launch();
const context = await browser.newContext();
const report = { generatedAt: new Date().toISOString(), base: BASE, frames: [] };
const md5 = [];
let failed = 0;

for (const concept of ONLY.split(",").map((s) => s.trim()).filter(Boolean)) {
  for (const step of STEPS) {
    for (const lang of ["ar", "en"]) {
      for (const [vw, vh] of [[1440, 900], [390, 844]]) {
        const page = await context.newPage();
        await page.setViewportSize({ width: vw, height: vh });
        try {
          await page.goto(`${BASE}/${lang}/${COURSE}/${concept}?step=${step}`, {
            waitUntil: "domcontentloaded",
            timeout: 180000,
          });
          await page.waitForSelector("h2", { timeout: 180000 });
          for (const [k, v] of Object.entries(SEEDS)) {
            await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]);
          }
          const accept = page.locator(".terms-accept");
          if (await accept.isVisible().catch(() => false)) {
            await accept.click();
            await page.waitForTimeout(300);
          }
          await page.waitForTimeout(6500); // pinned-step settle (L23 flow)
          if (vw <= 480) {
            /* stage first: top of page, header + stage */
            await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
            await page.waitForTimeout(400);
            const stagePath = resolve(OUT, `${concept}-s${step}-${lang}-${vw}-stage.png`);
            await page.screenshot({ path: stagePath, timeout: 30000 });
            /* then the narration card anchored below the header (L21) */
            await page.evaluate(() => {
              let best = null, bestLen = 0;
              for (const p of document.querySelectorAll("p")) {
                const c = p.className ?? "";
                if (typeof c === "string" && c.includes("text-[15px]") && (p.textContent ?? "").length > bestLen) {
                  bestLen = (p.textContent ?? "").length; best = p;
                }
              }
              const card = best?.parentElement;
              if (card) { card.style.scrollMarginTop = "92px"; card.scrollIntoView({ block: "start", behavior: "instant" }); }
            }).catch(() => false);
            await page.waitForTimeout(400);
            const panelPath = resolve(OUT, `${concept}-s${step}-${lang}-${vw}-panel.png`);
            await page.screenshot({ path: panelPath, timeout: 30000 });
            for (const p of [stagePath, panelPath]) {
              report.frames.push(p.replace(OUT + "/", ""));
              md5.push(`${createHash("md5").update(await import("node:fs").then(fs => fs.readFileSync(p))).digest("hex")}  ${p.replace(OUT + "/", "")}`);
            }
          } else {
            const path = resolve(OUT, `${concept}-s${step}-${lang}-${vw}.png`);
            await page.screenshot({ path, timeout: 30000 });
            report.frames.push(path.replace(OUT + "/", ""));
            md5.push(`${createHash("md5").update(await import("node:fs").then(fs => fs.readFileSync(path))).digest("hex")}  ${path.replace(OUT + "/", "")}`);
          }
          console.log(`${concept} s${step} ${lang} ${vw} ok`);
        } catch (e) {
          failed++;
          console.log(`${concept} s${step} ${lang} ${vw} FAILED: ${String(e).slice(0, 90)}`);
        } finally {
          await page.close();
        }
      }
    }
  }
}
await browser.close();
writeFileSync(resolve(OUT, "fl29-audit-frames.json"), JSON.stringify(report, null, 2));
writeFileSync(resolve(OUT, "MD5SUMS.txt"), md5.join("\n") + "\n");
console.log(failed ? `FAILED ${failed}` : `DONE ${report.frames.length} frames`);
process.exit(failed ? 1 : 0);
