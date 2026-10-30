/* D18 final audit — the four phone laws of FINISH-LINE §5, measured LIVE
   for every concept (all 45) at 390×844 and 360×740, AR + EN, first and
   last step:
     L1 no horizontal scroll      (page + every scrollable container)
     L2 rendered text ≥ 12 px     (DOM text = computed size; svg text =
                                   authored units × getScreenCTM scale)
     L3 tap targets ≥ 44 px       (buttons/links/inputs/roles, visible)
     L4 stepper within thumb reach (player controls row: fully visible
                                   without scrolling, in the lower part
                                   of the screen)
   Output: docs/evidence/D/D18/d18-final-audit.json (rows + violations).
   Run: SHOT_BASE_URL=http://localhost:3000 bun scripts/d18-final-audit.mjs
   Env: AUDIT_OUT, AUDIT_LANGS (default "ar,en"), AUDIT_VPS (default
   "390x844,360x740"), AUDIT_STEPS (default "first,last"). */
import { chromium } from "playwright";
import { measure, violationsOf } from "./d18-measure.mjs";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const LANGS = (process.env.AUDIT_LANGS || "ar,en").split(",");
const VPS = (process.env.AUDIT_VPS || "390x844,360x740").split(",").map((s) => {
  const [w, h] = s.split("x").map(Number);
  return { w, h, name: `${w}x${h}` };
});
const STEPS = (process.env.AUDIT_STEPS || "first,last").split(",");
const OUT = process.env.AUDIT_OUT || "docs/evidence/D/D18/d18-final-audit.json";

const { GENERATED_CONCEPTS } = await import("../src/generated/manifest.ts");
const ONLY = (process.env.AUDIT_ONLY || "").split(",").filter(Boolean);
const concepts = GENERATED_CONCEPTS.filter((c) => !ONLY.length || ONLY.includes(c.id)).map((c) => ({ id: c.id, course: c.course, phoneHidden: c.phoneHidden === true }));

/* measurement lives in scripts/d18-measure.mjs (shared with the law test) */
/* ---------- driver ---------- */
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: VPS[0].w, height: VPS[0].h },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 1,
  locale: "ar",
});
const page = await ctx.newPage();
const rows = [];
const violations = [];
const ref = (r) => ({ concept: r.concept, course: r.course, lang: r.lang, vp: r.vp, step: r.step, phoneHidden: r.phoneHidden });

for (const vp of VPS) {
  await page.setViewportSize({ width: vp.w, height: vp.h });
  for (const lang of LANGS) {
    for (const c of concepts) {
      /* first (deep link ?step=1) and last (?step=999 — usePlayer clamps) */
      const stepNums = STEPS.map((s) => (s === "first" ? 1 : 999));
      for (const sn of stepNums) {
        const url = `${BASE}/${lang}/${c.course}/${c.id}?step=${sn}`;
        const stepName = sn === 1 ? "first" : "last";
        try {
          await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
          const accept = page.locator(".terms-accept");
          if (await accept.isVisible().catch(() => false)) {
            await accept.click();
            await page.waitForTimeout(150);
          }
          /* measure the SETTLED state: network idle (lazy chunk in) plus
             a settle — the SSR html paints the desktop composition first */
          await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
          await page.waitForTimeout(1500);
          const m = await measure(page);
          const row = { concept: c.id, course: c.course, lang, vp: vp.name, step: stepName, phoneHidden: c.phoneHidden, ...m };
          rows.push(row);
          for (const v of violationsOf(m)) violations.push({ ...ref(row), ...v });
        } catch (e) {
          rows.push({ concept: c.id, course: c.course, lang, vp: vp.name, step: stepName, error: String(e).slice(0, 120) });
        }
      }
    }
  }
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), base: BASE, vps: VPS.map((v) => v.name), langs: LANGS, steps: STEPS, rows, violations }, null, 2));
console.log(`rows: ${rows.length}, violations recorded: ${violations.length} → ${OUT}`);
await browser.close();
