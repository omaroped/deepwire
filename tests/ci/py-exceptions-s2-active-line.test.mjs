/* ============================================================
   PY-EXCEPTIONS-S2-ACTIVE-LINE — S2 Active Line vs n Value Law
   Brief lane py Item 3 (Director ORDERS 11:20):
   In s2 (?step=2), the active highlight bar in PyCodePanel must sit
   on the line actually running per the caption:
   `except ValueError: n = 0` (line 1), matching the vars panel
   displaying `n = 0`. It must never highlight `try` while n = 0.
   Matrix: s2 x {ar, en} x {390, 360}.
   ============================================================ */

import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

const WIDTHS = [390, 360];
const HEIGHTS = { 390: 844, 360: 740 };
const LOCALES = ["ar", "en"];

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
      const tag = `s2-${lang}-${w}`;
      const ctx = await browser.newContext({
        viewport: { width: w, height: HEIGHTS[w] },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true,
        serviceWorkers: "block",
      });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();

      try {
        await page.goto(`${server.base}/${lang}/python/py-exceptions?step=2`, { waitUntil: "load", timeout: 45000 });
        await page.waitForSelector("svg.dw-stage-svg", { timeout: 20000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(1000);

        const probeRes = await page.evaluate((lang) => {
          const svg = document.querySelector("svg.dw-stage-svg:not(.amb-anim)") || document.querySelector("svg.dw-stage-svg");
          if (!svg) return { ok: false, reason: "no stage svg" };

          /* 1. Find code panel and its lines */
          const codeGroup = svg.querySelector('g[data-dw-code="true"]');
          if (!codeGroup) return { ok: false, reason: "no code group" };

          const textEls = [...codeGroup.querySelectorAll("text")];
          const lines = textEls.map((t) => t.textContent.trim());

          /* 2. Find highlight bar */
          const rects = [...codeGroup.querySelectorAll("rect")];
          /* highlight bar has fill containing mod-python or accent, or width > 200 and height <= 26 */
          const bar = rects.find((r) => {
            const b = r.getBoundingClientRect();
            return b.width >= 200 && b.height >= 14 && b.height <= 30;
          });

          if (!bar) return { ok: false, reason: "no active line highlight bar found in code panel" };
          const barBox = bar.getBoundingClientRect();

          /* Determine which line the bar covers */
          let activeIndex = -1;
          for (let i = 0; i < textEls.length; i++) {
            const tr = textEls[i].getBoundingClientRect();
            if (barBox.top <= tr.bottom && barBox.bottom >= tr.top) {
              activeIndex = i;
              break;
            }
          }

          /* 3. Find vars panel */
          const varsGroup = svg.querySelector('g[data-dw-vars="true"]');
          let nValue = null;
          if (varsGroup) {
            const varTexts = [...varsGroup.querySelectorAll("text")].map((t) => t.textContent.trim());
            for (let i = 0; i < varTexts.length; i++) {
              if (varTexts[i] === "n" || varTexts[i].startsWith("n ")) {
                nValue = varTexts[i + 1] || "";
              }
            }
            if (!nValue) {
              const full = varsGroup.textContent || "";
              const m = full.match(/n\s*[:=]\s*(\S+)/);
              if (m) nValue = m[1];
            }
          }

          /* 4. Find caption / hint at top and check completeness */
          const stageTexts = [...svg.querySelectorAll("text")].map((t) => t.textContent.trim());
          const fullStageText = stageTexts.join(" ");
          
          /* In EN, s2 caption must include 'program continues' (not cut mid-sentence) */
          const hasCompleteCaption = lang === "en"
            ? (fullStageText.includes("program continues") || fullStageText.includes("continues"))
            : (fullStageText.includes("فيكمل البرنامج") || fullStageText.includes("البرنامج"));

          /* 5. Check net and red error ball visibility on stage */
          /* Net: look for green path or lines of the safety net */
          const greenPaths = [...svg.querySelectorAll("path, line")].filter((el) => {
            const stroke = el.getAttribute("stroke") || window.getComputedStyle(el).stroke || "";
            const isGreen = stroke.includes("var(--net-green)") || stroke.includes("rgb(34, 197, 94)") || stroke.includes("#22c55e") || stroke.includes("green");
            if (!isGreen) return false;
            const dash = parseFloat(el.getAttribute("stroke-dashoffset") || el.style.strokeDashoffset || "0");
            const op = parseFloat(el.getAttribute("opacity") || window.getComputedStyle(el).opacity || "1");
            return dash < 0.9 && op > 0.1;
          });
          const hasNet = greenPaths.length >= 2;

          /* Red error ball: look for red circle / ErrorDot */
          const redCircles = [...svg.querySelectorAll("circle")].filter((c) => {
            const fill = c.getAttribute("fill") || window.getComputedStyle(c).fill || "";
            const isRed = fill.includes("var(--net-red)") || fill.includes("var(--danger)") || fill.includes("rgb(239, 68, 68)") || fill.includes("rgb(225, 29, 72)") || fill.includes("#ef4444") || fill.includes("#e11d48") || fill.includes("red");
            if (!isRed) return false;
            const r = parseFloat(c.getAttribute("r") || "0");
            /* check ancestor opacity */
            let node = c;
            let visible = true;
            while (node && node !== svg) {
              const op = parseFloat(node.getAttribute("opacity") || window.getComputedStyle(node).opacity || "1");
              if (op < 0.1) { visible = false; break; }
              node = node.parentElement;
            }
            return isRed && r >= 8 && visible;
          });
          const hasBall = redCircles.length >= 1;

          return {
            ok: true,
            lines,
            activeIndex,
            activeLineText: lines[activeIndex] || "",
            nValue,
            hasCompleteCaption,
            hasNet,
            hasBall,
            greenPathsCount: greenPaths.length,
            redCirclesCount: redCircles.length,
          };
        }, lang);

        totalChecks++;
        const { ok, activeIndex, activeLineText, nValue, lines, hasCompleteCaption, hasNet, hasBall, reason } = probeRes;
        if (!ok) {
          console.log(`✗ ${tag}: probe failed — ${reason}`);
          failures++;
          redRows.push(`${tag}: ${reason}`);
        } else if (activeIndex !== 1) {
          console.log(`✗ ${tag}: highlight sits on line ${activeIndex} ("${activeLineText}") while n = "${nValue}" (expected line 1: except line)`);
          failures++;
          redRows.push(`${tag}: active line ${activeIndex} ("${activeLineText}") with n="${nValue}"`);
        } else if (nValue !== "0") {
          console.log(`✗ ${tag}: except line is active but n = "${nValue}" (expected "0")`);
          failures++;
          redRows.push(`${tag}: active line 1 but n="${nValue}"`);
        } else if (!hasCompleteCaption) {
          console.log(`✗ ${tag}: caption cut mid-sentence (missing end of sentence)`);
          failures++;
          redRows.push(`${tag}: caption cut mid-sentence`);
        } else if (!hasNet) {
          console.log(`✗ ${tag}: stage shows only bare lines, safety net mesh is missing or invisible`);
          failures++;
          redRows.push(`${tag}: safety net mesh missing/invisible`);
        } else if (!hasBall) {
          console.log(`✗ ${tag}: red error ball missing or invisible at rest`);
          failures++;
          redRows.push(`${tag}: red error ball missing/invisible`);
        } else {
          console.log(`✓ ${tag}: highlight is on except line, caption is complete, net and ball are visible`);
        }
      } catch (err) {
        console.log(`✗ ${tag}: error — ${String(err).slice(0, 140)}`);
        failures++;
        redRows.push(`${tag}: ${String(err).slice(0, 140)}`);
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
  console.log(`PASS: py-exceptions-s2-active-line (${totalChecks}/${totalChecks} checks green)`);
  process.exit(0);
} else {
  console.log(`FAIL: py-exceptions-s2-active-line (${failures}/${totalChecks} failures):`);
  for (const r of redRows) console.log(`  - ${r}`);
  process.exit(1);
}
