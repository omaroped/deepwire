/* D15-line round 11 — py-sets FRAMES (ORDERS 14:3x: "AR+EN 1440/390
   frames, each opened, literal VIEWED") on the GREEN tree (2d87d227):
   all 5 steps × AR+EN × 1440×900 + 390×844, entry (step start, stepT=0)
   + rest (paused, duration-mapped seek to stepT≈0.99, the N/5 counter
   verified) — the d15-py-390-reopen-shots protocol verbatim, py-sets
   output. The served page IS tip (the shared harness rebuilds when src/
   is newer than BUILD_ID).
   1440 framing law: the GUIDED stage svg (not the ambient loop svg)
   aligned below the sticky header (top ≥ 96) and fully inside the
   viewport, and the g[data-dw-vars] table fully in view (top ≥ 84) or
   the shot FAILS loudly; the vars-cell rect saved to crops/rects.json.
   390 framing law: the page's OWN fullscreen focus toggle («ملء
   الشاشة»/Fullscreen, aria-pressed asserted) — the unfocused stage card
   clips the 680 u composition at ~296 u; focused, the frame is fixed
   inset-0 with zero clipping: the guided svg + its FIRST g[data-dw-code]
   (the PyCodePanel) + the g[data-dw-vars] cell must sit fully inside
   the viewport (svg top ≥ 48, bottom ≤ vh−4; lane/cell ≥ 48) or the
   shot FAILS loudly. Rects saved to crops/rects-390.json — MERGE-
   PROTECTED (a slice run must never drop the other steps' rows, the
   e878f6b9 lesson); the crop pass emits code-4x + vars-4x PNGs.
   Output docs/evidence/D/D15-line/py-sets/after/ + crops/
   Run: bun scripts/d15-py-sets-frames.mjs
   Slice: DW_STEPS="1,3" DW_W=1440  |  DW_W=390
   ============================================================ */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import { getContentRecord } from "../src/content/index.ts";

const OUT = resolve(process.env.DW_OUT || "docs/evidence/D/D15-line/py-sets");
const CONCEPT = process.env.DW_CONCEPT || "py-sets";
const SHOTS = [
  { step: 1, w: 1440 }, { step: 2, w: 1440 }, { step: 3, w: 1440 }, { step: 4, w: 1440 }, { step: 5, w: 1440 },
  { step: 1, w: 390 }, { step: 2, w: 390 }, { step: 3, w: 390 }, { step: 4, w: 390 }, { step: 5, w: 390 },
  /* ORDERS 15:58 watcher — the acceptance column: AR+EN × 360 × s1..s5
     (360×740, the narrower phone; the same focus-mode protocol) */
  { step: 1, w: 360 }, { step: 2, w: 360 }, { step: 3, w: 360 }, { step: 4, w: 360 }, { step: 5, w: 360 },
];
const WS = process.env.DW_STEPS ? process.env.DW_STEPS.split(",").map(Number) : null;
const WW = process.env.DW_W ? Number(process.env.DW_W) : null;
/* which steps carry a §8 variables table (1-based). Steps outside this
   list have NO variable state (the census n/a rule) — the shooter then
   REQUIRES the vars cell to be ABSENT (a table on such a step would be
   the census's "no variable state but a table renders" red). */
const VAR_STEPS = (process.env.DW_VAR_STEPS || "1,2,3,4,5").split(",").map(Number);
const SHOTS_ = SHOTS.filter((s) => (!WS || WS.includes(s.step)) && (!WW || s.w === WW));

const server = await ensureStandaloneServer();
if (!server.up) { console.error("✗ the standalone server did not come up"); process.exit(1); }
const BASE = server.base;
console.log("server", BASE);
const browser = await launchChromium();
if (!browser) { console.error("✗ chromium unavailable"); await server.stop(); process.exit(1); }

const afterDir = resolve(OUT, "after");
const cropsDir = resolve(OUT, "crops");
mkdirSync(afterDir, { recursive: true });
mkdirSync(cropsDir, { recursive: true });

const rects = {}; /* 1440: name → the vars cell's viewport rect */
const rects390 = {}; /* 390: name → { svg, code, vars } viewport rects */
const pngs390 = []; /* [name] to crop after the shoot */
let fail = 0;

/* the GUIDED stage svg picker — the ambient loop svg ALSO matches
   .dw-stage-svg but carries amb-anim; the guided composition never does */
const PICK_SVG = `(() => {
  const svgs = [...document.querySelectorAll("svg.dw-stage-svg")];
  if (!svgs.length) return null;
  return svgs.find((s) => !s.classList.contains("amb-anim"))
    ?? svgs.find((s) => s.querySelector('g[data-dw-vars="true"]'))
    ?? svgs.reduce((a, b) => (b.getBoundingClientRect().height > a.getBoundingClientRect().height ? b : a), svgs[0]);
})()`;

for (const { step, w } of SHOTS_) {
  const rec = getContentRecord(CONCEPT);
  if (!rec) { console.error(`✗ no content record for ${CONCEPT}`); process.exit(2); }
  const DUR = { ar: rec.steps.ar.map((s) => s.duration), en: rec.steps.en.map((s) => s.duration) };
  const desktop = w >= 1024;
  for (const lang of ["ar", "en"]) {
    for (const variant of ["entry", "rest"]) {
      const name = `${CONCEPT}-s${step}-${lang}-${w}-${variant}-after.png`;
      const ctx = await browser.newContext({
        viewport: desktop ? { width: 1440, height: 900 } : { width: w, height: w === 360 ? 740 : 844 },
        deviceScaleFactor: 1, isMobile: !desktop, hasTouch: !desktop,
      });
      const page = await ctx.newPage();
      try {
        await page.goto(`${BASE}/${lang}/python/${CONCEPT}?step=${step}`, { waitUntil: "load", timeout: 120000 });
        await page.waitForSelector("svg.dw-stage-svg", { timeout: 60000 });
        const accept = page.locator(".terms-accept");
        if (await accept.isVisible().catch(() => false)) {
          await accept.click();
          await page.waitForTimeout(300);
        }
        await page.waitForTimeout(2500); // fonts + framer entrance settle

        /* pause FIRST — «إيقاف مؤقت»/Pause means currently playing */
        await page.evaluate(() => {
          const toggle = document.querySelector('button[aria-label="إيقاف مؤقت"], button[aria-label="Pause"], button[aria-label*="pause" i]');
          if (toggle) toggle.click();
        });
        await page.waitForTimeout(250);

        if (variant === "rest") {
          /* duration-mapped seek deep into THIS step (equal segments vs
             duration space — the d15-line-shots proven mapping) */
          const durs = DUR[lang];
          const total = durs.reduce((a, b) => a + b, 0);
          const prefix = durs.slice(0, step - 1).reduce((a, b) => a + b, 0);
          const fTarget = (prefix + 0.99 * durs[step - 1]) / total;
          const fi = fTarget * 5;
          const i = Math.min(Math.floor(fi), 4);
          const local = Math.min(0.995, Math.max(0.005, fi - i));
          const segLabel = (n) => (lang === "ar" ? `الخطوة ${n} من 5` : `Step ${n} of 5`);
          const btn = page.locator(`button[aria-label="${segLabel(i + 1)}"]`).first();
          const box = await btn.boundingBox();
          if (!box) throw new Error("no segment box");
          const dir = await page.evaluate(() => document.documentElement.dir);
          const raw = dir === "rtl" ? 1 - local : local;
          await btn.click({ position: { x: Math.max(2, Math.round(box.width * raw)), y: Math.round(box.height / 2) }, timeout: 5000 });
          await page.waitForTimeout(150);
          const counter = await page.evaluate(() => {
            const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
            return el ? Number(el.textContent.trim().split("/")[0]) : -1;
          });
          if (counter !== step) {
            const f2 = (prefix + 0.965 * durs[step - 1]) / total;
            const fi2 = f2 * 5;
            const i2 = Math.min(Math.floor(fi2), 4);
            const local2 = Math.min(0.995, Math.max(0.005, fi2 - i2));
            const btn2 = page.locator(`button[aria-label="${segLabel(i2 + 1)}"]`).first();
            const box2 = (await btn2.boundingBox()) || box;
            const raw2 = dir === "rtl" ? 1 - local2 : local2;
            await btn2.click({ position: { x: Math.max(2, Math.round(box2.width * raw2)), y: Math.round(box2.height / 2) }, timeout: 5000 });
            await page.waitForTimeout(300);
            const c2 = await page.evaluate(() => {
              const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
              return el ? Number(el.textContent.trim().split("/")[0]) : -1;
            });
            if (c2 !== step) throw new Error(`counter ${c2} != step ${step} after retry`);
          }
          /* the seek re-runs the inline one-shots — wait them out (≤ 4.5 s
              measured; s2's dis flip lands at 3.6 s) */
          await page.waitForTimeout(5000);
        } else {
          const counter = await page.evaluate(() => {
            const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
            return el ? Number(el.textContent.trim().split("/")[0]) : -1;
          });
          if (counter !== step) throw new Error(`entry counter ${counter} != step ${step} (drifted)`);
        }

        /* 390 ONLY — the page's fullscreen focus mode (the phone
           affordance): the unfocused stage card clips the 680 u
           composition at ~296 u. NO scene remount — setFocused only
           re-classes the frame, one-shots keep running. */
        if (!desktop) {
          const f = await page.evaluate(() => {
            const btn = [...document.querySelectorAll("button")].find((b) => {
              const l = b.getAttribute("aria-label") || "";
              return l === "ملء الشاشة" || l === "Fullscreen";
            });
            if (!btn) return { ok: false, why: "no focus toggle" };
            if (btn.getAttribute("aria-pressed") !== "true") btn.click();
            return { ok: true };
          });
          if (!f.ok) throw new Error(f.why);
          await page.waitForTimeout(800);
          const pressed = await page.evaluate(() => {
            const btn = [...document.querySelectorAll("button")].find((b) => {
              const l = b.getAttribute("aria-label") || "";
              return l.startsWith("ملء الشاشة") || l.startsWith("Fullscreen") || l.includes("الشاشة") || /fullscreen/i.test(l);
            });
            return btn?.getAttribute("aria-pressed");
          });
          if (pressed !== "true") throw new Error(`focus toggle not pressed (aria-pressed=${pressed})`);
        }

        /* FRAME THE STAGE IN VIEW: 390 focused = fixed inset-0, only
           containment to assert; desktop = scroll the lesson scroller
           so the svg sits below the sticky header, fully inside. */
        const framed = await page.evaluate((pickSrc) => {
          const svg = eval(pickSrc);
          if (!svg) return { ok: false, why: "no stage svg" };
          const focused = document.documentElement.dataset.focus === "1";
          if (focused) {
            const r0 = svg.getBoundingClientRect();
            return { ok: r0.top >= 48 && r0.bottom <= window.innerHeight - 4, top: Math.round(r0.top), bottom: Math.round(r0.bottom), vh: window.innerHeight };
          }
          const c = svg.closest("section, div") ?? svg;
          const scroller = svg.closest(".concept-overlay-dialog");
          c.scrollIntoView({ block: "start", behavior: "instant" });
          const vh = window.innerHeight;
          for (let i = 0; i < 6; i++) {
            const r = svg.getBoundingClientRect();
            if (r.top < 96) {
              const need = 96 - r.top;
              if (scroller) scroller.scrollTop = Math.max(0, scroller.scrollTop - need);
              window.scrollBy(0, -need);
            } else if (r.bottom > vh - 8) {
              const need = r.bottom - (vh - 8);
              if (scroller) scroller.scrollTop += need;
              window.scrollBy(0, need);
            } else break;
          }
          const r = svg.getBoundingClientRect();
          return { ok: r.top >= 94 && r.bottom <= vh, top: Math.round(r.top), bottom: Math.round(r.bottom), vh };
        }, PICK_SVG);
        if (!framed.ok) throw new Error(`stage not framed in view: ${JSON.stringify(framed)}`);
        await page.waitForTimeout(400);

        /* the rects: the guided svg, its first code lane, the vars cell */
        const lane = await page.evaluate((pickSrc) => {
          const svg = eval(pickSrc);
          if (!svg) return null;
          const rr = (g) => {
            if (!g) return null;
            const r = g.getBoundingClientRect();
            return { x: r.x, y: r.y, w: r.width, h: r.height, top: Math.round(r.top), bottom: Math.round(r.bottom) };
          };
          const gs = [...svg.querySelectorAll('g[data-dw-code="true"]')];
          return {
            svg: rr(svg),
            code: rr(gs[0]),
            vars: rr(svg.querySelector('g[data-dw-vars="true"]')),
            vh: window.innerHeight,
          };
        }, PICK_SVG);
        if (!lane || !lane.svg?.w) throw new Error("no guided stage svg");
        if (!desktop) {
          if (lane.svg.y < 48 || lane.svg.y + lane.svg.h > lane.vh - 4)
            throw new Error(`stage svg not fully in view at 390: ${JSON.stringify(lane.svg)} vh=${lane.vh}`);
          if (!lane.code || !lane.code.w) throw new Error("no code lane (g[data-dw-code]) at 390 — FINISH-LINE 20");
          if (lane.code.y < 48 || lane.code.y + lane.code.h > lane.vh - 4)
            throw new Error(`code lane not fully in view at 390: ${JSON.stringify(lane.code)}`);
          if (VAR_STEPS.includes(step)) {
            if (!lane.vars || !lane.vars.w) throw new Error("no vars cell (g[data-dw-vars]) at 390 — FINISH-LINE 20");
            if (lane.vars.y < 48 || lane.vars.y + lane.vars.h > lane.vh - 4)
              throw new Error(`vars cell not fully in view at 390: ${JSON.stringify(lane.vars)}`);
          } else if (lane.vars && lane.vars.w) {
            throw new Error(`step ${step} has no variable state but a vars cell renders at 390 (the census n/a rule)`);
          }
          rects390[name] = { svg: lane.svg, code: lane.code, vars: lane.vars, vw: w, vh: w === 360 ? 740 : 844 };
          pngs390.push(name);
        } else {
          if (VAR_STEPS.includes(step)) {
            if (!lane.vars || !lane.vars.w) throw new Error("no vars cell rendered on the desktop stage");
            if (lane.vars.top < 84 || lane.vars.bottom > 900)
              throw new Error(`vars cell not fully in view at 1440: ${JSON.stringify(lane.vars)}`);
          } else if (lane.vars && lane.vars.w) {
            throw new Error(`step ${step} has no variable state but a vars cell renders at 1440 (the census n/a rule)`);
          }
          rects[name] = { x: lane.vars?.x, y: lane.vars?.y, w: lane.vars?.w, h: lane.vars?.h };
        }

        await page.screenshot({ path: resolve(afterDir, name), timeout: 30000 });
        console.log("ok", name, lane.vars?.w ? `vars@${Math.round(lane.vars.x)},${Math.round(lane.vars.y)} ${Math.round(lane.vars.w)}x${Math.round(lane.vars.h)}` : "(no vars cell — the step's n/a state)");
      } catch (e) {
        fail++;
        console.log("FAIL", name, String(e).slice(0, 200));
      }
      await ctx.close();
    }
  }
}

/* ---- post pass: merge-protect the rects files, then emit the pixel
   crops (canvas drawImage at natural pixels, code+vars at 4×). ---- */
const rectsPath = resolve(cropsDir, "rects.json");
const rectsMerged = existsSync(rectsPath) ? JSON.parse(readFileSync(rectsPath, "utf8")) : {};
for (const [k, v] of Object.entries(rects)) rectsMerged[k] = v; /* never drop accepted rows */
writeFileSync(rectsPath, JSON.stringify(rectsMerged, null, 1));
const rects390Path = resolve(cropsDir, "rects-390.json");
const rects390Merged = existsSync(rects390Path) ? JSON.parse(readFileSync(rects390Path, "utf8")) : {};
for (const [k, v] of Object.entries(rects390)) rects390Merged[k] = v; /* never drop accepted rows */
writeFileSync(rects390Path, JSON.stringify(rects390Merged, null, 1));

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
let crops = 0;
for (const name of pngs390) {
  const R = rects390[name];
  if (!R?.svg) continue;
  const src = resolve(afterDir, name);
  const stem = name.replace(/\.png$/, "");
  const imgW = R.vw ?? 390, imgH = R.vh ?? 844;
  const pad = 10;
  if (R.code) {
    const sx = clamp(Math.round(R.code.x - pad), 0, imgW), sy = clamp(Math.round(R.code.y - pad), 0, imgH);
    const sw = clamp(Math.round(R.code.w + pad * 2), 1, imgW - sx), sh = clamp(Math.round(R.code.h + pad * 2), 1, imgH - sy);
    await cropPng(src, resolve(cropsDir, `${stem}-code-4x.png`), sx, sy, sw, sh, 4); crops++;
  }
  if (R.vars) {
    const sx = clamp(Math.round(R.vars.x - pad), 0, imgW), sy = clamp(Math.round(R.vars.y - pad), 0, imgH);
    const sw = clamp(Math.round(R.vars.w + pad * 2), 1, imgW - sx), sh = clamp(Math.round(R.vars.h + pad * 2), 1, imgH - sy);
    await cropPng(src, resolve(cropsDir, `${stem}-vars-4x.png`), sx, sy, sw, sh, 4); crops++;
  }
}
console.log(`crops: ${crops} written`);

await browser.close();
await server.stop();
console.log(fail === 0 ? "all shots ok" : `${fail} shots FAILED`);
process.exit(fail === 0 ? 0 : 1);
