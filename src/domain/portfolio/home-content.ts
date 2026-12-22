import type { Locale } from "@/domain/i18n";
import type { CareerClaimId } from "@/domain/portfolio/claims";

/**
 * Home page content contract.
 *
 * The home route is an executive landing page whose *every* visitor-facing
 * string is configuration, not markup (DESIGN.md §12). This module is the
 * vocabulary those configurations are written against; the data lives in
 * `src/infrastructure/content/home/`.
 *
 * It is intentionally disjoint from `ResumeContent`: the resume is the
 * document of record and is never restyled by the home design. The home page
 * *reuses* resume facts (track record, education, languages) but owns its own
 * titles, descriptions and framing.
 */

/**
 * Accent roles from DESIGN.md §3.2. Data may only pick from these; it may
 * never name a colour.
 */
export type AccentTone = "primary" | "secondary" | "tertiary";

/**
 * Closed icon vocabulary. Declared in the domain so content configuration
 * cannot request a glyph the presentation layer is unable to render.
 */
export type IconName =
  | "account"
  | "bolt"
  | "brush"
  | "cpu"
  | "devices"
  | "server"
  | "cloud"
  | "brain"
  | "calendar"
  | "location"
  | "mail"
  | "whatsapp"
  | "verified"
  | "external"
  | "terminal"
  | "document"
  | "shield"
  | "code"
  | "arrow-down"
  | "arrow-right"
  | "arrow-back"
  | "download"
  | "globe"
  | "github"
  | "sparkle";

/**
 * Relative emphasis of a KPI statistic. Mirrors the reference KPI matrix, where
 * a numeric value gets the monumental scale and a qualitative one gets the
 * headline scale, so the eye lands on the number that matters.
 */
export type StatScale = "monumental" | "headline";

export type HomeAction = {
  label: string;
  href: string;
  icon?: IconName;
};

export type HomeChannel = {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: IconName;
  external: boolean;
  /**
   * `false` for rows whose value is a fact rather than a destination — a
   * response-time promise is not something you click. Defaults to a link.
   */
  link?: boolean;
};

/**
 * The hero portrait frame. `src` is optional on purpose: until a photograph is
 * configured the component renders the designed monogram panel, which is a
 * deliberate asset rather than a broken image.
 */
export type HomePortrait = {
  src: string | null;
  alt: string;
  cornerMarks: [string, string, string, string];
  badge: string;
  caption: string;
  captionMeta: string;
  ticker: [string, string];
};

export type HomeHero = {
  statusPill: string;
  /**
   * Rendered as a mono kicker *inside* the single `<h1>` so the document
   * outline stays correct while the name stays scannable. Stored in natural
   * case; the uppercase treatment is a styling decision, not a content one.
   */
  name: string;
  headlineLead: string;
  headlineAccent: string;
  headlineTail: string;
  /**
   * The phrases the H1 typewriter cycles through after `headlineTail`.
   *
   * `headlineTail` stays first: it is the server-rendered sentence, the one a
   * reader (and the reduced-motion reader) sees, and the one the metadata and
   * the e2e contract quote. The alternates are the same promise restated for
   * the rotation, so each one is a claim the résumé can back.
   */
  headlineAlternates: string[];
  /** Playfair role line (`.hero-title`). */
  role: string;
  narrative: string;
  /**
   * Purpose-built `<meta name="description">` copy, kept separate from
   * `narrative`: the hero narrative is written to be read, and a 300-character
   * meta description is truncated in every search result anyway.
   */
  metaDescription: string;
  primaryAction: HomeAction;
  secondaryAction: HomeAction;
  availability: string;
  /**
   * The figures the hero leads with, as claim ids rather than as strings.
   *
   * Storing the *id* is what keeps this honest: the number and its scope are
   * resolved from `@/domain/portfolio/claims` at render time, so the hero cannot
   * quote a figure that differs from the one the resume and the PDF quote. A
   * recruiter reading the hero and a recruiter reading the document are reading
   * the same number by construction rather than by discipline.
   */
  proof: { id: CareerClaimId; label: string }[];
  channels: HomeChannel[];
  portrait: HomePortrait;
};

export type HomeKpi = {
  id: string;
  /** Eyebrow above the figure, e.g. `RETORNO DIRETO // ROI`. */
  label: string;
  /** Audit badge, e.g. `01 / AUDIT`. */
  index: string;
  value: string;
  /** Unit suffix printed next to the figure, e.g. `/ano`. */
  unit: string;
  /** Card title — the outcome the figure buys. */
  title: string;
  scale: StatScale;
  description: string;
  /** The two-row proof strip under the card (label/value). */
  facts: HomeFact[];
  icon: IconName;
  accent: AccentTone;
};

export type HomeSectionHeader = {
  /** Mono kicker, e.g. `// HARD METRICS & FISCAL IMPACT`. */
  kicker: string;
  title: string;
  note: string;
};

export type HomeKpiSection = HomeSectionHeader & {
  id: string;
  /** Second line of the heading, accented (Stitch reference: "Impacto real nos negócios"). */
  titleAccent: string;
  /** Audit note printed under the section note. */
  audit: HomeFact;
  items: HomeKpi[];
};

export type HomeStackCluster = {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  accent: AccentTone;
  items: string[];
};

/**
 * Maturity levels of the arsenal filter. The first entry (`all`) restores the
 * neutral state; the rest dim the chips outside that level.
 */
export type HomeStackMaturity = {
  id: string;
  label: string;
  hint: string;
};

export type HomeStackSection = HomeSectionHeader & {
  id: string;
  filter: { label: string; levels: HomeStackMaturity[] };
  clusters: HomeStackCluster[];
};

/**
 * Home-only framing for one resume experience.
 *
 * Joined to the resume by `company` rather than by position, so reordering the
 * resume never silently re-points a badge. `tests/unit/presentation/home-content.test.ts`
 * proves the join is total and unambiguous for both locales.
 */
export type HomeExperienceAnnotation = {
  company: string;
  impact: { label: string; value: string; accent: AccentTone };
  blueprintLabel: string;
  blueprint: string[];
  teamLine: string;
};

export type HomeTrackRecordSection = HomeSectionHeader & {
  id: string;
  /** Scroll target the hero's secondary action points at. */
  ctaLabel: string;
  resumeCtaLabel: string;
  /**
   * Company whose row gets the live status treatment. Explicit rather than
   * inferred from the period string, because "Present" and "Presente" are
   * locale-specific and a heuristic would be a translation bug waiting to happen.
   */
  currentCompany: string | null;
  annotations: HomeExperienceAnnotation[];
};

export type HomeBlogTeaser = {
  slug: string;
  category: string;
  readingTimeMinutes: number;
  title: string;
  excerpt: string;
  ctaLabel: string;
  accent: AccentTone;
};

export type HomeBlogSection = HomeSectionHeader & {
  id: string;
  ctaLabel: string;
  /** Maximum teasers rendered. `0` means "let the data decide". */
  limit: number;
  items: HomeBlogTeaser[];
};

export type HomeContact = {
  id: string;
  kicker: string;
  title: string;
  narrative: string;
  /**
   * The same sentence for an environment with no WhatsApp link.
   *
   * The narrative above names the channel it wants the reader to use, so with
   * `NEXT_PUBLIC_FEATURE_WHATSAPP` off it would be describing a button that is not
   * on the page. Rewriting it at render time is not an option — the sentence is
   * translated copy, and substituting words in it would produce text nobody wrote
   * in either language.
   *
   * These variants are new copy and are marked for review; see the note in
   * `home-pt-br.ts`.
   */
  narrativeWithoutWhatsApp: string;
  /** See `narrativeWithoutWhatsApp`. */
  statusNoteWithoutWhatsApp: string;
  portalLabel: string;
  statusNote: string;
  channels: HomeChannel[];
  /**
   * The primary "let's solve it" channel.
   *
   * WhatsApp is the fastest route for a reader who wants an answer, so it leads
   * and the email brief is the fallback for anyone who prefers to write. Both
   * exist: this site never gates one behind the other.
   */
  whatsapp: {
    ctaLabel: string;
    /** Prefilled message. `{company}` and `{scope}` are left as visible dashes. */
    message: string;
  };
  /** Pre-addressed email draft. See `whatsapp.message` for the placeholder rule. */
  brief: { ctaLabel: string; subject: string; bodyTemplate: string };
  /**
   * The structured briefing drawer (Stitch reference §10). Opened by the brief
   * launcher; composes the email draft from five fields. Nothing is posted from
   * the page — the drawer only builds the mailto and a copyable text.
   */
  briefing: {
    title: string;
    subtitle: string;
    name: { label: string; placeholder: string };
    contact: { label: string; placeholder: string };
    type: { label: string; options: string[] };
    scope: { label: string; placeholder: string };
    timeline: { label: string; options: string[] };
    response: HomeFact;
    submitLabel: string;
    copyLabel: string;
    copiedLabel: string;
    closeLabel: string;
    textLabel: string;
    /** Body template; `{name}`, `{contact}`, `{type}`, `{scope}`, `{timeline}`. */
    template: string;
  };
};

export type HomeFooter = {
  id: string;
  kicker: string;
  title: string;
  narrative: string;
  columns: { id: string; title: string; items: HomeChannel[] }[];
  legalNote: string;
};

/**
 * One leadership practice, stated as something that happened.
 *
 * `evidence` is not decoration and is not a summary of the practice: it is the
 * specific thing that was done, with the number that came out of it. A hiring
 * manager is not choosing between abstractions when they read this section — they
 * are deciding whether this person has run a team before, and the only honest
 * answer to that is a story with a detail in it.
 */
export type HomeLeadershipPoint = {
  id: string;
  title: string;
  practice: string;
  evidence: string;
  icon: IconName;
};

export type HomeLeadershipSection = HomeSectionHeader & {
  id: string;
  items: HomeLeadershipPoint[];
};

/**
 * One label/value pair — the "fact strip" the Stitch reference repeats under
 * every card (`IMPACTO: R$ 24M/ano`, `LATÊNCIA: p99 < 10ms`). A pair, never a
 * sentence: the strip is scanned, not read.
 */
export type HomeFact = { label: string; value: string };

/** A numbered paragraph in the executive manifesto. */
export type HomeManifestoParagraph = { index: string; text: string };

export type HomeManifestoBlueprintStage = {
  index: string;
  name: string;
  metric: string;
  tag: string;
};

export type HomeManifestoSection = HomeSectionHeader & {
  id: string;
  /** Closing line of the heading, accented (Stitch reference: "arquitetura distribuída resiliente"). */
  titleAccent: string;
  paragraphs: HomeManifestoParagraph[];
  convergence: { title: string; body: string; facts: HomeFact[] };
  quote: { text: string; attribution: string };
  blueprint: {
    label: string;
    volume: string;
    stages: HomeManifestoBlueprintStage[];
    flowLabel: string;
    flow: string;
  };
};

export type HomeAiCard = {
  index: string;
  title: string;
  body: string;
  tags: string[];
};

export type HomeAiParadigmSection = HomeSectionHeader & {
  id: string;
  /** Second line of the heading, accented (Stitch reference: "Contratos Rígidos, Telemetria & Swarms Autônomos"). */
  titleAccent: string;
  cards: HomeAiCard[];
  code: {
    caption: string;
    filename: string;
    stack: string;
    /** Source lines, already translated for the locale (comments included). */
    lines: string[];
    status: HomeFact[];
  };
};

export type HomePillar = {
  id: string;
  index: string;
  kicker: string;
  tag: string;
  title: string;
  body: string;
  facts: HomeFact[];
  icon: IconName;
};

export type HomeFullSpectrumSection = HomeSectionHeader & {
  id: string;
  pillars: HomePillar[];
  cta: {
    kicker: string;
    title: string;
    note: string;
    primaryAction: HomeAction;
    secondaryAction: HomeAction;
  };
};

export type HomeCaseStudyBlock = { title: string; body: string };

export type HomeCaseStudySection = HomeSectionHeader & {
  id: string;
  stats: { label: string; value: string; detail: string }[];
  blocks: HomeCaseStudyBlock[];
  panel: {
    label: string;
    status: string;
    flowLabel: string;
    before: HomeFact;
    after: HomeFact;
    note: string;
    tags: string[];
    facts: HomeFact[];
  };
};

export type HomeContent = {
  locale: Locale;
  hero: HomeHero;
  kpis: HomeKpiSection;
  manifesto: HomeManifestoSection;
  stack: HomeStackSection;
  aiParadigm: HomeAiParadigmSection;
  fullSpectrum: HomeFullSpectrumSection;
  caseStudy: HomeCaseStudySection;
  trackRecord: HomeTrackRecordSection;
  leadership: HomeLeadershipSection;
  blog: HomeBlogSection;
  contact: HomeContact;
  footer: HomeFooter;
};
