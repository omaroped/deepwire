/* W2 — RouterSwitch phone-scene evidence (L13, ORDERS 17:11 lane).
   10 full-viewport 390×844 PNGs (5 steps × AR/EN) + a zoom crop per
   frame (ORDERS 15:07 item 3: every VIEWED line cites the crop that
   proves its tightest label) into docs/evidence/D/D14/net/router-switch/.
   The concept is phoneHidden (meta.yaml) per Omar 17:13 — the guided
   scene is in the DOM but CSS-swapped for the phone note below md.
   These shots measure the SCENE ITSELF at 390 (the P1 re-walk bar),
   so this script reverses the pure-CSS swap for the capture only
   (w3's documented instrument, same as w2-vpn-scene-shots.mjs). No
   product code changes; once the P1 row passes the flag comes off
   and the same URL renders this un-aided.
   DW_ONLY=<lang>-s<step> (e.g. en-s2) retakes just that frame + crop.
   DW_WIDTH=360 (default 390) shoots the audit width: the filename gains
   the -<width> suffix and the viewport is 360×740 (the D18 bar) — the
   un-hide audit reads BOTH widths in AR + EN.
   Usage: DW_BASE=http://localhost:3210 bun scripts/w2-rs-scene-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const ONLY = process.env.DW_ONLY ?? "";
const W = Number(process.env.DW_WIDTH ?? 390);
const H = W === 360 ? 740 : W === 1440 ? 900 : 844;
const TAG = W === 390 ? "-390" : `-${W}`;
const ZTAG = W === 390 ? "" : `-${W}`; /* 390 crops keep their established names; the 360 crops gain the width tag */
const OUT = resolve("docs/evidence/D/D14/net/router-switch");
mkdirSync(OUT, { recursive: true });

/* the zoom-crop window per step, in stage coords of the 960×540
   viewBox — each one frames the frame's tightest label pair */
const CROPS = {
  1: { x: 60, y: 190, w: 860, h: 230, name: "lan-star" },
  2: { x: 430, y: 130, w: 500, h: 370, name: "mac-table" },
  3: { x: 30, y: 200, w: 930, h: 240, name: "flood-pills" },
  4: { x: 230, y: 280, w: 500, h: 260, name: "table-nexthop" },
  5: { x: 200, y: 150, w: 560, h: 260, name: "home-box" },
};

const browser = await chromium.launch();
const hashes = [];
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    if (ONLY && ONLY !== `${lang}-s${step}`) continue;
    /* the caption-match bar (DESKTOP widths only — the mobile composition
       is step-static and its hints live in the HTML panel, not the svg):
       every frame must show ITS step, fully settled. The desktop stage
       crossfades through a hydration window (SSR ships the entering group
       at opacity 0; the leaving step can linger under load), so each frame
       loads with up to 3 attempts and the shot fires only when the stage
       GATES pass. */
    const DESKTOP = W >= 1024;
    const MARKS = {
      ar: { 1: "خمسة أجهزة", 2: "جدول MAC", 3: "رسالة بث", 4: "جدول التوجيه", 5: "موجِّهكم المنزلي" },
      en: { 1: "five devices", 2: "MAC table", 3: "a broadcast message", 4: "routing table", 5: "one box, two roles" },
    };
    let page = null;
    let gatesOk = !DESKTOP; /* mobile passes by default; desktop must earn it */
    for (let attempt = 1; attempt <= (DESKTOP ? 3 : 1); attempt++) {
      if (page) await page.close();
      page = await browser.newPage({ viewport: { width: W, height: H } });
      await page.goto(`${BASE}/${lang}/networking/router-switch?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
      /* MEASUREMENT INSTRUMENT (documented) — see header. */
      await page.addStyleTag({
        content: "@media (max-width: 767px) { .max-md\\:hidden { display: block !important; } .md\\:hidden { display: none !important; } }",
      });
      await page.waitForTimeout(700);
      const accept = page.locator(".terms-accept");
      if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
      if (!DESKTOP) break;
      gatesOk = await page.evaluate(({ mark, others }) => {
        const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 200);
        if (!svg) return false;
        const chainOp = (t) => {
          let e = t, o = 1;
          while (e && e !== svg.parentElement) { o *= Number(getComputedStyle(e).opacity || 1); e = e.parentElement; }
          return o;
        };
        const vis = (m) => {
          const t = [...svg.querySelectorAll("text")].find((x) => (x.textContent || "").includes(m));
          if (!t) return { present: false, op: 0, inside: false };
          const r = t.getBoundingClientRect();
          const sr = svg.getBoundingClientRect();
          return { present: true, op: chainOp(t), inside: r.width > 0 && r.right <= sr.right + 1 && r.left >= sr.left - 1 && r.top >= sr.top - 1 && r.bottom <= sr.bottom + 1 };
        };
        const mine = vis(mark);
        /* my marker painted inside the stage, and NO other step's marker
           visible (a lingering crossfade layer fails this) */
        if (!mine.present || !mine.inside || mine.op <= 0.95) return false;
        return others.every((m) => { const v = vis(m); return !v.present || v.op <= 0.05; });
      }, { mark: MARKS[lang][step], others: [1, 2, 3, 4, 5].filter((n) => n !== step).map((n) => MARKS[lang][n]) });
      if (gatesOk) {
        /* pause the player with the product's own control (aria-label from
           the catalogs) — the consent-gated auto-advance was re-keying the
           step subtree in the 800 ms between gate and shutter, erasing the
           just-verified entrance. Paused, the one-shot entrances complete
           instantly (w6's data-paused CSS) and the state freezes. */
        const pauseSel = lang === "ar" ? '[aria-label="إيقاف مؤقت"]' : '[aria-label="Pause"]';
        const pb = page.locator(pauseSel).first();
        if (await pb.isVisible().catch(() => false)) { await pb.click().catch(() => {}); await page.waitForTimeout(900); }
        /* re-verify after the pause: the marker must STILL be painted */
        gatesOk = await page.evaluate(({ mark, others }) => {
          const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 200);
          if (!svg) return false;
          const chainOp = (t) => {
            let e = t, o = 1;
            while (e && e !== svg.parentElement) { o *= Number(getComputedStyle(e).opacity || 1); e = e.parentElement; }
            return o;
          };
          const vis = (m) => {
            const t = [...svg.querySelectorAll("text")].find((x) => (x.textContent || "").includes(m));
            if (!t) return { present: false, op: 0, inside: false };
            const r = t.getBoundingClientRect();
            const sr = svg.getBoundingClientRect();
            return { present: true, op: chainOp(t), inside: r.width > 0 && r.right <= sr.right + 1 && r.left >= sr.left - 1 && r.top >= sr.top - 1 && r.bottom <= sr.bottom + 1 };
          };
          const mine = vis(mark);
          if (!mine.present || !mine.inside || mine.op <= 0.95) return false;
          return others.every((m) => { const v = vis(m); return !v.present || v.op <= 0.05; });
        }, { mark: MARKS[lang][step], others: [1, 2, 3, 4, 5].filter((n) => n !== step).map((n) => MARKS[lang][n]) });
        await page.waitForTimeout(500);
      }
      if (gatesOk) break;
    }
    if (!gatesOk) failures.push(`s${step} ${lang}: stage gates never passed (marker painted + others gone)`);
    /* the settle wait: the mobile composition is step-static (long settle);
       the desktop already gated (short — beat the auto-advance crossfade) */
    await page.waitForTimeout(DESKTOP ? 800 : 3400);
    const stageOk = gatesOk && await page.evaluate(() => {
      const svgs = [...document.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().height > 150);
      return svgs.length > 0;
    });
    if (!stageOk) failures.push(`s${step} ${lang}: stage svg not visible`);
    const f = resolve(OUT, `w2-rs-m-${lang}-s${step}${TAG}.png`);
    await page.screenshot({ path: f, fullPage: true });
    hashes.push(`${createHash("md5").update(await (await import("node:fs/promises")).readFile(f)).digest("hex")}  ${f.split("/").pop()}`);
    console.log(`shot ${lang} s${step}${stageOk ? "" : "  (STAGE MISSING)"}`);
    /* the zoom crop proves the tightest label (ORDERS 15:07 item 3) */
    const c = CROPS[step];
    const clip = await page.evaluate(({ cx, cy, cw, ch }) => {
      const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
      const b = svg.getBoundingClientRect();
      return { x: b.left + (cx / 960) * b.width, y: b.top + (cy / 540) * b.height, width: (cw / 960) * b.width, height: (ch / 540) * b.height };
    }, { cx: c.x, cy: c.y, cw: c.w, ch: c.h });
    const pad = 6;
    const crop = resolve(OUT, `w2-rs-m-${lang}-s${step}-zoom-${c.name}${ZTAG}.png`);
    await page.screenshot({
      path: crop,
      clip: { x: clip.x - pad, y: clip.y - pad, width: clip.width + 2 * pad, height: clip.height + 2 * pad },
    });
    hashes.push(`${createHash("md5").update(await (await import("node:fs/promises")).readFile(crop)).digest("hex")}  ${crop.split("/").pop()}`);
    console.log(`shot ${lang} s${step} zoom ${c.name}`);
    await page.close();
  }
}
/* merge: keep the untouched frames' sums, replace only the retaken ones */
const sumsPath = resolve(OUT, "MD5SUMS.txt");
const keep = (await import("node:fs/promises")).readFile;
let oldLines = [];
try { oldLines = (await keep(sumsPath, "utf8")).split("\n").filter((l) => l.trim()); } catch {}
const retaken = new Set(hashes.map((h) => h.split("  ")[1]));
const merged = [...oldLines.filter((l) => !retaken.has(l.split("  ").slice(1).join("  "))), ...hashes];
writeFileSync(sumsPath, merged.join("\n") + "\n");
await browser.close();
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("done");
