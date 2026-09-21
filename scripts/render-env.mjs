#!/usr/bin/env node

/* ============================================================
   S101 — The pinned renderer, as code.

   ONE module owns every rendering-relevant constant. visual-capture
   and visual-regress import from here — divergence in render
   settings between the two is how goldens stop meaning anything.

   The plan's Docker image (docker/render/Dockerfile) is the
   transport for these constants on a laptop/CI machine. This sandbox
   has no Docker daemon (recorded in PROGRESS.md), so the constants
   live here where BOTH capture and regress are forced to share them,
   and the fingerprint check refuses a run whose environment does not
   match the committed render-pin.json (skip-is-honest, S115).

   Flags (one-line reason each):
     --force-color-profile=srgb          → identical color interpretation across machines
     --disable-lcd-text                  → no subpixel RGB fringes (screen-geometry dependent)
     --disable-font-subpixel-positioning → glyph advances quantized to whole pixels
     --font-render-hinting=none          → hinting varies by platform/version; remove the variance
     --use-gl=swiftshader                → software raster, identical on any GPU/driver
   DPR is pinned to 1 (deviceScaleFactor) and fonts load ONLY through
   the app's self-hosted @font-face (next/font) — never the system.
   ============================================================ */

export const LAUNCH_ARGS = [
  "--force-color-profile=srgb",
  "--disable-lcd-text",
  "--disable-font-subpixel-positioning",
  "--font-render-hinting=none",
  "--use-gl=swiftshader",
];

export const VIEWPORT = { width: 1100, height: 800 };
export const DEVICE_SCALE_FACTOR = 1;

export function launchOptions() {
  return { args: LAUNCH_ARGS };
}

export function contextOptions() {
  return { viewport: VIEWPORT, deviceScaleFactor: DEVICE_SCALE_FACTOR };
}

/* ---------- environment fingerprint ---------- */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PIN_PATH = path.resolve(__dirname, "../tests/visual/render-pin.json");

export async function fingerprint() {
  const { chromium } = await import("playwright");
  let chromiumVersion = "unknown";
  try {
    chromiumVersion = chromium.executablePath().match(/chromium(_headless_shell)?-(\d+)/)?.[2] ?? "unknown";
  } catch {
    /* headless-shell resolution failures must not crash the fingerprint */
  }
  let playwrightVersion = "unknown";
  try {
    playwrightVersion = require("playwright/package.json").version;
  } catch {
    /* keep going */
  }
  return {
    node: process.version,
    playwright: playwrightVersion,
    chromium: chromiumVersion,
    launchArgs: LAUNCH_ARGS,
    viewport: VIEWPORT,
    deviceScaleFactor: DEVICE_SCALE_FACTOR,
  };
}

/* S115's skip-is-honest rule, enforced at the door:
   - pin file absent  → proceed (first capture writes it) but say so loudly (UNPINNED)
   - pin file matches → proceed silently (PINNED)
   - pin file differs → REFUSE unless --unpinned is passed explicitly (UNPINNED, loud)
   Returns the fingerprint PLUS `pinned: boolean` — callers annotate their evidence
   with it, and regress refuses --promote from any unpinned run: an unpinned golden
   run manufactures false confidence, the most dangerous product a quality system
   can output. CI jobs pass --skip-if-unpinned to SKIP with an annotation when the
   pinned runner is down — skipped-and-said, never silently unpinned. */
export async function assertPinnedOrFlag(argv, scriptName) {
  const current = await fingerprint();
  if (!fs.existsSync(PIN_PATH)) {
    console.log(`  ⚠ ${scriptName}: no render-pin.json yet — environment is UNPINNED. Run scripts/render-pin.mjs to commit the fingerprint.`);
    return { ...current, pinned: false };
  }
  const committed = JSON.parse(fs.readFileSync(PIN_PATH, "utf8")).fingerprint;
  const diffs = [];
  for (const k of Object.keys(committed)) {
    if (JSON.stringify(committed[k]) !== JSON.stringify(current[k])) diffs.push(`${k}: ${JSON.stringify(committed[k])} → ${JSON.stringify(current[k])}`);
  }
  if (diffs.length) {
    if (argv.includes("--skip-if-unpinned")) {
      /* S115: the honest CI answer — SKIP with an annotation, never run unpinned.
         Exit 0: the job did not fail; the evidence gap is loudly declared instead. */
      console.log(`\n⏭  SKIPPED (honest annotation): ${scriptName} not run — renderer is UNPINNED:`);
      for (const d of diffs) console.log(`      ${d}`);
      console.log(`   An unpinned golden run manufactures false confidence; fix the environment`);
      console.log(`   (docker/render/) or the pin (scripts/render-pin.mjs) and re-run.`);
      process.exit(0);
    }
    if (argv.includes("--unpinned")) {
      console.log(`  ⚠ ${scriptName}: UNPINNED RUN (--unpinned) — renderer differs from render-pin.json:`);
      for (const d of diffs) console.log(`      ${d}`);
      console.log(`      results are NOT comparable to committed goldens; promotion from this run is forbidden.`);
      return { ...current, pinned: false };
    }
    console.error(`✗ ${scriptName}: environment differs from the pinned renderer (tests/visual/render-pin.json):`);
    for (const d of diffs) console.error(`    ${d}`);
    console.error(`  Fix the environment (see docker/render/) or run with --unpinned to proceed WITHOUT golden comparability,`);
    console.error(`  or with --skip-if-unpinned to SKIP with an annotation (the honest CI answer when the pinned runner is down).`);
    process.exit(3);
  }
  return { ...current, pinned: true };
}
