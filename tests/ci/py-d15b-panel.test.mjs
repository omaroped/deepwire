/*
 * PY-D15B-PANEL — D15 package b: the Python code panel (one highlighted
 * line matching the step) + the variables table at EVERY step, desktop
 * 1440 and phone 390, AR + EN, for py-lists, py-tuples, py-sets,
 * py-dicts, py-functions.
 *
 *   Run: bun tests/ci/py-d15b-panel.test.mjs
 *
 * This law is the py-code-line census (authored per-step oracle: caption
 * fragments, the exact highlighted code line, the exact variables rows)
 * narrowed to the five concepts of this package. It does not weaken or
 * edit the census; it only selects its concepts.
 */
process.env.PY_CODE_LINE_ONLY = "py-lists,py-tuples,py-sets,py-dicts,py-functions";
await import("./py-code-line.test.mjs");
