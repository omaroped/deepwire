/* FL88-rtl w5b phase 3 (Director 00:20, 7a52a280 ACCEPTED) — the
   TRANSPORT ROW for the REMAINING TRACK. FINISH-LINE line 88 pixel
   proof so far covers robotics (rb-frames) + python (py-variables);
   this take adds ONE concept from the other track — networking —
   deep-linked at step 3, AR+EN x {390, 360, 1440}, over the
   STANDALONE production build of the tip (DW_BASE). Per locale/width
   TWO files: the clean-load FULL frame (the accepted run-3 flow:
   frame first) and the transport-row ZOOM — a clip of the
   .dw-land-player bar at deviceScaleFactor 2 (progress pill tracks +
   fills, prev, next, the N/M stepper counter). transport-probe.json
   captures BEFORE each shot: dir, per-pill track/fill rects with frac
   + edge gaps (right-anchored fill = edgeGapRtl 0), the chrome
   prev/next rects + icon mirror, and the visible counter — the same
   measurements the accepted pills (19:34Z) and arrows (23:40Z) lanes
   used. Env: DW_BASE (default http://127.0.0.1:3311), DW_CHROME.
   Output: docs/evidence/D/FL88/ + MD5SUMS.txt (append-only ledger). */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, appendFileSync, existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3311";
const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/FL88");
const CHROME = process.env.DW_CHROME ?? "/home/user_skills/.deepwire/pw-browsers/chromium-1234/chrome-linux64/chrome";
const CONCEPTS = [{ id: "ip-address", course: "networking" }];
const WIDTHS = [
  { tag: 390, w: 390, h: 844 },
  { tag: 360, w: 360, h: 740 },
  { tag: 1440, w: 1440, h: 900 },
];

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

const L = {
  ar: { prev: "الخطوة السابقة", next: "الخطوة التالية" },
  en: { prev: "Previous step", next: "Next step" },
};

const MIRROR_FN = `(el) => { try {
    const cs = getComputedStyle(el);
    if (cs.transform && cs.transform !== "none" && cs.transform.indexOf("matrix") === 0) {
      const m = cs.transform.match(/matrix\\(([^)]+)\\)/);
      if (m) return parseFloat(m[1].split(",")[0]) < 0;
    }
    const s = (cs.scale || "").trim();
    if (s && s !== "none") {
      const x = parseFloat(s.split(/\\s+/)[0].replace("%", ""));
      if (!Number.isNaN(x)) return x < 0;
    }
  } catch (e) {}
  return false;
  }`;

/* string expression, not a string arrow — the run-1 lesson (a string
   arrow is never CALLED with its arg; page.evaluate(string) runs as-is). */
const mkProbe = (t) => `(() => {
  const PREV = ${JSON.stringify(t.prev)}; const NEXT = ${JSON.stringify(t.next)};
  const mirrored = ${MIRROR_FN};
  const grab = (label) => {
    const btn = [...document.querySelectorAll('button[aria-label="' + label + '"]')]
      .find((b) => getComputedStyle(b).position !== "absolute");
    if (!btn) return null;
    const r = btn.getBoundingClientRect();
    const svg = btn.querySelector("svg");
    return { left: +r.left.toFixed(1), right: +r.right.toFixed(1), cx: +(r.left + r.width / 2).toFixed(1),
             vis: r.width > 0, mirror: svg ? mirrored(svg) : null };
  };
  const bar = document.querySelector(".dw-land-player");
  let pills = null;
  if (bar) {
    const group = bar.querySelector('[role="group"]');
    if (group) {
      pills = [...group.querySelectorAll(":scope > button")].map((b, i) => {
        const track = b.querySelector(":scope > span");
        const fill = track ? track.querySelector(":scope > span") : null;
        const tr = track ? track.getBoundingClientRect() : null;
        const fr = fill ? fill.getBoundingClientRect() : null;
        return { i,
                 label: (b.getAttribute("aria-label") || "").trim(),
                 trackLeft: tr ? +tr.left.toFixed(1) : 0, trackRight: tr ? +tr.right.toFixed(1) : 0,
                 fillLeft: fr ? +fr.left.toFixed(1) : 0, fillRight: fr ? +fr.right.toFixed(1) : 0,
                 frac: tr && tr.width ? +(fr.width / tr.width).toFixed(3) : 0,
                 edgeGapRtl: tr && fr ? +Math.abs(fr.right - tr.right).toFixed(1) : 0,
                 edgeGapLtr: tr && fr ? +Math.abs(fr.left - tr.left).toFixed(1) : 0 };
      });
    }
  }
  const counterEl = [...document.querySelectorAll(".dw-land-player span, .dw-narr-card span")]
    .find((sp) => /^\\d+\\/\\d+$/.test((sp.textContent || "").trim()));
  /* the transport union box: prev/next buttons + counter + the pills
     group — the clip source for the zoom (the bar bbox alone is the
     pills row only at desktop) */
  const rects = [];
  const collect = (el) => { if (el) { const r = el.getBoundingClientRect(); if (r.width > 0) rects.push(r); } };
  collect(document.querySelector('.dw-land-player [role="group"]'));
  const grabEl = (label) => [...document.querySelectorAll('button[aria-label="' + label + '"]')]
    .find((b) => getComputedStyle(b).position !== "absolute");
  collect(grabEl(PREV)); collect(grabEl(NEXT));
  if (counterEl) collect(counterEl);
  const box = rects.length
    ? { x0: +Math.min(...rects.map((r) => r.left)).toFixed(1), y0: +Math.min(...rects.map((r) => r.top)).toFixed(1),
        x1: +Math.max(...rects.map((r) => r.right)).toFixed(1), y1: +Math.max(...rects.map((r) => r.bottom)).toFixed(1) }
    : null;
  return { dir: document.documentElement.getAttribute("dir"), prev: grab(PREV), next: grab(NEXT),
           pills, counter: counterEl ? counterEl.textContent.trim() : null, transportBox: box };
})()`;

const browser = await chromium.launch({ executablePath: CHROME });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });

const report = { generatedAt: new Date().toISOString(), base: BASE, frames: [] };
const md5 = [];
let failed = 0;

for (const C of CONCEPTS) {
  for (const lang of ["ar", "en"]) {
    const t = L[lang];
    for (const W of WIDTHS) {
      const page = await context.newPage();
      await page.setViewportSize({ width: W.w, height: W.h });
      const name = `fl88tr-${C.id}-s3-${lang}-${W.tag}`;
      try {
        await page.goto(`${BASE}/${lang}/${C.course}/${C.id}?step=3`, {
          waitUntil: "domcontentloaded",
          timeout: 120000,
        });
        await page.waitForSelector("h2", { timeout: 120000 });
        for (const [k, v] of Object.entries(SEEDS)) {
          await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]);
        }
        await page.reload({ waitUntil: "domcontentloaded" });
        await page.waitForSelector("h2", { timeout: 120000 });
        const accept = page.locator(".terms-accept");
        if (await accept.isVisible().catch(() => false)) await accept.click().catch(() => {});
        await page.waitForSelector('.dw-land-player [role="group"] > button', { timeout: 60000, state: "attached" });
        await page.waitForTimeout(2000);

        /* 1 — the transport probe on the clean load state */
        const probe = await page.evaluate(mkProbe(t));

        /* 2 — THE FULL FRAME FIRST, on the untouched clean load (the
           run-2 lesson: maximize/Escape + the step keys leave the
           crossfade mid-flight) */
        const shot = resolve(OUT, `${name}.png`);
        await page.screenshot({ path: shot, fullPage: false });

        /* 3 — the TRANSPORT ROW ZOOM: the ip-address narration card
           puts the transport ~36 px below the 900 fold at 1440 (probe
           y1 936.4 > 900), so the zoom first scrolls the row to the
           viewport bottom edge, RE-MEASURES the union box, then clips
           it at the context dsf of 2 — the full frame above stays the
           untouched clean load */
        await page.evaluate('(() => { const b = document.querySelector(".dw-land-player"); if (b) b.scrollIntoView({ block: "end", behavior: "instant" }); })()');
        await page.waitForTimeout(350);
        const zoomProbe = await page.evaluate(mkProbe(t));
        const box = zoomProbe.transportBox;
        let zoom = null;
        if (box) {
          const pad = 6;
          const x0 = Math.max(0, box.x0 - pad), y0 = Math.max(0, box.y0 - pad);
          const clip = {
            x: x0, y: y0,
            width: Math.min(W.w - x0, box.x1 + pad - x0),
            height: Math.min(W.h - y0, box.y1 + pad - y0),
          };
          const zshot = resolve(OUT, `${name}-bar.png`);
          await page.screenshot({ path: zshot, clip, fullPage: false });
          zoom = { clip, file: `${name}-bar.png` };
        }

        const digest = createHash("md5").update(readFileSync(shot)).digest("hex");
        md5.push(`${digest}  ${name}.png`);
        if (zoom) {
          const zd = createHash("md5").update(readFileSync(resolve(OUT, zoom.file))).digest("hex");
          md5.push(`${zd}  ${zoom.file}`);
        }
        report.frames.push({
          name,
          url: `${BASE}/${lang}/${C.course}/${C.id}?step=3`,
          probe, zoom, zoomProbe,
        });
        console.log(`✓ ${name} counter=${probe.counter} prevCx=${probe.prev && probe.prev.cx} nextCx=${probe.next && probe.next.cx} prevMirror=${probe.prev && probe.prev.mirror} nextMirror=${probe.next && probe.next.mirror}`);
      } catch (e) {
        failed++;
        report.frames.push({ name, err: String(e).slice(0, 160) });
        console.log(`✗ ${name}: ${String(e).slice(0, 120)}`);
      } finally {
        await page.close();
      }
    }
  }
}

await browser.close();
writeFileSync(resolve(OUT, "transport-probe.json"), JSON.stringify(report, null, 1));
const ledger = resolve(OUT, "MD5SUMS.txt");
const missing = [];
if (existsSync(ledger)) {
  const cur = readFileSync(ledger, "utf8");
  for (const l of md5) if (!cur.includes(l)) missing.push(l);
} else {
  missing.push(...md5);
}
if (missing.length) appendFileSync(ledger, missing.map((l) => `${l}\n`).join(""));
console.log(`MD5SUMS appended ${missing.length} new line(s) of ${md5.length}`);
console.log(`fl88tr shots: ${report.frames.length - failed} ok, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
