/* ============================================================
   schema.org JSON-LD builders (Google structured data).
   - Organization + WebSite: every page (layout).
   - Course hub: ItemList of Course (Google "Course list" rich
     result needs ≥3 courses, each with name, description,
     provider and its own URL) + BreadcrumbList.
   - Concept page: Course (one self-contained lesson) +
     BreadcrumbList.
   Only facts the page itself shows: free, no account, the
   language of the page, the minutes the card already states.
   ============================================================ */
import type { Locale } from "@/lib/i18n/locale-path";
import { localePath } from "@/lib/i18n/locale-path";
import { absoluteUrl } from "./site";
import { SEO_LABELS } from "./texts";

const ORG_ID = () => absoluteUrl("/#organization");

export function organizationSchema(locale: Locale) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "@id": ORG_ID(),
      name: "DeepWire",
      alternateName: SEO_LABELS.ar.home,
      url: absoluteUrl("/ar"),
      logo: absoluteUrl("/brand/icon-512.png"),
      description: SEO_LABELS[locale].orgDescription,
      sameAs: ["https://github.com/omaroped/deepwire"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": absoluteUrl(`${localePath(locale, "/")}#website`),
      name: SEO_LABELS[locale].home,
      alternateName: SEO_LABELS[locale].altName,
      url: absoluteUrl(localePath(locale, "/")),
      inLanguage: locale,
      publisher: { "@id": ORG_ID() },
    },
  ];
}

export interface CrumbItem {
  name: string;
  path: string;
}

export function breadcrumbSchema(items: CrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export interface CourseFacts {
  name: string;
  description: string;
  path: string;
  locale: Locale;
  /** ISO-8601 duration, e.g. PT7M */
  timeRequired?: string;
  teaches?: string[];
  level?: string;
}

export function courseSchema(c: CourseFacts) {
  return {
    "@type": "Course",
    name: c.name,
    description: c.description,
    url: absoluteUrl(c.path),
    inLanguage: c.locale,
    isAccessibleForFree: true,
    provider: {
      "@type": "Organization",
      "@id": ORG_ID(),
      name: "DeepWire",
      sameAs: absoluteUrl("/ar"),
    },
    ...(c.timeRequired ? { timeRequired: c.timeRequired } : {}),
    ...(c.teaches?.length ? { teaches: c.teaches } : {}),
    ...(c.level ? { educationalLevel: c.level } : {}),
    offers: { "@type": "Offer", category: "Free", price: 0, priceCurrency: "USD" },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: c.timeRequired ?? "PT10M",
    },
  };
}

/** Course-list summary page: ItemList whose items are full Course
 *  objects (the "all-in-one page" form Google documents). */
export function courseListSchema(courses: CourseFacts[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: courseSchema(c),
    })),
  };
}
