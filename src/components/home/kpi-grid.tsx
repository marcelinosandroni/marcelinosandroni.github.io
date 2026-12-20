import { SectionHeading } from "@/components/ui";
import { SectionShell } from "@/components/home/section-shell";
import { ACCENT_TEXT } from "@/components/ui/icon";
import type { AccentTone, HomeKpi, HomeKpiSection } from "@/domain/portfolio";

export interface KpiSectionProps {
  section: HomeKpiSection;
}

/**
 * Static hover-accent map.
 *
 * Written out rather than interpolated because Tailwind extracts class names
 * statically: a `group-hover:${...}` template would compile to nothing and the
 * hover state would silently never apply.
 */
const HOVER_ACCENT = {
  primary: "group-hover:text-primary-container",
  secondary: "group-hover:text-secondary",
  tertiary: "group-hover:text-tertiary",
} as const satisfies Record<AccentTone, string>;

/**
 * Executive KPI grid (Stitch Redesign §1 "Matriz de Resultados Auditáveis").
 *
 * Each card is an audited claim: eyebrow (label) + audit badge (index), the
 * monumental figure with its unit, the outcome title, the narrative and a
 * two-row proof strip. Stat scale is a data decision (`scale: "monumental" |
 * "headline"`) so a numeric metric reads at 48px and a qualitative one at 32px.
 */
export function KpiSection({ section }: KpiSectionProps) {
  return (
    <SectionShell id={section.id} surface="raised" artwork={{ section: "kpis", placement: "corner-bottom-left" }}>
      <div className="space-y-space-xl">
        <SectionHeading
          id={`${section.id}-heading`}
          kicker={section.kicker}
          title={section.title}
          titleAccent={section.titleAccent}
          note={section.note}
        />

        <p className="font-label-mono text-label-mono uppercase text-text-muted">
          {section.audit.label} <span className="normal-case text-text-secondary">{section.audit.value}</span>
        </p>

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-4">
          {section.items.map((kpi) => (
            <KpiCard key={kpi.id} kpi={kpi} />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

function KpiCard({ kpi }: { kpi: HomeKpi }) {
  const accent = ACCENT_TEXT[kpi.accent];
  const isMonumental = kpi.scale === "monumental";

  return (
    <article className="home-card group flex flex-col justify-between gap-space-md rounded-xl border border-border-subtle bg-surface-raised p-space-lg shadow-lg">
      <div className="space-y-space-md">
        <div className="flex items-start justify-between gap-space-sm">
          <span className="flex items-center gap-space-xs pt-1 font-label-mono text-label-mono uppercase text-text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
            {kpi.label}
          </span>
          <span className="shrink-0 rounded border border-border-subtle px-1.5 py-0.5 font-label-mono text-[10px] uppercase tracking-wide text-text-muted">
            {kpi.index}
          </span>
        </div>

        <p className="flex flex-wrap items-baseline gap-space-xs">
          <span
            className={`font-extrabold tracking-tight text-text-primary transition-colors duration-300 ${HOVER_ACCENT[kpi.accent]} ${
              isMonumental
                ? "font-metric-stat text-metric-stat-mobile md:text-metric-stat"
                : "font-headline-lg text-headline-lg"
            }`}
          >
            {kpi.value}
          </span>
          <span className={`font-label-mono text-label-mono ${accent}`}>{kpi.unit}</span>
        </p>

        <h3 className="font-headline-sm text-headline-sm text-text-primary">{kpi.title}</h3>

        <p className="font-body-sm text-body-sm text-text-secondary">{kpi.description}</p>
      </div>

      <dl className="mt-space-md space-y-1 border-t border-border-subtle pt-space-sm font-label-mono text-[10px] uppercase text-text-muted">
        {kpi.facts.map((fact) => (
          <div key={fact.label} className="flex items-center justify-between gap-space-sm">
            <dt className="truncate">{fact.label}</dt>
            <dd className={`shrink-0 font-bold ${accent}`}>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
