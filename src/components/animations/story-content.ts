import type { ModuleId } from "@/content/types";
import type { BilingualConcept } from "@/content/types";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { moduleOfConcept } from "@/content/modules";

/* ============================================================
   story-content.ts — honest fallback content records built
   from seeds. Only used for concepts whose authored content
   record has not landed yet; the deep-dive renders an honest
   "content in preparation" state instead of fake paragraphs.
   ============================================================ */

export function storyContent(conceptId: string): BilingualConcept | undefined {
  const seed = CONCEPT_SEEDS[conceptId];
  if (!seed) return undefined;
  const mod = moduleOfConcept(conceptId);

  const arOverview = [
    `${seed.tagline} — هذا المفهوم جزء من رحلة وحدة ${mod?.title ?? ""}، وقد اكتملت بنيته الأساسية من العناوين والمراحل.`
    ,
    "الجولة المُوجَّهة أدناه تعرض لكم الآن لوحة القصة (Storyboard) الخاصة بالمفهوم: عنوانه، شعاره، وخطواته الخمس. المشهد المتحرك الكامل يُبنى في مرحلة المحتوى القادمة من خطة المنصة، وسنُظهر هنا المحتوى المكتوب الكامل فور جاهزيته."
    ,
    "يمكنكم في الأثناء استكشاف المفاهيم المكتملة في الوحدة نفسها — المفاهيم ذات الشارة المتحركة جاهزة بالكامل بمحتواها وجولاتها المُوجَّهة."
  ];
  const enOverview = [
    `${seed.taglineEn} — this concept's structure (titles, phases, ordering) is registered within the ${mod?.titleEn ?? ""} module journey.`
    ,
    "The guided tour below currently presents this concept's storyboard card: its title, tagline and five steps. The full bespoke animation is authored in the platform's next content phase; the complete written deep-dive will appear here as soon as it lands."
    ,
    "Meanwhile, explore the fully-authored concepts in this module — concepts carrying the animated badge are complete with content, guided tour and ambient loop."
  ];

  return {
    meta: {
      id: seed.id,
      module: seed.module as ModuleId,
      phase: 1,
      order: 0,
      minutes: seed.minutes,
      difficulty: seed.difficulty,
    },
    ar: {
      title: seed.title,
      tagline: seed.tagline,
      overview: arOverview as [string, string, string],
      analogy: {
        title: "تشبيه قيد الإعداد",
        text: "التشبيه اليومي لهذا المفهوم يُكتب مع محتواه الكامل في المرحلة القادمة من خطة البناء.",
      },
      keyTerms: [
        { term: seed.titleEn, ar: seed.title, definition: "المصطلحات الأساسية تُنشر مع المحتوى الكامل." },
      ],
      realWorld: [
        "الحقائق الواقعية الثلاث لهذا المفهوم تُكتب مع محتواه الكامل.",
        "تُراجَع جميع الحقائق لدقتها قبل النشر.",
        "المفاهيم المكتملة في الوحدة تتضمن حقائقها كاملة الآن.",
      ] as [string, string, string],
    },
    en: {
      title: seed.titleEn,
      tagline: seed.taglineEn,
      overview: enOverview as [string, string, string],
      analogy: {
        title: "Analogy in preparation",
        text: "This concept's everyday analogy is authored together with its full content in the next build phase.",
      },
      keyTerms: [
        { term: seed.titleEn, ar: seed.title, definition: "Key terms publish together with the full content." },
      ],
      realWorld: [
        "This concept's three real-world facts are authored with its full content.",
        "Every fact is fact-checked before publishing.",
        "Completed concepts in this module carry their full facts today.",
      ] as [string, string, string],
    },
    steps: {
      ar: [
        { id: "s1", title: `${seed.title} — تمهيد`, narration: arOverview[0], duration: 9 },
        { id: "s2", title: "الفكرة الأساسية", narration: arOverview[1], duration: 10 },
        { id: "s3", title: "التفاصيل الدقيقة", narration: "تفاصيل هذا المفهوم تُعرض في مشهده المتحرك الكامل قريبًا.", duration: 9 },
        { id: "s4", title: "في السياق", narration: "اربطوا هذا المفهوم بما سبقه في رحلة الوحدة — التسلسل مقصود.", duration: 9 },
        { id: "s5", title: "الخطوة التالية", narration: "استكشفوا المفاهيم المكتملة في الوحدة ثم عودوا لهذا المفهوم لاحقًا.", duration: 9 },
      ],
      en: [
        { id: "s1", title: `${seed.titleEn} — introduction`, narration: enOverview[0], duration: 9 },
        { id: "s2", title: "The core idea", narration: enOverview[1], duration: 10 },
        { id: "s3", title: "Fine details", narration: "This concept's fine details arrive with its full animated scene soon.", duration: 9 },
        { id: "s4", title: "In context", narration: "Connect this concept to the preceding ones — the ordering is deliberate.", duration: 9 },
        { id: "s5", title: "Next step", narration: "Explore the completed concepts in this module, then return here later.", duration: 9 },
      ],
    },
    loop: {
      ar: "حلقة الوحدة العامة — عناصرها مسماة ومعروضة في وضع الحلقة",
      en: "The module's generic loop — its named elements show in Loop mode",
    },
  };
}
