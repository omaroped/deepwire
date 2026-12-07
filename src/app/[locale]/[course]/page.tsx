import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MODULES, MODULE_IDS } from "@/content/modules";
import type { ModuleId } from "@/content/types";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { getContentRecord } from "@/content";
import { DEFAULT_LOCALE, isLocale, localeConceptPath, localePath, LOCALES, OG_LOCALE, type Locale } from "@/lib/i18n/locale-path";
import { hreflangMap, jsonLd } from "@/lib/seo/site";
import { breadcrumbSchema, courseListSchema, type CourseFacts } from "@/lib/seo/schema";
import { COURSE_SEO, SEO_LABELS } from "@/lib/seo/texts";
import { getCatalog } from "@/lib/i18n/catalog/server";
import LandingPage from "../page";

/* ============================================================
   Course hubs: /{locale}/{course} (SEO pass, 2026-12).
   Each course gets its own indexable URL — the page learners land
   on from "تعلم الشبكات بالعربي" / "learn python" searches. It is
   the module landing itself, opened on this course (the same view
   /{locale}?m={course} shows), so there is no second design to
   keep in sync; only the <title>, description, canonical and the
   course-list structured data are specific to the hub.
   The journey cards render as real <a href> links, so the hub is
   also the crawl path to every lesson of the course.
   ============================================================ */

interface CoursePageProps {
  params: Promise<{ locale: string; course: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => MODULE_IDS.map((course) => ({ locale, course })));
}

export const dynamicParams = false;

function isCourse(id: string): id is ModuleId {
  return (MODULE_IDS as string[]).includes(id);
}

const coursePath = (l: Locale, course: ModuleId) => localePath(l, `/${course}`);

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { locale: raw, course } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  if (!isCourse(course)) return {};
  const S = COURSE_SEO[locale][course];
  const META = getCatalog(locale).ui.meta;
  const url = coursePath(locale, course);
  return {
    title: S.title,
    description: S.description,
    alternates: {
      canonical: url,
      languages: hreflangMap((l) => coursePath(l, course)),
    },
    openGraph: {
      title: S.title,
      description: S.description,
      url,
      siteName: META.siteName,
      locale: OG_LOCALE[locale],
      type: "website",
      images: [{ url: `/brand/og-${locale}.png`, width: 1200, height: 630, alt: S.courseName }],
    },
    twitter: {
      card: "summary_large_image",
      title: S.title,
      description: S.description,
      images: [`/brand/og-${locale}.png`],
    },
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { locale: raw, course } = await params;
  if (!isLocale(raw) || !isCourse(course)) notFound();
  const locale: Locale = raw;
  const mod = MODULES[course];
  const L = SEO_LABELS[locale];
  const S = COURSE_SEO[locale][course];

  const lessons: CourseFacts[] = mod.phases.flatMap((p) =>
    p.conceptIds.flatMap((id) => {
      const seed = CONCEPT_SEEDS[id];
      const record = getContentRecord(id);
      if (!seed || !record) return [];
      const c = record[locale];
      return [
        {
          name: c.title,
          description: c.tagline,
          path: localeConceptPath(locale, id),
          locale,
          timeRequired: `PT${seed.minutes}M`,
        },
      ];
    })
  );

  const schema = [
    courseListSchema(lessons),
    breadcrumbSchema([
      { name: L.home, path: localePath(locale, "/") },
      { name: S.courseName, path: coursePath(locale, course) },
    ]),
  ];

  const titles = Object.fromEntries(LOCALES.map((l) => [l, COURSE_SEO[l][course].title])) as Record<Locale, string>;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <LandingPage initialModule={course} pageTitles={titles} />
    </>
  );
}
