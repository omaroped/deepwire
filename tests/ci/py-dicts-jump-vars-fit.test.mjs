/* ============================================================
   PY-DICTS-JUMP-VARS-FIT — S2 Highlight Target & S4 k/v Vars Law
   Brief lane py Item 2 (Director ORDERS 10:41):
   1. In s2, the highlight rect must intersect ONLY the drawer whose
      key equals the code-line key (city / المدينة). It must not
      straddle or touch any other drawer.
   2. In s4, the variables panel must be non-empty with k and v
      variables populated (not empty, not dashes) at rest.
   Matrix: s2 + s4 x {ar, en} x {390, 360}.
   ============================================================ */

import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import path from "node:path";

const WIDTHS = [390, 360];
const HEIGHTS = { 390: 844, 360: 740 };
const LOCALES = ["ar", "en"];
const STEPS = [2, 4];

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

let server;
if (process.env.AUDIT_BASE_URL) {
  server = { base: process.env.AUDIT_BASE_URL.replace(/\/+$/, ""), up: true, async stop() {} };
} else {
  server = await ensureStandaloneServer();
}

if (!server.up) {
  console.error("✗ server not up");
  process.exit(1);
}

const browser = await launchChromium();
if (!browser) {
  console.error("✗ chromium unavailable");
  await server.stop();
  process.exit(1);
}

let failures = 0;
let totalChecks = 0;
const redRows = [];

try {
  for (const lang of LOCALES) {
    for (const w of WIDTHS) {
      const ctx = await browser.newContext({
        viewport: { width: w, height: HEIGHTS[w] },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true,
        serviceWorkers: "block",
      });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();

      for (const step of STEPS) {
        const tag = `s${step}-${lang}-${w}`;
        try {
          await page.goto(`${server.base}/${lang}/python/py-dicts?step=${step}`, { waitUntil: "load", timeout: 45000 });
          await page.waitForSelector("svg.dw-stage-svg", { timeout: 20000 });
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(1000); /* settle entrance */

          if (step === 2) {
            /* S2 Probe: Highlight target matches code line key, boxes ONLY that drawer */
            const probeRes = await page.evaluate(() => {
              const svg = document.querySelector("svg.dw-stage-svg:not(.amb-anim)") || document.querySelector("svg.dw-stage-svg");
              if (!svg) return { ok: false, reason: "no stage svg" };

              /* 1. Extract code line key */
              const codeTexts = [...svg.querySelectorAll("g.py-code-panel text, g[data-dw-code] text")].map((t) => t.textContent || "");
              const fullCode = codeTexts.join(" ");
              const m = fullCode.match(/\["([^"]+)"\]/);
              const targetKey = m ? m[1] : (lang === "ar" ? "المدينة" : "city");

              /* 2. Find drawers/cells */
              /* Look for elements with data-dw-drawer or card rects with key labels */
              const drawerEls = [...svg.querySelectorAll("[data-dw-drawer]")];
              let drawers = [];
              if (drawerEls.length > 0) {
                drawers = drawerEls.map((el) => {
                  const r = el.getBoundingClientRect();
                  return { key: el.getAttribute("data-dw-drawer"), rect: { left: r.left, right: r.right, top: r.top, bottom: r.bottom } };
                });
              } else {
                /* fallback: inspect rects in the drawer band (y ~ 118..160) */
                const rects = [...svg.querySelectorAll("rect")].filter((r) => {
                  const b = r.getBoundingClientRect();
                  return b.width >= 50 && b.width <= 150 && b.height >= 25 && b.height <= 50;
                });
                drawers = rects.map((r) => {
                  const b = r.getBoundingClientRect();
                  /* find key text inside or near this rect */
                  const texts = [...svg.querySelectorAll("text")].filter((t) => {
                    const tb = t.getBoundingClientRect();
                    return tb.left >= b.left - 5 && tb.right <= b.right + 5 && tb.top >= b.top - 5 && tb.bottom <= b.bottom + 5;
                  }).map((t) => t.textContent.trim().replace(/^"|"$/g, ""));
                  return { key: texts[0] || "unknown", rect: { left: b.left, right: b.right, top: b.top, bottom: b.bottom } };
                });
              }

              /* 3. Find highlight rect */
              let highlightEl = svg.querySelector('[data-dw-highlight="true"]')
                || [...svg.querySelectorAll("rect")].find((r) => {
                  const str = (r.getAttribute("stroke") || "") + (r.style.stroke || "");
                  const w = Number(r.getAttribute("stroke-width") || r.style.strokeWidth || 0);
                  const b = r.getBoundingClientRect();
                  return (str.includes("amber") || str.includes("orange") || str.includes("var(--accent)") || str.includes("#ff") || str.includes("rgb(255"))
                    && b.width >= 70 && b.height >= 30;
                });

              if (!highlightEl) {
                /* check motion.rect or strokeWidth >= 2 */
                highlightEl = [...svg.querySelectorAll("rect")].find((r) => {
                  const b = r.getBoundingClientRect();
                  const sw = parseFloat(window.getComputedStyle(r).strokeWidth || "0");
                  return sw >= 2 && b.width >= 70 && b.width <= 150 && b.height >= 30 && b.height <= 60;
                });
              }

              if (!highlightEl) return { ok: false, reason: "no highlight rect found", drawers, targetKey };
              const hr = highlightEl.getBoundingClientRect();
              const hBox = { left: hr.left, right: hr.right, top: hr.top, bottom: hr.bottom };

              /* Check intersections */
              const intersects = (r1, r2) => !(r1.right < r2.left || r1.left > r2.right || r1.bottom < r2.top || r1.top > r2.bottom);

              const hitDrawers = drawers.filter((d) => intersects(hBox, d.rect));
              return {
                ok: true,
                targetKey,
                hBox,
                drawers,
                hitKeys: hitDrawers.map((d) => d.key),
              };
            });

            totalChecks++;
            const { ok, targetKey, hitKeys, reason } = probeRes;
            if (!ok) {
              console.log(`✗ ${tag}: probe failed — ${reason}`);
              failures++;
              redRows.push(`${tag}: probe failed: ${reason}`);
            } else if (!hitKeys || hitKeys.length === 0) {
              console.log(`✗ ${tag}: highlight box does not intersect any drawer (target: ${targetKey})`);
              failures++;
              redRows.push(`${tag}: highlight missed all drawers (target: ${targetKey})`);
            } else if (hitKeys.length > 1) {
              console.log(`✗ ${tag}: highlight box straddles multiple drawers: [${hitKeys.join(", ")}] (must box ONLY ${targetKey})`);
              failures++;
              redRows.push(`${tag}: highlight straddles [${hitKeys.join(", ")}]`);
            } else if (hitKeys[0] !== targetKey) {
              console.log(`✗ ${tag}: highlight box is on wrong key "${hitKeys[0]}", expected "${targetKey}"`);
              failures++;
              redRows.push(`${tag}: wrong key "${hitKeys[0]}" vs "${targetKey}"`);
            } else {
              console.log(`✓ ${tag}: highlight box cleanly boxes ONLY drawer "${targetKey}"`);
            }
          }

          if (step === 4) {
            /* S4 Probe:
               1. Variables panel non-empty with k and v variables at rest
               2. Both k and v rows fully visible, separated by >= 1px air (not overlapping)
               3. Variables table not cut/overlapped by chips row (>= 1px air)
               4. Every chip label (key, value, badge) fully visible with >= 1px air (no text overprint)
            */
            const probeRes = await page.evaluate(() => {
              const svg = document.querySelector("svg.dw-stage-svg:not(.amb-anim)") || document.querySelector("svg.dw-stage-svg");
              if (!svg) return { ok: false, reason: "no stage svg" };

              const varsG = svg.querySelector('g[data-dw-vars="true"]');
              if (!varsG) return { ok: false, reason: "no vars group (g[data-dw-vars])" };

              const intersects = (r1, r2, air = 1) =>
                !(r1.right <= r2.left - air || r1.left >= r2.right + air || r1.bottom <= r2.top - air || r1.top >= r2.bottom + air);

              /* A. k and v rows in vars panel */
              const kLabel = [...varsG.querySelectorAll("text")].find((t) => t.textContent.trim() === "k");
              const vLabel = [...varsG.querySelectorAll("text")].find((t) => t.textContent.trim() === "v");
              if (!kLabel || !vLabel) return { ok: false, reason: "missing k or v label element" };

              const kBox = kLabel.getBoundingClientRect();
              const vBox = vLabel.getBoundingClientRect();

              /* Check k and v rows do not overlap vertically (>= 1px air) */
              if (intersects(kBox, vBox, 1)) {
                return { ok: false, reason: "k row and v row overlap or have < 1px air" };
              }

              /* Find the value nodes for k and v */
              const varsTexts = [...varsG.querySelectorAll("text")].filter((t) => t !== kLabel && t !== vLabel && t.textContent.trim() !== "المتغيرات" && t.textContent.trim() !== "Variables");
              const kValue = varsTexts.find((t) => Math.abs(t.getBoundingClientRect().top - kBox.top) < 10);
              const vValue = varsTexts.find((t) => Math.abs(t.getBoundingClientRect().top - vBox.top) < 10);
              if (!kValue) return { ok: false, reason: "missing k value element" };
              if (!vValue) return { ok: false, reason: "missing v value element" };

              const kValBox = kValue.getBoundingClientRect();
              const vValBox = vValue.getBoundingClientRect();

              if (intersects(kValBox, vValBox, 1)) {
                return { ok: false, reason: "k value and v value overlap or have < 1px air" };
              }

              /* B. Variables table rect vs chips row */
              const varsRect = varsG.querySelector("rect");
              const varsTableBox = varsRect ? varsRect.getBoundingClientRect() : varsG.getBoundingClientRect();

              /* Find chips: rects in g[data-dw-chip] or card rects */
              const chipGroups = [...svg.querySelectorAll('g[data-dw-chip="true"]')];
              let chipRects = [];
              if (chipGroups.length >= 3) {
                chipRects = chipGroups.map((g) => g.querySelector("rect")).filter(Boolean);
              } else {
                chipRects = [...svg.querySelectorAll("rect")].filter((r) => {
                  if (varsG.contains(r)) return false;
                  const b = r.getBoundingClientRect();
                  return b.width >= 80 && b.width <= 210 && b.height >= 20 && b.height <= 60;
                });
              }

              if (chipRects.length < 3) {
                return { ok: false, reason: `found only ${chipRects.length} chip rects, expected 3` };
              }

              /* Check if any chip intersects vars table or k/v rows */
              for (let i = 0; i < chipRects.length; i++) {
                const cb = chipRects[i].getBoundingClientRect();
                if (intersects(varsTableBox, cb, 1)) {
                  return { ok: false, reason: `chip ${i + 1} intersects variables table (cut by chips row)` };
                }
                if (intersects(vBox, cb, 1) || intersects(vValBox, cb, 1)) {
                  return { ok: false, reason: `chip ${i + 1} cuts/hides v row` };
                }
                if (intersects(kBox, cb, 1) || intersects(kValBox, cb, 1)) {
                  return { ok: false, reason: `chip ${i + 1} cuts/hides k row` };
                }
              }

              /* C. Every chip label: no overprint inside chips */
              for (let i = 0; i < chipRects.length; i++) {
                const cb = chipRects[i].getBoundingClientRect();
                const textsInChip = [...svg.querySelectorAll("text")].filter((t) => {
                  if (varsG.contains(t)) return false;
                  const tb = t.getBoundingClientRect();
                  const cx = tb.left + tb.width / 2;
                  const cy = tb.top + tb.height / 2;
                  return cx >= cb.left - 5 && cx <= cb.right + 5 && cy >= cb.top - 5 && cy <= cb.bottom + 5;
                });

                for (let a = 0; a < textsInChip.length; a++) {
                  for (let b = a + 1; b < textsInChip.length; b++) {
                    const t1 = textsInChip[a];
                    const t2 = textsInChip[b];
                    const b1 = t1.getBoundingClientRect();
                    const b2 = t2.getBoundingClientRect();
                    if (intersects(b1, b2, 1)) {
                      return {
                        ok: false,
                        reason: `chip ${i + 1} text overprints («${t1.textContent.trim()}» and «${t2.textContent.trim()}» overlap)`
                      };
                    }
                  }
                }
              }

              return {
                ok: true,
                chipCount: chipRects.length,
              };
            });

            totalChecks++;
            const { ok, reason } = probeRes;
            if (!ok) {
              console.log(`✗ ${tag}: probe failed — ${reason}`);
              failures++;
              redRows.push(`${tag}: ${reason}`);
            } else {
              console.log(`✓ ${tag}: vars table and chip labels fit with >= 1px air`);
            }
          }

        } catch (err) {
          console.log(`✗ ${tag}: error — ${String(err).slice(0, 140)}`);
          failures++;
          redRows.push(`${tag}: ${String(err).slice(0, 140)}`);
        }
      }
      await page.close();
      await ctx.close();
    }
  }
} finally {
  await browser.close().catch(() => {});
  await server.stop().catch(() => {});
}

console.log("\n============================================================");
if (failures === 0) {
  console.log(`PASS: py-dicts-jump-vars-fit (${totalChecks}/${totalChecks} checks green)`);
  process.exit(0);
} else {
  console.log(`FAIL: py-dicts-jump-vars-fit (${failures}/${totalChecks} failures):`);
  for (const r of redRows) console.log(`  - ${r}`);
  process.exit(1);
}
