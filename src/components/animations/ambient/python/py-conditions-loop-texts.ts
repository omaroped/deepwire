/* (ADR-0015 D4): extracted from py-conditions-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  token: string;
  trueBlock: string;
  falseBlock: string;
  /* (D14-py-e) additive: the static bottom caption under the fork */
  bottom: string;
};

export const PY_CONDITIONS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    token: "رمز",
    trueBlock: "كتلة True",
    falseBlock: "كتلة False",
    bottom: "حكمٌ واحد يفتح طريقًا واحدًا — لا ثالث",
  },
  en: {
    token: "token",
    trueBlock: "True block",
    falseBlock: "False block",
    bottom: "One verdict opens one path — no third",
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

/* (D14-py-e) additive: code tokens + the two tested values — language-neutral
   code, same style as py-functions' FN/BODY keys. The loop renders by
   reference; no user-visible literal stays in the component. */
export const PY_CONDITIONS_LOOP_IF = "if";

export const PY_CONDITIONS_LOOP_COND = "score >= 90";

export const PY_CONDITIONS_LOOP_SCORE_1 = "score = 95";

export const PY_CONDITIONS_LOOP_SCORE_2 = "score = 42";

export const PY_CONDITIONS_LOOP_BODY_T = "print(\"ممتاز\")";

export const PY_CONDITIONS_LOOP_BODY_F = "print(\"جيد\")";

export const PY_CONDITIONS_LOOP_OUT_T = "\"ممتاز\"";

export const PY_CONDITIONS_LOOP_OUT_F = "\"جيد\"";

