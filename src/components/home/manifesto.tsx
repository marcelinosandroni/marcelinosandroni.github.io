import { SectionShell } from "@/components/home/section-shell";
import { SectionKicker } from "@/components/ui";
import type { HomeFact, HomeManifestoSection } from "@/domain/portfolio";

export interface ManifestoSectionProps {
  section: HomeManifestoSection;
}

/**
 * Executive core (Stitch Redesign §2).
 *
 * The band that answers "why is this architecture different": accounting rigor
 * as the engine, a pull-quote that states the thesis in one sentence, and the
 * pipeline blueprint that shows the thesis running. The blueprint is data, not
 * an illustration — every stage is a real hop of the telemetry pipeline.
 */
export function ManifestoSection({ section }: ManifestoSectionProps) {
  return (
    <SectionShell id={section.id} artwork={null}>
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

        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-lg lg:col-span-7">
            {section.paragraphs.map((paragraph) => (
              <div key={paragraph.index} className="flex gap-space-md">
                <span className="font-label-mono text-label-mono text-primary-container">
                  {paragraph.index}
                </span>
                <p className="font-body-md text-body-md text-text-secondary">{paragraph.text}</p>
              </div>
            ))}

            <div className="home-card space-y-space-md rounded-xl border border-border-subtle bg-surface-raised p-space-xl">
              <div className="flex items-center gap-space-sm">
                <span
                  aria-hidden="true"
                  className="home-lime-glow inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary-container/10 font-label-mono text-label-mono text-primary-container"
                >
                  ⚡
                </span>
                <h3 className="font-headline-sm text-headline-sm text-text-primary">
                  {section.convergence.title}
                </h3>
              </div>
              <p className="font-body-sm text-body-sm text-text-secondary">
                {section.convergence.body}
              </p>
              <FactStrip facts={section.convergence.facts} />
            </div>
          </div>

          <figure className="home-card flex flex-col justify-between gap-space-lg rounded-xl border border-border-subtle bg-surface-raised p-space-xl lg:col-span-5">
            <blockquote className="space-y-space-md">
              <p className="font-editorial-quote text-editorial-quote italic text-text-primary">
                “{section.quote.text}”
              </p>
              <figcaption className="font-label-mono text-label-mono uppercase tracking-wider text-text-muted">
                {section.quote.attribution}
              </figcaption>
            </blockquote>
          </figure>
        </div>

        <div className="home-card space-y-space-lg rounded-xl border border-border-subtle bg-surface-raised p-space-xl">
          <div className="flex flex-wrap items-center justify-between gap-space-sm">
            <span className="font-label-mono text-label-mono uppercase tracking-wider text-text-muted">
              {section.blueprint.label}
            </span>
            <span className="font-label-mono text-label-mono uppercase tracking-wider text-primary-container">
              {section.blueprint.volume}
            </span>
          </div>

          <ol className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-5">
            {section.blueprint.stages.map((stage) => (
              <li
                key={stage.index}
                className="space-y-space-xs rounded-lg border border-border-subtle bg-surface-base p-space-md"
              >
                <span className="block font-label-mono text-label-mono text-text-muted">
                  {stage.index}
                </span>
                <span className="block font-headline-sm text-headline-sm text-text-primary">
                  {stage.name}
                </span>
                <span className="block font-label-mono text-label-mono text-secondary">
                  {stage.metric}
                </span>
                <span className="block font-label-mono text-label-mono uppercase text-text-muted">
                  {stage.tag}
                </span>
              </li>
            ))}
          </ol>

          <div className="space-y-space-xs border-t border-border-subtle pt-space-md">
            <span className="font-label-mono text-label-mono uppercase tracking-wider text-text-muted">
              {section.blueprint.flowLabel}
            </span>
            <p className="font-body-sm text-body-sm text-text-secondary">
              {section.blueprint.flow}
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

/** The label/value strip repeated under cards across the redesign. */
function FactStrip({ facts }: { facts: HomeFact[] }) {
  return (
    <dl className="grid grid-cols-1 gap-space-sm border-t border-border-subtle pt-space-md sm:grid-cols-3">
      {facts.map((fact) => (
        <div key={fact.label} className="space-y-0.5">
          <dt className="font-label-mono text-label-mono uppercase text-text-muted">
            {fact.label}:
          </dt>
          <dd className="font-label-mono text-label-mono text-text-primary">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
