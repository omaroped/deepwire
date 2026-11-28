/* w7c — D17-rbpy frames (Director IM 00:24): the accepted d17-shots
   driver VERBATIM, OUT re-pointed to the w7c lane dir docs/evidence/D/D17-w7c/
   (never writes the shared D17 dir). per step, capture the TEXT
   PANEL (the sticky narration the learner reads), AR + EN, at 390×844
   and 1440×900. Same pinned-step flow as d13-shots (deep-linked
   ?step=N, player paused, 6.5 s settle, terms accepted once).
   Framing (ORDERS 16:44 L21 fix): the 390 shot anchors the narration
   CARD (title + text) below the sticky header — anchoring the bare
   <p> left the card title clipped under the header. The 1440 shot
   frames the stage+panel grid from the top (accepted rb-ik framing).
   Full viewport, never an element crop (Director 09:37 law) — the
   extra crops/ PNGs are ZOOM PROOFS of the tightest text (15:07 #3),
   captured as exact clips of the narration card. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3200";
const CONCEPT = process.env.DW_CONCEPT ?? "rb-ik";
const TAG = process.env.DW_TAG ?? "after";
const STEPS = process.env.DW_STEPS ? process.env.DW_STEPS.split(",").map(Number) : [1, 2, 3, 4, 5];
const OUT = resolve(`docs/evidence/D/D17-w7c/${CONCEPT}`);
const CROPS = resolve(OUT, "crops");
mkdirSync(CROPS, { recursive: true });

/** the narration card box (viewport coords) + its longest text-[15px]
 *  <p>; the card is the <p>'s parent in NarrationPanel — title h2 and
 *  narration <p> share it. Returns null when the panel is absent. */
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

let SHARED = null; // one browser context per run: HTTP cache survives across shots
async function shoot(browser, { lang, vw, vh, step }, attempt = 1) {
  if (!SHARED) SHARED = await browser.newContext();
  const page = await SHARED.newPage();
  await page.setViewportSize({ width: vw, height: vh });
  try {
    await page.goto(`${BASE}/${lang}/${process.env.DW_COURSE ?? "robotics"}/${CONCEPT}?step=${step}`, { waitUntil: "domcontentloaded", timeout: 240000 });
    /* dev-mode: wait for the narration card to actually mount before any settle */
    await page.waitForSelector("h2", { timeout: 240000 });
    await page.waitForTimeout(1500);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(300);
    }
    await page.waitForTimeout(6500); // pinned-step settle (L23 flow)
    if (vw <= 480) {
      /* phone: anchor the narration CARD (title + text) just below the
         sticky header — L21: anchoring the bare <p> clipped the title */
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
    await page.screenshot({ path: resolve(OUT, `${CONCEPT}-s${step}-${lang}-${vw}-panel-${TAG}.png`), timeout: 30000 });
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
  for (const lang of ["ar", "en"]) {
    for (const [vw, vh] of [[390, 844], [1440, 900]]) {
      try { await shoot(browser, { lang, vw, vh, step }); } catch { failed++; }
    }
  }
}
await browser.close();
console.log(failed ? `FAILED ${failed}` : "all shots ok");
process.exit(failed ? 1 : 0);
