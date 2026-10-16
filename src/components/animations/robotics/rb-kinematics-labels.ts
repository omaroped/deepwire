/* RB-KINEMATICS — bilingual labels for the anatomy archetype (AR truth, EN mirror).
   Interface mirrors AnatomyLabels in ../archetypes/anatomy: per-part
   name + body, one takeaway. Part order = narration step order. */
interface KinematicsAnatomyLabels {
  title: string;
  hint?: string;
  parts: Record<string, { name: string; text: string }>;
  takeaway?: string;
}

export const RB_KINEMATICS_LABELS: Record<"ar" | "en", KinematicsAnatomyLabels> = {
  ar: {
    title: "ذراع ثلاثية المفاصل: من الزوايا إلى اليد",
    hint: "عدّوا الحركات المستقلة — عددها هو درجات الحرية",
    parts: {
      shoulder: {
        name: "الكتف — المفصل الأول",
        text: "نقطة الارتكاز الثابتة؛ دورانه يمسح الذراع كلها فوق القاعدة",
      },
      elbow: {
        name: "المرفق — المفصل الثاني",
        text: "ينحني فانتشر الوصلة الثانية في المستوي، ويثني فيتحرك الطرف بذبذبة جديدة",
      },
      wrist: {
        name: "الرسغ — المفصل الثالث",
        text: "أصغر حركة وأقربها إلى اليد؛ يضيف الميّل الذي تحدده اليد نفسها",
      },
      tip: {
        name: "الطرف — نقطة النهاية",
        text: "الموضع (س، ص) الذي تحسبه الحركة الأمامية من الزوايا الثلاث مباشرة",
      },
    },
    takeaway:
      "ثلاث حركات مستقلة = ثلاث درجات حرية، والحركة الأمامية حاسبة بسيطة: الزوايا تدخل والموضع يخرج — جواب وحيد حتمي لكل مجموعة زوايا",
  },
  en: {
    title: "A three-joint arm: from angles to hand",
    hint: "Count the independent motions — the count is the degrees of freedom",
    parts: {
      shoulder: {
        name: "Shoulder — joint one",
        text: "The fixed anchor point; its rotation sweeps the whole arm over the base",
      },
      elbow: {
        name: "Elbow — joint two",
        text: "It bends to spread the second link across the plane, and the tip swings with a new rhythm",
      },
      wrist: {
        name: "Wrist — joint three",
        text: "The smallest motion, closest to the hand; it adds the tilt the hand itself commands",
      },
      tip: {
        name: "Tip — the end point",
        text: "The (x, y) position forward kinematics computes straight from the three angles",
      },
    },
    takeaway:
      "Three independent motions = three degrees of freedom, and forward kinematics is a humble calculator: angles in, position out — one certain answer for every set of angles",
  },
};
