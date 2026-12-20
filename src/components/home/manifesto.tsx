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
 *
 * Layout follows the reference: five-column column on the left (convergence
 * card, then the quote), seven-column blueprint panel on the right.
 */
export function ManifestoSection({ section }: ManifestoSectionProps) {
  return (
    <SectionShell id={section.id} artwork={null} className="home-scanlines">
      <div className="mb-12">
        <SectionKicker tone="accent">{section.kicker}</SectionKicker>
        <h2
          id={`${section.id}-heading`}
          className="mt-3 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl"
        >
          {section.title}{" "}
          <span className="text-primary-container">{section.titleAccent}</span>
        </h2>
        <p className="mt-3 max-w-3xl font-sans text-sm leading-relaxed text-text-muted">
          {section.note}
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="home-card space-y-4 rounded-xl border border-border-subtle bg-surface-overlay p-6">
            <div className="flex items-center gap-2 font-mono text-xs text-primary-container">
              <span aria-hidden="true" className="text-base">
                ⚡
              </span>
              <h3 className="font-bold uppercase tracking-wider">{section.convergence.title}</h3>
            </div>
            <p className="font-sans text-xs leading-relaxed text-text-secondary">
              {section.convergence.body}
            </p>
            <FactStrip facts={section.convergence.facts} />
          </div>

          <figure className="space-y-2 rounded-xl border border-primary-container/20 bg-surface-raised p-5 font-mono text-xs text-text-secondary">
            <blockquote className="space-y-2">
              <p className="font-bold leading-relaxed text-primary-container">
                “{section.quote.text}”
              </p>
              <figcaption className="text-right text-[11px] text-text-muted">
                {section.quote.attribution}
              </figcaption>
            </blockquote>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <div className="home-card overflow-hidden rounded-2xl border border-border-subtle bg-surface-base shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-surface-raised px-4 py-3">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="msd-pulse h-2.5 w-2.5 rounded-full bg-primary-container"
                />
                <span className="font-mono text-xs font-bold text-text-primary">
                  {section.blueprint.label}
                </span>
              </div>
              <span className="shrink-0 rounded border border-primary-container/20 bg-primary-container/10 px-2 py-0.5 font-mono text-[10px] text-primary-container">
                {section.blueprint.volume}
              </span>
            </div>

            <div className="space-y-4 p-6 font-mono text-xs">
              <ol className="grid grid-cols-1 gap-3 text-center sm:grid-cols-5">
                {section.blueprint.stages.map((stage) => (
                  <li
                    key={stage.index}
                    className="rounded-lg border border-border-subtle bg-surface-overlay p-3 transition-colors hover:border-primary-container/50"
                  >
                    <span className="block text-[10px] font-bold text-primary-container">
                      {stage.index}
                    </span>
                    <span className="mt-1 block text-xs font-bold text-text-primary">
                      {stage.name}
                    </span>
                    <span className="mt-1 block text-[10px] text-text-muted">{stage.metric}</span>
                    <span className="mt-1 block text-[9px] font-semibold text-secondary">
                      {stage.tag}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="space-y-2 rounded-xl border border-border-subtle/60 bg-surface-base/60 p-4 text-[11px] leading-relaxed text-text-secondary">
                <p className="font-bold text-primary-container">{section.blueprint.flowLabel}</p>
                <p>{section.blueprint.flow}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

/** The label/value strip repeated under cards across the redesign. */
function FactStrip({ facts }: { facts: HomeFact[] }) {
  return (
    <dl className="space-y-2 border-t border-border-subtle/60 pt-4 font-mono text-xs text-text-muted">
      {facts.map((fact, index) => (
        <div key={fact.label} className="flex items-center justify-between gap-3">
          <dt className="truncate">{fact.label}:</dt>
          <dd
            className={`shrink-0 font-semibold ${
              index === 1 ? "text-primary-container" : "text-text-primary"
            }`}
          >
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
