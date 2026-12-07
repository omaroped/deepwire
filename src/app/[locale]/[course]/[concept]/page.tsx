import { preload } from "react-dom";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContentRecord, CONTENT_CONCEPT_IDS } from "@/content";
import { courseOfConcept, MODULES, MODULE_IDS } from "@/content/modules";
import type { ModuleId } from "@/content/types";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { ConceptPlayer } from "./concept-player";
/* D19: the two first-paint Plex Arabic weights embedded as data: URLs —
 * the SEO brief below is the LCP/CLS element on every concept page at 390;
 * with a file-based font it laid out in fallback metrics and re-wrapped on
 * font arrival (CLS 0.056–0.090, budget 0.05). Embedded in this page's
 * render-blocking CSS, the first layout already uses the real font.
 * Regenerate: node scripts/gen-concept-font-css.mjs */
import fontStyles from "./concept-fonts.module.css";
import { ConceptSurfaceChrome } from "./concept-surface-chrome";
import { PAGE_TEXTS } from "./page-texts";
import { getCatalog } from "@/lib/i18n/catalog/server";
import {
  DEFAULT_LOCALE,
  dirOf,
  isLocale,
  localeConceptPath,
  localePath,
  OG_LOCALE,
  LOCALES,
  type Locale,
} from "@/lib/i18n/locale-path";
import { hreflangMap, jsonLd, snippet } from "@/lib/seo/site";
import { breadcrumbSchema, courseSchema } from "@/lib/seo/schema";
import { COURSE_SEO, SEO_LABELS } from "@/lib/seo/texts";

/* ============================================================
   Real concept routes: /{locale}/{course}/{concept}
   (moved from the /{locale}/concept/{id} shape; the query- string SPA router no longer hosts concepts). Every concept is
   statically generated in both locales (62 × 2 = 124 pages);
   the server HTML carries a full crawler brief (title, tagline, overview, key terms, step titles) while JS visitors are
   bootstrapped straight into the interactive overlay player
   (ConceptPlayer — ?step=n deep links, replaceState sync).
   The [course] segment must match the catalog's module for the
   concept — anything else is a 404 (dynamicParams=false).
   Server component → the catalog comes from the
   always-correct catalog/server entry, never the client index.
   ============================================================ */

interface ConceptPageProps {
  params: Promise<{ locale: string; course: string; concept: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    CONTENT_CONCEPT_IDS.map((id) => {
      const course = courseOfConcept(id);
      /* courseOfConcept is total over CONTENT_CONCEPT_IDS (every
         content record belongs to a module phase) — the guard
         keeps the param set honest if the catalog ever drifts. */
      return course ? { locale, course, concept: id } : null;
    })
  ).filter((p): p is { locale: Locale; course: ModuleId; concept: string } => p !== null);
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ConceptPageProps): Promise<Metadata> {
  const { locale: raw, course, concept: id } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const record = getContentRecord(id);
  const seed = CONCEPT_SEEDS[id];
  if (!record || !seed || courseOfConcept(id) !== course) {
    return { title: PAGE_TEXTS[locale].missingTitle };
  }
  const moduleTitle = locale === "ar" ? MODULES[course].title : MODULES[course].titleEn;
  const META = getCatalog(locale).ui.meta;
  const content = record[locale];
  /* SEO pass (2026-12): AR learners search "شرح DNS" / EN "DNS explained" */
  const title = SEO_LABELS[locale].conceptTitle(content.title, moduleTitle);
  const description = snippet(`${content.tagline}. ${content.overview[0]}`);
  const url = localeConceptPath(locale, id);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: hreflangMap((l) => localeConceptPath(l, id)),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: META.siteName,
      locale: OG_LOCALE[locale],
      type: "article",
      images: [
        {
          url: `/brand/og-${locale}.png`,
          width: 1200,
          height: 630,
          alt: content.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/brand/og-${locale}.png`],
    },
  };
}

export default async function ConceptPage({ params }: ConceptPageProps) {
  const { locale: raw, course, concept: id } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const record = getContentRecord(id);
  const seed = CONCEPT_SEEDS[id];
  const courseId = courseOfConcept(id);

  /* wrong course segment (or unknown concept) → 404. With
     dynamicParams=false Next already rejects unlisted combos;
     this guard covers the listed-params sanity invariant. */
  if (!record || !seed || courseId !== course) notFound();

  const mod = MODULES[courseId];
  const content = record[locale];
  const steps = record.steps[locale];
  const T = PAGE_TEXTS[locale];
  const L = SEO_LABELS[locale];
  const moduleTitle = locale === "ar" ? mod.title : mod.titleEn;
  const hubPath = localePath(locale, `/${mod.id}`);
  const siblings = mod.phases.flatMap((p) => p.conceptIds).filter((c) => c !== id && CONCEPT_SEEDS[c]);
  const schema = [
    {
      "@context": "https://schema.org",
      ...courseSchema({
        name: content.title,
        description: snippet(`${content.tagline}. ${content.overview[0]}`),
        path: localeConceptPath(locale, id),
        locale,
        timeRequired: `PT${seed.minutes}M`,
        teaches: content.keyTerms.map((t) => t.term),
        level: ["", "Beginner", "Intermediate", "Advanced"][seed.difficulty] || undefined,
      }),
    },
    breadcrumbSchema([
      { name: L.home, path: localePath(locale, "/") },
      { name: COURSE_SEO[locale][mod.id].courseName, path: hubPath },
      { name: content.title, path: localeConceptPath(locale, id) },
    ]),
  ];
  preload("/fonts/IBMPlexSansArabic-ArabicLatin-700.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    /* D19 (w6): relative — the positioning context for the concept-seo
       brief (absolute, first paint under the overlay; see globals.css
       "Concept brief visibility (revised by D19 w6)"). */
    <div dir={dirOf(locale)} className="relative">
      {/* D19: the brief's bold labels sit in the first viewport; their
          weight-700 file (stable /fonts/ URL, referenced by
          concept-fonts.module.css) preloads with the document. Weight 400
          needs no fetch — it is embedded in the page CSS.
          First-load (2026-12): issued through ReactDOM.preload (one <link>);
          a <link> element in a server component was emitted TWICE (the
          Float hint plus the hoisted element). */}
      {/* ---- server-rendered concept brief (crawler-visible, JS-hidden) ---- */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <article
        className={`concept-seo mx-auto max-w-3xl px-4 pb-10 pt-8 sm:px-6 ${fontStyles.articleFont}`}
        aria-label={content.title}
      >
        {/* P10-B1: -text variant — this renders as small text on --bg.
            SEO pass (2026-12): the course name is a breadcrumb link to the
            course hub (crawl path lesson → course → every lesson). */}
        <nav aria-label={L.breadcrumb} className="text-sm font-bold" style={{ color: `var(--mod-${mod.id}-text, var(--accent))` }}>
          <a href={localePath(locale, "/")} className="underline-offset-4 hover:underline">{L.home}</a>
          {" / "}
          <a href={hubPath} className="underline-offset-4 hover:underline">{moduleTitle}</a>
          {" · "}{seed.minutes} {T.minutes}</nav>
        <h1 className="mt-2 font-serif text-3xl font-bold leading-snug text-[var(--ink)]">
          {content.title}
        </h1>
        <p className="mt-3 text-lg leading-8 text-[var(--ink-2)]">{content.tagline}</p>

        <section className="mt-6 space-y-4">
          {content.overview.map((p, i) => (
            <p key={i} className="leading-[1.95] text-[var(--ink-2)]">
              {p}
            </p>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">{T.keyTermsTitle}</h2>
          <ul className="mt-3 space-y-2.5">
            {content.keyTerms.map((t) => (
              <li key={t.term} className="leading-8 text-[var(--ink-2)]">
                <strong dir="ltr" className="lat-token font-mono text-[var(--ink)]">
                  {t.term}
                </strong>
                {" — "}
                {locale === "ar" ? `${t.ar}: ${t.definition}` : t.definition}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">{T.lessonPlanTitle}</h2>
          <ol className="mt-3 list-inside list-decimal space-y-1.5">
            {steps.map((s) => (
              <li key={s.id} className="text-[var(--ink-2)]">
                {s.title}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-8">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">{L.moreInCourse}</h2>
          <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
            {siblings.map((c) => (
              <li key={c}>
                <a href={localeConceptPath(locale, c)} className="text-[var(--ink-2)] underline underline-offset-4">
                  {locale === "ar" ? CONCEPT_SEEDS[c].title : CONCEPT_SEEDS[c].titleEn}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label={L.otherCourses} className="mt-6 text-sm text-[var(--ink-2)]">
          {L.otherCourses}:{" "}
          {MODULE_IDS.map((m, i) => (
            <span key={m}>
              {i > 0 ? " · " : ""}
              <a href={localePath(locale, `/${m}`)} className="underline underline-offset-4">
                {locale === "ar" ? MODULES[m].title : MODULES[m].titleEn}
              </a>
            </span>
          ))}
        </nav>

        <p className="mt-8 text-sm text-[var(--ink-3)]">
          {T.openNote}</p>
      </article>

      {/* ---- the player island + lesson surface chrome (client) ----
          The island opens the overlay player and owns ?step= / ?mode=
          deep links; the chrome island keeps the feedback FAB and the
          analytics tracker without the landing underneath (T6). */}
      <ConceptPlayer conceptId={id} courseId={mod.id} locale={locale} />
      {/* ---- T6 (deep-link ghosting, Director D1): the lesson IS the
          page now. The embedded landing used to render underneath the
          overlay — a direct load painted home before the overlay
          chunk arrived. JS visitors get a fixed skeleton backdrop at
          z-0 (the overlay covers it from its first paint); no-JS
          visitors (crawlers) never see it. Closing still routes to
          the module landing (ConceptPlayer onClose). ---- */}
      <div className="concept-backdrop" aria-hidden="true" />
      <ConceptSurfaceChrome conceptId={id} courseId={mod.id} />
    </div>
  );
}
