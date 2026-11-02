/*
 * FL63 w6d — FINISH-LINE §5 line 77, the STEPPERS leg: "Arabic reads
 * right to left everywhere: arrows, steppers and progress bars too."
 *
 * The progress-bar chrome leg is pinned by rtl-progress-stepper (born
 * green, ratchet). The VALUE steppers were never measured: the ± steppers
 * in the py-variables sandbox (StepTry, the only value-stepper in the
 * phone-visible scenes) draw at FIXED SVG coordinates — dir never flips
 * them, so in AR they still read left-to-right: − LEFT of +, and the
 * step-5 labels carry the WESTERN digit 5 beside Arabic prose (the R6
 * one-digit-system-per-language rule; dns questionsValue / the accepted
 * «٣ ← ٢ ← ١» precedent).
 *
 * The line-77 contract pinned here (py-variables, AR+EN, 390×844 AND
 * 360×740 — both phone widths):
 *
 *   L77-S1 ORDER MIRROR: in EN the row reads −1 · +1 · (result) · −5 · +5
 *      left-to-right. In AR the row is its exact mirror image (the whole
 *      row flips, x → W−x, the result stays centered): reading the AR
 *      pixels right-to-left gives the same logical order −1 · +1 ·
 *      result · −5 · +5 — increase (forward) points LEFT in AR, the same
 *      convention as the PlayerBar (next LEFT of prev) and the progress
 *      fill (anchored RIGHT).
 *
 *   L77-S2 WITHIN-PAIR: AR — the + button sits LEFT of its − partner;
 *      EN — the − button sits LEFT of its + partner (unchanged).
 *
 *   L77-S3 ONE DIGIT SYSTEM (r2, ORDERS 07:20 + IM 08:03): ONE digit
 *      system across the stepper row, MATCHING THE READOUT. This row
 *      shows Python int values (code, R6): a button that adds 5 to
 *      y = 100 must read in the same digits as the 100→105 it produces,
 *      so the buttons read Latin +5/−5 and the x+y readout stays
 *      Western — the row assert covers buttons AND readout together
 *      (zero Arabic-Indic digits anywhere in the row; the ±5 buttons
 *      carry the Latin 5 in BOTH languages). Stricter than r1, not a
 *      weakening: r1 required the AN ٥ on AR buttons; r2 forbids it.
 *      The x/y code values remain the CODE island (data-dw-code).
 *
 *   L77-S4 TREE SYNC: the labels tree (py-variables-scene-texts.ts, the
 *      no-arabic-literals boundary) carries exactly these strings —
 *      grow-only sync pin, the .tsx renders by reference.
 *
 *   L77-S5 PLATE AIR (r3, ORDERS 08:30): every ± circle keeps >= 4 px
 *      of air between its bottom edge and the «DWG» title-block strip
 *      top — r2 shipped a 2 u authored gap that renders ~2 px and reads
 *      as a touch. Geometry assert (viewport rects), all four buttons,
 *      all four cells.
 *
 * Born RED (the AR rows fail on the un-mirrored coordinates and the
 * Western 5); EN rows green at birth (they pin no regression).
 *
 * r2 RED (2026-11-02, ORDERS 07:20): the AR tree/DOM still carried the
 * AN ٥ labels — under the r2 contract each AR cell finds only the ±1
 * pair in the DOM and the tree-sync row fails (law-red-r2.txt); EN
 * green. Latin +5/−5 on the tree → GREEN (law-green-r2.txt).
 *
 * r3 RED (2026-11-02, ORDERS 08:30): the S5 plate-air row born RED on
 * the r2 tree (the circles' bottoms render ~2 px above the plate);
 * the row moves up → GREEN (law-green-r3.txt).
 *
 * Run: bun tests/ci/rtl-steppers.test.mjs
 * Env: AUDIT_BASE_URL attaches to a running server.
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));
const { PY_VARIABLES_SCENE_LABELS } = await import("file://" + path.join(repo, "src/components/animations/python/py-variables-scene-texts.ts"));

let failures = 0;
let skipped = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};
const skip = (name) => {
  console.log(`⊘ SKIP ${name}`);
  skipped++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

/* the line-77 stepper contract, independent of the implementation:
 * the ±1 pair and the ±5 pair, per language. r2: BOTH languages read
 * the code-value row in the readout's digits (Latin +5/−5, sign-first
 * logical; the label renders under an ltr isolate — textDir sees a
 * Latin/neutral string). */
const LABELS = {
  ar: { down1: "−", up1: "+", down5: "−5", up5: "+5" },
  en: { down1: "−", up1: "+", down5: "−5", up5: "+5" },
};
const WESTERN = /[0-9]/;
const ARABIC_INDIK = /[\u0660-\u0669]/;

/* the in-page measurement: the four stepper buttons of the s5 sandbox,
 * their geometry (viewport rects) and their label text + code points */
const MEASURE_SRC = `(function (want) {
  const dlg = document.querySelector('[role="dialog"]');
  if (!dlg) return { err: "no-dialog" };
  const btns = [...dlg.querySelectorAll('[role="button"]')]
    .map((b) => ({ el: b, label: (b.getAttribute("aria-label") || "").trim() }))
    .filter((b) => want.includes(b.label));
  const r = (el) => {
    const q = el.getBoundingClientRect();
    return { left: +q.left.toFixed(1), right: +q.right.toFixed(1), cx: +((q.left + q.right) / 2).toFixed(1), w: +q.width.toFixed(1), top: +q.top.toFixed(1), bottom: +q.bottom.toFixed(1) };
  };
  const plate = dlg.querySelector(".dwg-title");
  return {
    found: btns.map((b) => ({ label: b.label, ...r(b.el), text: (b.el.textContent || "").trim() })),
    codes: [...dlg.querySelectorAll("[data-dw-code]")].map((e) => (e.textContent || "").trim()),
    plateTop: plate ? +plate.getBoundingClientRect().top.toFixed(1) : null,
  };
})`;

const evalMeasure = (page, want) =>
  page.evaluate(`${MEASURE_SRC}(${JSON.stringify(Object.values(want))})`);

const ids = ["py-variables"];
const WIDTHS = [
  { tag: "390", viewport: { width: 390, height: 844 }, mobile: true },
  { tag: "360", viewport: { width: 360, height: 740 }, mobile: true },
];

const browser = await launchChromium();
if (!browser) {
  skip("rtl-steppers browser law — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    skip("standalone server did not come up — environment, not code");
  } else {
    const BASE = server.base;
    const course = CONCEPT_SEEDS["py-variables"].module;

    for (const lang of ["ar", "en"]) {
      const want = LABELS[lang];
      for (const { tag, viewport, mobile } of WIDTHS) {
        const ctx = await browser.newContext({
          viewport, deviceScaleFactor: 2,
          isMobile: mobile, hasTouch: mobile,
        });
        await ctx.addInitScript(SEED);
        const page = await ctx.newPage();
        const cell = `L77 ${lang} ${tag}`;
        try {
          await page.goto(`${BASE}/${lang}/${course}/py-variables?step=5`, { waitUntil: "load", timeout: 30000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
          await page.waitForTimeout(2500);
          const r = await evalMeasure(page, want);
          if (r.err) { expect(`${cell}: sandbox readable`, false, r.err); await ctx.close(); continue; }
          const f = r.found;
          expect(`${cell}: the four ± steppers are in the DOM`, f.length === 4, JSON.stringify(f.map((b) => b.label)));

          /* S4 — tree sync: the labels tree (the no-arabic-literals
             boundary the .tsx renders by reference) carries exactly the
             contract strings; missing fields fail, never crash. Checked
             before the DOM-count bail so a RED state names the contract
             row, not just a count. */
          const tree = PY_VARIABLES_SCENE_LABELS[lang] || {};
          const treeOK = tree.stepDown === want.down1 && tree.stepUp === want.up1
            && tree.stepDown5 === want.down5 && tree.stepUp5 === want.up5;
          expect(`${cell}: labels tree carries the line-77 strings (grow-only sync)`,
            treeOK, `tree ${JSON.stringify([tree.stepDown, tree.stepUp, tree.stepDown5, tree.stepUp5])}`);

          if (f.length !== 4) { await ctx.close(); continue; }

          /* S3 — ONE DIGIT SYSTEM across the stepper row (r2): buttons
             AND readout together in the readout's system (Western).
             Zero Arabic-Indic digits anywhere in the row; the ±5
             buttons carry the Latin 5 in both languages (ORDERS 07:20:
             a button that adds 5 to y = 100 must read in the same
             digits as the 100→105 it produces). */
          const anRow = f.filter((b) => ARABIC_INDIK.test(b.text) || ARABIC_INDIK.test(b.label));
          expect(`${cell}: NO Arabic-Indic digit on any stepper button (row = one system with the readout)`,
            anRow.length === 0, JSON.stringify(anRow.map((b) => b.text)));
          const west5 = f.filter((b) => b.label.length > 1 && WESTERN.test(b.text));
          expect(`${cell}: the ±5 buttons read Latin +5/−5 (the readout's digits)`,
            west5.length === 2, JSON.stringify(f.map((b) => b.text)));
          const readout = (r.codes || []).find((t) => /x\s*\+\s*y/.test(t) && /[0-9]/.test(t));
          expect(`${cell}: the x+y readout draws in the SAME digit system (Western, no AN)`,
            !!readout && !ARABIC_INDIK.test(readout), JSON.stringify(r.codes || []));

          /* S5 — PLATE AIR (r3): every ± circle keeps >= 4 px of air
             above the DWG title-block strip (ORDERS 08:30 — the r2
             circles' bottoms TOUCH the strip). */
          if (r.plateTop == null) {
            expect(`${cell}: the DWG plate is measurable`, false, "no .dwg-title inside the dialog");
          } else {
            const air = Math.min(...f.map((b) => r.plateTop - b.bottom));
            expect(`${cell}: >= 4 px air between the ± circles and the DWG strip (ORDERS 08:30)`,
              air >= 4, `min air ${air}px (plate top ${r.plateTop}, lowest circle bottom ${Math.max(...f.map((b) => b.bottom)).toFixed(1)})`);
          }

          /* S1 — the row mirror: sorted by center x, EN reads
             −1 · +1 · −5 · +5; AR is the exact reverse (the whole row
             is the mirror image; the result stays centered) */
          const byX = [...f].sort((a, b) => a.cx - b.cx).map((b) => b.label);
          const enOrder = [want.down1, want.up1, want.down5, want.up5];
          const wantOrder = lang === "ar" ? [...enOrder].reverse() : enOrder;
          expect(`${cell}: row reads ${wantOrder.join(" · ")} left-to-right (${lang === "ar" ? "mirror of EN" : "LTR baseline"})`,
            JSON.stringify(byX) === JSON.stringify(wantOrder), `drawn ${byX.join(" · ")}`);

          /* S2 — within-pair: increase points the reading-forward way */
          const pair = (a, b) => {
            const minus = f.find((x) => x.label === a), plus = f.find((x) => x.label === b);
            return minus && plus ? { minus, plus } : null;
          };
          const p1 = pair(want.down1, want.up1);
          const p5 = pair(want.down5, want.up5);
          if (lang === "ar") {
            expect(`${cell}: ±1 pair — + sits LEFT of − (increase = left)`, p1 && p1.plus.left < p1.minus.left - 8, JSON.stringify(p1));
            expect(`${cell}: ±5 pair — + sits LEFT of − (increase = left)`, p5 && p5.plus.left < p5.minus.left - 8, JSON.stringify(p5));
          } else {
            expect(`${cell}: ±1 pair — − sits LEFT of + (LTR baseline)`, p1 && p1.minus.left < p1.plus.left - 8, JSON.stringify(p1));
            expect(`${cell}: ±5 pair — − sits LEFT of + (LTR baseline)`, p5 && p5.minus.left < p5.plus.left - 8, JSON.stringify(p5));
          }
        } catch (e) {
          expect(`${cell}: page loads`, false, String(e).slice(0, 100));
        }
        await ctx.close();
      }
    }

    await browser.close();
    await server.stop?.();
  }
}

console.log(failures === 0 && skipped === 0 ? "rtl-steppers: PASS" : failures === 0 ? `rtl-steppers: PASS (${skipped} skipped)` : `rtl-steppers: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
