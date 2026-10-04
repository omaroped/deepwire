/* (ADR-0015 D4): the bilingual half of the two dev-only archetype
   demos — Arabic truth + EN mirror live here; the components render
   by reference. Shape-checked against the archetype labels contracts
   (FlowLabels / TimelineLabels) — a missing key is a compile error. */

import type { Lang } from "@/lib/i18n/dictionaries";
import type { FlowLabels, TimelineLabels } from "@/components/animations/archetypes";

/* ---------- flow: كيف تنتقل رسالة؟ / How a Letter Travels ---------- */

export const FLOW_EXEMPLAR_LABELS: Record<Lang, FlowLabels> = {
  ar: {
    title: "كيف تنتقل رسالة؟",
    hint: "أربع محطات من المكتب إلى صندوق المتلقّي",
    nodes: {
      write: "الكتابة",
      post: "مكتب البريد",
      sort: "الفرز",
      deliver: "التسليم",
    },
    nodeSubs: {
      write: "تُكتب الرسالة وتُظرف وتُعنون",
      post: "تُسلَّم إلى موظف البريد وتُختم",
      sort: "تُوجَّه حسب العنوان إلى الخط الصحيح",
      deliver: "تصل إلى صندوق المتلقّي",
    },
    edges: {
      "write>post": "تسليم اليوم نفسه",
      "sort>deliver": "جولة التوزيع",
    },
    summary: {
      title: "الخلاصة",
      text: "كل محطة تستلم الرسالة ثم يمرّرها للأمام — قواعد ثابتة ومسار واحد",
    },
  },
  en: {
    title: "How a Letter Travels",
    hint: "Four hops from the desk to the recipient's box",
    nodes: {
      write: "Writing",
      post: "Post office",
      sort: "Sorting",
      deliver: "Delivery",
    },
    nodeSubs: {
      write: "The letter is written, sealed, addressed",
      post: "Handed to the clerk and postmarked",
      sort: "Routed by address onto the right line",
      deliver: "Arrives in the recipient's box",
    },
    edges: {
      "write>post": "same-day hand-off",
      "sort>deliver": "delivery run",
    },
    summary: {
      title: "The takeaway",
      text: "Each hop receives the letter, then passes it on — fixed rules, one route",
    },
  },
};

/* ---------- timeline: معالم الطيران / Milestones of Flight ---------- */

export const TIMELINE_EXEMPLAR_LABELS: Record<Lang, TimelineLabels> = {
  ar: {
    title: "معالم الطيران",
    hint: "أربع لحظات بين أول رحلة والقمر",
    eras: {
      wright: {
        label: "أخوان رايت",
        text: "أول رحلة ميكانيكية مُتحكَّم بها — 12 ثانية فوق كيتي هوك",
      },
      atlantic: {
        label: "ليندبرغ",
        text: "أول عبور منفرد للمحيط الأطلسي دون توقف",
      },
      sound: {
        label: "جدار الصوت",
        text: "الجيل النفاث يتجاوز سرعة الصوت",
      },
      moon: {
        label: "أبولو 11",
        text: "بشر يهبطون على سطح القمر ويعودون سالدين",
      },
    },
    span: "66 عامًا بين الأول والأخير",
    summary: {
      title: "الخلاصة",
      text: "كل قفزة بُنيت على ما قبلها — محرك أقوى، ووقود أفضل، وهندسة أجرأ",
    },
  },
  en: {
    title: "Milestones of Flight",
    hint: "Four moments between the first flight and the Moon",
    eras: {
      wright: {
        label: "Wright brothers",
        text: "First controlled powered flight — 12 seconds over Kitty Hawk",
      },
      atlantic: {
        label: "Lindbergh",
        text: "First solo nonstop crossing of the Atlantic",
      },
      sound: {
        label: "Sound barrier",
        text: "The jet generation passes the speed of sound",
      },
      moon: {
        label: "Apollo 11",
        text: "Humans land on the Moon and return safely",
      },
    },
    span: "66 years from first to last",
    summary: {
      title: "The takeaway",
      text: "Each leap built on the last — stronger engines, better fuel, bolder engineering",
    },
  },
};
