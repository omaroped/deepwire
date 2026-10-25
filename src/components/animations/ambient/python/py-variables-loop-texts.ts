/* (ADR-0015 D4) loop texts — AR truth + EN mirror, picked once per mount.
   Grounded in courses/python/concepts/py-variables/content.yaml (the
   lifecycle: x = 5 assigns, a read uses the box, x = 7 REPLACES the
   value — the old one is forgotten —, then y = x binds the name y to
   the same value). The statements, the names and the readout are
   language-neutral Latin code tokens (same in ar and en); only the
   idea line localizes. */
type LoopTexts = {
  idea: string;
  bindLbl: string;
  readout: string;
  stmt5: string;
  stmt7: string;
  stmtY: string;
};

export const PY_VARIABLES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    idea: "إعادة الإسناد تنسى القيمة القديمة",
    bindLbl: "y = x",
    readout: "x → 5",
    stmt5: "x = 5",
    stmt7: "x = 7",
    stmtY: "y = x",
  },
  en: {
    idea: "rebinding forgets the old value",
    bindLbl: "y = x",
    readout: "x → 5",
    stmt5: "x = 5",
    stmt7: "x = 7",
    stmtY: "y = x",
  },
};

export const PY_VARIABLES_LOOP_LABELS = {
  ar: "قيمة تُسند إلى الصندوق x ثم تُستبدل، ثم يرتبط الاسم y بالقيمة نفسها",
  en: "A value assigned to box x, replaced, then the name y bound to the same value",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang
   (AR byte-identical to the former PY_VARIABLES_LOOP_T1) */
export const PY_VARIABLES_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "قيم تُنشأ وتُستبدل داخل صناديق متغيرات مسماة",
  en: "values created and replaced inside named variable boxes",
};
