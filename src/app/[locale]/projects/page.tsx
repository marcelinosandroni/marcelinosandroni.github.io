import type { Metadata } from "next";

import { ProjetosList } from "@/components/projetos/ProjetosList";
import {
  LOCALE_SEGMENTS,
  getAlternateLanguageMap,
  getAlternateOpenGraphLocales,
  toLocale,
  toOpenGraphLocale,
} from "@/domain/i18n";
import { getDictionary } from "@/i18n";

const SUFFIX = "/projetos";

export const revalidate = 3_600;

export async function generateMetadata({
  params,
}: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: segment } = await params;
  const locale = toLocale(segment);

  if (!locale) {
    return {};
  }

  const t = await getDictionary(locale);
  const title = `${t.projetos.title} | ${t.metadata.title}`;
  const canonical = `/${LOCALE_SEGMENTS[locale]}${SUFFIX}`;

  return {
    title,
    description: t.projetos.subtitle,
    alternates: { canonical, languages: getAlternateLanguageMap(SUFFIX) },
    openGraph: {
      type: "website",
      siteName: t.metadata.siteName,
      title,
      description: t.projetos.subtitle,
      url: canonical,
      locale: toOpenGraphLocale(locale),
      alternateLocale: getAlternateOpenGraphLocales(locale),
    },
  };
}

export default async function Page({
  params,
}: { params: Promise<{ locale: string }> }) {
  const { locale: segment } = await params;
  const locale = toLocale(segment);

  if (!locale) {
    return null;
  }

  const t = await getDictionary(locale);

  return (
    <>
      <header className="mb-space-xl">
        <h1 className="text-heading-xl font-heading-bold text-text-primary">
          {t.projetos.heroTitle}
        </h1>
        <p className="mt-space-sm text-body-lg text-text-secondary">
          {t.projetos.heroSubtitle}
        </p>
      </header>

      <ProjetosList locale={locale} />
    </>
  );
}
