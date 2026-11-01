/*
 * FL47 evidence shots (w4d) — the D18-rtl L3 ratchet growth (vpn,
 * firewall, http-https): AR+EN before/after frames at 1440/390/360
 * from the standalone build (the w2c4 frame protocol; the w5 redock
 * still-frame convention: prefers-reduced-motion = every animation
 * at its END state, terms pre-accepted, fonts loaded, settle wait).
 *
 * Env:
 *   OUT=<dir>            (default docs/evidence/D/D18-rtl/<concept>)
 *   STATE=before|after   (filename prefix, default before)
 *   CONCEPT=vpn          (concept id; course resolved from seeds)
 *   STEPS=1,3            (1-based deep-link steps to shoot)
 *   WIDTHS=1440,390,360  (1440×900 desktop; 390×844 / 360×740 phone)
 *   LANGS=ar,en
 *   AUDIT=<file>         (append one JSON line per frame: the pin
 *                         labels' measured bboxes for VIEWED.md)
 *   PINLABELS=جهازكم|خادم داخلي   (pipe-separated texts to probe)
 *
 * Run: bun scripts/w4d-fl47-shots.mjs
 */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import path from "node:path";
import fs from "node:fs";

const repo = path.resolve(import.meta.dirname, "..");
const OUT = process.env.OUT || path.join(repo, "docs/evidence/D/D18-rtl", process.env.CONCEPT || "vpn");
const STATE = process.env.STATE || "before";
const CONCEPT = process.env.CONCEPT || "vpn";
const STEPS = (process.env.STEPS || "1").split(",").map((s) => +s.trim()).filter(Boolean);
const WIDTHS = (process.env.WIDTHS || "1440,390,360").split(",").map((s) => +s.trim()).filter(Boolean);
const LANGS = (process.env.LANGS || "ar,en").split(",").map((s) => s.trim()).filter(Boolean);
const PINLABELS = (process.env.PINLABELS || "").split("|").map((s) => s.trim()).filter(Boolean);
const AUDIT = process.env.AUDIT || "";

fs.mkdirSync(OUT, { recursive: true });
const { CONCEPT_SEEDS } = await import("file://" + path.join(repo, "src/content/seeds.ts"));
const course = CONCEPT_SEEDS[CONCEPT]?.module;
if (!course) {
  console.error(`unknown concept ${CONCEPT}`);
  process.exit(1);
}

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const server = await ensureStandaloneServer(repo);
const browser = await launchChromium();
if (!browser) {
  console.log("chromium unavailable");
  process.exit(1);
}

const audit = [];
try {
  for (const lang of LANGS) {
    for (const width of WIDTHS) {
      const vp = width === 1440 ? { width: 1440, height: 900 } : { width, height: width === 390 ? 844 : 740 };
      const ctx = await browser.newContext({
        viewport: vp,
        deviceScaleFactor: 2,
        isMobile: width !== 1440,
        hasTouch: width !== 1440,
        reducedMotion: "reduce",
      });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      for (const step of STEPS) {
        const url = `${server.base}/${lang}/${course}/${CONCEPT}?step=${step}`;
        await page.goto(url, { waitUntil: "load", timeout: 60000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 30000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(900);
        /* MODE=stagescroll — the r4 stage card's inner scroll centres the
           960×540 svg (the w5 redock convention: at 360 the at-rest card
           clips the scene to ~136 px, so the settled stage is read from
           the scrolled variant) */
        if (process.env.MODE === "stagescroll") {
          await page.evaluate(() => {
            const dlg = document.querySelector('[role="dialog"]');
            const svg = [...dlg.querySelectorAll("svg")].find((s) => (s.getAttribute("viewBox") || "").startsWith("0 0 960 540"));
            let el = svg ? svg.parentElement : null;
            while (el && el !== document.body) {
              const oy = getComputedStyle(el).overflowY;
              if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 4) break;
              el = el.parentElement;
            }
            if (el && el !== document.body) el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
          });
          await page.waitForTimeout(350);
        }
        const file = process.env.MODE === "stagescroll" ? `${STATE}-ss-${width}-${lang}-s${step}.png` : `${STATE}-${width}-${lang}-s${step}.png`;
        await page.screenshot({ path: path.join(OUT, file) });
        let probe = null;
        if (PINLABELS.length && width !== 1440) {
          probe = await page.evaluate((texts) => {
            const dlg = document.querySelector('[role="dialog"]');
            const svg = [...dlg.querySelectorAll("svg")].find((s) => (s.getAttribute("viewBox") || "").startsWith("0 0 960 540"));
            if (!svg) return { err: "no-svg" };
            const out = {};
            for (const t of texts) {
              const el = [...svg.querySelectorAll("text")].find((x) => (x.textContent || "").trim() === t);
              if (!el) { out[t] = null; continue; }
              const b = el.getBoundingClientRect();
              out[t] = { cx: +(b.x + b.width / 2).toFixed(1), cy: +(b.y + b.height / 2).toFixed(1) };
            }
            return out;
          }, PINLABELS);
        }
        audit.push({ file, url, vp, probe });
        console.log(`${file}  ${probe ? JSON.stringify(probe) : ""}`);
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  await server.stop();
}
if (AUDIT) {
  fs.appendFileSync(AUDIT, audit.map((a) => JSON.stringify(a)).join("\n") + "\n");
}
console.log(`shots (${STATE}) →`, OUT);
