/* RB-IK — bilingual labels for the sequence archetype (AR truth, EN mirror).
   Interface mirrors SequenceLabels in ../archetypes/sequence: lane
   names + ordinal-aligned message prose (messages[i] ↔ graph.messages[i]),
   one takeaway. */
interface IkSequenceLabels {
  title: string;
  hint?: string;
  lanes: Record<string, string>;
  messages: string[];
  takeaway?: string;
}

export const RB_IK_LABELS: Record<"ar" | "en", IkSequenceLabels> = {
  ar: {
    title: "الحركة العكسية: محادثة من ثلاثة",
    hint: "الهدف يتكلم أولًا، والحلّال يجيب بالزوايا — أو بلا جواب",
    lanes: {
      target: "الهدف",
      solver: "الحلّال (IK)",
      arm: "الذراع",
    },
    messages: [
      "الهدف يدخل: هنا أريد اليد — إحداثيات النقطة (س، ص)",
      "الحلّال يجد حلّين متطابقين — مرفق لأعلى ومرفق لأسفل — فيختار الأنسب ويرسل الزوايا",
      "الذراع تنفّذ الزوايا وتمسّ الهدف نفسه",
      "هدف جديد يدخل: أبعد من أقصى امتداد الذراع",
      "لا يوجد حلّ: الذراع تبسط مستقيمة إلى أقصاها وتعلن «خارج النطاق»",
    ],
    takeaway:
      "الحركة الأمامية سؤال بجواب واحد؛ الحركة العكسية لغز قد يكون لغزين أو واحدًا أو بلا مفتاح — والتمييز بين الحلول وخارج النطاق هو عمل الحلّال",
  },
  en: {
    title: "Inverse kinematics: a three-way conversation",
    hint: "The target speaks first; the solver answers with angles — or with silence",
    lanes: {
      target: "Target",
      solver: "IK solver",
      arm: "Arm",
    },
    messages: [
      "The target arrives: here I want the hand — the point's coordinates (x, y)",
      "The solver finds two equally valid answers — elbow-up and elbow-down — picks the fitter one and sends the angles",
      "The arm executes the angles and touches the very target",
      "A new target arrives: farther than the arm's maximum reach",
      "No solution exists: the arm snaps straight at full extension and declares: out of workspace",
    ],
    takeaway:
      "Forward kinematics is a question with one answer; inverse kinematics is a riddle with two answers, one, or none — telling solutions from out-of-reach is the solver's job",
  },
};
