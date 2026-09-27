import type { Metadata } from "next";
import { getContentRecord, CONTENT_CONCEPT_IDS } from "@/content";
import { moduleOfConcept, MODULES } from "@/content/modules";
import { CONCEPT_SEEDS } from "@/content/seeds";
import Page from "../../page";
import { ConceptBoot } from "./concept-boot";
import { PAGE_T1, PAGE_X2, PAGE_X3, PAGE_X4, PAGE_X5, PAGE_X6 } from "./page-texts";
import { ar as CATALOG } from "@/lib/i18n/catalog";

/* ============================================================
   M84 — Concept landing routes (SEO + share cards)
   Every concept gets a statically-generated, indexable page at
   /concept/{id} with Arabic-first OpenGraph + Twitter metadata.
   The server HTML carries a full concept brief (title, tagline,
   overview, key terms, step titles) so crawlers index real
   content; JS visitors are bootstrapped straight into the
   interactive overlay (the brief hides once JS is active).
   ============================================================ */

interface ConceptPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return CONTENT_CONCEPT_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: ConceptPageProps): Promise<Metadata> {
  const { id } = await params;
  const record = getContentRecord(id);
  const seed = CONCEPT_SEEDS[id];
  if (!record || !seed) {
    return PAGE_T1;
  }
  const mod = moduleOfConcept(id);
  const moduleTitle = mod ? mod.title : "";
  const title = `${record.ar.title} — ${moduleTitle}${CATALOG.ui.meta.titleSuffix}`;
  const description = `${record.ar.tagline} ${record.ar.overview[0].slice(0, 120)}`;
  const url = `/concept/${id}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: record.ar.tagline,
      url,
      siteName: CATALOG.ui.meta.siteName,
      locale: "ar_SA",
      type: "article",
      images: [
        {
          url: "/brand/og-image.png",
          width: 1200,
          height: 630,
          alt: record.ar.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: record.ar.tagline,
      images: ["/brand/og-image.png"],
    },
  };
}

export default async function ConceptPage({ params }: ConceptPageProps) {
  const { id } = await params;
  const record = getContentRecord(id);
  const seed = CONCEPT_SEEDS[id];
  const mod = moduleOfConcept(id);

  if (!record || !seed || !mod) {
    return (
      <main dir="rtl" className="grid min-h-screen place-items-center bg-[var(--bg)] p-6">
        <p className="text-lg text-[var(--ink-2)]">{PAGE_X2}</p>
      </main>
    );
  }

  const { ar } = record;
  const steps = record.steps.ar;

  return (
    <div dir="rtl">
      {/* ---- server-rendered concept brief (crawler-visible, JS-hidden) ---- */}
      <article
        className="concept-seo mx-auto max-w-3xl px-4 pb-10 pt-8 sm:px-6"
        aria-label={ar.title}
      >
        <p className="text-sm font-bold" style={{ color: `var(--mod-${mod.id}, var(--accent))` }}>
          {MODULES[mod.id].title} · {seed.minutes} {PAGE_X3}</p>
        <h1 className="mt-2 font-serif text-3xl font-bold leading-snug text-[var(--ink)]">
          {ar.title}
        </h1>
        <p className="mt-3 text-lg leading-8 text-[var(--ink-2)]">{ar.tagline}</p>

        <section className="mt-6 space-y-4">
          {ar.overview.map((p, i) => (
            <p key={i} className="leading-[1.95] text-[var(--ink-2)]">
              {p}
            </p>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">{PAGE_X4}</h2>
          <ul className="mt-3 space-y-2.5">
            {ar.keyTerms.map((t) => (
              <li key={t.term} className="leading-8 text-[var(--ink-2)]">
                <strong dir="ltr" className="lat-token font-mono text-[var(--ink)]">
                  {t.term}
                </strong>
                {" — "}
                {t.ar}: {t.definition}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-serif text-xl font-bold text-[var(--ink)]">{PAGE_X5}</h2>
          <ol className="mt-3 list-inside list-decimal space-y-1.5">
            {steps.map((s) => (
              <li key={s.id} className="text-[var(--ink-2)]">
                {s.title}
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-8 text-sm text-[var(--ink-3)]">
          {PAGE_X6}</p>
      </article>

      {/* ---- the interactive platform (client) ---- */}
      <ConceptBoot conceptId={id} moduleId={mod.id} />
      <Page />
    </div>
  );
}
