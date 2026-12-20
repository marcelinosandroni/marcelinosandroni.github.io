import { SectionHeading } from "@/components/ui";
import { SectionShell } from "@/components/home/section-shell";
import type { HomeKpi, HomeKpiSection } from "@/domain/portfolio";

export interface KpiSectionProps {
  section: HomeKpiSection;
}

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
    <SectionShell
      id={section.id}
      surface="base"
      artwork={{ section: "kpis", placement: "corner-bottom-left" }}
    >
      <SectionHeading
        id={`${section.id}-heading`}
        kicker={section.kicker}
        title={section.title}
        titleAccent={section.titleAccent}
        note={section.note}
        noteFooter={
          <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-text-muted">
            <span className="font-semibold text-secondary">{section.audit.label}</span>
            <span>{section.audit.value}</span>
          </p>
        }
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {section.items.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>
    </SectionShell>
  );
}

function KpiCard({ kpi }: { kpi: HomeKpi }) {
  const isMonumental = kpi.scale === "monumental";

  return (
    <article className="home-card group flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-overlay p-6">
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
            {kpi.label}
          </span>
          <span className="shrink-0 rounded border border-primary-container/20 bg-primary-container/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-primary-container">
            {kpi.index}
          </span>
        </div>

        <p className="flex flex-wrap items-baseline gap-1.5">
          <span
            className={`font-extrabold tracking-tight text-text-primary transition-colors group-hover:text-primary-container ${
              isMonumental ? "font-mono text-3xl lg:text-4xl" : "text-3xl lg:text-4xl"
            }`}
          >
            {kpi.value}
          </span>
          <span className="font-sans text-lg font-normal text-primary-container">{kpi.unit}</span>
        </p>

        <h3 className="mb-2 mt-3 text-base font-bold tracking-tight text-text-primary transition-colors group-hover:text-primary-container">
          {kpi.title}
        </h3>

        <p className="mb-4 font-sans text-xs leading-relaxed text-text-muted">{kpi.description}</p>
      </div>

      <dl className="space-y-1.5 border-t border-border-subtle/60 pt-4 font-mono text-[10px]">
        {kpi.facts.map((fact, index) => (
          <div key={fact.label} className="flex items-center justify-between gap-3">
            <dt className="truncate text-text-muted">{fact.label}</dt>
            <dd
              className={`shrink-0 font-semibold ${
                index === kpi.facts.length - 1 ? "text-primary-container" : "text-text-primary"
              }`}
            >
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
