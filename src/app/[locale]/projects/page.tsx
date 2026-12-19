import type { Metadata } from "next";
import { headers } from "next/headers";

import { ContactGatewaySection } from "@/components/home/contact-gateway";
import { ProjetosList } from "@/components/projetos/ProjetosList";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import {
  LOCALE_SEGMENTS,
  getAlternateLanguageMap,
  getAlternateOpenGraphLocales,
  toLocale,
  toOpenGraphLocale,
} from "@/domain/i18n";
import { homePath, resumePath } from "@/domain/site/routes";
import { getResumeContent } from "@/infrastructure/content";
import { getHomeContent } from "@/infrastructure/content/home";
import { getDictionary } from "@/i18n";

const SUFFIX = "/projects";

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
  const home = getHomeContent(locale);
  const resume = getResumeContent(locale);

  // Detecta ambiente de desenvolvimento pelo host da requisição.
  // Quando acessado via dev.marcelinosandroni.com, usa dominiosDev.
  const headersList = await headers();
  const host = headersList.get("host") ?? "";
  const isDev = host === "dev.marcelinosandroni.com";

  const sections = [
    { key: "overview", label: t.nav.home, href: homePath(locale) },
    { key: "contact", label: t.nav.contact, href: `#${home.contact.id}` },
    { key: "stack", label: t.nav.arsenal, href: `#${home.stack.id}` },
    { key: "experience", label: t.nav.experience, href: `#${home.trackRecord.id}` },
    { key: "resume", label: t.nav.resume, href: resumePath(locale) },
    { key: "projects", label: t.nav.projects, href: `/${locale}/projects` },
    { key: "writing", label: t.nav.blog, href: `/${locale}/blog` },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100 focus:rounded focus:bg-surface-overlay focus:px-space-md focus:py-space-sm focus:font-label-mono focus:text-label-mono focus:text-primary-container"
      >
        {t.a11y.skipToContent}
      </a>

      <SiteHeader locale={locale} t={t} sections={sections} />

      <main id="main" aria-label={t.a11y.mainContent}>
        <div className="mx-auto w-full max-w-[1320px] px-margin pb-space-xl pt-space-xl md:px-margin-tablet lg:px-margin-desktop lg:pb-space-2xl lg:pt-space-2xl">
          {/* Herói curto: título em duas linhas + subtítulo real do site. */}
          <header className="pb-space-xl text-left lg:pb-12">
            <p className="mb-space-md font-label-mono text-label-mono uppercase tracking-widest text-primary-container">
              {t.projetos.kicker}
            </p>
            <h1 className="font-display-hero text-display-hero-mobile font-extrabold tracking-tight text-text-primary md:text-display-hero">
              <span className="block">{t.projetos.heroTitle}</span>
              <span className="block text-primary-container">
                {t.projetos.heroSubtitle}
              </span>
            </h1>
            <p className="mt-space-md max-w-[640px] font-body-lg text-body-lg text-text-secondary">
              {t.projetos.subtitle}
            </p>
          </header>

          <ProjetosList locale={locale} isDev={isDev} t={t} />
        </div>

        <ContactGatewaySection
          section={home.contact}
          email={resume.contact.email}
          phone={resume.contact.phone}
          t={t}
        />
      </main>

      <SiteFooter
        footer={home.footer}
        locale={locale}
        t={t}
        email={resume.contact.email}
        phone={resume.contact.phone}
      />
    </>
  );
}
