/* D15-py REOPEN frames — py-lists s4 (the [1:3] shelf) + py-tuples s5
   (the distances dict cell) at the phone surface 390×844 (ORDERS 09:58,
   ACCEPTED), py-dicts s1+s4 at the DESKTOP surface 1440×900 (ORDERS
   18:00 re-shoot, ACCEPTED 19:40), and py-dicts ALL 5 STEPS at the
   phone surface 390×844 (ORDERS 19:40 "still owed: 390 phone frames …
   on every step where the vars cell is visible" — at 390 the dicts
   composition NOW carries the dict state in the SHARED PyCodePanel
   code lane g[data-dw-code] + drawer cells + the §8 PyVarsTable on
   EVERY step (the 20:58 phone vars build; the law:
   tests/ci/py-dicts-phone-vars.test.mjs, born RED 20/20 → GREEN), AR+EN, on the
   FIXED tree (standalone build via the shared harness — rebuilds when
   src/ is newer than BUILD_ID, so the served page IS tip).
   ?step=N is 1-based (concept-player parseStepParam). entry pins the
   step start (stepT=0); rest pauses then seeks to stepT≈0.99 through
   the DURATION-mapped segmented click (the bar draws EQUAL segments
   while seekFraction works in DURATION space — d15-line-shots' proven
   mapping), with the N/5 counter verified after the click.
   1440 framing law (this re-shoot): after the seek the stage svg is
   aligned BELOW the sticky header (top ≥ 96 px) and fully inside the
   viewport, and — desktop only — a g[data-dw-vars] table must be fully
   in view (r.top ≥ 84) or the shot FAILS loudly; the vars-cell rect is
   saved to crops/rects.json for the 4× pixel crops.
   390 framing law (19:40): the shot rides the page's OWN phone
   affordance — the TerminalFrame fullscreen focus toggle (Omar P0:
   «ملء الشاشة»/Fullscreen, aria-pressed asserted) — because the
   unfocused stage card is a fixed ~338 px overflow-hidden window that
   clips the 680 u mobile composition below svg y≈296 (the drawer
   stack, print rows and note card are unreachable there — the same
   occlusion class the 18:00 rejection named). Focused, the frame is
   fixed inset-0 letterboxed with 100% containment and zero clipping:
   the GUIDED svg (amb-anim excluded) + its FIRST g[data-dw-code] dict
   lane must sit fully inside the viewport (top ≥ 48 = under the
   focused titlebar, bottom ≤ vh−4) or the shot FAILS loudly;
   svg/lane/card rects saved to crops/rects-390.json and the crop pass
   emits code-4x + body-2x + card-2x PNGs beside them.
   Output docs/evidence/D/D15/<concept>/<concept>-s<step>-<lang>-<w>-<variant>-after.png
   Run: bun scripts/d15-py-390-reopen-shots.mjs
   Slice: DW_CONCEPT=py-dicts DW_STEPS="1,4" DW_W=1440 | DW_W=390
   ============================================================ */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import { getContentRecord } from "../src/content/index.ts";

const OUT_ROOT = resolve("docs/evidence/D/D15");
const SHOTS = [
  { concept: "py-lists", step: 4, w: 390 },
  { concept: "py-tuples", step: 5, w: 390 },
  { concept: "py-dicts", step: 1, w: 1440 },
  { concept: "py-dicts", step: 4, w: 1440 },
  /* ORDERS 19:40 — the owed py-dicts phone frames: every step 1..5 */
  { concept: "py-dicts", step: 1, w: 390 },
  { concept: "py-dicts", step: 2, w: 390 },
  { concept: "py-dicts", step: 3, w: 390 },
  { concept: "py-dicts", step: 4, w: 390 },
  { concept: "py-dicts", step: 5, w: 390 },
];
/* DW_CONCEPT=py-dicts DW_STEPS="1,4" DW_W=1440 — shoot a slice without
   re-shooting the settled surfaces */
const WC = process.env.DW_CONCEPT;
const WS = process.env.DW_STEPS ? process.env.DW_STEPS.split(",").map(Number) : null;
const WW = process.env.DW_W ? Number(process.env.DW_W) : null;
const SHOTS_ = SHOTS.filter((s) => (!WC || s.concept === WC) && (!WS || WS.includes(s.step)) && (!WW || s.w === WW));

const server = await ensureStandaloneServer();
if (!server.up) { console.error("✗ the standalone server did not come up"); process.exit(1); }
const BASE = server.base;
console.log("server", BASE);
const browser = await launchChromium();
if (!browser) { console.error("✗ chromium unavailable"); await server.stop(); process.exit(1); }

const rects = {}; /* frame name → the first vars cell's viewport rect (crops input) */
const rects390 = {}; /* frame name → { svg, code, card } viewport rects (390 crop pass input) */
const pngs390 = []; /* [outDir, name] pairs to crop after the shoot */
let fail = 0;

/* the GUIDED stage svg picker — the ambient loop svg ALSO matches
   .dw-stage-svg but carries amb-anim and sits at the doc top; the
   guided composition never does. Fallbacks: the vars-table carrier,
   then the tallest. */
const PICK_SVG = `(() => {
  const svgs = [...document.querySelectorAll("svg.dw-stage-svg")];
  if (!svgs.length) return null;
  return svgs.find((s) => !s.classList.contains("amb-anim"))
    ?? svgs.find((s) => s.querySelector('g[data-dw-vars="true"]'))
    ?? svgs.reduce((a, b) => (b.getBoundingClientRect().height > a.getBoundingClientRect().height ? b : a), svgs[0]);
})()`;
for (const { concept, step, w } of SHOTS_) {
  const rec = getContentRecord(concept);
  if (!rec) { console.error(`✗ no content record for ${concept}`); process.exit(2); }
  const DUR = { ar: rec.steps.ar.map((s) => s.duration), en: rec.steps.en.map((s) => s.duration) };
  const desktop = w >= 1024;
  const outDir = resolve(OUT_ROOT, concept);
  const cropsDir = resolve(outDir, "crops");
  mkdirSync(outDir, { recursive: true });
  mkdirSync(cropsDir, { recursive: true });
  for (const lang of ["ar", "en"]) {
    for (const variant of ["entry", "rest"]) {
      const name = `${concept}-s${step}-${lang}-${w}-${variant}-after.png`;
      const ctx = await browser.newContext({
        viewport: desktop ? { width: 1440, height: 900 } : { width: 390, height: 844 },
        deviceScaleFactor: 1, isMobile: !desktop, hasTouch: !desktop,
      });
      const page = await ctx.newPage();
      try {
        await page.goto(`${BASE}/${lang}/python/${concept}?step=${step}`, { waitUntil: "load", timeout: 120000 });
        await page.waitForSelector("svg.dw-stage-svg", { timeout: 60000 });
        const accept = page.locator(".terms-accept");
        if (await accept.isVisible().catch(() => false)) {
          await accept.click();
          await page.waitForTimeout(300);
        }
        await page.waitForTimeout(2500); // fonts + framer entrance settle

        /* pause FIRST — the pinned player may auto-play; the toggle's
           aria-label says what clicking DOES: «إيقاف مؤقت»/pause means
           currently playing → click it. */
        await page.evaluate(() => {
          const toggle = document.querySelector('button[aria-label="إيقاف مؤقت"], button[aria-label="Pause"], button[aria-label*="pause" i]');
          if (toggle) toggle.click();
        });
        await page.waitForTimeout(250);

        if (variant === "rest") {
          /* duration-mapped seek deep into THIS step: fraction =
             (prefix + 0.99·dur) / total → ×5 equal segments → click the
             right segment at the right local x (RTL mirrors raw). */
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
          /* verify the N/5 counter — the click MUST have landed in step */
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
          /* the seek's re-render re-runs the inline animate one-shots —
             wait them out (d15-line-shots measured ≤ 4.5 s) */
          await page.waitForTimeout(5000);
        } else {
          /* entry: the counter must still read this step */
          const counter = await page.evaluate(() => {
            const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
            return el ? Number(el.textContent.trim().split("/")[0]) : -1;
          });
          if (counter !== step) throw new Error(`entry counter ${counter} != step ${step} (drifted)`);
        }

        /* 390 ONLY — enter the page's fullscreen focus mode (the phone
           affordance): the unfocused stage card clips the 680 u
           composition at ~296 u, so the drawers/prints/card are
           unreachable without it. The toggle is aria-labelled; we
           assert aria-pressed flips. NO scene remount — setFocused
           only re-classes the frame, one-shots keep running. */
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

        /* FRAME THE STAGE IN VIEW (the 18:00 rejection class): pick the
           GUIDED stage svg — the one that carries the vars table (the
           ambient loop svg also matches .dw-stage-svg and sits at the
           document top) — then align it below the sticky header
           (top ≥ 96) and fully inside the viewport — measured,
           iterated, asserted. At 390 the focused frame is fixed
           inset-0 — nothing to scroll, only containment to assert. */
        const framed = await page.evaluate((pickSrc) => {
          const svg = eval(pickSrc);
          if (!svg) return { ok: false, why: "no stage svg" };
          const focused = document.documentElement.dataset.focus === "1";
          if (focused) {
            const r0 = svg.getBoundingClientRect();
            return { ok: r0.top >= 48 && r0.bottom <= window.innerHeight - 4, top: Math.round(r0.top), bottom: Math.round(r0.bottom), vh: window.innerHeight };
          }
          const c = svg.closest("section, div") ?? svg;
          /* the lesson scrolls INSIDE the fixed concept-overlay-dialog
             (window.scrollY never moves) — drive that scroller, not
             just the window */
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

        /* the vars cell MUST be in view on the desktop surface — the
           18:00 rejection was exactly this cell scrolled under the
           header; if it is not fully visible the shot FAILS. */
        const cell = await page.evaluate((pickSrc) => {
          const svg = eval(pickSrc);
          const g = svg?.querySelector('g[data-dw-vars="true"]');
          if (!g) return null;
          const r = g.getBoundingClientRect();
          return { x: r.x, y: r.y, w: r.width, h: r.height, top: Math.round(r.top), bottom: Math.round(r.bottom) };
        }, PICK_SVG);
        if (desktop) {
          if (!cell || !cell.w) throw new Error("no vars cell rendered on the desktop stage");
          if (cell.top < 84 || cell.bottom > 900) throw new Error(`vars cell not fully in view: ${JSON.stringify(cell)}`);
        }
        if (cell && cell.w) rects[name] = { x: cell.x, y: cell.y, w: cell.w, h: cell.h };

        /* 390 (19:40): the dict CODE lane (first g[data-dw-code]) and
           the MCard readout band must sit fully in view — the phone
           analog of the 18:00 vars-cell assert. 20:58: the VARS CELL
           itself must also be fully in view in the focused frame (the
           law's first-view assert covers the unfocused window; the
           frame proves the cell's pixels). Rects recorded for crops. */
        if (!desktop) {
          const lane = await page.evaluate((pickSrc) => {
            const svg = eval(pickSrc);
            if (!svg) return null;
            const sr = svg.getBoundingClientRect();
            const gs = [...svg.querySelectorAll('g[data-dw-code="true"]')];
            const vg = svg.querySelector('g[data-dw-vars="true"]');
            const rr = (g) => {
              if (!g) return null;
              const r = g.getBoundingClientRect();
              return { x: r.x, y: r.y, w: r.width, h: r.height };
            };
            return {
              svg: { x: sr.x, y: sr.y, w: sr.width, h: sr.height },
              code: rr(gs[0]),
              vars: rr(vg),
              card: rr(gs.length > 1 ? gs[gs.length - 1] : null),
              vh: window.innerHeight,
            };
          }, PICK_SVG);
          if (!lane || !lane.svg.w) throw new Error("no guided stage svg at 390");
          if (lane.svg.y < 48 || lane.svg.y + lane.svg.h > lane.vh - 4)
            throw new Error(`stage svg not fully in view at 390: ${JSON.stringify(lane.svg)} vh=${lane.vh}`);
          if (!lane.code || !lane.code.w) throw new Error("no dict code lane (g[data-dw-code]) at 390");
          if (lane.code.y < 94 || lane.code.y + lane.code.h > lane.vh - 4)
            throw new Error(`dict code lane not fully in view at 390: ${JSON.stringify(lane.code)} vh=${lane.vh}`);
          if (!lane.vars || !lane.vars.w) throw new Error("no vars cell (g[data-dw-vars]) at 390 — FINISH-LINE 20");
          if (lane.vars.y < 48 || lane.vars.y + lane.vars.h > lane.vh - 4)
            throw new Error(`vars cell not fully in view at 390: ${JSON.stringify(lane.vars)} vh=${lane.vh}`);
          rects390[name] = { svg: lane.svg, code: lane.code, vars: lane.vars, card: lane.card };
          pngs390.push([outDir, name]);
        }

        await page.screenshot({ path: resolve(outDir, name), timeout: 30000 });
        console.log("ok", name, cell ? `vars@${Math.round(cell.x)},${Math.round(cell.y)} ${Math.round(cell.w)}x${Math.round(cell.h)}` : "");
      } catch (e) {
        fail++;
        console.log("FAIL", name, String(e).slice(0, 160));
      }
      await ctx.close();
    }
  }
}
/* ---- post pass: merge-protect the accepted rects.json, save the 390
   rects, then emit the pixel crops (canvas drawImage, source in natural
   pixels, destination scaled). ---- */
const rectsPath = resolve(OUT_ROOT, "py-dicts", "crops", "rects.json");
const rectsMerged = existsSync(rectsPath) ? JSON.parse(readFileSync(rectsPath, "utf8")) : {};
for (const [k, v] of Object.entries(rects)) rectsMerged[k] = v; /* never drop accepted rows */
writeFileSync(rectsPath, JSON.stringify(rectsMerged, null, 1));
/* rects-390.json is merge-protected the SAME way: a slice run
   (DW_CONCEPT/DW_STEPS/DW_W) collects only its own rows in rects390
   and must not wipe the other steps' rects (the e878f6b9 s4-slice
   overwrite lesson — ORDERS 00:58/01:18). */
const rects390Path = resolve(OUT_ROOT, "py-dicts", "crops", "rects-390.json");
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
for (const [outDir, name] of pngs390) {
  const R = rects390[name];
  if (!R || !R.svg) continue;
  const src = resolve(outDir, name);
  const stem = name.replace(/\.png$/, "");
  /* natural pixel geometry (deviceScaleFactor 1 → page px == image px) */
  const imgW = 390, imgH = 844;
  const pad = 10;
  if (R.code) {
    const sx = clamp(Math.round(R.code.x - pad), 0, imgW), sy = clamp(Math.round(R.code.y - pad), 0, imgH);
    const sw = clamp(Math.round(R.code.w + pad * 2), 1, imgW - sx), sh = clamp(Math.round(R.code.h + pad * 2), 1, imgH - sy);
    await cropPng(src, resolve(outDir, "crops", `${stem}-code-4x.png`), sx, sy, sw, sh, 4); crops++;
  }
  if (R.vars) {
    /* the §8 vars cell at 4× — the 20:58 evidence crop */
    const sx = clamp(Math.round(R.vars.x - pad), 0, imgW), sy = clamp(Math.round(R.vars.y - pad), 0, imgH);
    const sw = clamp(Math.round(R.vars.w + pad * 2), 1, imgW - sx), sh = clamp(Math.round(R.vars.h + pad * 2), 1, imgH - sy);
    await cropPng(src, resolve(outDir, "crops", `${stem}-vars-4x.png`), sx, sy, sw, sh, 4); crops++;
  }
  if (R.svg) {
    /* the drawer/print band and the MCard readout band, in svg-fraction space */
    const bx = clamp(Math.round(R.svg.x), 0, imgW);
    const bw = clamp(Math.round(R.svg.w), 1, imgW - bx);
    const y1 = R.svg.y + R.svg.h * 0.235, y2 = R.svg.y + R.svg.h * 0.647;
    const by = clamp(Math.round(y1), 0, imgH), bh = clamp(Math.round(y2 - y1), 1, imgH - by);
    await cropPng(src, resolve(outDir, "crops", `${stem}-body-2x.png`), bx, by, bw, bh, 2); crops++;
    const cy = clamp(Math.round(R.svg.y + R.svg.h * 0.647), 0, imgH);
    const ch = clamp(Math.round(R.svg.y + R.svg.h * 0.985 - cy), 1, imgH - cy);
    await cropPng(src, resolve(outDir, "crops", `${stem}-card-2x.png`), bx, cy, bw, ch, 2); crops++;
  }
}
console.log(`crops: ${crops} written`);

await browser.close();
await server.stop();
console.log(fail === 0 ? "all shots ok" : `${fail} shots FAILED`);
process.exit(fail === 0 ? 0 : 1);
