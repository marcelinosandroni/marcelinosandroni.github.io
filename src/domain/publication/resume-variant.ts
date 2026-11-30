import type { Locale } from "@/domain/i18n";

/**
 * Which documents exist, and what each one is called.
 *
 * ## Why this is domain and not infrastructure
 *
 * Because a download filename is a decision, and a decision does not belong next to
 * the code that reads bytes off a disk. It also has to be reachable from the
 * browser: the download button fetches the PDF as a blob and saves it under a name
 * it composes itself, so the name it composes is the one the recruiter gets — and a
 * rule the server holds and the client does not is a rule the client can break.
 *
 * Infrastructure imports this. It is never the other way round.
 */

/** Every stack the fixed documents cover. `all` is the default. */
export const RESUME_VARIANTS = [
  "all",
  "enterprise-java",
  "enterprise-java-react",
  "enterprise-dotnet",
  "enterprise-dotnet-react",
  "modern-web",
  "java-azure",
  "java-ia",
  "csharp-ia",
  "node-ia",
  "python-ia",
] as const;

export type ResumeVariant = (typeof RESUME_VARIANTS)[number];

/**
 * The stack each variant is written for, as backend plus frontend.
 *
 * ## Why every variant is named the same way
 *
 * Because the reader is choosing between these documents, and the comparison they
 * are making is "which backend, which frontend". A label that leads with a
 * seniority — `Enterprise Java + Angular`, `Modern Node + Go + React` — makes two
 * of the documents look like they are for more senior work than the third, which is
 * not what separates them and not what anyone is choosing on.
 *
 * So the shape is fixed: **backend + frontend, and nothing else**. The Node variant
 * covers Node, Go and React, and is named for the pair a reader scans for rather
 * than the full list, which lives in its headline.
 *
 * ## Why each backend appears twice
 *
 * Because a backend alone does not decide whether someone is interested, and the
 * pairs are genuinely different documents: Java with Angular and Java with React
 * disagree about the frontend everywhere below the headline, including the stack on
 * every role. Collapsing them into one "Java" document would mean choosing a frontend
 * for a reader who has a preference, which is the one thing the split exists to
 * avoid.
 *
 * ## Why it is per locale
 *
 * Because it goes in a filename and in a button label, and both are read. `and`
 * and `e` are not the same word.
 */
export const RESUME_VARIANT_STACKS: Record<
  Exclude<ResumeVariant, "all">,
  Readonly<Record<Locale, string>>
> = {
  "enterprise-java": { "pt-BR": "Java e Angular", "en-US": "Java and Angular" },
  "enterprise-java-react": { "pt-BR": "Java e React", "en-US": "Java and React" },
  "enterprise-dotnet": { "pt-BR": "C# e Angular", "en-US": "C# and Angular" },
  "enterprise-dotnet-react": { "pt-BR": "C# e React", "en-US": "C# and React" },
  "modern-web": { "pt-BR": "Node e React", "en-US": "Node and React" },
  /*
    The cloud-and-AI set, and why it is named the way it is.

    Each of these is the same engineer argued for one backend, with the
    headline saying so directly — the documents' own subtitles read
    `Java + IA`, `C# + IA`, `Node.js + IA`, `Python + IA` and
    `Angular + Java + AI`. The label keeps the two parts a reader scans for and
    drops the rest, exactly as `modern-web` drops Go from a document that
    covers Node, Go and React.

    `java-azure` is the one worth a second look: it is the Java document with
    the Azure ecosystem first-class, and `Java e Azure` is what separates it
    from `enterprise-java`'s `Java e Angular`. Same frontend, different
    platform — and a label that repeated `Java e Angular` would be a selector
    offering the same choice twice.
  */
  "java-azure": { "pt-BR": "Java e Azure", "en-US": "Java and Azure" },
  "java-ia": { "pt-BR": "Java e IA", "en-US": "Java and AI" },
  "csharp-ia": { "pt-BR": "C# e IA", "en-US": "C# and AI" },
  "node-ia": { "pt-BR": "Node e IA", "en-US": "Node and AI" },
  "python-ia": { "pt-BR": "Python e IA", "en-US": "Python and AI" },
};

/** The stack a variant is written for, or `null` for the general document. */
export function resumeVariantStack(locale: Locale, variant: ResumeVariant): string | null {
  return variant === "all" ? null : RESUME_VARIANT_STACKS[variant][locale];
}

/**
 * What the selector calls each document.
 *
 * The stack for a variant, and `Completo` for the general one — which is not a
 * stack and is not pretending to be one. The point of the general document is that
 * it argues for everything, so calling it by a pair would be a smaller claim than
 * the document makes.
 */
export function resumeVariantLabel(
  locale: Locale,
  variant: ResumeVariant,
  generalLabel: string,
): string {
  return resumeVariantStack(locale, variant) ?? generalLabel;
}

/**
 * The variant a slug names, or `null` when it names none.
 *
 * `null` rather than a default: an unrecognised slug must not quietly become the
 * general résumé, because the reader asked for a specialised one and would get a
 * document that never mentions their stack. The route turns `null` into a 400
 * with the list of what there is.
 */
export function resolveResumeVariant(raw: string | null): ResumeVariant | null {
  if (raw === null || raw.trim() === "") {
    return "all";
  }

  const slug = raw.trim().toLowerCase();

  return (RESUME_VARIANTS as ReadonlyArray<string>).includes(slug)
    ? (slug as ResumeVariant)
    : null;
}