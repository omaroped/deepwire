import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/platform/legal-page";
import { getCatalog } from "@/lib/i18n/catalog/server";
import { isLocale, LOCALES, localePath } from "@/lib/i18n/locale-path";
import { PRIVACY } from "@/lib/legal/texts";

/* /<locale>/privacy — static legal page (copy: src/lib/legal/texts.ts). */

interface Props {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: PRIVACY[locale].title + getCatalog(locale).ui.meta.titleSuffix,
    alternates: {
      canonical: localePath(locale, "/privacy"),
      languages: Object.fromEntries(LOCALES.map((l) => [l, localePath(l, "/privacy")])),
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LegalPage locale={locale} docs={PRIVACY} />;
}
