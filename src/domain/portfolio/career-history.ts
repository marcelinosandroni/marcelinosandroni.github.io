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
 * Cross-checked against the LinkedIn profile (employment history, 6 roles,
 * newest first): DGT 2025-10 → 2026-09; BNP Paribas 2022-12 → 2025-09;
 * Itaú Unibanco 2020-07 → 2022-11; Zup Innovation 2019-03 → 2020-06;
 * Contabilizei 2014-01 → 2019-02; FCAP Contábil 2003-07 → 2013-11.
 *
 * No role is open-ended: the latest position ended in Sep/2026, so there is no
 * "Present" entry and `currentCareerCompany` deliberately returns null.
 */
export type CareerId = "dgt" | "bnp" | "itau" | "zup" | "contabilizei" | "fcap";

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
    id: "dgt",
    company: { "pt-BR": "DGT - Tecnologias e Soluções", "en-US": "DGT - Tecnologias e Soluções" },
    role: { "pt-BR": "Engenheiro de Software Sênior", "en-US": "Senior Software Engineer" },
    period: { "pt-BR": "Out/2025 – Set/2026", "en-US": "Oct/2025 – Sep/2026" },
    location: { "pt-BR": "Brasil", "en-US": "Brazil" },
  },
  {
    id: "bnp",
    company: { "pt-BR": "BNP Paribas", "en-US": "BNP Paribas" },
    role: { "pt-BR": "Engenheiro de Software Sênior", "en-US": "Senior Software Engineer" },
    period: { "pt-BR": "Dez/2022 – Set/2025", "en-US": "Dec/2022 – Sep/2025" },
    location: { "pt-BR": "São Paulo", "en-US": "São Paulo" },
  },
  {
    id: "itau",
    company: { "pt-BR": "Itaú Unibanco", "en-US": "Itaú Unibanco" },
    role: { "pt-BR": "Desenvolvedor Web Full Stack", "en-US": "Full Stack Web Developer" },
    period: { "pt-BR": "Jul/2020 – Nov/2022", "en-US": "Jul/2020 – Nov/2022" },
    location: { "pt-BR": "São Paulo", "en-US": "São Paulo" },
  },
  {
    id: "zup",
    company: { "pt-BR": "Zup Innovation", "en-US": "Zup Innovation" },
    role: { "pt-BR": "Desenvolvedor Web Full Stack", "en-US": "Full Stack Web Developer" },
    period: { "pt-BR": "Mar/2019 – Jun/2020", "en-US": "Mar/2019 – Jun/2020" },
    location: { "pt-BR": "São Paulo", "en-US": "São Paulo" },
  },
  {
    id: "contabilizei",
    company: { "pt-BR": "Contabilizei", "en-US": "Contabilizei" },
    role: { "pt-BR": "Analista Contábil", "en-US": "Accounting Analyst" },
    period: { "pt-BR": "Jan/2014 – Fev/2019", "en-US": "Jan/2014 – Feb/2019" },
    location: { "pt-BR": "São Paulo", "en-US": "São Paulo" },
  },
  {
    id: "fcap",
    company: { "pt-BR": "FCAP Contábil", "en-US": "FCAP Contábil" },
    role: {
      "pt-BR": "Analista Contábil / Assistente",
      "en-US": "Accounting Analyst / Assistant",
    },
    period: { "pt-BR": "Jul/2003 – Nov/2013", "en-US": "Jul/2003 – Nov/2013" },
    location: { "pt-BR": "São Roque, SP", "en-US": "São Roque, SP" },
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

/**
 * Today's employer, when there is one.
 *
 * The latest LinkedIn role closed in Sep/2026, so no entry is marked current.
 * The home page uses null to skip the "current" marker instead of inventing a
 * present tense that the source data does not support.
 */
export function currentCareerCompany(_locale: Locale): string | null {
  return null;
}
