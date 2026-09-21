#!/usr/bin/env node
/* S145 — the ONE definition of audit state-count math.
 *
 * The merge job must KNOW how many states a full (or sliced, or sharded)
 * audit produces — derived from the manifest, never hand-typed. Duplicating
 * the runner's phase/step math here would drift; so run-audit.mjs imports
 * phaseListFor from THIS module and the merger derives expected states from
 * the same functions. One definition, two consumers.
 *
 * Mirrors run-audit.mjs exactly:
 *   guided states per concept = |langs| × steps × |stepTs|
 *   loop states per concept   = |langs| × |phaseListFor(loopPeriodSec)|
 */

export function phaseListFor(manifestConcept, { loopStep = 0.25, loopMin = 0, loopMax = null } = {}) {
  const period = manifestConcept?.loopPeriodSec || 6;
  const max = Math.min(period, loopMax ?? period);
  const out = [];
  for (let t = loopMin; t <= max + 1e-9; t += loopStep) out.push(Math.round(t * 100) / 100);
  return out;
}

export function expectedStates(manifest, opts = {}) {
  const langs = opts.langs ?? ["ar", "en"];
  const stepTs = opts.stepTs ?? [0, 0.25, 0.5, 0.75, 1];
  const modes = opts.modes ?? ["guided", "loop"];
  const concepts = opts.concepts ? manifest.concepts.filter((c) => opts.concepts.includes(c.id)) : manifest.concepts;
  const unknown = (opts.concepts ?? []).filter((id) => !manifest.concepts.some((c) => c.id === id));
  if (unknown.length) throw new Error(`expectedStates: unknown concept ids: ${unknown.join(", ")}`);

  const perConcept = {};
  let total = 0;
  for (const c of concepts) {
    let n = 0;
    if (modes.includes("guided")) n += langs.length * c.steps * stepTs.length;
    if (modes.includes("loop")) n += langs.length * phaseListFor(c, opts).length;
    perConcept[c.id] = n;
    total += n;
  }
  return { total, perConcept, concepts: concepts.map((c) => c.id) };
}
