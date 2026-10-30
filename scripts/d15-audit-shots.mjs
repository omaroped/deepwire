/* D15-audit evidence — ORDERS 01:10 Berlin Oct 30: the Python audit
   (FINISH-LINE §1: every Python concept shows the running code line
   and the variables table). Python variant of the d17-shots flow:
   per step, capture the TEXT/PANEL area of the guided page, AR + EN,
   at 390×844 and 1440×900, deep-linked ?step=N, player paused,
   6.5 s settle, terms accepted once. The 390 shot anchors the
   narration CARD below the sticky header (the L21 card-anchor law,
   scripts/d17-shots.mjs); the extra crops/ PNGs are ZOOM PROOFS of
   the tightest text (the narration card clip).
   Env: DW_BASE (default :3210), DW_CONCEPT, DW_STEPS (1-based,
   comma), DW_LANGS (default ar,en), DW_VPS (default 390,1440),
   DW_TAG (default audit). */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const CONCEPT = process.env.DW_CONCEPT ?? "py-exceptions";
const TAG = process.env.DW_TAG ?? "audit";
const STEPS = process.env.DW_STEPS ? process.env.DW_STEPS.split(",").map(Number) : [1, 2, 3, 4, 5];
const LANGS = (process.env.DW_LANGS ?? "ar,en").split(",");
const VPS = (process.env.DW_VPS ?? "390,1440").split(",").map(Number);
const OUT = resolve(`docs/evidence/D/D15-audit/${CONCEPT}`);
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

async function shoot(browser, { lang, vw, vh, step }, attempt = 1) {
  const page = await browser.newPage({ viewport: { width: vw, height: vh } });
  try {
    await page.goto(`${BASE}/${lang}/python/${CONCEPT}?step=${step}`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1500);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(300);
    }
    await page.waitForTimeout(6500); // pinned-step settle (L23 flow)
    if (vw <= 480) {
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
    }
    await page.waitForTimeout(400);
    await page.screenshot({ path: resolve(OUT, `${CONCEPT}-s${step}-${lang}-${vw}-${TAG}.png`), timeout: 30000 });
    const box = await cardBox(page);
    if (box && box.height > 60) {
      await page.screenshot({
        path: resolve(CROPS, `${CONCEPT}-s${step}-${lang}-${vw}-narration-crop.png`),
        clip: { x: box.x, y: box.y, width: box.width, height: box.height },
        timeout: 30000,
      });
    }
    console.log(`s${step} ${lang} ${vw} ok${box ? ` (card "${(box.title ?? "").slice(0, 24)}")` : ""}`);
  } catch (e) {
    if (attempt === 1) {
      console.log(`s${step} ${lang} ${vw} retry: ${String(e).slice(0, 80)}`);
      await new Promise((r) => setTimeout(r, 3000));
      await shoot(browser, { lang, vw, vh, step }, 2);
    } else {
      console.log(`s${step} ${lang} ${vw} FAILED`);
      throw e;
    }
  } finally {
    await page.close();
  }
}

const browser = await chromium.launch();
let failed = 0;
for (const step of STEPS) {
  for (const lang of LANGS) {
    for (const vw of VPS) {
      const vh = vw <= 480 ? 844 : 900;
      try { await shoot(browser, { lang, vw, vh, step }); } catch { failed++; }
    }
  }
}
await browser.close();
console.log(failed ? `FAILED ${failed}` : "all shots ok");
process.exit(failed ? 1 : 0);
