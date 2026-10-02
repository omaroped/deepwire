import type { Metadata } from "next";
import { getContentRecord, CONTENT_CONCEPT_IDS } from "@/content";
import { moduleOfConcept, MODULES } from "@/content/modules";
import { CONCEPT_SEEDS } from "@/content/seeds";
import Page from "../../page";
import { ConceptBoot } from "./concept-boot";
import { PAGE_TEXTS } from "./page-texts";
import { getCatalog } from "@/lib/i18n/catalog";
import {
  DEFAULT_LOCALE,
  dirOf,
  isLocale,
  localePath,
  OG_LOCALE,
  type Locale,
} from "@/lib/i18n/locale-path";

/* ============================================================
   M84 — Concept landing routes (SEO + share cards)
   Every concept gets a statically-generated, indexable page at
   /{locale}/concept/{id} with localized OpenGraph + Twitter
   metadata (Q5.5: the URL locale drives the brief's language).
   The server HTML carries a full concept brief (title, tagline,
   overview, key terms, step titles) so crawlers index real
   content; JS visitors are bootstrapped straight into the
   interactive overlay (the brief hides once JS is active).
   ============================================================ */

interface ConceptPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export function generateStaticParams() {
  return CONTENT_CONCEPT_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: ConceptPageProps): Promise<Metadata> {
  const { locale: raw, id } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const record = getContentRecord(id);
  const seed = CONCEPT_SEEDS[id];
  if (!record || !seed) {
    return { title: PAGE_TEXTS[locale].missingTitle };
  }
  const mod = moduleOfConcept(id);
  const moduleTitle = mod
    ? locale === "ar"
      ? MODULES[mod.id].title
      : MODULES[mod.id].titleEn
    : "";
  const META = getCatalog(locale).ui.meta;
  const content = record[locale];
  const title = `${content.title} — ${moduleTitle}${META.titleSuffix}`;
  const description = `${content.tagline} ${content.overview[0].slice(0, 120)}`;
  const url = localePath(locale, `/concept/${id}`);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ar: localePath("ar", `/concept/${id}`),
        en: localePath("en", `/concept/${id}`),
      },
    },
    openGraph: {
      title,
      description: content.tagline,
      url,
      siteName: META.siteName,
      locale: OG_LOCALE[locale],
      type: "article",
      images: [
        {
          url: "/brand/og-image.png",
          width: 1200,
          height: 630,
          alt: content.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: content.tagline,
      images: ["/brand/og-image.png"],
    },
  };
}

export default async function ConceptPage({ params }: ConceptPageProps) {
  const { locale: raw, id } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const record = getContentRecord(id);
  const seed = CONCEPT_SEEDS[id];
  const mod = moduleOfConcept(id);

  if (!record || !seed || !mod) {
    return (
      <main dir={dirOf(locale)} className="grid min-h-screen place-items-center bg-[var(--bg)] p-6">
        <p className="text-lg text-[var(--ink-2)]">{PAGE_TEXTS[locale].missing}</p>
      </main>
    );
  }

  const content = record[locale];
  const steps = record.steps[locale];
  const T = PAGE_TEXTS[locale];

  return (
    <div dir={dirOf(locale)}>
      {/* ---- server-rendered concept brief (crawler-visible, JS-hidden) ---- */}
      <article
        className="concept-seo mx-auto max-w-3xl px-4 pb-10 pt-8 sm:px-6"
        aria-label={content.title}
      >
        <p className="text-sm font-bold" style={{ color: `var(--mod-${mod.id}, var(--accent))` }}>
          {MODULES[mod.id][locale === "ar" ? "title" : "titleEn"]} · {seed.minutes} {T.minutes}</p>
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

        <p className="mt-8 text-sm text-[var(--ink-3)]">
          {T.openNote}</p>
      </article>

      {/* ---- the interactive platform (client) ---- */}
      <ConceptBoot conceptId={id} moduleId={mod.id} locale={locale} />
      <Page />
    </div>
  );
}
