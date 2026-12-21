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
  it("is ordered newest first and holds the four LinkedIn positions", () => {
    expect(CAREER_HISTORY.map((entry) => entry.id)).toEqual([
      "antlia",
      "itau",
      "pollux",
      "consulting",
    ]);
    expect(CAREER_HISTORY.map((entry) => entry.company["en-US"])).toEqual([
      "Antlia",
      "Itaú Bank",
      "Pollux Technologies",
      "Accounting Consulting Companies",
    ]);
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
      expect(home.currentCompany).toBe(companies[0]);
      expect(home.annotations.map((annotation) => annotation.company)).toEqual(companies);
    });
  }
});
