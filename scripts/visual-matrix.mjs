#!/usr/bin/env node

/* ============================================================
   S103 — The freeze-route capture contract, as ONE module.

   visual-capture.mjs and visual-regress.mjs previously duplicated
   the frame matrix with a "must mirror" comment — divergence in the
   matrix is how capture and regress start speaking about different
   universes. Both now import this module. There is no second copy.

   The capture contract (the prelude humans cannot get wrong because
   they never write it):
     - URL: /audit?scene=<id>&lang&theme&mode&step&stepT — the SAME
       route the deterministic audit walks, never a live UI page
     - window.__AUDIT_MOUNTED gate (no screenshot before mount)
     - freeze: document.fonts.ready → SMIL paused via
       stage.pauseAnimations() + setCurrentTime(phase) → settle
       detection (framer springs quiesced) — implemented inside
       tests/audit/in-page-audit.js, shared with the audit itself
     - CLEANLINESS: a frame may only be captured from a 0-violation
       state; the runner refuses otherwise (no golden from a dirty
       state, ever)
     - SMIL LAW: page.screenshot({animations:'disabled'}) covers CSS
       animations ONLY — it does NOT stop SMIL. SMIL control lives in
       the freeze above, which is why capture goes through the audit
       route instead of relying on the screenshot flag.
     - renderer: launch flags + viewport + DPR pinned by
       scripts/render-env.mjs (S101); fonts load through the app's
       self-hosted @font-face only.

   Also owns S100's manifest-driven selection (no hand-kept lists).
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MANIFEST_PATH = path.resolve(__dirname, "../tests/audit/concept-manifest.json");

const argv = process.argv.slice(2);
const flag = (name) => argv.find((a) => a.startsWith(`--${name}=`));
const val = (name, dflt) => {
  const f = flag(name);
  return f ? f.split("=").slice(1).join("=") : dflt;
};

export function loadManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    console.error("✗ concept-manifest.json missing — run bun run manifest:gen");
    process.exit(2);
  }
  return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
}

/* ---------- S100 selection: manifest-driven, filters compose ---------- */
export function selectConcepts(MANIFEST) {
  const MODULE = flag("module") ? val("module") : null;
  const EXPLICIT = flag("only") ? val("only") : flag("concepts") ? val("concepts") : null;
  const MODULES = [...new Set(MANIFEST.concepts.map((c) => c.module))];
  if (MODULE && !MODULES.includes(MODULE)) {
    console.error(`✗ unknown module '${MODULE}' — manifest modules: ${MODULES.join(", ")}`);
    process.exit(2);
  }
  let CONCEPTS = MANIFEST.concepts.map((c) => c.id);
  if (MODULE) CONCEPTS = CONCEPTS.filter((id) => MANIFEST.concepts.find((c) => c.id === id).module === MODULE);
  if (EXPLICIT) {
    const wanted = EXPLICIT.split(",");
    const unknown = wanted.filter((id) => !CONCEPTS.includes(id));
    if (unknown.length) {
      console.error(`✗ --only/--concepts ids not in the ${MODULE ? MODULE + " module " : "manifest"}: ${unknown.join(", ")}`);
      process.exit(2);
    }
    CONCEPTS = wanted;
  }
  if (!CONCEPTS.length) {
    console.error("✗ concept selection is empty — nothing to do");
    process.exit(2);
  }
  return { MODULE, EXPLICIT, CONCEPTS };
}

/* ---------- frame naming: golden-identifiable, hole-visible ----------
   S104 schema: goldens/{concept}/{lang}/{theme}/{kind}-{n}.png
     kind ∈ guided-0..steps-1 | loop-0..3
   The stepT/phase details live in the frame object and the pinned matrix
   constants, NOT in the filename — the directory schema makes holes visible
   and the completeness linter (scripts/visual-goldens-lint.mjs) asserts the
   exact expected set. */
export const DEFAULT_MATRIX = {
  langs: ["ar", "en"],
  themes: ["paper", "terminal"],
  guidedTs: [0.5],
  loopFractions: [0.1, 0.35, 0.6, 0.85],
};

export function frameName(concept, kind, lang, theme, extra) {
  if (kind === "guided") {
    return `${concept}/${lang}/${theme}/guided-${extra.step}`;
  }
  return `${concept}/${lang}/${theme}/loop-${extra.loopIndex}`;
}

export function frameUrl(BASE_URL, concept, kind, lang, theme, extra) {
  if (kind === "guided") {
    return `${BASE_URL}/audit?scene=${concept}&lang=${lang}&theme=${theme}&mode=guided&step=${extra.step}&stepT=${extra.stepT}`;
  }
  return `${BASE_URL}/audit?scene=${concept}&lang=${lang}&theme=${theme}&mode=loop`;
}


/* ---------- S104: lossless capture-path compression ----------
   oxipng/pngquant are not available in this environment (recorded
   honestly in PROGRESS.md), and pngquant would be LOSSY anyway —
   pixel identity is the law here. pngjs re-encode at zlib level 9
   with adaptive filtering is lossless and verifiably so: the decoder
   result must be byte-identical to the original decode or we fail. */
import { createRequire } from "node:module";
const _require = createRequire(import.meta.url);
function _pngjs() {
  return _require("pngjs");
}
export function optimizePngBuffer(buf, label = "") {
  const { PNG } = _pngjs();
  const original = PNG.sync.read(buf);
  const optimized = PNG.sync.write(original, { compressionLevel: 9, filterType: -1 });
  const roundtrip = PNG.sync.read(optimized);
  if (roundtrip.width !== original.width || roundtrip.height !== original.height || Buffer.compare(Buffer.from(roundtrip.data), Buffer.from(original.data)) !== 0) {
    throw new Error(`optimizePng: pixel identity violated for ${label} — refusing to write`);
  }
  return optimized.length < buf.length ? optimized : buf;
}

/* ---------- the matrix: ONE definition of the frame universe ---------- */
export function buildFrames(MANIFEST, CONCEPTS, opts = {}) {
  const LANGS = (opts.langs ?? val("langs", DEFAULT_MATRIX.langs.join(","))).split(",");
  const THEMES = (opts.themes ?? val("themes", DEFAULT_MATRIX.themes.join(","))).split(",");
  const GUIDED_TS = (opts.guidedTs ?? val("guided-ts", DEFAULT_MATRIX.guidedTs.join(","))).split(",").map(Number);
  const LOOP_FRACTIONS = (opts.loopFractions ?? val("loop-fractions", DEFAULT_MATRIX.loopFractions.join(","))).split(",").map(Number);

  /* RB5-w5 (ORDERS 15:00, the reviewed re-baseline): a guided golden bakes the
     state the frame's CAPTION teaches — and rb-kinematics's captions teach the
     SETTLED states ("three DOF", "six suffice"), while the 0.5 fraction froze
     mid-reveal truths (StepWhy at 4 of 6 chips + a blank DOF digit, the DOF
     counter mid-count). The Director read guided-5 against its caption and
     ordered "re-capture after the settle"; the flag route is refused below BY
     DESIGN, so the re-pin lives here in code, scoped to the reviewed concept
     only. The global default stays 0.5 until the visual lane re-baselines the
     whole tree. */
  const GUIDED_TS_OVERRIDES = { "rb-kinematics": [1] };
  const STEP_COUNTS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.steps]));
  const LOOP_PERIODS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.loopPeriodSec ?? 12]));

  /* S104 schema maps guided-{n} to one frame per step — that is only
     unambiguous under the PINNED matrix. Deviating from the pinned
     guidedTs silently collides filenames; refuse instead. */
  if (GUIDED_TS.length !== DEFAULT_MATRIX.guidedTs.length || GUIDED_TS.some((t, i) => t !== DEFAULT_MATRIX.guidedTs[i])) {
    console.error(`✗ --guided-ts deviates from the pinned matrix [${DEFAULT_MATRIX.guidedTs}] — the S104 filename schema (guided-{step}) cannot represent multiple stepT values. Re-pin the matrix in code (DEFAULT_MATRIX) with a reviewed re-baseline, never via a flag.`);
    process.exit(2);
  }

  const frames = [];
  for (const concept of CONCEPTS) {
    const steps = STEP_COUNTS[concept] ?? 5;
    const period = LOOP_PERIODS[concept] ?? 12;
    const phases = LOOP_FRACTIONS.map((f) => Math.round(period * f * 100) / 100);
    for (const lang of LANGS) {
      for (const theme of THEMES) {
        for (let step = 0; step < steps; step++) {
          for (const stepT of GUIDED_TS_OVERRIDES[concept] ?? GUIDED_TS) {
            const extra = { step, stepT };
            frames.push({ concept, kind: "guided", lang, theme, ...extra, name: frameName(concept, "guided", lang, theme, extra), url: frameUrl("", concept, "guided", lang, theme, extra) });
          }
        }
        for (let i = 0; i < phases.length; i++) {
          const extra = { phase: phases[i], loopIndex: i };
          frames.push({ concept, kind: "loop", lang, theme, ...extra, name: frameName(concept, "loop", lang, theme, extra), url: frameUrl("", concept, "loop", lang, theme, extra) });
        }
      }
    }
  }
  return { frames, LANGS, THEMES, GUIDED_TS, LOOP_FRACTIONS };
}
