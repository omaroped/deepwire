#!/usr/bin/env node
/* FL27 shot harness v2 (lives INSIDE the clone -- Director 10:30).
   v2 fix after the v1 misfire: the generic green-circle wait let the
   player AUTO-ADVANCE past s1 (frames captured 2/5 Batteries Included).
   v2 waits for the S1 landed marker itself -- the reachCap chip text
   ("الرف العالي بأسطر قليلة" / "the high shelf, in a few lines") inside
   the stage svg -- pauses IMMEDIATELY, then GUARDS: step pager must
   still read 1/5 and the chip must still be present, else the shot
   fails loudly. Also dismisses the cookie consent banner first.

   Env: DW_BASE DW_CONCEPT DW_STEP DW_LANG DW_WIDTH DW_TAG DW_OUT DW_STAGE
   Output: <DW_OUT>/<concept>-s<step>-<lang>-<width>-landed-<tag>.png
*/
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.DW_BASE || "http://localhost:3200";
const CONCEPT = process.env.DW_CONCEPT || "py-libraries";
const STEP = Number(process.env.DW_STEP || 1);
const TAG = process.env.DW_TAG || "fl27";
const OUT = process.env.DW_OUT || join(process.cwd(), "docs/evidence/D/FL27/py-libraries");
const STAGE = process.env.DW_STAGE || ".dw-stage-svg";
const LANGS = (process.env.DW_LANG || "all") === "all" ? ["ar", "en"] : [process.env.DW_LANG];
const WIDTHS = (process.env.DW_WIDTH || "all") === "all" ? [390, 360] : [Number(process.env.DW_WIDTH)];
const EXE = "/home/user_skills/.deepwire/pw-browsers/chromium-1234/chrome-linux64/chrome";

/* the s1 landed chip text, space-stripped for tspan-safe matching */
const CHIP = {
  ar: "الرف العالي بأسطر قليلة",
  en: "the high shelf, in a few lines",
};
const squish = (s) => String(s).replace(/\s+/g, "");

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: EXE });
let failed = 0;

for (const lang of LANGS) {
  for (const width of WIDTHS) {
    const height = width === 390 ? 844 : 800;
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    const url = `${BASE}/${lang}/python/${CONCEPT}?step=${STEP}`;
    try {
      const playLabel = lang === "ar" ? "تشغيل" : "Play";
      const pauseLabel = lang === "ar" ? "إيقاف مؤقت" : "Pause";
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForSelector(STAGE, { timeout: 30000 });
      /* dismiss the cookie consent banner if it is up (best effort) */
      try {
        await page.locator(`button:has-text("${lang === "ar" ? "موافق" : "OK"}")`).first().click({ timeout: 3000 });
      } catch {}
      /* play, then catch the S1 landed frame before any auto-advance */
      await page.locator(`button[aria-label="${playLabel}"]:visible`).first().click({ timeout: 15000 });
      await page.waitForFunction(
        ({ stageSel, chip }) => {
          const sq = (s) => String(s).replace(/\s+/g, "");
          const st = document.querySelector(stageSel);
          if (!st) return false;
          /* effective opacity up the ancestor chain (REV 7 lesson: the
             chip's text sits in the DOM at opacity 0 until landed) */
          const vis = (el) => {
            let o = 1, n = el;
            while (n && n.nodeType === 1) {
              const cs = getComputedStyle(n);
              o *= Number(cs.opacity);
              if (cs.display === "none" || cs.visibility === "hidden") return 0;
              n = n.parentElement;
            }
            return o;
          };
          for (const t of st.querySelectorAll("text")) {
            if (!sq(t.textContent).includes(sq(chip))) continue;
            const r = t.getBoundingClientRect();
            if (vis(t) > 0.5 && r.width > 0 && r.height > 0) return true;
          }
          return false;
        },
        { stageSel: STAGE, chip: CHIP[lang] },
        { timeout: 60000, polling: 100 }
      );
      await page.locator(`button[aria-label="${pauseLabel}"]:visible`).first().click({ timeout: 4000 });
      await page.waitForTimeout(600); /* settle: chip/aura finish their pop */
      /* GUARD: still on step 1 and the s1 chip still on stage */
      const guard = await page.evaluate(
        ({ stageSel, chip }) => {
          const sq = (s) => String(s).replace(/\s+/g, "");
          const st = document.querySelector(stageSel);
          const vis = (el) => {
            let o = 1, n = el;
            while (n && n.nodeType === 1) {
              const cs = getComputedStyle(n);
              o *= Number(cs.opacity);
              if (cs.display === "none" || cs.visibility === "hidden") return 0;
              n = n.parentElement;
            }
            return o;
          };
          let okChip = false;
          let dot = null;
          if (st) {
            for (const t of st.querySelectorAll("text")) {
              if (!sq(t.textContent).includes(sq(chip))) continue;
              const r = t.getBoundingClientRect();
              if (vis(t) > 0.5 && r.width > 0 && r.height > 0) { okChip = true; break; }
            }
            for (const c of st.querySelectorAll("circle")) {
              if (String(c.getAttribute("stroke") || "").includes("green")) {
                const r = c.getBoundingClientRect();
                dot = { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) };
              }
            }
          }
          const body = document.body.innerText || "";
          const okStep = body.includes("1/5") || body.includes("١/٥");
          return { okChip: !!okChip, okStep, stepText: (body.match(/\S?\d\/5/) || ["?"])[0], dot };
        },
        { stageSel: STAGE, chip: CHIP[lang] }
      );
      if (!guard.okChip || !guard.okStep) {
        throw new Error(`GUARD FAIL step=${guard.stepText} chip=${guard.okChip} (auto-advance won)`);
      }
      const file = join(OUT, `${CONCEPT}-s${STEP}-${lang}-${width}-landed-${TAG}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log(`RENDERED ${file}`);
      console.log(`landedAtCapture true (${lang} @${width}, step ${STEP}, pager ${guard.stepText}, dot@${guard.dot ? guard.dot.x + "," + guard.dot.y : "?"})`);
    } catch (e) {
      failed += 1;
      console.error(`FAIL ${lang}@${width}: ${String(e.message).slice(0, 160)}`);
    } finally {
      await page.close();
    }
  }
}
await browser.close();
process.exit(failed === 0 ? 0 : 1);
