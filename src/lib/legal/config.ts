/* ============================================================
   Legal pages + open-source footer: config, URLs, types, chrome strings.
   Barrel: ./texts.ts (documents in ./impressum.ts and ./privacy.ts).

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

