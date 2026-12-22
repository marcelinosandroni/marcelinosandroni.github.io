import { HeroHeadline } from "@/components/home/hero-headline";
import { Icon } from "@/components/ui/icon";
import type { HomeHero } from "@/domain/portfolio";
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
 * Laid out after the Stitch reference (screen 469b87e3): eyebrow pill, the
 * typewriter headline, the narrative, the two CTAs (WhatsApp primary, "Sobre"
 * jumping to the KPI matrix), then the channel row ending in the availability
 * line — seven-column pitch on the left, five-column portrait card on the right,
 * both sitting on the scanline grid with a single ambient sweep travelling down.
 *
 * The earlier build also carried a role line and a three-figure proof band in
 * this block. The reference has neither: those figures live in the KPI matrix
 * that "Sobre" scrolls to, and the role is in the `<title>` and the portrait
 * card. Keeping them here pushed the CTAs below the fold.
 */
export function HomeHeroSection({ hero, t }: HomeHeroSectionProps) {
  const whatsapp = hero.channels.find((channel) => channel.id === "whatsapp");
  const primary =
    whatsapp !== undefined && isFeatureEnabled("whatsapp")
      ? {
          label: "WhatsApp",
          href: whatsapp.href,
          icon: "whatsapp" as const,
          external: true,
          shortcut: "w" as string | undefined,
        }
      : {
          ...hero.primaryAction,
          external: false,
          shortcut: undefined as string | undefined,
        };

  /*
   * WhatsApp is the primary button when enabled, so it leaves the channel row —
   * the reference lists only GitHub, LinkedIn and E-mail there. When the flag is
   * off, `visibleChannels` drops the number from the row as well: no `wa.me` URL
   * may be published while the feature is disabled.
   */
  const rowChannels = visibleChannels(hero.channels, { enabled: false, icon: "whatsapp" });

  /*
   * The HUD reads `[ MARCELINO SANDRONI ]`: the reference prints the first two
   * names, and the full legal name stays on the wordmark's accessible name and
   * the resume.
   */
  const portraitName = hero.name.split(" ").slice(0, 2).join(" ");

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
            <span
              data-hero-eyebrow=""
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-raised px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-text-muted"
            >
              <span aria-hidden="true" className="msd-pulse h-1.5 w-1.5 rounded-full bg-text-muted" />
              {hero.statusPill}
            </span>

            <HeroHeadline
              name={hero.name}
              lead={`${hero.headlineLead} ${hero.headlineAccent}`}
              tail={hero.headlineTail}
              alternates={hero.headlineAlternates}
            />

            <p className="max-w-2xl font-sans text-base font-normal leading-relaxed text-text-secondary sm:text-lg">
              {hero.narrative}
            </p>

            {/* The two CTAs of the reference: WhatsApp (primary) and "Sobre". */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href={primary.href}
                data-shortcut={primary.shortcut}
                {...(primary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="button button-primary rounded-lg px-6 py-3.5 text-sm font-extrabold"
              >
                {primary.icon ? <Icon name={primary.icon} size={18} /> : null}
                {primary.label}
                {primary.shortcut ? (
                  <kbd className="ml-0.5 rounded border border-on-primary-container/25 bg-on-primary-container/15 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                    {primary.shortcut.toUpperCase()}
                  </kbd>
                ) : null}
              </a>
              <a
                href={hero.secondaryAction.href}
                data-shortcut="j"
                className="button button-quiet rounded-lg px-5 py-3.5 text-sm font-semibold"
              >
                {hero.secondaryAction.label}
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-border-subtle bg-surface-raised px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-text-secondary">
                    J
                  </kbd>
                  <kbd className="rounded border border-border-subtle bg-surface-raised px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-text-secondary">
                    ↓
                  </kbd>
                </span>
              </a>
              {/* The PDF download lives on /[locale]/resume, not in the hero. */}
            </div>

            {/* Discreet channel row: GitHub · LinkedIn · E-mail | Modalidades */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border-subtle/60 pt-4 font-mono text-xs text-text-muted">
              <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {rowChannels.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary transition-colors hover:text-primary-container"
                  >
                    <span aria-hidden="true" className="text-text-muted">
                      ↗
                    </span>
                    {channel.label}
                    {channel.external ? (
                      <span className="sr-only"> ({t.a11y.opensInNewTab})</span>
                    ) : null}
                  </a>
                ))}
              </span>
              <span aria-hidden="true" className="hidden text-text-muted/50 sm:inline">
                |
              </span>
              <span className="text-text-secondary">{hero.availability}</span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <PortraitFrame portrait={hero.portrait} name={portraitName} />
          </div>
        </div>
      </div>
    </section>
  );
}
