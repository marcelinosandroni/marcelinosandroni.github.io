import { AiParadigmSection } from "@/components/home/ai-paradigm";
import { BlogPreviewSection } from "@/components/home/blog-preview";
import { CaseStudySection } from "@/components/home/case-study";
import { ContactGatewaySection } from "@/components/home/contact-gateway";
import { FullSpectrumSection } from "@/components/home/full-spectrum";
import { HomeHeroSection } from "@/components/home/home-hero";
import { HomeKeyboardNav } from "@/components/home/home-keyboard-nav";
import { HowILeadSection } from "@/components/home/how-i-lead";
import { KpiSection } from "@/components/home/kpi-grid";
import { ManifestoSection } from "@/components/home/manifesto";
import { TechArsenalSection } from "@/components/home/tech-arsenal";
import { ResumeCopilot } from "@/components/ai/resume-copilot";
import { VisitorChat } from "@/components/chat/visitor-chat";
import { TestimonialSection } from "@/components/home/testimonials";
import { FirstVisitIntro } from "@/components/site/first-visit-intro";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { primarySections } from "@/components/site/primary-nav";
import { type Locale } from "@/domain/i18n";
import type { ResumeTestimonial } from "@/domain/resume/resume-repository";
import type { HomeExperienceAnnotation, HomeStackSection } from "@/domain/portfolio";
import type { ResumeContent } from "@/domain/resume/types";
import { isFeatureEnabled } from "@/domain/feature-flags/feature-flags";
import { SITE_OWNER } from "@/domain/site/site-info";
import { getDictionary } from "@/i18n";
import { getHomeContent } from "@/infrastructure/content/home";

export interface HomeViewProps {
  locale: Locale;
  /** The document of record, already filtered to the `home` surface. */
  resume: ResumeContent;
  /**
   * Database-resolved tech stack, or `null` to use the typed one.
   *
   * Optional rather than required-with-a-default so the fallback is explicit at
   * the call site: a route that has not wired the database yet still renders,
   * and a reviewer can see which view is authoritative.
   */
  stack?: HomeStackSection | null;
  /** Database-resolved track-record annotations, or `null` for the typed ones. */
  annotations?: HomeExperienceAnnotation[] | null;
  /**
   * Published references, and whether the site offers the section at all.
   *
   * Both are passed in rather than read here, so this stays a Server Component
   * that resolves data and composes — and so the flag is read by the same
   * `process.env` the rest of the server uses, never by the browser.
   */
  testimonials?: readonly ResumeTestimonial[];
  testimonialsEnabled?: boolean;
}

/**
 * Home route composition.
 *
 * A Server Component that does nothing but resolve data and compose sections.
 * Every band is an independent component with an independent content contract,
 * so adding, removing or reordering one is a data change plus one import — never
 * an edit to a shared layout.
 *
 * Deliberately a Server Component: it imports the resume and the home
 * configuration, neither of which may ever reach the browser bundle. The single
 * client islands are the copilot terminal and the boot sequence, both of which
 * receive already-translated strings as props.
 */
export async function HomeView({
  locale,
  resume,
  stack,
  testimonials = [],
  testimonialsEnabled = false,
}: HomeViewProps) {
  const t = await getDictionary(locale);
  const typed = getHomeContent(locale);

  /*
    The database wins where it answered, and the typed catalog answers
    everywhere else. The stack is the one band the admin still owns; the
    redesign's other bands are editorial copy and live in the typed catalog.
  */
  const home = {
    ...typed,
    stack: stack === null || stack === undefined
      ? typed.stack
      : { ...typed.stack, clusters: stack.clusters, filter: typed.stack.filter },
  };

  const sections = primarySections(locale, t);

  /*
   * The rail's lime CTA says "Falar com o Agente" (the reference's label). It
   * points at WhatsApp when the channel is enabled and falls back to the contact
   * gateway on the page when it is not — the flag's promise is that no `wa.me`
   * URL is published while it is off.
   */
  const whatsapp = home.hero.channels.find((channel) => channel.id === "whatsapp");
  const headerCtaHref =
    whatsapp !== undefined && isFeatureEnabled("whatsapp")
      ? whatsapp.href
      : `#${home.contact.id}`;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100 focus:rounded focus:bg-surface-overlay focus:px-space-md focus:py-space-sm focus:font-label-mono focus:text-label-mono focus:text-primary-container"
      >
        {t.a11y.skipToContent}
      </a>

      {/* The arrival, for a reader who has not been here before. */}
      <FirstVisitIntro name={SITE_OWNER.introName} />

      <SiteHeader
        locale={locale}
        t={t}
        sections={sections}
        activeKey="agent"
        cta={{ label: t.nav.talkToAgent, href: headerCtaHref, shortcut: "f" }}
      />

      <main id="main" aria-label={t.a11y.mainContent}>
        <HomeKeyboardNav />
        <HomeHeroSection hero={home.hero} t={t} locale={locale} />
        <KpiSection section={home.kpis} />
        <ManifestoSection section={home.manifesto} />
        <TechArsenalSection section={home.stack} />
        <AiParadigmSection section={home.aiParadigm} />
        <FullSpectrumSection section={home.fullSpectrum} />
        <CaseStudySection section={home.caseStudy} />
        <HowILeadSection section={home.leadership} />

        {/* After the leadership section and before the copilot: a reference is the answer to "can I trust this person" */}
        <TestimonialSection
          testimonials={testimonials}
          enabled={testimonialsEnabled}
          labels={t.testimonials}
        />
        <ResumeCopilot locale={locale} labels={t.copilot} />
        <VisitorChat labels={t.chat} />
        <BlogPreviewSection section={home.blog} locale={locale} t={t} />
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
