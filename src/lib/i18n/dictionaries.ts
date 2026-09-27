/* ============================================================
   M05 — i18n Architecture, Arabic-first
   DEPRECATED SHIM (Q5.2a, ADR-0015): the catalog now lives in
   ./catalog/ (ar.ts = source of truth, en.ts = compile-checked
   mirror). This file keeps the legacy DICTS / dict() surface for
   existing imports; new code imports from "@/lib/i18n/catalog".
   The hand-written Dictionary interface is retired — the type is
   derived from the AR source (missing keys = compile errors).
   ============================================================ */
import { ar } from "./catalog/ar";
import { en } from "./catalog/en";

export type { Catalog } from "./catalog/ar";

export type Lang = "ar" | "en";
export type Dictionary = (typeof ar)["ui"];

export const DICTS: Record<Lang, Dictionary> = { ar: ar.ui, en: en.ui };

export function dict(lang: Lang): Dictionary {
  return DICTS[lang];
}
