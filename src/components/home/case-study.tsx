import { Chip, SectionKicker } from "@/components/ui";
import { SectionShell } from "@/components/home/section-shell";
import type { HomeCaseStudySection } from "@/domain/portfolio";

export interface CaseStudySectionProps {
  section: HomeCaseStudySection;
}

/**
 * BNP Paribas case study (Stitch Redesign §6).
 *
 * Three headline results, the three-part story (domain, distributed systems,
 * AI and testing) and the architecture panel that compares the legacy batch
 * with the event-driven flow. Every figure here is from the résumé case study.
 */
export function CaseStudySection({ section }: CaseStudySectionProps) {
  return (
    <SectionShell id={section.id} surface="raised" artwork={null}>
      <div className="space-y-space-xl">
        <div className="max-w-3xl space-y-space-xs">
          <SectionKicker>{section.kicker}</SectionKicker>
          <h2
            id={`${section.id}-heading`}
            className="font-headline-lg text-headline-lg text-text-primary"
          >
            {section.title}
          </h2>
          <p className="font-body-md text-body-md text-text-secondary">{section.note}</p>
        </div>

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
          {section.stats.map((stat) => (
            <article
              key={stat.label}
              className="home-card space-y-space-xs rounded-xl border border-border-subtle bg-surface-base p-space-xl"
            >
              <span className="block font-label-mono text-label-mono uppercase tracking-wider text-text-muted">
                {stat.label}
              </span>
              <span className="block font-headline-lg text-headline-lg font-extrabold text-primary-container">
                {stat.value}
              </span>
              <span className="block font-body-sm text-body-sm text-text-secondary">
                {stat.detail}
              </span>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-7">
            {section.blocks.map((block) => (
              <div
                key={block.title}
                className="space-y-space-xs border-l-2 border-primary-container/40 pl-space-md"
              >
                <h3 className="font-label-mono text-label-mono uppercase tracking-wider text-text-primary">
                  {block.title}
                </h3>
                <p className="font-body-sm text-body-sm text-text-secondary">{block.body}</p>
              </div>
            ))}
          </div>

          <div className="home-card flex flex-col gap-space-md rounded-xl border border-border-subtle bg-surface-base p-space-xl lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-space-sm">
              <span className="font-label-mono text-label-mono uppercase tracking-wider text-text-muted">
                {section.panel.label}
              </span>
              <span className="font-label-mono text-label-mono uppercase tracking-wider text-primary-container">
                {section.panel.status}
              </span>
            </div>

            <div className="space-y-space-sm border-t border-border-subtle pt-space-md">
              <span className="block font-label-mono text-label-mono uppercase tracking-wider text-text-muted">
                {section.panel.flowLabel}
              </span>
              <dl className="space-y-space-xs">
                <div className="flex flex-wrap items-baseline justify-between gap-space-sm">
                  <dt className="font-label-mono text-label-mono text-text-secondary">
                    {section.panel.before.label}:
                  </dt>
                  <dd className="font-label-mono text-label-mono text-text-muted">
                    {section.panel.before.value}
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-space-sm">
                  <dt className="font-label-mono text-label-mono text-text-secondary">
                    {section.panel.after.label}:
                  </dt>
                  <dd className="font-label-mono text-label-mono text-primary-container">
                    {section.panel.after.value}
                  </dd>
                </div>
              </dl>
              <p className="font-body-sm text-body-sm text-text-secondary">{section.panel.note}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {section.panel.tags.map((tag) => (
                <Chip key={tag} label={tag} tone="secondary" size="sm" />
              ))}
            </div>

            <dl className="grid grid-cols-1 gap-space-sm border-t border-border-subtle pt-space-md sm:grid-cols-3">
              {section.panel.facts.map((fact) => (
                <div key={fact.label} className="space-y-0.5">
                  <dt className="font-label-mono text-label-mono uppercase text-text-muted">
                    {fact.label}:
                  </dt>
                  <dd className="font-label-mono text-label-mono text-text-primary">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
