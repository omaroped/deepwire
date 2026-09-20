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

/* ---------- frame naming: golden-identifiable, hole-visible ---------- */
export function frameName(concept, kind, lang, theme, extra) {
  if (kind === "guided") {
    const t = String(extra.stepT).replace("0.", "t").replace(".", "p");
    return `${concept}/guided-${lang}-${theme}-s${extra.step}-${t === "0" ? "t0" : t.startsWith("t") ? t : "t" + t}`;
  }
  const p = String(extra.phase).replace(".", "p");
  return `${concept}/loop-${lang}-${theme}-p${p}`;
}

export function frameUrl(BASE_URL, concept, kind, lang, theme, extra) {
  if (kind === "guided") {
    return `${BASE_URL}/audit?scene=${concept}&lang=${lang}&theme=${theme}&mode=guided&step=${extra.step}&stepT=${extra.stepT}`;
  }
  return `${BASE_URL}/audit?scene=${concept}&lang=${lang}&theme=${theme}&mode=loop`;
}

/* ---------- the matrix: ONE definition of the frame universe ---------- */
export function buildFrames(MANIFEST, CONCEPTS, opts = {}) {
  const LANGS = (opts.langs ?? val("langs", "ar,en")).split(",");
  const THEMES = (opts.themes ?? val("themes", "paper,terminal")).split(",");
  const GUIDED_TS = (opts.guidedTs ?? val("guided-ts", "0.5")).split(",").map(Number);
  const LOOP_FRACTIONS = (opts.loopFractions ?? val("loop-fractions", "0.1,0.35,0.6,0.85")).split(",").map(Number);
  const STEP_COUNTS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.steps]));
  const LOOP_PERIODS = Object.fromEntries(MANIFEST.concepts.map((c) => [c.id, c.loopPeriodSec ?? 12]));

  const frames = [];
  for (const concept of CONCEPTS) {
    const steps = STEP_COUNTS[concept] ?? 5;
    const period = LOOP_PERIODS[concept] ?? 12;
    const phases = LOOP_FRACTIONS.map((f) => Math.round(period * f * 100) / 100);
    for (const lang of LANGS) {
      for (const theme of THEMES) {
        for (let step = 0; step < steps; step++) {
          for (const stepT of GUIDED_TS) {
            const extra = { step, stepT };
            frames.push({ concept, kind: "guided", lang, theme, ...extra, name: frameName(concept, "guided", lang, theme, extra), url: frameUrl("", concept, "guided", lang, theme, extra) });
          }
        }
        for (const phase of phases) {
          const extra = { phase };
          frames.push({ concept, kind: "loop", lang, theme, ...extra, name: frameName(concept, "loop", lang, theme, extra), url: frameUrl("", concept, "loop", lang, theme, extra) });
        }
      }
    }
  }
  return { frames, LANGS, THEMES, GUIDED_TS, LOOP_FRACTIONS };
}
