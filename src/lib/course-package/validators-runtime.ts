/* ============================================================
   ADR-0017 D2/Q7.4 — validators for the inline-content RUNTIME
   halves (the guided narration steps, the ambient loop
   description, the motion-idea vocabulary). Split from
   validators.ts by the file-size ratchet (Q8.2) — still ONE law:
   validators.ts (the validator of record) is the only consumer,
   the primitives stay shared in validators-primitives.ts.
   Laws mirror src/content/types.ts validateSteps/
   validateMotionIdeas: exactly 5 steps per language, `duration`
   6–20 (NOT scene.yaml's storyboard `seconds` 8–14), bilingual
   loop, kebab motion-idea ids with steps within 0–5.
   ============================================================ */
import { array_, bilingual, int, kebab, shape, str, isObj } from "./validators-primitives";

export function checkRecordSteps(where: string, steps: unknown, errs: string[]): void {
  shape(where, steps, ["ar", "en"], errs);
  if (!isObj(steps)) return;
  for (const lang of ["ar", "en"] as const) {
    const arr = steps[lang];
    array_(`${where}.${lang}`, arr, 5, null, errs); /* ≥ 5 guided steps (D5 adds one per §5) */
    if (!Array.isArray(arr)) continue;
    (arr as unknown[]).forEach((st, i) => {
      const w = `${where}.${lang}[${i}]`;
      shape(w, st, ["id", "title", "narration", "duration"], errs);
      if (!isObj(st)) return;
      str(`${w}.id`, st.id, errs);
      str(`${w}.title`, st.title, errs);
      str(`${w}.narration`, st.narration, errs);
      int(`${w}.duration`, st.duration, 6, 20, errs); /* GuidedStep law: 6–20s */
    });
  }
}

export function checkMotionIdeas(where: string, ideas: unknown, errs: string[]): void {
  array_(where, ideas, 1, null, errs);
  if (!Array.isArray(ideas)) return;
  const seen = new Set<string>();
  (ideas as unknown[]).forEach((idea, i) => {
    const w = `${where}[${i}]`;
    shape(w, idea, ["id", "ar", "en", "steps"], errs);
    if (!isObj(idea)) return;
    kebab(`${w}.id`, idea.id, errs);
    if (typeof idea.id === "string") {
      if (seen.has(idea.id)) errs.push(`${w}: duplicate id "${idea.id}"`);
      seen.add(idea.id);
    }
    str(`${w}.ar`, idea.ar, errs);
    str(`${w}.en`, idea.en, errs);
    array_(`${w}.steps`, idea.steps, 0, null, errs);
    if (Array.isArray(idea.steps))
      (idea.steps as unknown[]).forEach((s, j) => int(`${w}.steps[${j}]`, s, 0, 5, errs));
  });
}
