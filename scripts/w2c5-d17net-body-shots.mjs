/* w2c5 D17 networking body-gloss frames (Director 16:50 sprint ORDERS
   c58ed614, w2c5 row) — the four AR body-paragraph glosses removed across
   the three mirrors; this shooter photographs the SERVED concept pages:
   AR page must NOT carry the Latin term in its body prose any more, EN
   page must still carry it (EN untouched). AR+EN × 390+360 ×
   ports/nat/vpn = 12 full-viewport frames + a DOM probe per frame that
   quotes the served paragraph strings into frames-report.json so the
   VIEWED can read them literally. Env: DW_BASE (default 127.0.0.1:3100).
   Output: docs/evidence/D/FL38-ar-latin/frames-body/ + MD5SUMS.txt. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve("docs/evidence/D/FL38-ar-latin/frames-body");
const CONCEPTS = [
  {
    concept: "ports",
    /* the fixed sentence: «ويُسمى هذا الزوج مقبسًا.» — gloss gone */
    arNeedle: "مقبسًا", arLatin: ["Socket"],
    enNeedle: "called a Socket", enLatin: ["Socket"],
  },
  {
    concept: "nat",
    arNeedle: "تمرير ثابت", arLatin: ["Port Forwarding"],
    enNeedle: "Port Forwarding rule", enLatin: ["Port Forwarding"],
  },
  {
    concept: "vpn",
    arNeedle: "النفق البعيد", arLatin: ["Remote Access", "Site-to-Site"],
    enNeedle: "Remote Access tunnel", enLatin: ["Remote Access", "Site-to-Site"],
  },
];
const WIDTHS = [390, 360];

mkdirSync(OUT, { recursive: true });

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({
    version: "beta-1",
    hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
    acceptedAt: "2026-10-30T00:00:00.000Z",
  }),
  "deepwire-settings-v1": JSON.stringify({
    state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true },
    version: 1,
  }),
};

const browser = await chromium.launch({
  executablePath:
    process.env.DW_CHROME ?? "/home/z/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome",
});
const report = { generatedAt: new Date().toISOString(), base: BASE, frames: [] };
const md5 = [];
let failed = 0;

for (const width of WIDTHS) {
  const H = width === 360 ? 740 : 844;
  for (const lang of ["ar", "en"]) {
    const ctx = await browser.newContext({
      viewport: { width, height: H },
      deviceScaleFactor: 2,
    });
    for (const { concept, arNeedle, arLatin, enNeedle, enLatin } of CONCEPTS) {
      const page = await ctx.newPage();
      const name = `d17net-${concept}-${lang}-${width}.png`;
      try {
        await page.goto(`${BASE}/${lang}/networking/${concept}`, {
          waitUntil: "domcontentloaded",
          timeout: 180000,
        });
        await page.waitForSelector("h1", { timeout: 180000 });
        for (const [k, v] of Object.entries(SEEDS)) {
          await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]);
        }
        await page.reload({ waitUntil: "domcontentloaded" });
        await page.waitForSelector("h1", { timeout: 180000 });
        const accept = page.locator(".terms-accept");
        if (await accept.isVisible().catch(() => false)) {
          await accept.click().catch(() => {});
        }
        /* the guided-tour player fills the first viewport of the dialog;
           the deep-dive prose (title/tagline/body paragraphs) scrolls in
           the SAME .concept-overlay-dialog below it — no close, just scroll */
        await page.waitForTimeout(2500);
        /* DOM probe: the served body paragraphs, quoted verbatim */
        /* the concept page mounts a fixed inset-0 overflow-y-auto DIALOG
           (.concept-overlay-dialog) — the live prose lives INSIDE it; the
           SSR copy behind the fixed dialog must be ignored */
        const probe = await page.evaluate(() => {
          const root = document.querySelector(".concept-overlay-dialog") ?? document;
          const paras = [];
          for (const p of root.querySelectorAll("p")) {
            const s = (p.textContent ?? "").replace(/\s+/g, " ").trim();
            if (s.length > 80) { p.setAttribute("data-d17probe", String(paras.length)); paras.push(s); }
          }
          return paras;
        });
        const needle = lang === "ar" ? arNeedle : enNeedle;
        const latinTerms = lang === "ar" ? arLatin : enLatin;
        const hostIdx = probe.findIndex((s) => s.includes(needle));
        const host = probe.find((s) => s.includes(needle)) ?? null;
        const latinHits = latinTerms.filter((t) => probe.some((s) => s.includes(t)));
        /* assertions: AR host paragraph exists WITHOUT the Latin gloss;
           EN host paragraph exists WITH the Latin term (EN untouched) */
        let verdict = "OK";
        if (!host) verdict = `FAIL: no body paragraph carries «${needle}»`;
        else if (lang === "ar" && latinHits.length)
          verdict = `FAIL: AR body still carries ${JSON.stringify(latinHits)}`;
        else if (lang === "en" && latinHits.length !== latinTerms.length)
          verdict = `FAIL: EN body lost ${JSON.stringify(latinTerms.filter((t) => !latinHits.includes(t)))}`;
        /* scroll the EXACT probed <p> to frame centre — the paragraph
           section sits below the scene player on the phone layout */
        if (hostIdx >= 0) {
          await page.evaluate((idx) => {
            const root = document.querySelector(".concept-overlay-dialog") ?? document;
            const el = root.querySelector('[data-d17probe="' + idx + '"]');
            el?.scrollIntoView({ block: "center", behavior: "instant" });
          }, hostIdx).catch(() => {});
          await page.waitForTimeout(600);
        }
        const buf = await page.screenshot({ path: resolve(OUT, name) });
        md5.push(`${createHash("md5").update(buf).digest("hex")}  ${name}`);
        report.frames.push({ lang, concept, width, file: name, verdict, hostParagraph: host, latinHits });
        console.log(`${verdict.startsWith("OK") ? "OK" : "FAIL"} ${name} — ${verdict}`);
        if (!verdict.startsWith("OK")) failed++;
      } catch (e) {
        failed++;
        report.frames.push({ lang, concept, width, file: name, error: String(e).slice(0, 300) });
        console.log(`FAIL ${name}: ${String(e).slice(0, 120)}`);
      } finally {
        await page.close().catch(() => {});
      }
    }
    await ctx.close().catch(() => {});
  }
}
writeFileSync(resolve(OUT, "frames-report.json"), JSON.stringify(report, null, 2));
if (md5.length) writeFileSync(resolve(OUT, "MD5SUMS.txt"), md5.join("\n") + "\n");
await browser.close();
console.log(`done: ${report.frames.length - failed} ok, ${failed} failed`);
process.exit(failed ? 1 : 0);
