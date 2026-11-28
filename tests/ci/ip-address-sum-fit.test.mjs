/*
 * FL63-IP w8b — the ip-address s3 SUM-FIT law (Director IM 15:38,
 * re-sent 16:59): the phone composition's step-3 draws the teaching
 * sum «8 + 2 = 10» as a BARE svg text at y=452 of the 960×540 box —
 * the LAST drawn element, riding the bottom of the bounded
 * .dw-stage-frame band. Measured on the shipped tree (DPR2, rest):
 *
 *   ar-390: sum box [403.4, 423.4] vs band bottom 424 → 0.6 px air
 *   en-390: sum box [396.2, 416.2] vs band bottom 424 → 7.8 px air
 *   ar-360: sum box [390.9, 408.9] vs band bottom 368 → FULLY BELOW
 *           the cut (−22.9 px) — the sum is INVISIBLE at rest
 *   en-360: sum box [383.7, 401.7] vs band bottom 368 → FULLY BELOW
 *           the cut (−15.7 px) — invisible
 *
 * and the desktop StepBinary draws the SAME sum INSIDE ITS CARD
 * (rect x290 w380 h72) — the card the phone composition never drew.
 * The sum's authored 44 u renders ≈ 15.5 px @390 / ≈ 14.1 px @360 —
 * under the Director's 16 px floor for this slice.
 *
 * The contract pinned here, over the REAL production pages
 * (standalone build, the dns-phone-fit policy), /ar|en/networking/
 * ip-address ?step=3, at 390×844 AND 360×740, AR+EN:
 *
 *   L-IP-S1 SUM DRAWN: the sum node ([data-dw-ip-sum], a measurement
 *     marker on the teaching text — no behaviour) exists in the
 *     stage frame's drawn tree.
 *
 *   L-IP-S2 ITS CARD EXISTS (FAIL-CLOSED): the sum's card
 *     ([data-dw-ip-sum-card], the desktop card pattern) is drawn in the
 *     same tree AND carries a drawn <rect> — a cardless marker group
 *     fails S2, no fallback to the group union (Director 20:20).
 *
 *   L-IP-S3 SUM INSIDE ITS CARD: the sum's font box (getBBox — for
 *     digit/operator glyphs with no descenders the ink is strictly
 *     inside it, so this is the CONSERVATIVE containment) sits inside
 *     the card's DRAWN RECT (the inner <rect>, never the group union
 *     — the g's bbox includes the sum's own font box and would be
 *     circular) with ≥ 2 u air on every side (u-space of the 960×540
 *     authored box).
 *
 *   L-IP-S4 CARD INSIDE THE BAND AT REST: scrollTop === 0 and the
 *     card's css rect ⊆ the frame's visible band with ≥ 2 px air at
 *     the bottom (the dns F1–F3 air floor) and ≥ frame top — the
 *     card is never cut, in either language, at either width (the
 *     AR header rides ~7 px taller — the ar column is the binding
 *     one; the floor is measured, not assumed).
 *
 *   L-IP-S5 THE 16 PX FLOOR: the sum's RENDERED size (authored
 *     font-size u × the live svg scale = svgRect.width / 960) is
 *     ≥ 16 css px in every cell — the fix may grow the text, never
 *     shrink it under the floor (the Director's floor for this
 *     slice; the shipped 44 u sum is 15.5/14.1 px — born under).
 *
 * Born RED (2026-11-03, marker-only tree): 4/4 cells red — the card
 * does not exist (S2/S3/S4) and the bare sum renders under the 16 px
 * floor (S5) — law-red-birth.txt. The fix re-tiers the step to ONE
 * row of 8 bit cells (the desktop's own one-byte row), draws the sum
 * INSIDE its card, and grows the sum 44 → 52 u (16.7 px @360 /
 * 18.3 px @390) — no glyph anywhere is scaled down — law-green.txt.
 *
 * Sharding: IP_SUM_LOCALES=ar,en · IP_SUM_VPS=390,360 ·
 * IP_SUM_TAG=run · AUDIT_BASE_URL attaches to a running server.
 *
 * Run: bun tests/ci/ip-address-sum-fit.test.mjs
 */
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

let failures = 0;
const expect = (name, cond, extra = "") => {
  console.log(`${cond ? "✓" : "✗"} ${name}${cond ? "" : " " + extra}`);
  if (!cond) failures++;
};

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;
const AIR = 2; /* px of air below the band's cut line (S4) */
const CARD_AIR = 2; /* u of air between the sum ink and its card (S3) */
const PX_FLOOR = 16; /* the Director's rendered-px floor for the sum (S5) */

const LOCALES = (process.env.IP_SUM_LOCALES || "ar,en").split(",");
const VPS = (process.env.IP_SUM_VPS || "390,360").split(",").map((s) => (s === "390" ? { w: 390, h: 844 } : { w: 360, h: 740 }));

const browser = await launchChromium();
if (!browser) {
  console.log("⊘ ip-address-sum-fit browser law — chromium unavailable in this environment");
} else {
  const server = process.env.AUDIT_BASE_URL
    ? { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), async stop() {} }
    : await ensureStandaloneServer();
  if (!server.up && !process.env.AUDIT_BASE_URL) {
    console.log("⊘ standalone server did not come up — environment, not code");
  } else {
    const BASE = server.base;
    const redRows = [];

    const MEASURE = () => {
      const frame = document.querySelector(".dw-stage-frame");
      if (!frame) return { missing: true };
      const sum = frame.querySelector("[data-dw-ip-sum]");
      const card = frame.querySelector("[data-dw-ip-sum-card]");
      const svg = frame.querySelector("svg");
      const r = (el) => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return { t: +b.top.toFixed(1), b: +b.bottom.toFixed(1), l: +b.left.toFixed(1), r: +b.right.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) };
      };
      const bbox = (el) => {
        if (!el || typeof el.getBBox !== "function") return null;
        const b = el.getBBox();
        return { t: +b.y.toFixed(1), b: +(b.y + b.height).toFixed(1), l: +b.x.toFixed(1), r: +(b.x + b.width).toFixed(1) };
      };
      /* the card's box is the DRAWN RECT (card.querySelector("rect")), never
         the group union — the g's getBBox includes the sum's own font box
         and would make the containment assertion circular (measured on the
         first green run: g.t === sum.t exactly, 257.7). The text's getBBox
         is the FONT BOX (em ascent/descent — Chrome's svg text bbox is not
         the tight ink); for digit/operator glyphs with no descenders the
         ink is strictly inside the font box, so font-box ⊆ rect is the
         CONSERVATIVE form of "the sum ink sits inside its card". */
      const fr = frame.getBoundingClientRect();
      const svgr = svg ? svg.getBoundingClientRect() : null;
      const fontU = sum ? parseFloat(getComputedStyle(sum).fontSize) : null;
      return {
        missing: false,
        scrollTop: frame.scrollTop,
        frame: { t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1) },
        svg: svgr ? { w: +svgr.width.toFixed(1) } : null,
        sum: sum ? { rect: r(sum), bbox: bbox(sum), fontU } : null,
        /* FAIL-CLOSED (Director 20:20): the card's box is the DRAWN RECT only.
           If the marker group exists but carries no drawn <rect>, rectDrawn
           goes false and S2 FAILS — no silent fallback to the group union
           (the g-bbox is circular with the sum's own font box; a fallback
           could pass a cardless group). */
        card: card ? { rect: r(card), rectDrawn: !!card.querySelector("rect"), bbox: card.querySelector("rect") ? bbox(card.querySelector("rect")) : null } : null,
      };
    };

    for (const lang of LOCALES) {
      for (const vp of VPS) {
        const cell = `${lang}-${vp.w}x${vp.h}-s3`;
        const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
        await ctx.addInitScript(SEED);
        const page = await ctx.newPage();
        try {
          await page.goto(`${BASE}/${lang}/networking/ip-address?step=3`, { waitUntil: "load", timeout: 60000 });
          await page.waitForSelector('[role="dialog"]', { timeout: 30000 });
          await page.waitForSelector(".dw-stage-frame [data-dw-ip-sum]", { timeout: 30000 });
          /* read 1 warms the layout (entrance delays ≤ 0.9 s); the
             verdict is the SECOND read — the d18-fit idiom */
          await page.waitForTimeout(2400);
          await page.evaluate(MEASURE);
          await page.waitForTimeout(600);
          const m = await page.evaluate(MEASURE);
          if (m.missing) {
            failures++;
            redRows.push(`${cell}: the stage frame is missing`);
            await ctx.close();
            continue;
          }

          /* ---- S1 the sum is drawn ---- */
          const sumDrawn = !!m.sum;
          expect(`${cell}: the sum «8 + 2 = 10» is drawn in the stage tree`, sumDrawn, "sum marker missing");
          if (!sumDrawn) redRows.push(`${cell}: the sum node is missing`);

          /* ---- S2 its card exists (a DRAWN RECT — fail closed) ---- */
          const cardExists = !!m.card && m.card.rectDrawn === true;
          expect(`${cell}: the sum's card is drawn (the desktop card pattern)`, cardExists, !m.card ? "card marker missing" : "card marker present but no drawn rect inside");
          if (!m.card) redRows.push(`${cell}: the sum's card is missing (bare floating label)`);
          else if (!cardExists) redRows.push(`${cell}: the card marker carries no drawn <rect>`);

          /* ---- S3 the sum sits INSIDE its card (u-space ink boxes) ---- */
          if (sumDrawn && cardExists && m.sum.bbox && m.card.bbox) {
            const s = m.sum.bbox, c = m.card.bbox;
            const inside = s.t >= c.t + CARD_AIR && s.b <= c.b - CARD_AIR && s.l >= c.l + CARD_AIR && s.r <= c.r - CARD_AIR;
            expect(`${cell}: the sum ink sits inside its card (−${CARD_AIR} u air)`, inside,
              `sum [${s.t},${s.b}]×[${s.l},${s.r}] vs card [${c.t},${c.b}]×[${c.l},${c.r}]`);
            if (!inside) redRows.push(`${cell}: the sum ink escapes its card (sum [${s.t},${s.b}] vs card [${c.t},${c.b}])`);
          } else if (sumDrawn && cardExists && !m.card.bbox) {
            failures++; /* unreachable while cardExists gates on rectDrawn — kept fail-closed */
            redRows.push(`${cell}: card rect bbox unreadable (getBBox unavailable)`);
            console.log(`✗ ${cell}: card rect bbox unreadable`);
          }

          /* ---- S4 the card fits the visible band at rest ---- */
          if (cardExists && m.card.rect) {
            expect(`${cell}: the frame is at rest (scrollTop 0)`, m.scrollTop === 0, `scrollTop=${m.scrollTop}`);
            if (m.scrollTop !== 0) redRows.push(`${cell}: the frame is scrolled at rest (scrollTop ${m.scrollTop})`);
            const vis = m.card.rect.b <= m.frame.b - AIR && m.card.rect.t >= m.frame.t;
            expect(`${cell}: the card fits the visible band (−${AIR} px air)`, vis,
              `bottom ${m.card.rect.b} vs band ${m.frame.b}`);
            if (!vis) redRows.push(`${cell}: the card crosses the band (bottom ${m.card.rect.b} vs ${m.frame.b})`);
          }

          /* ---- S5 the 16 px rendered floor ---- */
          if (sumDrawn && m.sum.fontU && m.svg && m.svg.w) {
            const px = +((m.sum.fontU * m.svg.w) / 960).toFixed(2);
            expect(`${cell}: the sum renders ≥ ${PX_FLOOR} css px`, px >= PX_FLOOR, `${px} px (${m.sum.fontU} u × ${m.svg.w}/960)`);
            if (px < PX_FLOOR) redRows.push(`${cell}: the sum renders ${px} px < ${PX_FLOOR}`);
          }
        } catch (e) {
          failures++;
          redRows.push(`${cell}: ${String(e).slice(0, 120)}`);
          console.log(`✗ ${cell}: ${String(e).slice(0, 120)}`);
        }
        await ctx.close();
      }
    }

    const tag = process.env.IP_SUM_TAG || "run";
    const outDir = path.join(repo, "docs", "evidence", "D", "FL63-IP");
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, `law-${tag}.txt`), `# ip-address-sum-fit ${tag} — ${new Date().toISOString()}\nlocales: ${LOCALES.join("+")} vps: ${VPS.map((v) => v.w).join("/")} step: s3\nfailures: ${failures}\n${redRows.join("\n")}\n`);
    console.log(`\nfailures: ${failures} (law-${tag}.txt written)`);
  }
  await browser.close();
  if (server.stop) await server.stop();
}
process.exit(failures > 0 ? 1 : 0);
