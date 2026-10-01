/* Q5.4 (ADR-0015 D4): extracted from py-conditions-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  token: string;
  trueBlock: string;
  falseBlock: string;
};

export const PY_CONDITIONS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    token: "رمز",
    trueBlock: "كتلة True",
    falseBlock: "كتلة False",
  },
  en: {
    token: "token",
    trueBlock: "True block",
    falseBlock: "False block",
  },
};

export const PY_CONDITIONS_LOOP_LABELS = {
  ar: "رمز يصل إلى المفترق: المصباح يُقيَّم فيضيء أخضر أو أحمر — والرمز يسلك الطريق الذي حكم به",
  en: "A token reaches the fork: the lamp evaluates — green or red — and the token takes the lane the verdict chose",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_CONDITIONS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "رمز يصل إلى المفترق: حكم المصباح يقرر المسلك الذي يسلكه",
  en: "A token meets the fork: the lamp's verdict decides which lane it takes",
};

