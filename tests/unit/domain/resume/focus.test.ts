import { describe, expect, it } from "vitest";

import {
  applyFocus,
  EMPTY_FOCUS,
  expandFocus,
  narrowDocument,
  resolveProfiles,
  type FocusExpansion,
  type FocusResult,
  type StackProfile,
  type TechnologyEdge,
} from "@/domain/resume/focus";
import type { ResumeStackIndex } from "@/domain/resume/technology";
import type { ResumeContent } from "@/domain/resume/types";

/*
 * focus.ts is the résumé's "narrow to a stack" engine: a graph walk that keeps
 * `built_on` (a hierarchy) apart from `uses` (lateral). The properties worth
 * pinning are the ones the comments argue for — a `uses` edge reaches but does
 * not promote; nothing downstream of a weak node is promoted; a cycle
 * terminates; and a role with no matching bullet is kept whole, not dropped.
 */

const [builtOn, uses]: TechnologyEdge["kind"][] = ["built_on", "uses"];

function edge(from: string, to: string, kind: TechnologyEdge["kind"]): TechnologyEdge {
  return { from, to, kind };
}

function set(...slugs: string[]): ReadonlySet<string> {
  return new Set(slugs);
}

describe("expandFocus", () => {
  it("returns the empty expansion for an empty selection, even with alsoPrimary", () => {
    // alsoPrimary is seeded into `primary` before the empty-roots guard, and
    // the guard returns EMPTY_FOCUS — so an empty selection confers nothing.
    expect(expandFocus([], [edge("a", "b", builtOn)], ["c"])).toEqual(EMPTY_FOCUS);
  });

  it("promotes an unbroken built_on chain into primary", () => {
    const result = expandFocus(
      ["nestjs"],
      [edge("nestjs", "node", builtOn), edge("node", "javascript", builtOn)],
    );
    expect([...result.primary].sort()).toEqual(["javascript", "nestjs", "node"]);
    expect(result.secondary.size).toBe(0);
    expect([...result.all].sort()).toEqual(["javascript", "nestjs", "node"]);
  });

  it("reaches a uses target but never promotes it", () => {
    const result = expandFocus(["react"], [edge("react", "javascript", uses)]);
    expect(result.primary).toEqual(set("react"));
    expect(result.secondary).toEqual(set("javascript"));
  });

  it("does not promote anything downstream of a weak (uses) node", () => {
    // react uses typescript, typescript built_on javascript: javascript is
    // genuinely built on typescript, but reached through a weak node it stays
    // secondary — a view focused on React must not claim JavaScript.
    const result = expandFocus(
      ["react"],
      [edge("react", "typescript", uses), edge("typescript", "javascript", builtOn)],
    );
    expect(result.primary).toEqual(set("react"));
    expect([...result.secondary].sort()).toEqual(["javascript", "typescript"]);
  });

  it("caps promotion at MAX_PROMOTED_DEPTH so a long chain stops being a hierarchy", () => {
    const chain = ["a", "b", "c", "d", "e", "f"];
    const edges = chain.slice(0, -1).map((from, i) => edge(from, chain[i + 1], builtOn));
    const result = expandFocus(["a"], edges);
    // Each node promotes its child while its own depth < MAX_PROMOTED_DEPTH(4):
    // a(0) b(1) c(2) d(3) e(4) promote; f(5) is beyond the bound.
    expect([...result.primary].sort()).toEqual(["a", "b", "c", "d", "e"]);
    expect([...result.secondary].sort()).toEqual(["f"]);
  });

  it("terminates on a cycle and keeps both members", () => {
    const result = expandFocus(["a"], [edge("a", "b", builtOn), edge("b", "a", builtOn)]);
    expect([...result.all].sort()).toEqual(["a", "b"]);
  });

  it("treats an alsoPrimary slug as a root even when the graph never reaches it", () => {
    const result = expandFocus(["react"], [edge("react", "javascript", uses)], ["node"]);
    expect(result.primary).toEqual(set("react", "node"));
  });
});

describe("resolveProfiles", () => {
  const profile = (
    slug: string,
    primary: string[],
    listed: string[],
  ): StackProfile => ({
    slug,
    label: slug,
    description: "",
    surfaces: new Set(),
    primary: new Set(primary),
    listed: new Set(listed),
  });

  it("expands primary through the graph and leaves listed unexpanded", () => {
    const edges = [edge("nestjs", "node", builtOn), edge("node", "javascript", builtOn)];
    const resolved = resolveProfiles([profile("web", ["nestjs"], [])], edges);
    const web = resolved.get("web") as FocusExpansion;
    expect([...web.primary].sort()).toEqual(["javascript", "nestjs", "node"]);
    expect(web.secondary.size).toBe(0);
  });

  it("keeps a listed slug secondary when only primary's uses edge reaches it", () => {
    const resolved = resolveProfiles(
      [profile("r", ["react"], ["typescript"])],
      [edge("react", "typescript", uses)],
    );
    const r = resolved.get("r") as FocusExpansion;
    expect(r.primary).toEqual(set("react"));
    expect(r.secondary).toEqual(set("typescript"));
  });

  it("drops a listed slug from secondary when a primary built_on chain already reached it", () => {
    // The owner's emphasis is not overruled by the graph: node-js rests on
    // javascript, and javascript listed under a node profile is promoted.
    const resolved = resolveProfiles(
      [profile("n", ["node"], ["javascript"])],
      [edge("node", "javascript", builtOn)],
    );
    const n = resolved.get("n") as FocusExpansion;
    expect(n.primary).toEqual(set("node", "javascript"));
    expect(n.secondary.size).toBe(0);
  });
});

describe("applyFocus", () => {
  const index = {
    byTechnology: {
      react: {
        skills: [{ group: "Frontend", index: 0 }],
        highlights: [{ company: "Acme", index: 1 }],
        caseStudies: [{ company: "Acme", index: 0 }],
      },
    },
  } as unknown as ResumeStackIndex;

  const document = {
    experiences: [
      {
        company: "Acme",
        highlights: ["rewired billing on .NET", "shipped the React console", "office moves"],
        caseStudies: [{ title: "React console cut time 40%" }, { title: "desk relocation" }],
      },
      { company: "OldCo", highlights: ["only bullet, untagged"] },
    ],
    skillGroups: [{ label: "Frontend", skills: [{ label: "React" }, { label: "CSS" }] }],
  };

  it("returns an empty result for an empty focus", () => {
    const result = applyFocus(index, document, EMPTY_FOCUS);
    expect(result).toEqual({ experiences: [], narrowedRoles: 0, untaggedDropped: 0, skillPositions: [] });
  });

  it("narrows a matched role to its tagged bullets and counts what it dropped", () => {
    const focus = expandFocus(["react"], []);
    const result = applyFocus(index, document, focus);

    const acme = result.experiences.find((e) => e.company === "Acme");
    expect(acme?.matched).toBe(true);
    expect(acme?.highlights).toEqual([{ index: 1, body: "shipped the React console" }]);
    expect(acme?.caseStudies).toEqual([
      { index: 0, title: "React console cut time 40%" },
    ]);
    // "office moves" and the untagged case study are dropped and counted.
    expect(result.untaggedDropped).toBe(2);
    expect(result.narrowedRoles).toBe(1);
  });

  it("keeps an unmatched role whole, because a gap reads as a shorter career", () => {
    const focus = expandFocus(["react"], []);
    const result = applyFocus(index, document, focus);

    const old = result.experiences.find((e) => e.company === "OldCo");
    expect(old?.matched).toBe(false);
    expect(old?.highlights).toEqual([{ index: 0, body: "only bullet, untagged" }]);
  });

  it("orders every skill, flagging the focused one primary", () => {
    const focus = expandFocus(["react"], []);
    const result = applyFocus(index, document, focus);
    expect(result.skillPositions).toEqual([
      { group: "Frontend", index: 0, primary: true },
      { group: "Frontend", index: 1, primary: false },
    ]);
  });
});

describe("narrowDocument", () => {
  const resume = {
    title: "R",
    experiences: [
      {
        company: "Acme",
        highlights: ["rewired billing on .NET", "shipped the React console"],
        caseStudies: [{ title: "React console cut time 40%" }],
      },
    ],
    skillGroups: [{ label: "Frontend", skills: [{ label: "React" }, { label: "CSS" }] }],
  } as unknown as ResumeContent;

  const result: FocusResult = {
    experiences: [
      {
        experienceIndex: 0,
        company: "Acme",
        highlights: [{ index: 1, body: "shipped the React console" }],
        caseStudies: [{ index: 0, title: "React console cut time 40%" }],
        matched: true,
      },
    ],
    narrowedRoles: 1,
    untaggedDropped: 1,
    skillPositions: [{ group: "Frontend", index: 0, primary: true }],
  };

  it("keeps only the selected highlights and case studies in a matched role", () => {
    const narrowed = narrowDocument(resume, result);
    const experience = narrowed.experiences[0];
    expect(experience.highlights).toEqual(["shipped the React console"]);
    expect(experience.caseStudies?.[0]?.title).toBe("React console cut time 40%");
  });

  it("moves the focused skill to the front of its group, keeping all of them", () => {
    const narrowed = narrowDocument(resume, result);
    expect(narrowed.skillGroups[0].skills.map((s) => s.label)).toEqual(["React", "CSS"]);
  });
});