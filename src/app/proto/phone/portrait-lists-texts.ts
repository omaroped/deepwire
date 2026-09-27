/* Q5.4 (ADR-0015 D4): extracted from portrait-lists.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
export const FRUITS = ["تمر", "قهوة", "هيل"];

export const PORTRAIT_LISTS_X1 = "fruits = [\"تمر\", \"قهوة\", \"هيل\"]\n        ";

export const PORTRAIT_LISTS_T2 = 'fruits[0] → "تمر"';

export const PORTRAIT_LISTS_T3 = 'fruits[-1] → "هيل"';

export const PORTRAIT_LISTS_T4 = 'append("سكر")';

export const PORTRAIT_LISTS_X5 = "fruits[1:3] → [\"قهوة\", \"هيل\"]\n        ";

export const PORTRAIT_LISTS_T6 = '"سكر"';
