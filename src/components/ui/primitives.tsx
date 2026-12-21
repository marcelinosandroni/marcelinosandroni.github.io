import { ACCENT_CHIP, ACCENT_TEXT, Icon } from "@/components/ui/icon";
import type { AccentTone, IconName } from "@/domain/portfolio";

/* ---------------------------------------------------------------------------
 * StatusPill — DESIGN.md §8.8
 * The one place `rounded-full` is legitimate: a live state indicator.
 * ------------------------------------------------------------------------- */

export interface StatusPillProps {
  label: string;
  tone?: AccentTone;
  /** Pulsing is reserved for genuinely live states, never decoration. */
  pulse?: boolean;
}

export function StatusPill({ label, tone = "primary", pulse = true }: StatusPillProps) {
  const dotTone =
    tone === "primary"
      ? "bg-primary-container"
      : tone === "secondary"
        ? "bg-secondary"
        : "bg-tertiary";

  return (
    <span className="inline-flex items-center gap-space-xs self-start rounded-full bg-surface-overlay px-space-sm py-1 shadow-sm">
      <span className={`h-2 w-2 rounded-full ${dotTone} ${pulse ? "msd-pulse" : ""}`} />
      <span
        className={`font-label-mono text-label-mono uppercase tracking-widest ${ACCENT_TEXT[tone]}`}
      >
        {label}
      </span>
    </span>
  );
}

/* ---------------------------------------------------------------------------
 * SectionHeading — DESIGN.md §8.7
 * Every section opens with the same three-part header so the page scans as one
 * system rather than a stack of independently designed blocks.
 * ------------------------------------------------------------------------- */

export interface SectionHeadingProps {
  kicker: string;
  title: string;
  /** Second line of the heading, rendered accented (Stitch Redesign §1). */
  titleAccent?: string;
  note?: string;
  /** Extra line under the note, inside the same hairline column. */
  noteFooter?: React.ReactNode;
  /** Heading level, so the page outline stays correct at every depth. */
  level?: 2 | 3;
  id?: string;
}

export interface SectionKickerProps {
  children: React.ReactNode;
  /** `neutral` for the hairline pill, `accent` for the lime-tinted one. */
  tone?: "neutral" | "accent";
}

/**
 * Section kicker pill — the Stitch reference's eyebrow treatment.
 *
 * A dot, a hairline border and a mono uppercase label: it gives every band the
 * same scannable start marker without repeating the section title itself.
 */
export function SectionKicker({ children, tone = "neutral" }: SectionKickerProps) {
  const accent = tone === "accent";

  return (
    <span
      data-section-kicker=""
      className={`inline-flex items-center gap-2 self-start rounded-full border font-mono font-semibold uppercase ${
        accent
          ? "border-primary-container/20 bg-primary-container/10 px-3 py-1 text-[11px] tracking-[0.12em] text-primary-container"
          : "border-border-subtle bg-surface-raised px-3.5 py-1.5 text-xs tracking-widest text-text-muted"
      }`}
    >
      <span
        aria-hidden="true"
        className={`msd-pulse h-1.5 w-1.5 rounded-full ${
          accent ? "bg-primary-container" : "bg-text-muted"
        }`}
      />
      <span>{children}</span>
    </span>
  );
}

export function SectionHeading({ kicker, title, titleAccent, note, noteFooter, level = 2, id }: SectionHeadingProps) {
  const Heading = level === 2 ? "h2" : "h3";

  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl space-y-3">
        <SectionKicker>{kicker}</SectionKicker>
        <Heading
          id={id}
          className="text-3xl font-extrabold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl"
        >
          {title}
          {titleAccent ? (
            <>
              {" "}
              <span className="block text-primary-container sm:inline">{titleAccent}</span>
            </>
          ) : null}
        </Heading>
      </div>
      {note || noteFooter ? (
        <div className="max-w-md space-y-2 border-l border-border-subtle pl-4 md:pl-5">
          {note ? (
            <p className="font-sans text-sm leading-relaxed text-text-muted">{note}</p>
          ) : null}
          {noteFooter}
        </div>
      ) : null}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Chip — DESIGN.md §8.4
 * A taxonomy label, never a button. If it needs to navigate, use a link.
 * ------------------------------------------------------------------------- */

export interface ChipProps {
  label: string;
  tone?: AccentTone;
  size?: "sm" | "md";
  /** Extra classes (e.g. the arsenal maturity filter dimming a chip). */
  className?: string;
}

export function Chip({ label, tone = "tertiary", size = "md", className = "" }: ChipProps) {
  const toneClasses = ACCENT_CHIP[tone];

  return (
    <span
      className={`inline-flex items-center rounded border font-label-mono text-label-mono uppercase ${toneClasses} ${
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1"
      } ${className}`}
    >
      {label}
    </span>
  );
}

/* ---------------------------------------------------------------------------
 * ChannelLink — the shared treatment for every external/contact link.
 * ------------------------------------------------------------------------- */

export interface ChannelLinkProps {
  label: string;
  value: string;
  href: string;
  icon: IconName;
  external: boolean;
  /** Screen-reader hint, translated. */
  opensInNewTabLabel: string;
  className?: string;
}

export function ChannelLink({
  label,
  value,
  href,
  icon,
  external,
  opensInNewTabLabel,
  className = "",
}: ChannelLinkProps) {
  return (
    <a
      href={href}
      className={`group flex items-center gap-space-sm transition-colors ${ACCENT_TEXT.tertiary} hover:text-primary-container ${className}`}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      title={value}
    >
      <Icon name={icon} size={16} />
      <span className="font-label-mono text-label-mono font-bold">{label}</span>
      {external ? <span className="sr-only">{opensInNewTabLabel}</span> : null}
    </a>
  );
}

/* ---------------------------------------------------------------------------
 * Section shell — one wrapper so every band on the page shares the container,
 * the gutters and the vertical rhythm.
 * ------------------------------------------------------------------------- */

export interface SectionProps {
  id: string;
  /** `base` is the page canvas; `raised`/`overlay` create the tier rhythm. */
  surface?: "base" | "raised" | "overlay";
  children: React.ReactNode;
  className?: string;
}

const SURFACE_CLASSES = {
  base: "bg-surface-base",
  raised: "bg-surface-raised/40",
  overlay: "bg-surface-raised/60",
} as const;

export function Section({ id, surface = "base", children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full border-b border-border-subtle ${SURFACE_CLASSES[surface]} ${className}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">{children}</div>
    </section>
  );
}
