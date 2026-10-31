/* W2 — VPN phone-scene evidence (L13, ORDERS 17:11 lane).
   10 full-viewport 390×844 PNGs (5 steps × AR/EN) into
   docs/evidence/D/D14/net/vpn/. The concept is phoneHidden
   (meta.yaml) per Omar 17:13 — the guided scene is in the DOM but
   CSS-swapped for the phone note below md. These shots measure the
   SCENE ITSELF at 390 (the P1 re-walk bar), so this script reverses
   the pure-CSS swap for the capture only (w3's documented
   instrument, same as w3-nat-scene-shots.mjs). No product code
   changes; once the P1 row passes the flag comes off and the same
   URL renders this un-aided.
   DW_ONLY=<lang>-<step> (e.g. en-s4) retakes just that frame and its
   zoom crop (ORDERS 15:07 item 3: VIEWED lines cite zoom crops).
   Usage: DW_BASE=http://localhost:3210 bun scripts/w2-vpn-scene-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const ONLY = process.env.DW_ONLY ?? "";
const W = Number(process.env.DW_WIDTH ?? 390);
const H = W === 360 ? 740 : W === 1440 ? 900 : 844;
const TAG = W === 390 ? "-390" : `-${W}`;
const ZTAG = W === 390 ? "" : `-${W}`;
const OUT = resolve("docs/evidence/D/D14/net/vpn");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const hashes = [];
const failures = [];
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    if (ONLY && ONLY !== `${lang}-s${step}`) continue;
    /* the caption-match bar (DESKTOP widths only — the mobile composition
       is step-static and its hints live in the HTML panel): the desktop
       stage crossfades through a hydration window (SSR ships the entering
       group at inline opacity 0; the consent-gated auto-advance re-keys
       the subtree), so each frame loads with up to 3 attempts, gates on
       its step's marker PAINTED inside the stage with no other step's
       marker visible, pauses the player with the product's own control,
       re-verifies, then shoots. */
    const DESKTOP = W >= 1024;
    const MARKS = {
      ar: { 1: "طريق مكشوف", 2: "تُغلَّف داخل حزمة", 3: "عبور النفق", 4: "الفتح عند البوابة", 5: "أنفاق لكل حاجة" },
      en: { 1: "an exposed road", 2: "wraps inside an outer one", 3: "crossing the encrypted tunnel", 4: "unwrapping at the gateway", 5: "a tunnel for every need" },
    };
    let page = null;
    let gatesOk = !DESKTOP;
    for (let attempt = 1; attempt <= (DESKTOP ? 3 : 1); attempt++) {
      if (page) await page.close();
      page = await browser.newPage({ viewport: { width: W, height: H } });
      await page.goto(`${BASE}/${lang}/networking/vpn?step=${step}`, { waitUntil: "networkidle", timeout: 90000 });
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
        if (!mine.present || !mine.inside || mine.op <= 0.95) return false;
        return others.every((m) => { const v = vis(m); return !v.present || v.op <= 0.05; });
      }, { mark: MARKS[lang][step], others: [1, 2, 3, 4, 5].filter((n) => n !== step).map((n) => MARKS[lang][n]) });
      if (gatesOk) {
        const pauseSel = lang === "ar" ? '[aria-label="إيقاف مؤقت"]' : '[aria-label="Pause"]';
        const pb = page.locator(pauseSel).first();
        if (await pb.isVisible().catch(() => false)) { await pb.click().catch(() => {}); await page.waitForTimeout(900); }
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
    const f = resolve(OUT, `w2-vpn-m-${lang}-s${step}${TAG}.png`);
    await page.screenshot({ path: f, fullPage: true });
    hashes.push(`${createHash("md5").update(await (await import("node:fs/promises")).readFile(f)).digest("hex")}  ${f.split("/").pop()}`);
    console.log(`shot ${lang} s${step}${stageOk ? "" : "  (STAGE MISSING)"}`);
    /* the zoom crops prove the tightest labels (ORDERS 15:07 item 3):
       s4 has two — the unwrap card (554,136 398×72) and, since the
       16:49 reject, the reply pill (the MEASURED-width pill is the
       frame's tightest fit: window 160,395 500×145 covers the riding
       glyph, the pill and its label) */
    if (step === 4) {
      const pad = 6;
      const crops = [
        { x: 554, y: 136, w: 398, h: 72, name: "unwrap-card" },
        { x: 160, y: 395, w: 500, h: 145, name: "reply-pill" },
      ];
      for (const c of crops) {
        const clip = await page.evaluate(({ cx, cy, cw, ch }) => {
          const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
          const b = svg.getBoundingClientRect();
          return { x: b.left + (cx / 960) * b.width, y: b.top + (cy / 540) * b.height, width: (cw / 960) * b.width, height: (ch / 540) * b.height };
        }, { cx: c.x, cy: c.y, cw: c.w, ch: c.h });
        const crop = resolve(OUT, `w2-vpn-m-${lang}-s4-zoom-${c.name}${ZTAG}.png`);
        await page.screenshot({
          path: crop,
          clip: { x: clip.x - pad, y: clip.y - pad, width: clip.width + 2 * pad, height: clip.height + 2 * pad },
        });
        hashes.push(`${createHash("md5").update(await (await import("node:fs/promises")).readFile(crop)).digest("hex")}  ${crop.split("/").pop()}`);
        console.log(`shot ${lang} s4 zoom ${c.name}`);
      }
    }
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
