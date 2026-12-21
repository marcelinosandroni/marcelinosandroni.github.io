import { SectionShell } from "@/components/home/section-shell";
import { SectionKicker } from "@/components/ui";
import { ACCENT_TEXT, Icon } from "@/components/ui/icon";
import type { AccentTone, HomeFullSpectrumSection, HomePillar } from "@/domain/portfolio";

export interface FullSpectrumSectionProps {
  section: HomeFullSpectrumSection;
}

/**
 * Shared by both CTA buttons so they keep the same height, single-line label
 * and gap at every width: stacked full-width on phones/tablets, one row from
 * desktop. The type size steps down on narrow screens so the longest label
 * still fits a 390px viewport without wrapping inside the button.
 */
const CTA_BUTTON_CLASSES =
  "min-h-[46px] w-full whitespace-nowrap px-4 py-2.5 text-sm leading-6 sm:px-5 sm:text-[15px] xl:w-auto xl:px-6 xl:text-[16px]";

/**
 * The Full-Spectrum Agent (Stitch Redesign §5).
 *
 * Six pillars, three per row on desktop, each with its kicker, its two-fact
 * strip and a closing banner that hands the reader the full résumé. The pillars
 * are ordered from capital to code on purpose: the band reads as the range the
 * title claims.
 */
export function FullSpectrumSection({ section }: FullSpectrumSectionProps) {
  return (
    <SectionShell id={section.id} artwork={null}>
      <div className="space-y-space-xl">
        <div className="grid gap-space-md md:grid-cols-2 md:items-end">
          <div className="space-y-space-xs">
            <SectionKicker>{section.kicker}</SectionKicker>
            <h2
              id={`${section.id}-heading`}
              className="font-headline-lg text-headline-lg text-text-primary"
            >
              {section.title}
            </h2>
          </div>
          <p className="font-body-md text-body-md text-text-secondary md:pb-1">{section.note}</p>
        </div>

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-3">
          {section.pillars.map((pillar) => (
            <PillarCard key={pillar.id} pillar={pillar} />
          ))}
        </div>

        <aside
          aria-label={section.cta.kicker}
          className="home-card flex flex-col gap-space-lg rounded-xl border border-primary-container/30 bg-surface-raised p-space-lg sm:p-space-xl xl:flex-row xl:items-center xl:justify-between"
        >
          <div className="max-w-2xl min-w-0 space-y-space-xs xl:flex-1">
            <span className="font-label-mono text-label-mono uppercase tracking-wider text-primary-container">
              {section.cta.kicker}
            </span>
            <h3 className="font-headline-sm text-headline-sm text-text-primary">
              {section.cta.title}
            </h3>
            <p className="font-body-sm text-body-sm text-text-secondary">{section.cta.note}</p>
          </div>
          <div className="flex w-full flex-col items-stretch gap-3 xl:w-auto xl:shrink-0 xl:flex-row xl:flex-wrap xl:items-center xl:justify-end xl:gap-4">
            <a href={section.cta.primaryAction.href} className={`button button-primary ${CTA_BUTTON_CLASSES}`}>
              {section.cta.primaryAction.label}
              {section.cta.primaryAction.icon ? (
                <Icon name={section.cta.primaryAction.icon} size={18} />
              ) : null}
            </a>
            <a href={section.cta.secondaryAction.href} className={`button button-quiet ${CTA_BUTTON_CLASSES}`}>
              {section.cta.secondaryAction.label}
              {section.cta.secondaryAction.icon ? (
                <Icon name={section.cta.secondaryAction.icon} size={18} />
              ) : null}
            </a>
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}

const ACCENT_CYCLE: AccentTone[] = ["primary", "secondary", "tertiary"];

function PillarCard({ pillar }: { pillar: HomePillar }) {
  const accent = ACCENT_CYCLE[Number(pillar.index) % ACCENT_CYCLE.length] ?? "primary";

  return (
    <article className="home-card flex flex-col gap-space-md rounded-xl border border-border-subtle bg-surface-raised p-space-xl">
      <div className="flex items-center justify-between gap-space-sm">
        <span className="font-label-mono text-label-mono uppercase tracking-wider text-text-muted">
          {pillar.index} {pillar.kicker}
        </span>
        <Icon name={pillar.icon} size={20} className={`shrink-0 ${ACCENT_TEXT[accent]}`} />
      </div>

      <div className="space-y-space-xs">
        <span className="font-label-mono text-label-mono uppercase tracking-widest text-primary-container">
          {pillar.tag}
        </span>
        <h3 className="font-headline-sm text-headline-sm text-text-primary">{pillar.title}</h3>
      </div>

      <p className="flex-1 font-body-sm text-body-sm text-text-secondary">{pillar.body}</p>

      <dl className="space-y-space-xs border-t border-border-subtle pt-space-md">
        {pillar.facts.map((fact) => (
          <div key={fact.label} className="flex flex-wrap items-baseline justify-between gap-space-sm">
            <dt className="font-label-mono text-label-mono uppercase text-text-muted">
              {fact.label}:
            </dt>
            <dd className="font-label-mono text-label-mono text-text-primary">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
