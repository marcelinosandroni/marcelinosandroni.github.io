import Link from "next/link";

import { HeaderThemeControl } from "@/components/theme/header-theme-control";
import { SoundtrackToggle } from "@/components/audio/soundtrack-toggle";
import { ScrollHeaderState } from "@/components/site/scroll-header-state";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { AdminLock } from "@/components/admin/admin-lock";
import { NavShortcuts } from "@/components/site/nav-shortcuts";
import { Icon } from "@/components/ui/icon";
import { localePath } from "@/domain/site/routes";
import type { Locale } from "@/domain/i18n";
import type { Dictionary } from "@/i18n";

/**
 * The keycap each primary link advertises.
 *
 * The four entries are the reference's own keycaps: `A` Agente, `C` Currículo,
 * `B` Blog, `P` Projetos. A key without an entry gets no keycap and no
 * shortcut — an unlabelled key would be a guess.
 */
const SHORTCUT_BY_SECTION: Readonly<Record<string, string>> = {
  agent: "a",
  resume: "c",
  writing: "b",
  projects: "p",
};

export interface SiteHeaderProps {
  locale: Locale;
  t: Dictionary;
  sections: Array<{ key: string; href: string; label: string }>;
  /** Which of the four links is the page being read — it gets the reference's active pill. */
  activeKey?: string;
  /**
   * Where the wordmark goes. Defaults to the home route.
   *
   * The one page that overrides it is the résumé, whose wordmark returns to the
   * document's own top rather than to the home page — on a page this long, "back to
   * top" and "go home" are different requests, and the résumé's accessible name
   * says "back to top". Every other route gets the default, which is why this is an
   * override and not a required prop.
   */
  brandHref?: string;
  /**
   * The one primary action in the rail, when a route has one to offer.
   *
   * The reference's header ends in a lime button — "Falar com o Agente" — and
   * only the home route carries it. Other routes omit it and keep the rail as
   * navigation only.
   */
  cta?: { label: string; href: string; shortcut?: string };
}

/**
 * Sticky glass navigation rail (DESIGN.md §6).
 *
 * Laid out after the Stitch reference (screen 469b87e3): wordmark on the left,
 * the four primary destinations centred with their keycaps, then the utility
 * controls and the lime CTA on the right. The rail used to carry a link per home
 * section, which made it a table of contents for one page instead of a map of
 * the site; the reference does not, and the section anchors live in the page.
 *
 * ## Why the controls got borders
 *
 * The theme, soundtrack, owner and language controls were bare glyphs in muted
 * text with no border and, in the owner's case, at half opacity. Asked to make
 * them "look clickable", the honest answer is that they did not look like
 * anything. They are now uniform: a bordered, full-contrast control with a hover
 * and a focus state, at the same size, in the same order, next to each other.
 *
 * Exactly one `<nav>` element carries the `mainNavigation` label: the mobile and
 * desktop arrangements are the same element, so duplicating the landmark for two
 * layouts would give a screen reader two navigation regions to choose between.
 */
export function SiteHeader({ locale, t, sections, activeKey, brandHref, cta }: SiteHeaderProps) {
  return (
    <header
      id="site-header"
      className="site-header sticky top-0 z-50 border-b border-border-subtle bg-surface-base/82 backdrop-blur-xl"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/*
          The header is two rows on a phone and one from tablet up.

          Sharing a single row put the brand, the four labels and four controls into
          390px, which left room for two labels and cut the rest off mid-word.
          Wrapping the nav onto its own full-width row is the honest arrangement:
          the reader sees the navigation, and the remainder scrolls with a visible
          fade instead of being silently truncated.
        */}
        <div className="site-header__row flex flex-wrap items-center gap-x-3 gap-y-1 py-2 md:h-20 md:flex-nowrap md:gap-3 md:py-0">
          <Link
            href={brandHref ?? localePath(locale, "home")}
            /*
              `site-header__brand` so the compact state can step the type down.
              The size is a token, not a literal — the compact rule reaches for a
              token too, and a pair of loose rem values would drift the moment
              either scale changed.
            */
            className="site-header__brand shrink-0 font-headline-lg text-headline-lg font-extrabold tracking-tight text-text-primary"
            aria-label={t.nav.backToTop}
          >
            MSD<span className="text-primary-container">.</span>
          </Link>

          {/*
            `ml-auto` pushes the controls right on the phone's first row, and
            `md:order-3` puts them after the nav, before the CTA, on one row from
            tablet up — the reference's order.
          */}
          <div className="ml-auto flex shrink-0 items-center gap-2 md:order-3 md:ml-0">
            <SoundtrackToggle labels={t.soundtrack} />
            <HeaderThemeControl />
            <AdminLock t={t} />
            <LocaleSwitcher locale={locale} t={t} />
          </div>

          {cta ? (
            /*
              Desktop only: on a phone the first row already carries the brand
              and four controls, and the rail is the one row allowed to scroll.
              The hero's own primary button is the mobile conversion path.
            */
            <a
              href={cta.href}
              data-shortcut={cta.shortcut}
              className="button button-primary hidden shrink-0 items-center gap-1.5 rounded-md px-4 py-2 font-mono text-xs font-bold normal-case lg:order-4 lg:inline-flex"
            >
              <Icon name="sparkle" size={14} />
              <span>{cta.label}</span>
              {cta.shortcut ? (
                <kbd className="ml-0.5 rounded border border-on-primary-container/25 bg-on-primary-container/15 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                  {cta.shortcut.toUpperCase()}
                </kbd>
              ) : null}
            </a>
          ) : null}

          <nav
            aria-label={t.nav.mainNavigation}
            /*
             * `order-last` plus `w-full` puts the nav on the second row while
             * `md:` restores the single-row arrangement. The mask fades the
             * trailing edge so the scroller reads as scrollable rather than as a
             * label that got cut off.
             */
            className="nav-scroller order-last -mx-1 flex w-full min-w-0 items-center gap-1 overflow-x-auto px-1 md:order-none md:w-auto md:flex-1 md:justify-center md:gap-1 lg:gap-2"
          >
            {sections.map((section) => {
              const shortcut = SHORTCUT_BY_SECTION[section.key];
              const active = section.key === activeKey;

              return (
                <Link
                  key={section.key}
                  href={section.href}
                  data-shortcut={shortcut}
                  aria-current={active ? "page" : undefined}
                  /*
                   * `min-w-11` is stated here rather than inherited from
                   * `.tap-target`, matching the other controls in the rail — a
                   * short label is exactly what drops a target under the floor.
                   */
                  className={`tap-target group inline-flex min-w-11 shrink-0 scroll-mx-1 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 font-sans text-xs transition-all ${
                    active
                      ? "border-border-subtle bg-surface-overlay font-semibold text-primary-container"
                      : "border-transparent font-medium text-text-secondary hover:border-border-subtle hover:bg-surface-overlay/80 hover:text-text-primary"
                  }`}
                >
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="msd-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-primary-container"
                    />
                  ) : null}
                  <span>{section.label}</span>
                  {shortcut ? (
                    /* Hidden on touch: a keycap is a promise about a keyboard. */
                    <kbd
                      className={`hidden rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none transition-colors md:inline-block ${
                        active
                          ? "border-primary-container/40 bg-primary-container/10 text-primary-container"
                          : "border-border-subtle bg-surface-raised text-text-muted group-hover:border-primary-container/40 group-hover:text-primary-container"
                      }`}
                    >
                      {shortcut.toUpperCase()}
                    </kbd>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/*
        Renders nothing. Exists to watch the scroll position and set
        `data-compact` on the header above, which is what lets the header stay a
        Server Component instead of becoming a client island for one boolean.
      */}
      <ScrollHeaderState headerId="site-header" />
      <NavShortcuts />
    </header>
  );
}
