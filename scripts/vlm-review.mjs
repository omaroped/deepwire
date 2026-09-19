#!/usr/bin/env node

/* ============================================================
   Visual Verification Protocol — Senior UI/UX critique via VLM
   Sends screenshots (base64) to GLM-4.6v with a brutal-critic
   prompt. Batches N images per call to keep calls efficient.
   Usage:
     node scripts/vlm-review.mjs tests/visual/shots/rb-laws-*.png
     node scripts/vlm-review.mjs --dir tests/visual/shots --filter rb-laws
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let ZAI;
try {
  ZAI = require("z-ai-web-dev-sdk").default;
} catch {
  console.error("z-ai-web-dev-sdk not found — install it first");
  process.exit(2);
}

const argv = process.argv.slice(2);
let files = [];
if (argv.includes("--dir")) {
  const dir = argv[argv.indexOf("--dir") + 1];
  const filter = argv.includes("--filter") ? argv[argv.indexOf("--filter") + 1] : null;
  files = fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort()
    .filter((f) => (filter ? f.includes(filter) : true))
    .map((f) => path.join(dir, f));
} else {
  files = argv.filter((a) => a.endsWith(".png") && fs.existsSync(a));
}
if (!files.length) {
  console.error("no images given");
  process.exit(2);
}

const PROMPT = `You are a brutally honest Senior UI/UX Engineer doing visual QA on screenshots from an Arabic-first (RTL) bilingual learning platform with blueprint-style SVG technical illustrations (960x540 guided scenes, 480x270 ambient loops). Themes use light "paper" background with colored line art.

For EACH image (identify it by its filename which I provide alongside), inspect with the eyes of a perfectionist:
1. OVERLAPPING LABELS — any text colliding with other text, boxes, lines or glyphs?
2. CLIPPED/OVERFLOWING TEXT — text cut off by box edges or stage edges, truncated words?
3. RTL/BiDi correctness — does Arabic text render properly (connected letters, natural flow)? Latin technical tokens (TCP, IP) should be readable LTR islands.
4. ALIGNMENT — are boxes/cards/panels aligned on a grid? Do callout boxes look anchored to their targets?
5. TYPOGRAPHY — font sizes readable? Any broken glyphs, tofu boxes, question-mark placeholders?
6. COLOR HARMONY — do the accent colors clash? Is contrast sufficient on the light background?
7. NATURALNESS — does anything look mis-coded, detached, floating wrongly, or visually "off"? Empty regions that look like missing content?
8. Does it look like a POLISHED COMMERCIAL PRODUCT?

Output format per image — strict:
IMG: <filename>
VERDICT: PASS | FLAWED
ISSUES: numbered list, each with exact location (e.g. "top-left panel", "under the arm"), or "none"
Be specific and terse. Do not praise; only report problems. If truly flawless, VERDICT: PASS with ISSUES: none.`;

const zai = await ZAI.create();
const BATCH = 4;
for (let i = 0; i < files.length; i += BATCH) {
  const batch = files.slice(i, i + BATCH);
  const content = [{ type: "text", text: PROMPT }];
  for (const f of batch) {
    const b64 = fs.readFileSync(f).toString("base64");
    content.push({ type: "text", text: `--- IMAGE: ${path.basename(f)} ---` });
    content.push({ type: "image_url", image_url: { url: `data:image/png;base64,${b64}` } });
  }
  try {
    const res = await zai.chat.completions.createVision({
      model: "glm-4.6v",
      messages: [{ role: "user", content }],
      thinking: { type: "disabled" },
    });
    console.log(res.choices?.[0]?.message?.content ?? "(no reply)");
    console.log("\n" + "=".repeat(70) + "\n");
  } catch (e) {
    console.error(`VLM call failed for batch ${i / BATCH}: ${e?.message ?? e}`);
  }
}
