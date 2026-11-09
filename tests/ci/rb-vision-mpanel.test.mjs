/*
 * RB-VISION MPanel phone visibility law (Item 3, Director ORDERS 09:40 + brief).
 *
 * Contract:
 * Across [390, 360] x ["ar", "en"] x [1..5]:
 *   1. MPanel (.dw-scene-cap) exists with non-empty children and non-empty text.
 *   2. MPanel is visible above the fold at rest (scrollTop = 0) inside .dw-narr-card,
 *      and inside the viewport (top >= 0, bottom <= innerHeight).
 *   3. Step 4 contains "0.94" and the object label ("mug" / "كوب").
 *   4. Step 5 contains the grab verdict ("grab" / "أمسك").
 *
 * Run: AUDIT_BASE_URL=http://localhost:3102 bun tests/ci/rb-vision-mpanel.test.mjs
 */
import { launchChromium, ensureStandaloneServer } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

let failures = 0;
let rows = 0;
const redRows = [];
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 360, height: 740 },
];
const LOCALES = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];

const vws = VIEWPORTS.filter((v) => !process.env.RB_VS_VW || process.env.RB_VS_VW.split(",").map(Number).includes(v.width));
const locs = LOCALES.filter((l) => !process.env.RB_VS_LOC || process.env.RB_VS_LOC.split(",").includes(l));
const steps = STEPS.filter((s) => !process.env.RB_VS_STEPS || process.env.RB_VS_STEPS.split(",").map(Number).includes(s));

let browser = await launchChromium();
if (!browser) {
  console.log("⊘ SKIP rb-vision-mpanel — chromium unavailable in this environment");
  process.exit(0);
}
let server;
if (process.env.AUDIT_BASE_URL) {
  server = { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} };
} else {
  server = await ensureStandaloneServer();
}
if (!server.up && !process.env.AUDIT_BASE_URL) {
  console.log("⊘ SKIP standalone server did not come up — environment, not code");
  process.exit(0);
}
const BASE = server.base;

for (const vp of vws) {
  for (const loc of locs) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const step of steps) {
      const key = `rbvision-mpanel-${loc}-${vp.width}-s${step}`;
      rows++;
      try {
        await page.goto(`${BASE}/${loc}/robotics/rb-vision?step=${step}`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(1500);

        const m = await page.evaluate(({ loc, step }) => {
          const vh = window.innerHeight;
          const cap = document.querySelector(".concept-overlay-dialog .dw-scene-cap");
          const narr = document.querySelector(".concept-overlay-dialog .dw-narr-card");
          if (!cap) return { ok: false, why: "missing .dw-scene-cap" };
          if (!narr) return { ok: false, why: "missing .dw-narr-card" };

          const cr = cap.getBoundingClientRect();
          const nr = narr.getBoundingClientRect();

          const hasChildren = cap.children.length > 0;
          const text = (cap.textContent || "").trim();
          const hasText = text.length > 0;
          if (!hasChildren || !hasText) {
            return { ok: false, why: `empty panel (children: ${cap.children.length}, text: ${text.length})` };
          }

          const inVp = cr.top >= 0 && cr.bottom <= vh;
          if (!inVp) {
            return { ok: false, why: `cap outside viewport (t:${cr.top.toFixed(1)}, b:${cr.bottom.toFixed(1)}, vh:${vh})` };
          }

          // Must be visible above the fold inside the card container at rest
          const aboveFold = cr.top >= nr.top - 1 && cr.bottom <= nr.bottom + 1.5;
          if (!aboveFold) {
            return { ok: false, why: `cap below card fold (cap: ${cr.top.toFixed(1)}..${cr.bottom.toFixed(1)}, card: ${nr.top.toFixed(1)}..${nr.bottom.toFixed(1)})` };
          }

          if (step === 4) {
            const hasConf = text.includes("0.94");
            const hasObj = loc === "ar" ? text.includes("كوب") : text.toLowerCase().includes("mug");
            if (!hasConf || !hasObj) {
              return { ok: false, why: `s4 missing 0.94 or mug label (text: "${text.slice(0, 60)}")` };
            }
          }

          if (step === 5) {
            const expected = loc === "ar" ? "أمسك" : "grab";
            if (!text.toLowerCase().includes(expected.toLowerCase())) {
              return { ok: false, why: `s5 missing "${expected}" (text: "${text.slice(0, 60)}")` };
            }
          }

          return { ok: true, text: text.slice(0, 50), cr: { t: +cr.top.toFixed(1), b: +cr.bottom.toFixed(1) } };
        }, { loc, step });

        if (!m.ok) {
          redRows.push(`${key}: ${m.why}`);
          expect(key, false, `— ${m.why}`);
        } else {
          expect(key, true);
        }
      } catch (e) {
        redRows.push(`${key}: ERROR ${String(e).slice(0, 100)}`);
        expect(key, false, String(e).slice(0, 100));
      }
    }
    await ctx.close();
  }
}

const outDir = path.join(repo, "docs/evidence/D/agy/rb");
fs.mkdirSync(outDir, { recursive: true });
const targetFile = process.env.RB_VS_OUTFILE || (failures ? "item3-red.txt" : "item3-green.txt");
fs.writeFileSync(path.join(outDir, targetFile), [
  `# rb-vision-mpanel ${failures ? "red" : "green"} — ${new Date().toISOString()}`,
  `contract: MPanel non-empty text/children and visible inside viewport/card at rest — AR+EN x 390+360 x steps 1..5`,
  `ROW COUNT: ${rows} rows, ${failures} red`,
  `failures: ${failures}`,
  ...redRows,
  "",
].join("\n"));

console.log(`\nrb-vision-mpanel: ${failures === 0 ? "PASS" : `FAIL (${failures} rows red)`} — ${rows} rows — docs/evidence/D/agy/rb/${targetFile}`);
await server.stop();
await browser.close();
process.exitCode = failures ? 1 : 0;
