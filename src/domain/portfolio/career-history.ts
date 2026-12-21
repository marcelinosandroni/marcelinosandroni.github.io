import type { Locale } from "@/domain/i18n";

/**
 * Single source of truth for where Marcelino worked, in which role and for
 * how long.
 *
 * The home page's track record and the resume are two renderings of the same
 * career. Dates, companies, titles and locations used to live in both
 * catalogs, which is how they drifted apart. Every surface now reads these
 * facts from here; prose, highlights and case studies stay in each catalog.
 *
 * Cross-checked against the LinkedIn profile (employment history, 4 roles):
 * Antlia 2022-12 → present; Itaú Bank 2022-03 → 2022-11; Pollux Technologies
 * 2021-06 → 2022-01; Accounting Consulting 2005-01 → 2020-12.
 */
export type CareerId = "antlia" | "itau" | "pollux" | "consulting";

type Localized = Record<Locale, string>;

export type CareerFacts = {
  readonly id: CareerId;
  readonly company: Localized;
  readonly role: Localized;
  readonly period: Localized;
  readonly location: Localized;
};

/** Newest first, the order both the resume and the track record use. */
export const CAREER_HISTORY: readonly CareerFacts[] = [
  {
    id: "antlia",
    company: { "pt-BR": "Antlia", "en-US": "Antlia" },
    role: { "pt-BR": "Engenheiro de Software Sênior", "en-US": "Senior Software Engineer" },
    period: { "pt-BR": "Dez/2022 – Atual", "en-US": "Dec/2022 – Present" },
    location: { "pt-BR": "São Paulo", "en-US": "São Paulo" },
  },
  {
    id: "itau",
    company: { "pt-BR": "Itaú Bank", "en-US": "Itaú Bank" },
    role: { "pt-BR": "Desenvolvedor Web Full Stack", "en-US": "Full Stack Web Developer" },
    period: { "pt-BR": "Mar/2022 – Nov/2022", "en-US": "Mar/2022 – Nov/2022" },
    location: { "pt-BR": "São Paulo · Híbrido", "en-US": "São Paulo · Hybrid" },
  },
  {
    id: "pollux",
    company: { "pt-BR": "Pollux Technologies", "en-US": "Pollux Technologies" },
    role: { "pt-BR": "Desenvolvedor Web Full Stack", "en-US": "Full Stack Web Developer" },
    period: { "pt-BR": "Jun/2021 – Jan/2022", "en-US": "Jun/2021 – Jan/2022" },
    location: { "pt-BR": "Remoto", "en-US": "Remote" },
  },
  {
    id: "consulting",
    company: {
      "pt-BR": "Empresas de Consultoria Contábil",
      "en-US": "Accounting Consulting Companies",
    },
    role: { "pt-BR": "Analista Contábil", "en-US": "Accounting Analyst" },
    period: { "pt-BR": "Jan/2005 – Dez/2020", "en-US": "Jan/2005 – Dec/2020" },
    location: { "pt-BR": "São Paulo", "en-US": "São Paulo" },
  },
] as const;

export function careerFacts(id: CareerId): CareerFacts {
  const entry = CAREER_HISTORY.find((candidate) => candidate.id === id);
  if (entry === undefined) {
    throw new Error(`Unknown career entry: ${id}`);
  }
  return entry;
}

/** The identity fields shared by every rendering of an experience. */
export function careerIdentity(
  id: CareerId,
  locale: Locale,
): { company: string; role: string; period: string; location: string } {
  const entry = careerFacts(id);
  return {
    company: entry.company[locale],
    role: entry.role[locale],
    period: entry.period[locale],
    location: entry.location[locale],
  };
}

/** The current role, used by the home page to mark today's employer. */
export function currentCareerCompany(locale: Locale): string {
  return careerFacts("antlia").company[locale];
}
