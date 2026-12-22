import { Chip, SectionKicker } from "@/components/ui";
import { SectionShell } from "@/components/home/section-shell";
import type { HomeAiParadigmSection } from "@/domain/portfolio";

export interface AiParadigmSectionProps {
  section: HomeAiParadigmSection;
}

/**
 * Applied AI paradigm (Stitch Redesign §4).
 *
 * Two numbered cards on the left and the contract that enforces them on the
 * right. The code panel is deliberately a schema contract, not a demo: it is
 * the artefact the section argues for — strict output, a latency budget and a
 * guardrail list — rendered as the thing itself.
 */
export function AiParadigmSection({ section }: AiParadigmSectionProps) {
  return (
    <SectionShell id={section.id} surface="raised" artwork={null}>
      <div className="space-y-space-xl">
        <div className="max-w-3xl space-y-space-xs">
          <SectionKicker>{section.kicker}</SectionKicker>
          <h2
            id={`${section.id}-heading`}
            className="font-headline-lg text-headline-lg text-text-primary"
          >
            {section.title}{" "}
            <span className="text-primary-container">{section.titleAccent}</span>
          </h2>
          <p className="font-body-md text-body-md text-text-secondary">{section.note}</p>
        </div>

        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-lg lg:col-span-7">
            {section.cards.map((card) => (
              <article
                key={card.index}
                className="home-card space-y-space-md rounded-xl border border-border-subtle bg-surface-base p-space-xl"
              >
                <div className="flex items-baseline gap-space-sm">
                  <span className="font-label-mono text-label-mono text-primary-container">
                    {card.index}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-text-primary">
                    {card.title}
                  </h3>
                </div>
                <p className="font-body-sm text-body-sm text-text-secondary">{card.body}</p>
                <div className="flex flex-wrap gap-2 pt-space-xs">
                  {card.tags.map((tag) => (
                    <Chip key={tag} label={tag} tone="primary" size="sm" />
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="home-card flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface-base lg:col-span-5">
            <div className="flex items-center justify-between gap-space-sm border-b border-border-subtle px-space-md py-space-sm">
              <span className="font-label-mono text-label-mono text-text-primary">
                {section.code.filename}
              </span>
              <span className="font-label-mono text-label-mono uppercase text-text-muted">
                {section.code.stack}
              </span>
            </div>
            <div className="px-space-md pt-space-sm">
              <span className="font-label-mono text-label-mono uppercase tracking-wider text-text-muted">
                {section.code.caption}
              </span>
            </div>
            <pre
              aria-label={section.code.filename}
              className="flex-1 overflow-x-auto px-space-md py-space-md font-label-mono text-label-mono leading-relaxed text-text-secondary"
            >
              <code>
                {section.code.lines.map((line, index) => (
                  <span key={index} className="block whitespace-pre">
                    {line}
                  </span>
                ))}
              </code>
            </pre>
            <dl className="grid grid-cols-1 gap-space-sm border-t border-border-subtle px-space-md py-space-sm sm:grid-cols-3">
              {section.code.status.map((row) => (
                <div key={row.label} className="space-y-0.5">
                  <dt className="font-label-mono text-label-mono uppercase text-text-muted">
                    {row.label}:
                  </dt>
                  <dd className="font-label-mono text-label-mono text-primary-container">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
