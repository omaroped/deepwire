/* (ADR-0015 D4 + D5) loop texts — AR truth + EN mirror, picked once
   per mount. Grounded in
   courses/robotics/concepts/rb-kinematics/content.yaml
   (loop: + fk / workspace / why narrations). D5 rebuild: the cycle
   sweeps ONE JOINT AT A TIME — exactly one caption per beat, all in
   the single centred lane (D4 lesson: caption lanes), AR first. */
type LoopTexts = {
  ariaTitle: string;
  ringName: string;
  capBeat1: string;
  capBeat2: string;
  capBeat3: string;
};

export const RB_KINEMATICS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    ariaTitle:
      "ذراع بثلاثة مفاصل يلفّ مفصلًا واحدًا في كل مرة: الكتف يمسح نطاق الوصول وحده، ثم المرفق يطوي وحده، ثم الرسغ يدير وحده — وقوس المفصل المتحرك ينمو مع دورانه بينما يثبت الباقي",
    ringName: "نطاق الوصول",
    capBeat1: "يلفّ الكتف وحده — والطرف يمسح النطاق كلّه",
    capBeat2: "يلفّ المرفق وحده — والطرف يقوس حول المرفق",
    capBeat3: "يلفّ الرسغ وحده — والطرف يدور حول الرسغ",
  },
  en: {
    ariaTitle:
      "A three-joint arm moves one joint at a time: the shoulder alone sweeps the workspace, then the elbow alone folds, then the wrist alone turns — the moving joint's arc grows with its sweep while the others hold",
    ringName: "workspace",
    capBeat1: "the shoulder alone — the tip sweeps the whole ring",
    capBeat2: "the elbow alone — the tip arcs about the elbow",
    capBeat3: "the wrist alone — the tip turns about the wrist",
  },
};

export const RB_KINEMATICS_LOOP_LABELS = {
  ar: "ذراع بثلاثة مفاصل يلفّ مفصلًا واحدًا في كل مرة — الكتف يمسح نطاق الوصول، ثم المرفق يطوي، ثم الرسغ يدير — وقوس المفصل المتحرك ينمو أثناء دورانه",
  en: "A three-joint arm moves one joint at a time — the shoulder sweeps the workspace, then the elbow folds, then the wrist turns — the moving joint's arc grows as it sweeps",
};
