import { describe, expect, it } from "vitest";

import { SUPPORTED_LOCALES } from "@/domain/i18n";
import {
  CAREER_HISTORY,
  careerIdentity,
  currentCareerCompany,
} from "@/domain/portfolio/career-history";
import { getResumeContent } from "@/infrastructure/content";
import { getHomeContent } from "@/infrastructure/content/home";

/**
 * The experience facts (company, role, period, location) have one source:
 * `CAREER_HISTORY`. The resume and the home track record are both renderings of
 * it — a date changed in one must never be able to drift from the other.
 */
describe("career history: single source of truth for experiences", () => {
  it("is ordered newest first and holds the six LinkedIn positions", () => {
    expect(CAREER_HISTORY.map((entry) => entry.id)).toEqual([
      "dgt",
      "bnp",
      "itau",
      "zup",
      "contabilizei",
      "fcap",
    ]);
    expect(CAREER_HISTORY.map((entry) => entry.company["en-US"])).toEqual([
      "DGT - Tecnologias e Soluções",
      "BNP Paribas",
      "Itaú Unibanco",
      "Zup Innovation",
      "Contabilizei",
      "FCAP Contábil",
    ]);
  });

  it("has no open-ended role because the latest LinkedIn position ended in Sep/2026", () => {
    for (const entry of CAREER_HISTORY) {
      expect(entry.period["en-US"], entry.id).not.toMatch(/Present/i);
      expect(entry.period["pt-BR"], entry.id).not.toMatch(/Atual/i);
    }

    expect(currentCareerCompany("pt-BR")).toBeNull();
    expect(currentCareerCompany("en-US")).toBeNull();
  });

  for (const locale of SUPPORTED_LOCALES) {
    it(`drives every ${locale} resume experience identity`, () => {
      const experiences = getResumeContent(locale).experiences;

      expect(experiences.map((experience) => experience.company)).toEqual(
        CAREER_HISTORY.map((entry) => entry.company[locale]),
      );

      for (const [index, entry] of CAREER_HISTORY.entries()) {
        expect(careerIdentity(entry.id, locale)).toEqual({
          company: entry.company[locale],
          role: entry.role[locale],
          period: entry.period[locale],
          location: entry.location[locale],
        });
        expect(experiences[index]).toMatchObject(careerIdentity(entry.id, locale));
      }
    });

    it(`uses the same dates and companies in the ${locale} home track record`, () => {
      const home = getHomeContent(locale).trackRecord;
      const companies = getResumeContent(locale).experiences.map(
        (experience) => experience.company,
      );

      expect(home.currentCompany).toBe(currentCareerCompany(locale));
      expect(home.currentCompany).toBeNull();
      expect(home.annotations.map((annotation) => annotation.company)).toEqual(companies);
    });
  }
});
