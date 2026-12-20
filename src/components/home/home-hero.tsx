import { HeroHeadline } from "@/components/home/hero-headline";
import { ChannelLink } from "@/components/ui";
import { Icon } from "@/components/ui/icon";
import type { HomeHero } from "@/domain/portfolio";
import { getClaim } from "@/domain/portfolio/claims";
import { isFeatureEnabled, visibleChannels } from "@/domain/feature-flags/feature-flags";
import type { Locale } from "@/domain/i18n";
import type { Dictionary } from "@/i18n";

import { PortraitFrame } from "./portrait-frame";

export interface HomeHeroSectionProps {
  hero: HomeHero;
  t: Dictionary;
  locale: Locale;
}

/**
 * Hero — the only section with a `<h1>`, and the LCP element (DESIGN.md §11).
 *
 * Laid out after the Stitch reference (screen 469b87e3): seven-column pitch on
 * the left, five-column portrait card on the right, both sitting on the
 * scanline grid with a single ambient sweep travelling down it.
 *
 * ## Why the proof band stays
 *
 * The reference has no proof band, but this repository's own contract does: the
 * hero opens with the three claims, each carrying the scope that makes it
 * defensible. They resolve from the claims module, so the hero cannot quote a
 * figure the résumé and the PDF contradict. It is rendered as a hairline strip
 * so it reads as an instrument readout rather than a second KPI section.
 */
export function HomeHeroSection({ hero, t, locale }: HomeHeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      /*
       * `overflow-x-clip` contains the decorative backdrops below.
       *
       * They are blurred circles anchored to the viewport edges, so on a 390px
       * phone the left one pushed the whole document wider than the screen — a
       * horizontal scrollbar on the most common device width there is.
       *
       * Clipping is the correct tool rather than `overflow-hidden`: it contains
       * the decoration without creating a scroll container, so it cannot break
       * `position: sticky` further down the page.
       */
      className="home-scanlines relative w-full overflow-x-clip border-b border-border-subtle bg-surface-base py-8 md:py-12 lg:py-14"
    >
      {/* Ambient scan sweep — a single band travelling down the scanline grid. */}
      <div aria-hidden="true" className="home-scan-sweep" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-2 sm:px-6 lg:px-8 lg:py-4">
        {/* Diffused radial backdrops — atmospheric depth only, never a hard edge. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/4 top-10 -z-10 h-96 w-96 rounded-full bg-primary-container/5 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-10 -z-10 h-80 w-80 rounded-full bg-secondary/5 blur-3xl"
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 xl:gap-16">
          <div className="space-y-6 lg:col-span-7">
            {/* Eyebrow tag */}
            <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-raised px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">
              <span aria-hidden="true" className="msd-pulse h-1.5 w-1.5 rounded-full bg-text-muted" />
              {hero.statusPill}
            </span>

            <HeroHeadline
              name={hero.name}
              lead={`${hero.headlineLead} ${hero.headlineAccent}`}
              tail={hero.headlineTail}
              alternates={hero.headlineAlternates}
            />

            <p className="hero-title font-mono text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
              {hero.role}
            </p>

            <p className="max-w-2xl font-sans text-base font-normal leading-relaxed text-text-secondary sm:text-lg">
              {hero.narrative}
            </p>

            {/*
              The proof band. Three claims, each with the scope that makes it
              defensible, resolved from the claims module so the hero cannot quote
              a figure the resume and the PDF contradict.
            */}
            <ul
              className="grid grid-cols-1 gap-x-8 gap-y-4 border-y border-border-subtle py-4 sm:grid-cols-3"
              aria-label={t.hero.proofLabel}
            >
              {hero.proof.map((item) => {
                const claim = getClaim(item.id, locale);

                return (
                  <li key={item.id} className="flex flex-col gap-1">
                    <span className="font-mono text-2xl font-extrabold leading-none tracking-tight text-primary-container">
                      {claim.display}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                      {item.label}
                    </span>
                    <span className="font-sans text-xs text-text-secondary">{claim.scope}</span>
                  </li>
                );
              })}
            </ul>

            {/* The two CTAs of the reference: contact (primary) and the jump to the matrix. */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href={hero.primaryAction.href}
                className="button button-primary rounded-lg px-6 py-3.5 text-sm font-extrabold"
              >
                {hero.primaryAction.icon ? (
                  <Icon name={hero.primaryAction.icon} size={18} />
                ) : null}
                {hero.primaryAction.label}
              </a>
              <a
                href={hero.secondaryAction.href}
                className="button button-quiet rounded-lg px-5 py-3.5 text-sm font-semibold"
              >
                {hero.secondaryAction.label}
                <Icon name="arrow-down" size={18} />
              </a>
              {/*
                The PDF download used to live here too. It is now only on the
                full resume page (/[locale]/resume), which is where a visitor
                goes when they actually want the document.
              */}
            </div>

            {/* Discreet channel row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border-subtle/60 pt-4 font-mono text-xs text-text-muted">
              <span className="flex items-center gap-2">
                <Icon name="verified" size={14} className="text-secondary" />
                <span className="text-text-secondary">{hero.availability}</span>
              </span>
              <span aria-hidden="true" className="hidden text-text-muted/50 sm:inline">
                |
              </span>
              <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {visibleChannels(hero.channels, {
                  enabled: isFeatureEnabled("whatsapp"),
                  icon: "whatsapp",
                }).map((channel) => (
                  <ChannelLink
                    key={channel.id}
                    label={channel.label}
                    value={channel.value}
                    href={channel.href}
                    icon={channel.icon}
                    external={channel.external}
                    opensInNewTabLabel={t.a11y.opensInNewTab}
                  />
                ))}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <PortraitFrame portrait={hero.portrait} name={hero.name} />
          </div>
        </div>
      </div>
    </section>
  );
}
