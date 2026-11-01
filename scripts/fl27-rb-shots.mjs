/* FL27-rb evidence (w0b) — one AR+EN shot per in-scope robotics concept
 * at the DENSEST §8 step (s5 uniform: stage + خطأ شائع + سؤال سريع on the
 * last step — every step was fixed, s5 carries the full stack; uniform +
 * disclosed in VIEWED.md per the w3e precedent). Same pinned-step flow as
 * d17-shots (deep-linked ?step=N, terms accepted, settle), 390×844 DPR2,
 * full viewport + narration-card zoom crop. Server under test:
 *   DW_BASE=http://127.0.0.1:3107 bun scripts/fl27-rb-shots.mjs
 * Batch mode: DW_CONCEPTS="rb-frames,rb-fsm" for shard runs. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3107";
const CONCEPTS = (process.env.DW_CONCEPTS ??
  "rb-planning,rb-sensors,rb-ros,rb-actuators,rb-frames,rb-fsm,rb-ik,rb-pid,rb-see-think-act,rb-localization,rb-slam,rb-ai,rb-safety,rb-vision")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const STEP = Number(process.env.DW_STEP ?? 5);
const VW = Number(process.env.DW_VW ?? 390);
const VH = Number(process.env.DW_VH ?? 844);
const DPR = Number(process.env.DW_DPR ?? 2);
const OUT = resolve("docs/evidence/D/FL27-rb");
const CROPS = resolve(OUT, "crops");
mkdirSync(CROPS, { recursive: true });

async function cardBox(page) {
  return page.evaluate(() => {
    let best = null, bestLen = 0;
    for (const p of document.querySelectorAll("p")) {
      const c = p.className ?? "";
      if (typeof c === "string" && c.includes("text-[15px]") && (p.textContent ?? "").length > bestLen) {
        bestLen = (p.textContent ?? "").length; best = p;
      }
    }
    if (!best) return null;
    const card = best.parentElement;
    if (!card) return null;
    const r = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(r.left, innerWidth - 40));
    const y = Math.max(0, Math.min(r.top, innerHeight - 40));
    return {
      x, y,
      width: Math.min(r.right, innerWidth) - x,
      height: Math.min(r.bottom, innerHeight) - y,
      title: card.querySelector("h2")?.textContent ?? "",
    };
  }).catch(() => null);
}

let SHARED = null;
async function shoot(browser, cid, lang, attempt = 1) {
  if (!SHARED) SHARED = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DPR });
  const page = await SHARED.newPage();
  try {
    await page.goto(`${BASE}/ar/../${lang}/robotics/${cid}?step=${STEP}`.replace("/ar/../", "/"), { waitUntil: "domcontentloaded", timeout: 120000 });
    await page.waitForSelector("h2", { timeout: 120000 });
    await page.waitForTimeout(1500);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(300);
    }
    await page.waitForTimeout(6500);
    await page.evaluate(() => {
      let best = null, bestLen = 0;
      for (const p of document.querySelectorAll("p")) {
        const c = p.className ?? "";
        if (typeof c === "string" && c.includes("text-[15px]") && (p.textContent ?? "").length > bestLen) {
          bestLen = (p.textContent ?? "").length; best = p;
        }
      }
      const card = best?.parentElement;
      if (card && VW <= 480) { card.style.scrollMarginTop = "92px"; card.scrollIntoView({ block: "start", behavior: "instant" }); }
    }).catch(() => false);
    if (VW > 480) await page.evaluate(() => window.scrollTo(0, 0)).catch(() => false);
    await page.waitForTimeout(400);
    await page.screenshot({ path: resolve(OUT, `${cid}-s${STEP}-${lang}-${VW}.png`), timeout: 30000, fullPage: process.env.DW_FULL === "1" });
    const box = await cardBox(page);
    if (box && box.height > 60) {
      await page.screenshot({
        path: resolve(CROPS, `${cid}-s${STEP}-${lang}-${VW}-narration-crop.png`),
        clip: { x: box.x, y: box.y, width: box.width, height: box.height },
        timeout: 30000,
      });
    }
    console.log(`${cid} ${lang} ok${box ? ` (card "${(box.title ?? "").slice(0, 24)}")` : ""}`);
  } catch (e) {
    if (attempt === 1) {
      console.log(`${cid} ${lang} retry: ${String(e).slice(0, 80)}`);
      await new Promise((r) => setTimeout(r, 3000));
      await shoot(browser, cid, lang, 2);
    } else {
      console.log(`${cid} ${lang} FAILED`);
      throw e;
    }
  } finally {
    await page.close();
  }
}

const browser = await chromium.launch();
let failed = 0;
for (const cid of CONCEPTS) {
  for (const lang of ["ar", "en"]) {
    try { await shoot(browser, cid, lang); } catch { failed++; }
  }
}
await browser.close();
console.log(failed ? `FAILED ${failed}` : `all shots ok (${CONCEPTS.length} concepts × ar/en @ s${STEP})`);
process.exit(failed ? 1 : 0);
