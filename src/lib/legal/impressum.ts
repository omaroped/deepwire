import { LICENSE_URL, NOTICES_URL, type LegalDoc, type LegalLocale } from "./config";

/* ============================================================
   IMPRESSUM
   ============================================================ */

export const IMPRESSUM: Record<LegalLocale, LegalDoc> = {
  de: {
    title: "Impressum",
    lead: "Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG).",
    sections: [
      { heading: "Anbieter", operator: true },
      {
        heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
        paragraphs: ["Die oben genannte Person, Anschrift wie oben."],
      },
      {
        heading: "Projekt",
        paragraphs: [
          "DeepWire ist ein privates, nicht-kommerzielles Open-Source-Lernprojekt. Es gibt keine Werbung, keine Bezahlinhalte und kein Benutzerkonto.",
        ],
      },
      {
        heading: "Haftung für Inhalte",
        paragraphs: [
          "Die Inhalte wurden mit großer Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und Aktualität kann dennoch keine Gewähr übernommen werden. Hinweise auf Fehler sind jederzeit willkommen.",
        ],
      },
      {
        heading: "Haftung für Links",
        paragraphs: [
          "Diese Website enthält Links zu externen Websites (z. B. GitHub). Auf deren Inhalte haben wir keinen Einfluss; verantwortlich ist der jeweilige Anbieter. Bei Bekanntwerden von Rechtsverletzungen entfernen wir solche Links umgehend.",
        ],
      },
      {
        heading: "Urheberrecht und Lizenz",
        paragraphs: [
          "Der Quellcode von DeepWire steht unter der MIT-Lizenz. Eingebundene Drittkomponenten (z. B. Schriften, Pyodide, Monaco) stehen unter ihren eigenen Lizenzen.",
        ],
        links: [
          { label: "MIT-Lizenz", href: LICENSE_URL },
          { label: "Hinweise zu Drittkomponenten", href: NOTICES_URL },
        ],
      },
    ],
  },
  en: {
    title: "Legal notice (Impressum)",
    lead: "Information pursuant to § 5 of the German Digital Services Act (DDG).",
    sections: [
      { heading: "Provider", operator: true },
      {
        heading: "Responsible for content (§ 18 (2) MStV)",
        paragraphs: ["The person named above, at the same address."],
      },
      {
        heading: "About the project",
        paragraphs: [
          "DeepWire is a private, non-commercial, open-source learning project. There are no ads, no paid content and no user accounts.",
        ],
      },
      {
        heading: "Liability for content",
        paragraphs: [
          "The content is prepared with great care, but we cannot guarantee that it is correct, complete or up to date. Corrections are always welcome.",
        ],
      },
      {
        heading: "Liability for links",
        paragraphs: [
          "This site links to external websites (for example GitHub). We have no influence over their content; their providers are responsible for it. If we learn that a linked page breaks the law, we remove the link promptly.",
        ],
      },
      {
        heading: "Copyright and licence",
        paragraphs: [
          "DeepWire's source code is released under the MIT licence. Bundled third-party components (such as fonts, Pyodide and Monaco) keep their own licences.",
        ],
        links: [
          { label: "MIT licence", href: LICENSE_URL },
          { label: "Third-party notices", href: NOTICES_URL },
        ],
      },
    ],
  },
  ar: {
    title: "بيانات الناشر (Impressum)",
    lead: "معلومات وفق المادة 5 من قانون الخدمات الرقمية الألماني (DDG).",
    sections: [
      { heading: "مقدّم الموقع", operator: true },
      {
        heading: "المسؤول عن المحتوى (المادة 18 فقرة 2 من MStV)",
        paragraphs: ["الشخص المذكور أعلاه، وعلى العنوان نفسه."],
      },
      {
        heading: "عن المشروع",
        paragraphs: [
          "ديب وير مشروع تعليمي شخصي مفتوح المصدر وغير تجاري: لا إعلانات، ولا محتوى مدفوع، ولا حسابات مستخدمين.",
        ],
      },
      {
        heading: "المسؤولية عن المحتوى",
        paragraphs: [
          "نُعِدّ المحتوى بعناية كبيرة، لكننا لا نضمن أن يكون صحيحًا أو كاملًا أو محدَّثًا دائمًا. تصحيحاتكم مرحَّب بها في كل وقت.",
        ],
      },
      {
        heading: "المسؤولية عن الروابط",
        paragraphs: [
          "يحتوي الموقع على روابط لمواقع خارجية (مثل GitHub). لا سلطة لنا على محتواها، والمسؤول عنها هو مقدّمها. إذا علمنا أن صفحة مرتبطة تخالف القانون أزلنا الرابط فورًا.",
        ],
      },
      {
        heading: "حقوق النشر والترخيص",
        paragraphs: [
          "الشيفرة المصدرية لديب وير منشورة بترخيص MIT. أما المكوّنات الخارجية المضمَّنة (كالخطوط وPyodide وMonaco) فتبقى بتراخيصها الخاصة.",
        ],
        links: [
          { label: "ترخيص MIT", href: LICENSE_URL },
          { label: "إشعارات المكوّنات الخارجية", href: NOTICES_URL },
        ],
      },
    ],
  },
};

