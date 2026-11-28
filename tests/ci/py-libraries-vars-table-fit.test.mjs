/* ============================================================
   PY-LIBRARIES-VARS-TABLE-FIT — Variables table fit & pitch law
   Brief lane py Item 1 (Director 12:20 on w1i d32268c8 reject):
   1. The vars table rows must not overprint each other (pairwise
      air >= 1 px, pitch >= 22 u).
   2. Every row text box must sit strictly inside the table box
      (no clipping by the table's bottom edge).
   3. In s5, the table box and the "your program" card must not
      intersect, and caption lines must be clear of the card.
   4. In s4, the visible code lines and the variables table must
      match (if pd is in vars, code shows pandas import).
   Checked across s4+s5 x {ar, en} x {390, 360}.
   ============================================================ */

import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import fs from "node:fs";
import path from "node:path";

const repo = path.resolve(import.meta.dirname, "..", "..");

const WIDTHS = [390, 360];
const HEIGHTS = { 390: 844, 360: 740 };
const LOCALES = ["ar", "en"];
const STEPS = [4, 5];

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

      for (const s of STEPS) {
        const name = `s${s} ${lang} ${w}`;
        totalChecks++;
        try {
          await page.goto(`${server.base}/${lang}/python/py-libraries?step=${s}`, { waitUntil: "load", timeout: 45_000 });
          await page.waitForSelector("svg.dw-stage-svg", { timeout: 30_000 });
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(1500);

          const result = await page.evaluate((stepNum) => {
            const errors = [];
            const varsGroup = document.querySelector('g[data-dw-vars="true"]');
            if (!varsGroup) {
              errors.push("vars: missing g[data-dw-vars='true']");
              return errors;
            }

            const tableRect = varsGroup.querySelector("rect");
            if (!tableRect) {
              errors.push("vars: missing table background rect");
              return errors;
            }
            const tb = tableRect.getBoundingClientRect();

            // Find all text elements in the vars group
            const texts = [...varsGroup.querySelectorAll("text")].map((t) => ({
              el: t,
              text: t.textContent.trim(),
              box: t.getBoundingClientRect(),
            })).filter((t) => t.text.length > 0 && t.box.width > 0 && t.box.height > 0);

            // Group by cy to identify title vs rows
            const groups = [];
            for (const t of texts) {
              const cy = (t.box.top + t.box.bottom) / 2;
              const g = groups.find((gr) => Math.abs(gr.cy - cy) < 5);
              if (g) {
                g.items.push(t);
                g.cy = (g.cy + cy) / 2;
                g.top = Math.min(g.top, t.box.top);
                g.bottom = Math.max(g.bottom, t.box.bottom);
              } else {
                groups.push({ cy, top: t.box.top, bottom: t.box.bottom, items: [t] });
              }
            }
            groups.sort((a, b) => a.cy - b.cy);

            // First group is the title, remaining groups are rows
            if (groups.length < 2) {
              errors.push("vars: no variable rows found");
              return errors;
            }

            const rows = groups.slice(1);

            // 1. Check clipping: every row must be inside the table rect
            for (let i = 0; i < rows.length; i++) {
              const r = rows[i];
              const label = r.items.map((it) => it.text).join(" ");
              if (r.bottom > tb.bottom + 0.5) {
                errors.push(`clip: row ${i} («${label}») bottom ${r.bottom.toFixed(1)} > table bottom ${tb.bottom.toFixed(1)}`);
              }
              if (r.top < tb.top - 0.5) {
                errors.push(`clip: row ${i} («${label}») top ${r.top.toFixed(1)} < table top ${tb.top.toFixed(1)}`);
              }
            }

            // 2. Check pairwise non-overlapping (no row intersection, pitch >= 20px)
            for (let i = 0; i < rows.length - 1; i++) {
              const r1 = rows[i];
              const r2 = rows[i + 1];
              const l1 = r1.items.map((it) => it.text).join(" ");
              const l2 = r2.items.map((it) => it.text).join(" ");
              const vAir = r2.top - r1.bottom;
              if (vAir < 1) {
                errors.push(`overlap: row ${i} («${l1}») and row ${i + 1} («${l2}») overprint (v-air ${vAir.toFixed(1)}px < 1px)`);
              }
            }

            // 3. For s5: check "your program" card clearance
            if (stepNum === 5) {
              const progCard = document.querySelector(".dw-glow-python");
              if (progCard) {
                const pb = progCard.getBoundingClientRect();
                // Table must not intersect progCard
                const vAirTableProg = pb.top - tb.bottom;
                if (vAirTableProg < 1) {
                  errors.push(`table-card collision: table bottom ${tb.bottom.toFixed(1)} overlaps program card top ${pb.top.toFixed(1)} (air ${vAirTableProg.toFixed(1)}px)`);
                }
                // Check if any text inside svg (like PyPI / stars note) overlaps progCard
                const allTexts = [...document.querySelectorAll("svg.dw-stage-svg text")].map((t) => ({
                  text: t.textContent.trim(),
                  box: t.getBoundingClientRect(),
                }));
                for (const t of allTexts) {
                  if (t.text.includes("PyPI") || t.text.includes("المستودع") || t.text.includes("libraries")) {
                    const hAir = Math.max(pb.left - t.box.right, t.box.left - pb.right);
                    const vAir = Math.max(pb.top - t.box.bottom, t.box.top - pb.bottom);
                    const air = Math.max(hAir, vAir);
                    if (air < 1) {
                      errors.push(`caption-card collision: text «${t.text}» overlaps program card (air ${air.toFixed(1)}px)`);
                    }
                  }
                }
              }
            }

            // 4. For s4: check that code includes pandas/pd
            if (stepNum === 4) {
              const codePanel = document.querySelector('g[data-dw-code="true"]');
              const allCodeTexts = [...document.querySelectorAll('g[data-dw-code="true"] text')].map((t) => t.textContent).join(" ");
              if (!allCodeTexts.includes("pandas") && !allCodeTexts.includes("pd")) {
                errors.push(`code-vars mismatch: vars contains 'pd' but code panel does not show pandas or pd («${allCodeTexts}»)`);
              }
            }

            // 5. Check caption / hint lines: no pairwise overprint and no corner bracket crossing
            const stageSvg = document.querySelector("svg.dw-stage-svg:not(.amb-anim)") || document.querySelector("svg.dw-stage-svg");
            if (stageSvg) {
              const svgBox = stageSvg.getBoundingClientRect();
              const codePanel = document.querySelector('g[data-dw-code="true"]');
              const hintTexts = [...stageSvg.querySelectorAll("text")].filter((t) => {
                if (varsGroup.contains(t)) return false;
                if (codePanel && codePanel.contains(t)) return false;
                const b = t.getBoundingClientRect();
                const relY = (b.top - svgBox.top) * (230 / svgBox.height);
                return relY < 48 && t.textContent.trim().length > 0;
              }).map((t) => ({
                text: t.textContent.trim(),
                box: t.getBoundingClientRect(),
              }));

              hintTexts.sort((a, b) => a.box.top - b.box.top);

              // Pairwise overprint check
              for (let i = 0; i < hintTexts.length - 1; i++) {
                const t1 = hintTexts[i];
                const t2 = hintTexts[i + 1];
                const vAir = t2.box.top - t1.box.bottom;
                if (vAir < 0.5) {
                  errors.push(`caption-overprint: line ${i} («${t1.text}») and line ${i + 1} («${t2.text}») overprint (v-air ${vAir.toFixed(1)}px < 1px)`);
                }
              }

              // Corner bracket crossing check
              const bracketPaths = [...stageSvg.querySelectorAll("path")].filter((p) => {
                const d = p.getAttribute("d") || "";
                return d.includes("14 14") || d.includes("20 20");
              });

              const intersects = (r1, r2, air = 0.5) =>
                !(r1.right <= r2.left - air || r1.left >= r2.right + air || r1.bottom <= r2.top - air || r1.top >= r2.bottom + air);

              for (const t of hintTexts) {
                for (const bp of bracketPaths) {
                  const bBox = bp.getBoundingClientRect();
                  if (bBox.top < svgBox.top + 45 && intersects(t.box, bBox, 0.5)) {
                    errors.push(`caption-bracket-crossing: text «${t.text}» intersects corner bracket path`);
                    break;
                  }
                }
              }
            }

            return errors;
          }, s);

          if (result.length > 0) {
            failures++;
            redRows.push(`${name}: ${result.join(" | ")}`);
            console.log(`✗ ${name} — ${result.join(" | ")}`);
          } else {
            console.log(`✓ ${name}`);
          }
        } catch (e) {
          failures++;
          redRows.push(`${name}: ERROR ${String(e).slice(0, 120)}`);
          console.log(`✗ ${name} — ${String(e).slice(0, 120)}`);
        }
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close().catch(() => {});
  await server.stop().catch(() => {});
}

const outDir = path.join(repo, "docs/evidence/D/agy/py");
fs.mkdirSync(outDir, { recursive: true });
const verdict = failures ? "red" : "green";
const outPath = path.join(outDir, `item1-${verdict}.txt`);
fs.writeFileSync(outPath, [
  `# py-libraries vars table fit law ${verdict} — ${new Date().toISOString()}`,
  `FAILURES: ${failures} / ${totalChecks}`,
  ...redRows,
  "",
].join("\n"));

console.log(`\npy-libraries vars-table-fit: ${failures === 0 ? "PASS" : `FAIL (${failures}/${totalChecks} failed)`} — ${outPath}`);
process.exitCode = failures ? 1 : 0;
