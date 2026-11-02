/* (ADR-0015 D4): extracted from py-dicts-scene.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
export const PY_DICTS_SCENE_T1 = '"الاسم"';

export const PY_DICTS_SCENE_T2 = '"سارة"';

export const PY_DICTS_SCENE_T3 = [
        { y: 250, k: "الاسم", v: '"سارة"' },
        { y: 330, k: "المدينة", v: '"الرياض"' },
        { y: 410, k: "العمر", v: "27" },
      ];

export const PY_DICTS_SCENE_X4 = "[\"المدينة\"]";

export const PY_DICTS_SCENE_T5 = [
        { y: 250, k: "الاسم", v: '"سارة"', hot: false },
        { y: 330, k: "المدينة", v: '"الرياض"', hot: true },
        { y: 410, k: "العمر", v: "27", hot: false },
      ];

export const PY_DICTS_SCENE_X6 = "[\"الهاتف\"]";

export const PY_DICTS_SCENE_T7 = '"الهاتف"';

export const PY_DICTS_SCENE_T8 = [
    { k: "الاسم", v: '"سارة"', n: 1 },
    { k: "المدينة", v: '"الرياض"', n: 2 },
    { k: "العمر", v: "27", n: 3 },
  ];

export const PY_DICTS_SCENE_T9 = '"الاسم"';

export const PY_DICTS_SCENE_T10 = '"المدينة"';

export const PY_DICTS_SCENE_T11 = '"العمر"';

/* ============================================================
   ORDERS 18:00 — the EN-keys mirror. The EN lesson carries ENGLISH
   dict keys (name/city/age + the missing-phone query), the Arabic
   keys stay the AR truth only, and the Arabic VALUES (سارة،
   الرياض، 27) stay in BOTH locales (the accepted lists/tuples
   class). Zero copied data: the EN variant is DERIVED from the AR
   constants positionally — layout (y/hot/n) and values are the
   same objects, only the key strings swap.
   ============================================================ */
const EN_DRAWER_KEYS = ["name", "city", "age"]; /* the T3/T5/T8 drawer order */

const EN_QUOTES = {
  T1: '"name"',
  X4: '["city"]',
  X6: '["phone"]',
  T7: '"phone"',
  T9: '"name"',
  T10: '"city"',
  T11: '"age"',
} as const;

export function pyDictsTexts(lang: "ar" | "en") {
  if (lang === "ar") {
    return {
      T1: PY_DICTS_SCENE_T1, T2: PY_DICTS_SCENE_T2, T3: PY_DICTS_SCENE_T3, X4: PY_DICTS_SCENE_X4,
      T5: PY_DICTS_SCENE_T5, X6: PY_DICTS_SCENE_X6, T7: PY_DICTS_SCENE_T7, T8: PY_DICTS_SCENE_T8,
      T9: PY_DICTS_SCENE_T9, T10: PY_DICTS_SCENE_T10, T11: PY_DICTS_SCENE_T11,
    };
  }
  return {
    T1: EN_QUOTES.T1,
    T2: PY_DICTS_SCENE_T2,
    T3: PY_DICTS_SCENE_T3.map((d, i) => ({ ...d, k: EN_DRAWER_KEYS[i] })),
    X4: EN_QUOTES.X4,
    T5: PY_DICTS_SCENE_T5.map((d, i) => ({ ...d, k: EN_DRAWER_KEYS[i] })),
    X6: EN_QUOTES.X6,
    T7: EN_QUOTES.T7,
    T8: PY_DICTS_SCENE_T8.map((p, i) => ({ ...p, k: EN_DRAWER_KEYS[i] })),
    T9: EN_QUOTES.T9,
    T10: EN_QUOTES.T10,
    T11: EN_QUOTES.T11,
  };
}

export type PyDictsTexts = ReturnType<typeof pyDictsTexts>;

