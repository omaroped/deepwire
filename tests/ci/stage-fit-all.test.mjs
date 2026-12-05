/*
 * STAGE-FIT-ALL — FINISH-LINE §5 "The animation, the text and the controls
 * fit on one phone screen without zooming. Where they don't, the layout is
 * redesigned for the phone and not just shrunk."
 *
 * The phone stage is a bounded frame (.dw-stage-frame: 240 px @390x844,
 * 184 px @360x740). A scene drawn on a canvas taller than the frame scrolls
 * INSIDE the frame, so the learner never sees its lower part while the text
 * and the controls stay on screen; d18-fit (the page-level fit law) cannot
 * see that. py-stage-overflow judges five Python targets; this law is the
 * same FIT + LEAF probe over EVERY concept of the three courses, every step,
 * AR + EN, 390x844 + 360x740.
 *
 *   Run: bun tests/ci/stage-fit-all.test.mjs   (browser law; env-skip without chromium)
 *   Env: FIT_COURSES=python  FIT_ONLY=py-oop,py-sets  FIT_VW=390  (driver knobs only)
 *        FIT_SHOTS=dir   save each red state's frame
 *
 * Rows per state (each is red):
 *   · FIT   the rendered svg ends inside the frame (bottom <= frame bottom + 1)
 *           and the frame does not scroll (scrollHeight <= clientHeight + 1);
 *   · LEAF  no drawn element (any opacity) ends below the frame bottom;
 *   · STAGE the page shows no stage svg (a phone-visible concept must draw).
 * phoneHidden concepts show a phone note instead of a scene and are skipped
 * with the reason printed (d18-phone owns their floor).
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { ok } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";
import { getContentRecord } from "../../src/content/index.ts";

const list = (v) => (v || "").split(",").map((s) => s.trim()).filter(Boolean);
const COURSES = list(process.env.FIT_COURSES).length ? list(process.env.FIT_COURSES) : ["networking", "robotics", "python"];
const ONLY = list(process.env.FIT_ONLY);
const VW = parseInt(process.env.FIT_VW || "0", 10);
const VIEWPORTS = [[390, 844], [360, 740]].filter(([w]) => !VW || w === VW);
const SETTLE_MS = 2400;
const shots = process.env.FIT_SHOTS || "";
if (shots) mkdirSync(shots, { recursive: true });

const concepts = GENERATED_CONCEPTS.filter((c) => COURSES.includes(c.course) && (!ONLY.length || ONLY.includes(c.id)));
const stepsOf = (id) => Array.from({ length: getContentRecord(id).steps.ar.length }, (_, i) => i + 1);

const measure = () => {
  const f = document.querySelector(".dw-stage-frame");
  const svg = f && f.querySelector("svg");
  if (!svg) return { missing: true };
  const fr = f.getBoundingClientRect();
  const sr = svg.getBoundingClientRect();
  const bad = [];
  for (const el of svg.querySelectorAll("text,rect,circle,path,line,ellipse,polygon,polyline")) {
    if (el.closest("defs,clipPath,mask,pattern,symbol")) continue;
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    if (r.bottom > fr.bottom + 1) {
      const t = el.tagName === "text" ? ` «${(el.textContent || "").trim().slice(0, 20)}»` : "";
      bad.push(`${el.tagName}${t} ${Math.round(r.bottom - fr.bottom)}px below`);
    }
  }
  return { fitBottom: sr.bottom - fr.bottom, scroll: f.scrollHeight - f.clientHeight, bad: [...new Set(bad)].slice(0, 4), badN: bad.length };
};

const rows = [];
let browser = null;
let skipped = false;
let judged = 0;
let hiddenSkips = 0;
const server = await ensureStandaloneServer();
try {
  browser = await launchChromium();
  if (!browser) { skipped = true; console.log("stage-fit-all: env-skipped, chromium unavailable"); }
  ok("the standalone server is up", server.up || skipped);
  if (!server.up) skipped = true;
  if (!skipped) {
    for (const [w, h] of VIEWPORTS) {
      for (const lang of ["ar", "en"]) {
        const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
        const page = await ctx.newPage();
        for (const c of concepts) {
          if (c.phoneHidden) { hiddenSkips++; continue; }
          for (const s of stepsOf(c.id)) {
            const R = (check, detail) => rows.push(`${c.id} s${s} ${lang}@${w} ${check}: ${detail}`);
            try {
              await page.goto(`${server.base}/${lang}/${c.course}/${c.id}?step=${s}`, { waitUntil: "domcontentloaded", timeout: 60_000 });
            } catch (e) {
              R("load", String(e).split("\n")[0].slice(0, 80));
              continue;
            }
            const found = await page.waitForSelector(".dw-stage-frame svg", { timeout: 30_000 }).then(() => true, () => false);
            if (!found) { R("STAGE", "no stage svg"); continue; }
            await page.waitForTimeout(SETTLE_MS);
            const m = await page.evaluate(measure);
            judged++;
            if (m.missing) { R("STAGE", "no stage svg"); continue; }
            const before = rows.length;
            if (m.fitBottom > 1) R("FIT", `svg ends ${Math.round(m.fitBottom)}px below the frame`);
            if (m.scroll > 1) R("FIT", `frame scrolls ${m.scroll}px`);
            if (m.badN) R("LEAF", `${m.badN} drawn below: ${m.bad.join(", ")}`);
            if (shots && rows.length > before) {
              const fr = await page.$(".dw-stage-frame");
              if (fr) await fr.screenshot({ path: join(shots, `${c.id}-s${s}-${lang}-${w}.png`) });
            }
          }
        }
        await ctx.close();
        console.log(`  · ${lang}@${w}: done`);
      }
    }
  }
} finally {
  if (browser) await browser.close();
  await server.stop();
}
const expected = concepts.filter((c) => !c.phoneHidden).reduce((n, c) => n + stepsOf(c.id).length, 0) * VIEWPORTS.length * 2;
for (const r of rows.slice(0, 120)) console.log(`   x ${r}`);
console.log(`stage-fit-all: ${rows.length} red row(s); ${judged} of ${expected} states judged; ${hiddenSkips / (VIEWPORTS.length * 2) || 0} phoneHidden concept(s) skipped`);
if (!skipped) ok(`every state was judged (${judged}/${expected})`, judged === expected);
ok(`every phone stage drawing fits its frame (390+360, AR+EN)${skipped ? " (env-skip)" : ""}`, rows.length === 0);
process.exit(skipped || (rows.length === 0 && judged === expected) ? 0 : 1);
