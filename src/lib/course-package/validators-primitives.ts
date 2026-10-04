/* ============================================================
   ADR-0017 D2 — shared validator primitives (leaf).
   The shape/grammar helpers every package validator speaks:
   strict objects, the AR-first bilingual law, kebab ids, integer
   and array bounds. ONE definition — the file-size ratchet (Q8.2)
   split the validators without ever duplicating a law.
   Every check returns a named error string (empty = valid).
   ============================================================ */

export const KEBAB = /^[a-z][a-z0-9-]*$/;

export type Obj = Record<string, unknown>;

export function isObj(x: unknown): x is Obj {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

/** keys exactly = expected (strict objects, the unknown-key law).
 *  required keys must be present; optional keys must not be foreign. */
export function shape(where: string, o: unknown, keys: string[], errs: string[], optionalKeys: string[] = []): void {
  if (!isObj(o)) {
    errs.push(`${where}: expected object`);
    return;
  }
  const known = [...keys, ...optionalKeys];
  for (const k of Object.keys(o))
    if (!known.includes(k)) errs.push(`${where}: unknown key "${k}"`);
  for (const k of keys)
    if (!(k in o)) errs.push(`${where}: missing key "${k}"`);
}

export function str(where: string, v: unknown, errs: string[]): void {
  if (typeof v !== "string" || v.length === 0) errs.push(`${where}: expected non-empty string`);
}

/** the AR-first bilingual law: both languages, always */
export function bilingual(where: string, v: unknown, errs: string[]): void {
  shape(where, v, ["ar", "en"], errs);
  if (isObj(v)) {
    str(`${where}.ar`, v.ar, errs);
    str(`${where}.en`, v.en, errs);
  }
}

export function kebab(where: string, v: unknown, errs: string[]): void {
  if (typeof v !== "string" || !KEBAB.test(v)) errs.push(`${where}: expected kebab id (${KEBAB.source})`);
}

export function int(where: string, v: unknown, min: number, max: number | null, errs: string[]): void {
  if (typeof v !== "number" || !Number.isInteger(v) || v < min || (max !== null && v > max))
    errs.push(`${where}: expected integer in [${min}, ${max ?? "∞"}]`);
}

export function array_(where: string, v: unknown, min: number, max: number | null, errs: string[]): void {
  if (!Array.isArray(v) || v.length < min || (max !== null && v.length > max))
    errs.push(`${where}: expected array of length [${min}, ${max ?? "∞"}]`);
}
