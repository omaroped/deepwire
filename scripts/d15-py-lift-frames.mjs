/* D15-py LIFT frames — py-types, py-oop, py-exceptions, ALL 5 steps,
   AR+EN, at 390 AND 360 (ORDERS 23:24 item 3: the three concepts were
   lifted in 051d4824 — the title-air hint-lane fixes — with no frames;
   this shoots the lifted compositions).
   Capture discipline (the py-variables ✓ lesson, ORDERS 23:24 item 2):
   the pause lands AFTER the step's own one-shots complete — the wait
   is min(6 s, max(3.6 s, 0.75·duration)) so the ≤3.55 s one-shot beat
   class finishes and the step cannot auto-advance — then the N/5
   counter is verified (drift = loud FAIL), the hint lane's worst gap
   to the FIRST code card is measured live (>= 4 px, the lifted
   defect class; a step with no first-view card prints a disclosed
   SKIP — the D15-line completeness class) and the frame + a 4×
   hint+card crop are written.
   Output docs/evidence/D/D15/<concept>/<concept>-s<step>-<lang>-<w>-title-air-after.png
   Run: bun scripts/d15-py-lift-frames.mjs
   Slice: DW_CONCEPT=py-types DW_STEPS="1,3" DW_LANG=ar DW_W=390
   ============================================================ */
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import { getContentRecord } from "../src/content/index.ts";

const OUT_ROOT = resolve("docs/evidence/D/D15");
const CONCEPTS = process.env.DW_CONCEPT ? process.env.DW_CONCEPT.split(",") : ["py-types", "py-oop", "py-exceptions"];
const STEPS = process.env.DW_STEPS ? process.env.DW_STEPS.split(",").map(Number) : [1, 2, 3, 4, 5];
const LANGS = process.env.DW_LANG ? process.env.DW_LANG.split(",") : ["ar", "en"];
const WS = process.env.DW_W ? process.env.DW_W.split(",").map(Number) : [390, 360];

const server = await ensureStandaloneServer();
if (!server.up) { console.error("✗ the standalone server did not come up"); process.exit(1); }
const browser = await launchChromium();
if (!browser) { console.error("✗ chromium unavailable"); await server.stop(); process.exit(1); }

let fail = 0, ok = 0;
const summary = {};

async function cropPng(srcAbs, outAbs, sx, sy, sw, sh, scale) {
  const cctx = await browser.newContext();
  const cpage = await cctx.newPage();
  try {
    const dataUrl = "data:image/png;base64," + readFileSync(srcAbs).toString("base64");
    const outB64 = await cpage.evaluate(async ({ dataUrl, sx, sy, sw, sh, scale }) => {
      const img = new Image();
      await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error("img load")); img.src = dataUrl; });
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(sw * scale)); c.height = Math.max(1, Math.round(sh * scale));
      const g = c.getContext("2d");
      g.imageSmoothingEnabled = false;
      g.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
      return c.toDataURL("image/png");
    }, { dataUrl, sx, sy, sw, sh, scale });
    writeFileSync(outAbs, Buffer.from(outB64.split(",")[1], "base64"));
  } finally { await cctx.close(); }
}
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

for (const concept of CONCEPTS) {
  const rec = getContentRecord(concept);
  if (!rec) { console.error(`✗ no content record for ${concept}`); process.exit(2); }
  const outDir = resolve(OUT_ROOT, concept);
  const cropsDir = resolve(outDir, "crops");
  mkdirSync(cropsDir, { recursive: true });
  for (const step of STEPS) {
    for (const lang of LANGS) {
      const dur = rec.steps[lang][step - 1].duration;
      const waitMs = Math.round(Math.min(6000, Math.max(3600, dur * 0.75 * 1000)));
      for (const w of WS) {
        const name = `${concept}-s${step}-${lang}-${w}-title-air-after.png`;
        const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 740 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
        const page = await ctx.newPage();
        try {
          await page.goto(`${server.base}/${lang}/python/${concept}?step=${step}`, { waitUntil: "load", timeout: 120000 });
          await page.waitForSelector("svg.dw-stage-svg", { timeout: 60000 });
          const accept = page.locator(".terms-accept");
          if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
          await page.waitForTimeout(waitMs); // the step's one-shots complete (<=3.55s beat class)
          await page.evaluate(() => {
            const toggle = document.querySelector('button[aria-label="إيقاف مؤقت"], button[aria-label="Pause"], button[aria-label*="pause" i]');
            if (toggle) toggle.click();
          });
          await page.waitForTimeout(250);
          const m = await page.evaluate(() => {
            const svgs = [...document.querySelectorAll("svg.dw-stage-svg")];
            const svg = svgs.find((s) => !s.classList.contains("amb-anim")) ?? svgs[0];
            if (!svg) return { why: "no guided svg" };
            const counter = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
            const stepNow = counter ? Number(counter.textContent.trim().split("/")[0]) : -1;
            /* the FIRST code card — the law's exact semantics: the first
               g[data-dw-code] carrying code text, whose card rect rides
               INSIDE it (the shared PyCodePanel) or is its immediately
               preceding sibling rect (the legacy MCode band) */
            let card = null;
            for (const g of svg.querySelectorAll('g[data-dw-code="true"]')) {
              if (!g.querySelector("text")) continue;
              const inner = g.querySelector("rect");
              if (inner) { card = inner; break; }
              const prev = g.previousElementSibling;
              if (prev && prev.tagName.toLowerCase() === "rect") { card = prev; break; }
            }
            if (!card) return { why: "SKIP no first-view code card (the D15-line completeness class, disclosed)", stepNow };
            const cr = card.getBoundingClientRect();
            /* flight-ghost exclusion — the law's rule (py-phone-title-
               card-air): framer SSR/live writes opacity per motion g;
               the scene ENTRANCE is the outermost opacity-bearing
               ancestor, any DEEPER ancestor at <= 0.01 marks a flight
               one-shot whose mid-keyframe position is off-stage (the
               exceptions' error-ball labels) — not a lane row */
            const isGhost = (t) => {
              let el = t, seen = 0;
              while (el && el !== svg) {
                const o = el.getAttribute?.("opacity") ?? el.style?.opacity;
                if (o !== undefined && o !== "" && Number(o) <= 0.01) seen++;
                el = el.parentElement;
              }
              return seen > 1;
            };
            const svgTop = svg.getBoundingClientRect().top;
            const texts = [...svg.querySelectorAll("text")]
              .map((t) => ({ t, r: t.getBoundingClientRect() }))
              .filter((x) => x.r.height > 2 && x.t.textContent.trim() !== "" && x.r.top < cr.top - 0.5 && !isGhost(x.t)
                /* a flight EXIT parked entirely above the canvas (op 1,
                   clipped — nothing the learner can see) is not a lane
                   row: the lane lives ON the stage */
                && x.r.bottom > svgTop + 0.5)
              .sort((a, b) => a.r.top - b.r.top);
            const lane = [];
            for (const x of texts) {
              if (!lane.length || x.r.top - lane[lane.length - 1].r.bottom <= 14) lane.push(x);
              else break;
            }
            const last = lane[lane.length - 1];
            if (!last) return { why: "empty hint lane", stepNow };
            return {
              stepNow,
              hint: last.t.textContent.trim().slice(0, 26),
              gap: cr.top - last.r.bottom,
              card: { x: cr.x, y: cr.y, w: cr.width, h: cr.height },
            };
          });
          if (m.why?.startsWith("SKIP")) {
            console.log("skip", name, m.why);
            summary[name] = { skip: true };
            ok++;
            await ctx.close();
            continue;
          }
          if (m.why) throw new Error(m.why);
          if (m.stepNow !== step) throw new Error(`counter ${m.stepNow} != step ${step} (drifted past the one-shot wait)`);
          if (m.gap < 3.99) throw new Error(`hint lane does not clear the card: gap ${m.gap.toFixed(1)}px`);
          summary[name] = { gap: Math.round(m.gap * 10) / 10, hint: m.hint };
          await page.screenshot({ path: resolve(outDir, name), timeout: 30000 });
          const cR = m.card;
          const sx = clamp(Math.round(cR.x - 10), 0, w), sy = clamp(Math.round(cR.y - 46), 0, 844);
          const sw = clamp(Math.round(cR.w + 20), 1, w - sx), sh = clamp(Math.round(cR.h + 56), 1, 844 - sy);
          await cropPng(resolve(outDir, name), resolve(cropsDir, name.replace(/\.png$/, "-4x.png")), sx, sy, sw, sh, 4);
          console.log("ok", name, `gap ${m.gap.toFixed(1)}px hint "${m.hint}"`);
          ok++;
        } catch (e) {
          fail++;
          console.log("FAIL", name, String(e).slice(0, 160));
        }
        await ctx.close();
      }
    }
  }
}
writeFileSync(resolve(OUT_ROOT, "census", "lift-frames-rects.json"), JSON.stringify(summary, null, 1));
await browser.close();
await server.stop();
console.log(fail === 0 ? `all lift shots ok (${ok})` : `${fail} shots FAILED (${ok} ok)`);
process.exit(fail === 0 ? 0 : 1);
