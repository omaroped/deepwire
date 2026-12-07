/* ============================================================
   Legal pages + open-source footer: the ONE source of copy.

   Impressum (§ 5 DDG, § 18 Abs. 2 MStV) and the privacy notice
   (Art. 13 GDPR) for a site operated from Germany. AR + EN render
   by page locale; the German text renders on both pages as the
   binding version (German is the language of the jurisdiction).

   OPERATOR DATA IS DELIBERATELY EMPTY. Omar fills in OPERATOR
   below (name, postal address, contact email); until then every
   page shows a clearly marked placeholder. Never invent these.

   Every processing statement below was checked against the code
   (Dec 2026): vercel.json (fra1 region, CSP connect-src 'self'),
   @vercel/analytics in the locale layout, /api/feedback +
   /api/event (Upstash sinks), /api/explain (tutor), the zustand
   persist keys, the `lang` cookie and public/sw.js. When one of
   those changes, this file changes in the same PR.

   URLs here are plain link targets (anchors), never resource
   loads — the no-external-resources law scans load contexts.
   ============================================================ */

export type LegalLocale = "ar" | "en" | "de";

/** Fill these in (all four) — the pages read nothing else. */
export const OPERATOR: {
  name: string | null;
  street: string | null;
  city: string | null;
  email: string | null;
} = {
  name: null,
  street: null,
  city: null,
  email: null,
};

export const REPO_URL = "https://github.com/omaroped/deepwire";
export const CONTRIBUTING_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;
export const ISSUES_URL = `${REPO_URL}/issues`;
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;
export const NOTICES_URL = `${REPO_URL}/blob/main/THIRD-PARTY-NOTICES.md`;
export const VERCEL_PRIVACY_URL = "https://vercel.com/legal/privacy-policy";
export const VERCEL_ANALYTICS_PRIVACY_URL = "https://vercel.com/docs/analytics/privacy-policy";
export const UPSTASH_PRIVACY_URL = "https://upstash.com/trust/privacy";
export const GITHUB_PRIVACY_URL =
  "https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement";

/** Last substantive change of the texts below (ISO date). */
export const LEGAL_UPDATED = "2026-12-07";

/* ---------- placeholders (shown while OPERATOR is empty) ---------- */

export const PLACEHOLDER: Record<LegalLocale, Record<keyof typeof OPERATOR, string>> = {
  ar: {
    name: "[الاسم الكامل — سيُضاف لاحقًا]",
    street: "[الشارع ورقم المبنى — سيُضاف لاحقًا]",
    city: "[الرمز البريدي والمدينة — سيُضاف لاحقًا]",
    email: "[البريد الإلكتروني — سيُضاف لاحقًا]",
  },
  en: {
    name: "[Full name — to be added]",
    street: "[Street and number — to be added]",
    city: "[Postcode and city — to be added]",
    email: "[Email address — to be added]",
  },
  de: {
    name: "[Vor- und Nachname — folgt]",
    street: "[Straße und Hausnummer — folgt]",
    city: "[PLZ und Ort — folgt]",
    email: "[E-Mail-Adresse — folgt]",
  },
};

export function operatorField(field: keyof typeof OPERATOR, locale: LegalLocale): { text: string; missing: boolean } {
  const v = OPERATOR[field];
  return v ? { text: v, missing: false } : { text: PLACEHOLDER[locale][field], missing: true };
}

/* ---------- document model ---------- */

/** A paragraph may embed the operator block or a link by token:
 *  {{operator}} renders the name + address + email lines. */
export interface LegalLink {
  label: string;
  href: string;
}
export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  operator?: boolean;
  links?: LegalLink[];
}
export interface LegalDoc {
  title: string;
  lead: string;
  sections: LegalSection[];
}

/* ---------- page chrome strings ---------- */

export const LEGAL_UI: Record<"ar" | "en", {
  backHome: string;
  updated: string;
  germanVersion: string;
  germanNote: string;
  country: string;
  emailLabel: string;
  impressum: string;
  privacy: string;
}> = {
  ar: {
    backHome: "العودة إلى ديب وير",
    updated: "آخر تحديث",
    germanVersion: "النص الألماني (Deutsche Fassung)",
    germanNote: "يُدار الموقع من ألمانيا؛ عند أي اختلاف يُعتمد النص الألماني.",
    country: "ألمانيا",
    emailLabel: "البريد الإلكتروني",
    impressum: "بيانات الناشر (Impressum)",
    privacy: "سياسة الخصوصية",
  },
  en: {
    backHome: "Back to DeepWire",
    updated: "Last updated",
    germanVersion: "German version (Deutsche Fassung)",
    germanNote: "This site is operated from Germany; if the versions differ, the German text prevails.",
    country: "Germany",
    emailLabel: "Email",
    impressum: "Legal notice (Impressum)",
    privacy: "Privacy policy",
  },
};

export const DE_UI = {
  country: "Deutschland",
  emailLabel: "E-Mail",
  updated: "Stand",
};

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

/* ============================================================
   PRIVACY (Datenschutzerklärung)
   ============================================================ */

export const PRIVACY: Record<LegalLocale, LegalDoc> = {
  de: {
    title: "Datenschutzerklärung",
    lead: "Kurz gesagt: kein Konto, keine Werbung, keine Tracking-Cookies. Schriften, die Python-Laufzeit (Pyodide) und der Code-Editor (Monaco) kommen von unserem eigenen Server, nicht von fremden CDNs. Ihr Lernfortschritt bleibt in Ihrem Browser.",
    sections: [
      {
        heading: "1. Verantwortlicher",
        paragraphs: ["Verantwortlich im Sinne der DSGVO ist:"],
        operator: true,
      },
      {
        heading: "2. Hosting und Server-Logs",
        paragraphs: [
          "Die Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet und aus dem Rechenzentrum Frankfurt am Main ausgeliefert. Bei jedem Aufruf verarbeitet Vercel technisch notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Adresse, Referrer und Browser-Kennung (User-Agent). Das ist nötig, um die Seite auszuliefern und vor Missbrauch zu schützen.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren, funktionierenden Angebot). Die Logs werden nur kurz gemäß den Fristen von Vercel gespeichert. Vercel ist unter dem EU-U.S. Data Privacy Framework zertifiziert; zusätzlich gelten Standardvertragsklauseln.",
        ],
        links: [{ label: "Datenschutzhinweise von Vercel", href: VERCEL_PRIVACY_URL }],
      },
      {
        heading: "3. Reichweitenmessung (Vercel Web Analytics)",
        paragraphs: [
          "Wir zählen Seitenaufrufe mit Vercel Web Analytics. Dabei werden keine Cookies gesetzt und keine Profile über Websites hinweg gebildet. Erfasst werden die aufgerufene Seite, der Referrer, Browser, Betriebssystem, Gerätetyp und das Land. Besucher werden nur über einen Hash der Anfrage unterschieden, der nach 24 Stunden verworfen wird.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (Interesse zu erfahren, welche Lektionen genutzt werden).",
        ],
        links: [{ label: "Datenschutz bei Vercel Web Analytics", href: VERCEL_ANALYTICS_PRIVACY_URL }],
      },
      {
        heading: "4. Speicherung in Ihrem Browser",
        paragraphs: [
          "Damit die Seite sich Ihre Einstellungen merkt, speichert sie Daten im lokalen Speicher (localStorage) Ihres Browsers: Sprache, Farbschema, Einstellungen, Lernfortschritt, Quiz-Ergebnisse, Ihren Code im Python-Labor, Lernzeit-Statistik sowie Ladezeiten und Fehlerzähler zur Diagnose. Diese Daten verlassen Ihr Gerät nicht.",
          "Ein Cookie namens „lang“ merkt sich Ihre Sprachwahl für ein Jahr. Ein Service Worker legt die Dateien der Seite im Browser-Cache ab, damit Lektionen auch offline funktionieren. Beides ist für den von Ihnen gewünschten Dienst unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können alles jederzeit in den Browser-Einstellungen löschen.",
        ],
      },
      {
        heading: "5. Abschluss-Zähler",
        paragraphs: [
          "Wenn Sie das Quiz einer Lektion abschließen, sendet Ihr Browser die Kennung der Lektion, ob sie im ersten Versuch bestanden wurde, die Punktzahl und die Sprache an unseren Server. Wir erhöhen damit nur anonyme Gesamtzähler bei Upstash, Inc. (über Vercel angebunden). Ihre IP-Adresse wird dabei nicht gespeichert. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.",
        ],
      },
      {
        heading: "6. Feedback-Formular",
        paragraphs: [
          "Wenn Sie Feedback senden, übermitteln wir: Kategorie, Ihren Text, Sprache, Farbschema, die aufgerufene Adresse mit Lektion und Schritt, die Fenstergröße und die Browser-Kennung. Die Daten werden bei Upstash, Inc. gespeichert und nur zur Verbesserung der Seite genutzt; Ihre IP-Adresse wird nicht mitgespeichert. Bitte schreiben Sie keine persönlichen Daten in den Text.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Wir löschen Feedback, sobald es bearbeitet ist, spätestens nach 12 Monaten.",
        ],
        links: [{ label: "Datenschutzhinweise von Upstash", href: UPSTASH_PRIVACY_URL }],
      },
      {
        heading: "7. KI-Assistent",
        paragraphs: [
          "Wenn Sie dem KI-Assistenten eine Frage stellen, werden Ihre Frage, die letzten Nachrichten des Gesprächs und der Kontext der aktuellen Lektion an unseren Server gesendet und zur Beantwortung an einen externen Anbieter eines KI-Sprachmodells weitergeleitet. Ist keiner angebunden, kommt die Antwort aus dem Lektionstext. Wir speichern die Gespräche nicht. Bitte geben Sie keine persönlichen Daten ein. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Bereitstellung der von Ihnen angefragten Funktion).",
        ],
      },
      {
        heading: "8. Links zu GitHub",
        paragraphs: [
          "Der Quellcode liegt auf GitHub. Erst wenn Sie einen GitHub-Link anklicken, verlassen Sie diese Seite; dann gelten die Datenschutzhinweise von GitHub.",
        ],
        links: [{ label: "Datenschutzhinweise von GitHub", href: GITHUB_PRIVACY_URL }],
      },
      {
        heading: "9. Ihre Rechte",
        paragraphs: [
          "Sie haben das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO). Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Wenden Sie sich dafür an die oben genannte E-Mail-Adresse.",
          "Es findet keine automatisierte Entscheidungsfindung statt. Sie sind nicht verpflichtet, Daten bereitzustellen; ohne die technisch notwendigen Daten kann die Seite aber nicht ausgeliefert werden.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    lead: "In short: no account, no ads, no tracking cookies. Fonts, the Python runtime (Pyodide) and the code editor (Monaco) come from our own server, not from third-party CDNs. Your learning progress stays in your browser.",
    sections: [
      {
        heading: "1. Controller",
        paragraphs: ["The controller under the GDPR is:"],
        operator: true,
      },
      {
        heading: "2. Hosting and server logs",
        paragraphs: [
          "The site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, and served from its Frankfurt data centre. For every request Vercel processes technically necessary data: IP address, date and time, the requested address, the referrer and the browser identifier (user agent). This is needed to deliver the site and protect it from abuse.",
          "The legal basis is Art. 6(1)(f) GDPR (legitimate interest in a secure, working service). Logs are kept only briefly, under Vercel's retention periods. Vercel is certified under the EU-U.S. Data Privacy Framework; standard contractual clauses apply as well.",
        ],
        links: [{ label: "Vercel privacy policy", href: VERCEL_PRIVACY_URL }],
      },
      {
        heading: "3. Visitor statistics (Vercel Web Analytics)",
        paragraphs: [
          "We count page views with Vercel Web Analytics. It sets no cookies and builds no cross-site profiles. It records the page, referrer, browser, operating system, device type and country. Visitors are told apart only by a hash of the request, which is discarded after 24 hours.",
          "The legal basis is Art. 6(1)(f) GDPR (our interest in knowing which lessons are used).",
        ],
        links: [{ label: "Vercel Web Analytics privacy", href: VERCEL_ANALYTICS_PRIVACY_URL }],
      },
      {
        heading: "4. Storage in your browser",
        paragraphs: [
          "So that the site remembers you, it keeps data in your browser's local storage (localStorage): language, theme, settings, learning progress, quiz results, your code in the Python lab, learning-time statistics, and load times and error counts for diagnostics. This data never leaves your device.",
          "A cookie named \"lang\" remembers your language for one year. A service worker keeps the site's files in the browser cache so lessons work offline. Both are strictly necessary for the service you asked for (§ 25(2) no. 2 TDDDG). You can delete all of it at any time in your browser settings.",
        ],
      },
      {
        heading: "5. Completion counter",
        paragraphs: [
          "When you finish a lesson's quiz, your browser sends the lesson id, whether you passed on the first try, the score and the language to our server. We only use it to increase anonymous totals stored at Upstash, Inc. (connected through Vercel). Your IP address is not stored. Legal basis: Art. 6(1)(f) GDPR.",
        ],
      },
      {
        heading: "6. Feedback form",
        paragraphs: [
          "When you send feedback we transmit: the category, your text, language, theme, the page address with lesson and step, the window size and the browser identifier. It is stored at Upstash, Inc. and used only to improve the site; your IP address is not stored with it. Please do not put personal data in the text.",
          "The legal basis is Art. 6(1)(f) GDPR. We delete feedback once it has been handled, at the latest after 12 months.",
        ],
        links: [{ label: "Upstash privacy policy", href: UPSTASH_PRIVACY_URL }],
      },
      {
        heading: "7. AI assistant",
        paragraphs: [
          "When you ask the AI assistant a question, your question, the last few messages of the conversation and the context of the current lesson are sent to our server and forwarded to an external AI language-model provider to produce an answer. If none is connected, the answer comes from the lesson text. We do not store conversations. Please do not enter personal data. Legal basis: Art. 6(1)(b) GDPR (providing the feature you asked for).",
        ],
      },
      {
        heading: "8. Links to GitHub",
        paragraphs: [
          "The source code lives on GitHub. You only leave this site when you click a GitHub link; GitHub's privacy statement applies from then on.",
        ],
        links: [{ label: "GitHub privacy statement", href: GITHUB_PRIVACY_URL }],
      },
      {
        heading: "9. Your rights",
        paragraphs: [
          "You have the right of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to object to processing based on legitimate interests (Art. 21 GDPR). You may also lodge a complaint with a data protection supervisory authority (Art. 77 GDPR). Contact us at the email address above.",
          "There is no automated decision-making. You are not obliged to provide data, but without the technically necessary data the site cannot be delivered.",
        ],
      },
    ],
  },
  ar: {
    title: "سياسة الخصوصية",
    lead: "باختصار: لا حساب، لا إعلانات، ولا ملفات تعريف ارتباط للتتبّع. الخطوط ومشغّل بايثون (Pyodide) ومحرّر الشيفرة (Monaco) تُحمَّل من خادمنا نفسه لا من شبكات توزيع خارجية، وتقدّمكم في التعلّم يبقى داخل متصفحكم.",
    sections: [
      {
        heading: "1. المسؤول عن البيانات",
        paragraphs: ["المسؤول وفق اللائحة العامة لحماية البيانات (GDPR) هو:"],
        operator: true,
      },
      {
        heading: "2. الاستضافة وسجلات الخادم",
        paragraphs: [
          "يُستضاف الموقع لدى شركة ⁦Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA⁩، ويُقدَّم من مركز بياناتها في فرانكفورت. عند كل طلب تعالج Vercel بيانات تقنية ضرورية: عنوان IP، والتاريخ والوقت، والعنوان المطلوب، والصفحة المُحيلة، ومعرّف المتصفح (User-Agent). هذا لازم لعرض الموقع وحمايته من إساءة الاستخدام.",
          "الأساس القانوني هو المادة 6 (1) (و) من GDPR (مصلحة مشروعة في خدمة آمنة تعمل). تُحفَظ السجلات لمدة قصيرة فقط وفق مُدد Vercel. وVercel معتمدة ضمن إطار خصوصية البيانات بين الاتحاد الأوروبي والولايات المتحدة، وتسري كذلك البنود التعاقدية القياسية.",
        ],
        links: [{ label: "سياسة الخصوصية لدى Vercel", href: VERCEL_PRIVACY_URL }],
      },
      {
        heading: "3. إحصاءات الزيارات (Vercel Web Analytics)",
        paragraphs: [
          "نعدّ مشاهدات الصفحات بأداة Vercel Web Analytics. لا تضع الأداة ملفات تعريف ارتباط ولا تبني ملفات تتبّع عبر المواقع. تسجّل الصفحة، والصفحة المُحيلة، والمتصفح، ونظام التشغيل، ونوع الجهاز، والبلد. ويُميَّز الزوّار فقط ببصمة (Hash) للطلب تُحذف بعد 24 ساعة.",
          "الأساس القانوني هو المادة 6 (1) (و) من GDPR (مصلحتنا في معرفة الدروس المستخدمة).",
        ],
        links: [{ label: "الخصوصية في Vercel Web Analytics", href: VERCEL_ANALYTICS_PRIVACY_URL }],
      },
      {
        heading: "4. ما يُحفَظ في متصفحكم",
        paragraphs: [
          "كي يتذكّر الموقع اختياراتكم، يحفظ بيانات في التخزين المحلي لمتصفحكم (localStorage): اللغة، والسمة، والإعدادات، وتقدّم التعلّم، ونتائج الاختبارات، وشيفرتكم في مختبر بايثون، وإحصاء وقت التعلّم، وأزمنة التحميل وعدّادات الأخطاء للتشخيص. هذه البيانات لا تغادر جهازكم.",
          "ملف تعريف ارتباط واحد اسمه «lang» يتذكّر لغتكم لمدة سنة. ويحفظ عامل الخدمة (Service Worker) ملفات الموقع في ذاكرة المتصفح كي تعمل الدروس دون اتصال. كلاهما ضروري للخدمة التي طلبتموها (المادة 25 (2) رقم 2 من TDDDG)، ويمكنكم حذف كل ذلك متى شئتم من إعدادات المتصفح.",
        ],
      },
      {
        heading: "5. عدّاد إكمال الدروس",
        paragraphs: [
          "عندما تُنهون اختبار درس، يرسل متصفحكم إلى خادمنا معرّف الدرس، وهل نجحتم من المحاولة الأولى، والنتيجة، واللغة. نستخدم ذلك فقط لزيادة مجاميع مجهولة الهوية محفوظة لدى Upstash, Inc.‏ (موصولة عبر Vercel). لا يُحفظ عنوان IP الخاص بكم. الأساس القانوني: المادة 6 (1) (و) من GDPR.",
        ],
      },
      {
        heading: "6. نموذج الملاحظات",
        paragraphs: [
          "عندما ترسلون ملاحظة ننقل: الفئة، ونصّكم، واللغة، والسمة، وعنوان الصفحة مع الدرس والخطوة، وحجم النافذة، ومعرّف المتصفح. تُحفَظ لدى Upstash, Inc.‏ وتُستخدم فقط لتحسين الموقع، ولا يُحفَظ عنوان IP معها. نرجو ألّا تكتبوا بيانات شخصية في النص.",
          "الأساس القانوني هو المادة 6 (1) (و) من GDPR. نحذف الملاحظة بعد معالجتها، وفي موعد أقصاه 12 شهرًا.",
        ],
        links: [{ label: "سياسة الخصوصية لدى Upstash", href: UPSTASH_PRIVACY_URL }],
      },
      {
        heading: "7. المساعد الذكي",
        paragraphs: [
          "عندما تسألون المساعد الذكي، يُرسَل سؤالكم وآخر رسائل المحادثة وسياق الدرس الحالي إلى خادمنا، ثم إلى مزوّد خارجي لنموذج لغوي ذكي لصياغة الإجابة. إن لم يكن هناك مزوّد موصول، تأتي الإجابة من نص الدرس. لا نحفظ المحادثات، ونرجو ألّا تُدخلوا بيانات شخصية. الأساس القانوني: المادة 6 (1) (ب) من GDPR (تقديم الميزة التي طلبتموها).",
        ],
      },
      {
        heading: "8. روابط GitHub",
        paragraphs: [
          "الشيفرة المصدرية موجودة على GitHub. لا تغادرون هذا الموقع إلا حين تضغطون رابطًا إلى GitHub، وعندها تسري سياسة الخصوصية لدى GitHub.",
        ],
        links: [{ label: "بيان الخصوصية لدى GitHub", href: GITHUB_PRIVACY_URL }],
      },
      {
        heading: "9. حقوقكم",
        paragraphs: [
          "لكم الحق في الاطّلاع على بياناتكم (المادة 15)، وتصحيحها (16)، وحذفها (17)، وتقييد معالجتها (18)، ونقلها (20)، والاعتراض على المعالجة القائمة على المصلحة المشروعة (المادة 21 من GDPR). ويحق لكم تقديم شكوى إلى سلطة رقابية لحماية البيانات (المادة 77 من GDPR). تواصلوا معنا عبر البريد الإلكتروني المذكور أعلاه.",
          "لا يُتَّخذ أي قرار آلي بحقكم. ولستم ملزمين بتقديم أي بيانات، لكن الموقع لا يمكن عرضه دون البيانات التقنية الضرورية.",
        ],
      },
    ],
  },
};
