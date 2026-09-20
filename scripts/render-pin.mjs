#!/usr/bin/env node

/* ============================================================
   S101 — record the renderer fingerprint into tests/visual/render-pin.json.

   Run once per renderer environment (container image build/rebuild,
   Playwright/Chromium upgrade); commit the result. visual-capture and
   visual-regress refuse to run when the live environment disagrees
   with this file (assertPinnedOrFlag), unless --unpinned is passed —
   and an unpinned run may never promote goldens.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fingerprint, PIN_PATH } from "./render-env.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fp = await fingerprint();
const out = {
  recordedAt: new Date().toISOString(),
  note: "Fingerprint of the pinned visual renderer. Capture/regress verify against this; see scripts/render-env.mjs. Docker transport: docker/render/Dockerfile.",
  fingerprint: fp,
};
fs.mkdirSync(path.dirname(PIN_PATH), { recursive: true });
fs.writeFileSync(PIN_PATH, JSON.stringify(out, null, 2) + "\n");
console.log(`✓ renderer fingerprint recorded → ${path.relative(process.cwd(), PIN_PATH)}`);
for (const [k, v] of Object.entries(fp)) console.log(`  ${k}: ${JSON.stringify(v)}`);
