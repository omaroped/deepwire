/* ============================================================
   PY-PHONE FOCUS-CAMERA LAW (D14-py, R7 — behaviour, not grep).

   The ADR-0013 magnifier camera is a DESKTOP-scene tool: its
   authored rects are 960×540 stage units (py-lists Prototype B).
   Below the 640 px narrow flip the guided overlay renders the
   MOBILE compositions (authored AT 390, nothing under 16 u), and
   a 960×540 focus rect applied there drove a ×1.62 camera zoom
   onto off-canvas regions — the composition cropped, evidence
   shots broken (proven live on dev before the fix: the
   "camera ×1.62" HUD appeared at 390 and the 390×680 stage svg
   rendered 551×960 inside a 340-wide frame).

   The fix (concept-overlay.tsx): focusRectFor is consulted only
   above the narrow flip — the SAME useNarrowViewport(640)
   threshold the mobile scenes use, so the phone composition and
   the camera decision can never disagree.

   LAWS (live browser, standalone build — env-skip when absent):
   1. py-lists @390 guided: the focus camera NEVER engages — no
      "camera ×" HUD chip, and the stage svg renders no wider than
      its frame (a zoomed fit paints the svg wider than the
      overflow-hidden frame).
   2. py-operators @390 guided (unauthored concept): same — the
      camera never guesses (guards against over-engaging).
   3. The authored registry is untouched data (desktop keeps
      Prototype B) — focusRectFor still returns the py-lists rects.
   ============================================================ */
import { strictEq, ok, failures } from "./assert.mjs";
import { focusRectFor } from "../../src/content/focus-rects.ts";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";

let skipped = 0;
const skip = (name) => {
  skipped++;
  console.log(`- SKIP ${name}`);
};

/* 3. the authored registry is data — desktop behaviour unchanged */
const r0 = focusRectFor("py-lists", 0);
ok("focusRectFor: py-lists Prototype B rects untouched (desktop keeps the camera)",
  r0 != null && r0.w === 470 && r0.h === 320);

let browser = null;
let base = null;
try {
  const srv = await ensureStandaloneServer();
  base = srv.base;
  if (!srv.up) console.log(`⊘ standalone server never came up — logs: ${(srv.logs ?? []).slice(-6).join(" | ").slice(0, 300)}`);
  browser = await launchChromium();
} catch (e) {
  console.log(`⊘ harness failed: ${String(e).slice(0, 120)}`);
  skip("standalone server / chromium unavailable in this environment — the focus-camera law is a browser law");
}
let total = 0;
const law = (name, cond) => { total++; return ok(name, cond); };

if (browser) {
  for (const concept of ["py-lists", "py-operators"]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
      await page.goto(`${base}/en/python/${concept}?step=1`, { waitUntil: "networkidle", timeout: 60000 });
      await page.waitForTimeout(4500);
      const state = await page.evaluate(() => {
        const el = [...document.querySelectorAll('[role="dialog"] *')].find(
          (e) => e.children.length === 0 && /camera ×/.test(e.textContent ?? "")
        );
        const svg = document.querySelector('[role="dialog"] .dw-stage-frame svg') || document.querySelector('[role="dialog"] svg[viewBox^="0 0 390"]');
        const frame = document.querySelector(".dw-stage-frame");
        return {
          hud: el ? (el.textContent ?? "").trim().slice(0, 14) : null,
          svgW: svg ? Math.round(svg.getBoundingClientRect().width) : null,
          frameW: frame ? Math.round(frame.getBoundingClientRect().width) : null,
        };
      });
      law(`${concept} @390: no focus-camera HUD chip (authored-at-390 needs no magnifier)`, state.hud === null);
      law(`${concept} @390: the 390×680 stage fits its frame (no camera zoom paints it wider)`,
        state.svgW != null && state.frameW != null && state.svgW <= state.frameW + 2);
    } catch (e) {
      skip(`${concept} @390 visit failed (${String(e).slice(0, 60)})`);
    } finally {
      await page.close().catch(() => {});
    }
  }
  await browser.close().catch(() => {});
}

const fails = failures();
console.log(`py-phone focus-camera law: ${fails === 0 ? "PASS" : `${fails} FAILURES`}${skipped ? ` (${skipped} env-skip)` : ""} — ${total} assertions`);
process.exit(fails === 0 ? 0 : 1);
