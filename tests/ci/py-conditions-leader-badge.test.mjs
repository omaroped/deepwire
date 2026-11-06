/* ============================================================
   PY-CONDITIONS-LEADER-BADGE — S2 Leader Endpoint & S4 Nested Badge Law
   Brief lane py Item 4 (Director ORDERS 07:18):
   1. In s2, the red "skipped" leader endpoint must lie strictly
      inside the skipped else block's bounding box (else: / grade = "جيد").
      It must never point at the line that ran.
   2. In s2 at rest, the skipped else branch must be dimmed at both 390 and 360.
   3. In s4 at rest, the active line must be the entered nested block
      (line 2: badge = "نجم"), and badge must be present in the
      variables panel (logged_in True, score 95, badge "نجم").
   Matrix: s2 + s4 x {ar, en} x {390, 360}.
   ============================================================ */

import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const WIDTHS = [390, 360, 1440];
const HEIGHTS = { 390: 844, 360: 740, 1440: 900 };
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
        if (step === 2 && w >= 640) continue; /* s2 leader law is phone bounded-fit (390/360) */
        const tag = `s${step}-${lang}-${w}`;
        try {
          await page.goto(`${server.base}/${lang}/python/py-conditions?step=${step}`, { waitUntil: "load", timeout: 45000 });
          await page.waitForSelector("svg.dw-stage-svg", { timeout: 20000 });
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(1000); /* settle */

          if (step === 2) {
            /* S2 Probe: Leader endpoint inside skipped block's box; else branch dimmed */
            const probeRes = await page.evaluate(() => {
              const svg = document.querySelector("svg.dw-stage-svg:not(.amb-anim)") || document.querySelector("svg.dw-stage-svg");
              if (!svg) return { ok: false, reason: "no stage svg" };

              const codePanels = [...svg.querySelectorAll('g[data-dw-code="true"]')];
              const codeGroup = codePanels.find((g) => g.querySelector('rect[fill="var(--mod-python)"]') || g.querySelectorAll("text").length >= 5) || codePanels[0];
              if (!codeGroup) return { ok: false, reason: "no code group" };

              /* Locate skipped block: lines 3 (else:) and 4 (grade = "جيد") */
              const textEls = [...codeGroup.querySelectorAll("text")];
              if (textEls.length < 5) return { ok: false, reason: `expected 5 code lines, found ${textEls.length}` };

              const elseLineBox = textEls[3].getBoundingClientRect();
              const gradeLineBox = textEls[4].getBoundingClientRect();
              const codePanelBox = codeGroup.getBoundingClientRect();

              const skippedBox = {
                left: Math.min(elseLineBox.left, gradeLineBox.left) - 10,
                right: codePanelBox.right,
                top: elseLineBox.top - 4,
                bottom: gradeLineBox.bottom + 6,
              };

              /* Find skipped leader path */
              const paths = [...svg.querySelectorAll("path")];
              const leader = paths.find((p) => {
                const stroke = p.getAttribute("stroke") || "";
                const d = p.getAttribute("d") || "";
                const dash = p.getAttribute("stroke-dasharray") || "";
                return (dash.includes("6") || stroke.includes("danger") || stroke.includes("red") || stroke.includes("#ef4444")) && d.length > 5;
              });

              if (!leader) return { ok: false, reason: "no skipped leader path found", skippedBox };

              /* Extract endpoint of path */
              const d = leader.getAttribute("d") || "";
              /* Match last coordinate pair in d */
              const matches = [...d.matchAll(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)];
              if (matches.length === 0) return { ok: false, reason: `cannot parse path coordinates: ${d}` };
              const last = matches[matches.length - 1];
              const endPt = { x: parseFloat(last[1]), y: parseFloat(last[2]) };

              /* Check if leader endpoint is inside SVG coordinates for skipped block */
              /* In SVG 390x230 viewBox coordinates:
                 PyCodePanel is at x=16..234, row 3 is y=126..152, row 4 is y=152..178
                 Skipped block is x: 16..234, y: 126..178 */
              const svgSkippedBox = { left: 16, right: 234, top: 126, bottom: 178 };
              const endInside = endPt.x >= svgSkippedBox.left && endPt.x <= svgSkippedBox.right
                && endPt.y >= svgSkippedBox.top && endPt.y <= svgSkippedBox.bottom;

              /* Check if dimmed at rest */
              const dimRect = [...svg.querySelectorAll("rect")].find((r) => {
                const y = parseFloat(r.getAttribute("y") || "0");
                const h = parseFloat(r.getAttribute("height") || "0");
                return y >= 120 && y <= 135 && h >= 40 && h <= 55;
              });
              const isDimmed = dimRect && parseFloat(window.getComputedStyle(dimRect).opacity || "0") >= 0.5;

              return {
                ok: true,
                endPt,
                svgSkippedBox,
                endInside,
                isDimmed: !!isDimmed,
              };
            });

            totalChecks++;
            const { ok, endPt, svgSkippedBox, endInside, isDimmed, reason } = probeRes;
            if (!ok) {
              console.log(`✗ ${tag}: probe failed — ${reason}`);
              failures++;
              redRows.push(`${tag}: probe failed: ${reason}`);
            } else if (!endInside) {
              console.log(`✗ ${tag}: leader endpoint (${endPt?.x}, ${endPt?.y}) lies outside skipped block box [${svgSkippedBox.left}..${svgSkippedBox.right}, ${svgSkippedBox.top}..${svgSkippedBox.bottom}]`);
              failures++;
              redRows.push(`${tag}: leader endpoint (${endPt?.x}, ${endPt?.y}) outside skipped box`);
            } else if (!isDimmed) {
              console.log(`✗ ${tag}: skipped else branch is not dimmed at rest`);
              failures++;
              redRows.push(`${tag}: skipped branch not dimmed at rest`);
            } else {
              console.log(`✓ ${tag}: leader endpoint (${endPt?.x}, ${endPt?.y}) inside skipped else block & branch is dimmed`);
            }
          }

          if (step === 4) {
            /* S4 Probe: Active line is line 2 (badge = "نجم"), badge present in vars */
            const probeRes = await page.evaluate(() => {
              const svg = document.querySelector("svg.dw-stage-svg:not(.amb-anim)") || document.querySelector("svg.dw-stage-svg");
              if (!svg) return { ok: false, reason: "no stage svg" };

              const codePanels = [...svg.querySelectorAll('g[data-dw-code="true"]')];
              const codeGroup = codePanels.find((g) => g.querySelector('rect[fill="var(--mod-python)"]') || g.querySelectorAll("text").length >= 5) || codePanels[0];
              if (!codeGroup) return { ok: false, reason: "no code group" };

              /* Find highlight bar */
              const rects = [...codeGroup.querySelectorAll("rect")];
              const bar = codeGroup.querySelector('rect[fill="var(--mod-python)"]')
                || rects.find((r) => {
                  const b = r.getBoundingClientRect();
                  return b.width >= 150 && b.height >= 14 && b.height <= 30;
                });

              const textEls = [...codeGroup.querySelectorAll("text")].filter((t) => !/^\d+$/.test(t.textContent.trim()));
              let activeIndex = -1;
              if (bar) {
                const barBox = bar.getBoundingClientRect();
                for (let i = 0; i < textEls.length; i++) {
                  const tr = textEls[i].getBoundingClientRect();
                  if (barBox.top <= tr.bottom && barBox.bottom >= tr.top) {
                    activeIndex = i;
                    break;
                  }
                }
              }

              /* Check vars panel */
              const varsGroup = svg.querySelector('g[data-dw-vars="true"]');
              let badgeVal = null;
              if (varsGroup) {
                const varTexts = [...varsGroup.querySelectorAll("text")].map((t) => t.textContent.trim());
                for (let i = 0; i < varTexts.length; i++) {
                  if (varTexts[i] === "badge" || varTexts[i].startsWith("badge ")) {
                    badgeVal = varTexts[i + 1] || "";
                  }
                }
                if (!badgeVal) {
                  const full = varsGroup.textContent || "";
                  const m = full.match(/badge\s*[:=]\s*(\S+)/);
                  if (m) badgeVal = m[1];
                }
              }

              /* REOPEN 18:30 R2 — execution dot must be in gutter with >= 4px air to code text */
              const dot = svg.querySelector("circle.dw-glow-python") || svg.querySelector("circle[r='6.5']");
              const dotBox = dot ? dot.getBoundingClientRect() : null;
              const ifLine = textEls.find((t) => t.textContent.includes("if logged_in") || t.textContent.includes("logged_in"));
              const ifBox = ifLine ? ifLine.getBoundingClientRect() : null;
              const dotAir = (ifBox && dotBox) ? (ifBox.left - dotBox.right) : null;

              /* REOPEN 18:30 R2 — "أعمق" / "deeper" tag must have >= 4px air to highlight bar end */
              const tagEl = [...svg.querySelectorAll("text")].find(
                (t) => (t.textContent.trim() === "أعمق" || t.textContent.trim() === "deeper") && t.getAttribute("y") !== "18" && t.getAttribute("y") !== "36"
              );
              let tagAir = null;
              if (tagEl) {
                const tagBox = tagEl.getBoundingClientRect();
                const rects = [...svg.querySelectorAll("rect")];
                const matchBar = rects.find((r) => r.getAttribute("y") === "102" && r.getAttribute("width") === "188")
                  || rects.find((r) => {
                    const b = r.getBoundingClientRect();
                    return b.top <= tagBox.bottom && b.bottom >= tagBox.top && b.left < tagBox.left && b.width >= 100 && b.width <= 250;
                  });
                if (matchBar) {
                  const barBox = matchBar.getBoundingClientRect();
                  tagAir = barBox.right - tagBox.right;
                }
              }

              return {
                ok: true,
                activeIndex,
                activeLineText: textEls[activeIndex]?.textContent?.trim() || "",
                badgeVal,
                dotAir,
                dotRight: dotBox?.right ?? null,
                ifLeft: ifBox?.left ?? null,
                tagAir,
              };
            });

            totalChecks++;
            const { ok, activeIndex, activeLineText, badgeVal, dotAir, dotRight, ifLeft, tagAir, reason } = probeRes;
            let step4Ok = true;
            if (!ok) {
              console.log(`✗ ${tag}: probe failed — ${reason}`);
              failures++;
              redRows.push(`${tag}: probe failed: ${reason}`);
              step4Ok = false;
            } else {
              if (w < 640) {
                if (activeIndex !== 2) {
                  console.log(`✗ ${tag}: active line is ${activeIndex} ("${activeLineText}") — must be line 2 (badge = "نجم")`);
                  failures++;
                  redRows.push(`${tag}: active line ${activeIndex} ("${activeLineText}")`);
                  step4Ok = false;
                }
                if (!badgeVal || badgeVal === "—") {
                  console.log(`✗ ${tag}: badge variable missing or empty in vars panel (got: "${badgeVal}")`);
                  failures++;
                  redRows.push(`${tag}: badge missing in vars`);
                  step4Ok = false;
                }
              }
              if (dotAir !== null && dotAir < 4) {
                console.log(`✗ ${tag}: dot overlaps or air < 4px (${dotAir.toFixed(1)}px air; dot right ${dotRight?.toFixed(1)} vs text left ${ifLeft?.toFixed(1)})`);
                failures++;
                redRows.push(`${tag}: dot overlaps code text or air < 4px (${dotAir.toFixed(1)}px)`);
                step4Ok = false;
              }
              if (tagAir !== null && tagAir < 4) {
                console.log(`✗ ${tag}: deeper tag touches or air < 4px from highlight bar (${tagAir.toFixed(1)}px air)`);
                failures++;
                redRows.push(`${tag}: deeper tag air < 4px (${tagAir.toFixed(1)}px)`);
                step4Ok = false;
              }
              if (step4Ok) {
                console.log(`✓ ${tag}: nested block active (line 2) badge="${badgeVal}", dot in gutter (air=${dotAir?.toFixed(1)}px)${tagAir !== null ? `, deeper air=${tagAir?.toFixed(1)}px` : ""}`);
              }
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
  console.log(`PASS: py-conditions-leader-badge (${totalChecks}/${totalChecks} checks green)`);
  process.exit(0);
} else {
  console.log(`FAIL: py-conditions-leader-badge (${failures}/${totalChecks} failures):`);
  for (const r of redRows) console.log(`  - ${r}`);
  process.exit(1);
}
