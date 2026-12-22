"use client";

import { useMemo, useState } from "react";
import { Chip, SectionKicker } from "@/components/ui";
import { SectionShell } from "@/components/home/section-shell";
import { ACCENT_TEXT, Icon } from "@/components/ui/icon";
import type { HomeStackSection } from "@/domain/portfolio";
import { isSkillInLevel } from "@/infrastructure/content/home/skill-maturity";

export interface TechArsenalSectionProps {
  section: HomeStackSection;
}

/**
 * Technical arsenal (Stitch Redesign §3).
 *
 * Six high-contrast category matrices. The chips are taxonomy labels rendered
 * as `<span>`, not links: nothing here is clickable, and presenting a
 * non-interactive label as a control is the most common way a dense grid starts
 * lying to the reader.
 *
 * The maturity filter is the screen's "FILTRAR POR MATURIDADE" strip: it only
 * dims chips outside the selected level (see `skill-maturity.ts`), it never
 * hides data or claims a level per chip.
 *
 * Accent alternates by column so a wall of chips still has a scannable rhythm.
 */
export function TechArsenalSection({ section }: TechArsenalSectionProps) {
  const [level, setLevel] = useState(section.filter.levels[0]?.id ?? "all");

  const clusters = useMemo(
    () =>
      section.clusters.map((cluster) => ({
        ...cluster,
        matches: cluster.items.filter((item) => isSkillInLevel(item, level)).length,
      })),
    [section.clusters, level],
  );

  return (
    <SectionShell id={section.id} artwork={{ section: "arsenal", placement: "corner-top-right" }}>
      <div className="space-y-space-xl">
        <div className="max-w-2xl space-y-space-xs">
          <SectionKicker>{section.kicker}</SectionKicker>
          <h2
            id={`${section.id}-heading`}
            className="font-headline-lg text-headline-lg text-text-primary"
          >
            {section.title}
          </h2>
          <p className="font-body-md text-body-md text-text-secondary">{section.note}</p>
        </div>

        <div
          role="group"
          aria-label={section.filter.label}
          className="flex flex-wrap items-center gap-space-sm"
        >
          <span className="font-label-mono text-label-mono uppercase text-text-muted">
            {section.filter.label}
          </span>
          {section.filter.levels.map((option) => {
            const active = option.id === level;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                data-maturity-level={option.id}
                onClick={() => setLevel(option.id)}
                className={`rounded-full border px-space-sm py-1 font-label-mono text-label-mono uppercase transition-colors ${
                  active
                    ? "border-primary-container bg-primary-container/10 text-primary-container"
                    : "border-border-subtle text-text-muted hover:text-text-primary"
                }`}
              >
                {option.label} <span className="opacity-70">{option.hint}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-3">
          {clusters.map((cluster) => {
            const clusterEmpty = level !== "all" && cluster.matches === 0;
            return (
              <article
                key={cluster.id}
                data-maturity-cluster={cluster.id}
                data-maturity-empty={clusterEmpty ? "true" : "false"}
                className={`home-card space-y-space-md rounded-xl border border-border-subtle bg-surface-raised p-space-xl shadow-md transition-opacity ${
                  clusterEmpty ? "opacity-40" : ""
                }`}
              >
                <div className="flex items-center gap-space-sm">
                  <Icon
                    name={cluster.icon}
                    size={22}
                    className={`shrink-0 ${ACCENT_TEXT[cluster.accent]}`}
                  />
                  <h3 className="font-headline-sm text-headline-sm text-text-primary">
                    {cluster.title}
                  </h3>
                </div>

                <p className="font-body-sm text-body-sm text-text-secondary">
                  {cluster.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-space-xs">
                  {cluster.items.map((item) => (
                    <Chip
                      key={item}
                      label={item}
                      tone={cluster.accent}
                      className={
                        isSkillInLevel(item, level) ? "transition-opacity" : "opacity-25 transition-opacity"
                      }
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
