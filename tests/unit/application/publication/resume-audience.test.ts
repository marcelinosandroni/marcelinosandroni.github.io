import { describe, expect, it } from "vitest";

import {
  DETAILED_CASES_PER_EXPERIENCE,
  hasDetailedDepth,
  selectDetailedCases,
  toCleanExperience,
} from "@/application/publication/resume-audience";
import type { CaseStudy, ResumeExperience } from "@/domain/resume/types";

/*
 * The PDF audience split: a compact template reads six fields, a detailed one
 * reads everything and cuts case studies to an even sample rather than "the
 * first few". `hasDetailedDepth` is the gate that decides which is worth it,
 * and its every optional field is a branch — undefined, empty, and present.
 */

function experience(extra: Partial<ResumeExperience> = {}): ResumeExperience {
  return {
    company: "Acme",
    role: "Engineer",
    period: "2020-2023",
    location: "São Paulo",
    summary: "Built the console.",
    highlights: ["shipped the React console"],
    ...extra,
  } as ResumeExperience;
}

function study(title: string): CaseStudy {
  return { title } as CaseStudy;
}

describe("toCleanExperience", () => {
  it("keeps exactly the six fields the compact template reads", () => {
    const clean = toCleanExperience(
      experience({ caseStudies: [study("a")], technologies: ["react"], teamSize: 4 }),
    );

    expect(clean).toEqual({
      company: "Acme",
      role: "Engineer",
      period: "2020-2023",
      location: "São Paulo",
      summary: "Built the console.",
      highlights: ["shipped the React console"],
    });
    expect("caseStudies" in clean).toBe(false);
    expect("technologies" in clean).toBe(false);
  });
});

describe("selectDetailedCases", () => {
  it("keeps everything at or below the cut", () => {
    expect(selectDetailedCases([])).toEqual([]);
    expect(selectDetailedCases([study("a")])).toHaveLength(1);
    expect(selectDetailedCases([study("a"), study("b")])).toEqual([study("a"), study("b")]);
  });

  it("samples evenly — not the first two — so the choice is order-independent", () => {
    const five = [study("a"), study("b"), study("c"), study("d"), study("e")];
    // step = 5 / 2 = 2.5 -> floor(0) and floor(2.5): the first and the third.
    expect(selectDetailedCases(five)).toEqual([study("a"), study("c")]);

    const four = [study("a"), study("b"), study("c"), study("d")];
    expect(selectDetailedCases(four)).toEqual([study("a"), study("c")]);
  });

  it("never indexes past the end on a count the floor lands inside", () => {
    for (let count = 3; count <= 9; count += 1) {
      const cases = Array.from({ length: count }, (_, i) => study(`s${i}`));
      const picked = selectDetailedCases(cases);
      expect(picked).toHaveLength(DETAILED_CASES_PER_EXPERIENCE);
      for (const c of picked) expect(cases).toContain(c);
    }
  });
});

describe("hasDetailedDepth", () => {
  it("is false when the compact template loses nothing", () => {
    expect(hasDetailedDepth(experience())).toBe(false);
    // Present-but-empty optional fields read as no depth, via the ?? and === "" paths.
    expect(
      hasDetailedDepth(experience({ caseStudies: [], technologies: [], teamSize: undefined, scope: "" })),
    ).toBe(false);
  });

  it("is true when any one field adds evidence the compact template would drop", () => {
    expect(hasDetailedDepth(experience({ caseStudies: [study("a")] }))).toBe(true);
    expect(hasDetailedDepth(experience({ technologies: ["react"] }))).toBe(true);
    expect(hasDetailedDepth(experience({ teamSize: 6 }))).toBe(true);
    expect(hasDetailedDepth(experience({ scope: "org-wide" }))).toBe(true);
  });
});