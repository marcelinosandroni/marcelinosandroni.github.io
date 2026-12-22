import { describe, expect, it } from "vitest";

import { reconcileHomeStack } from "@/domain/portfolio/home-stack";
import type { HomeStackSection } from "@/domain/portfolio/home-content";
import { getHomeContent } from "@/infrastructure/content/home";

const PT = getHomeContent("pt-BR").stack;

function clone(section: HomeStackSection): HomeStackSection {
  return structuredClone(section);
}

describe("home arsenal: typed contract reconciles the stored clusters", () => {
  it("falls back to the typed six fronts when the database never answered", () => {
    expect(reconcileHomeStack(PT, null)).toBe(PT);
    expect(reconcileHomeStack(PT, undefined)).toBe(PT);
  });

  it("falls back to the typed six fronts when an older seed has only four clusters", () => {
    // The exact shape production had: four of the six fronts, older copy.
    const stale = clone(PT);
    stale.clusters = stale.clusters
      .filter((cluster) => ["frontend", "backend", "platform", "intelligence"].includes(cluster.id))
      .map((cluster) =>
        cluster.id === "backend" ? { ...cluster, title: "Backend Core" } : cluster,
      );

    const result = reconcileHomeStack(PT, stale);

    expect(result.clusters).toHaveLength(6);
    expect(result.clusters.map((cluster) => cluster.title)).toEqual(
      PT.clusters.map((cluster) => cluster.title),
    );
    expect(result.clusters[1]?.title).toBe("Backend Core & Execução");
  });

  it("falls back when the stored ids do not cover the typed contract", () => {
    const wrongIds = clone(PT);
    wrongIds.clusters = wrongIds.clusters.map((cluster, index) =>
      index === 0 ? { ...cluster, id: "legacy" } : cluster,
    );

    expect(reconcileHomeStack(PT, wrongIds)).toBe(PT);
  });

  it("keeps admin-edited content when all six fronts are present, in typed order", () => {
    const stored = clone(PT);
    stored.clusters = [...stored.clusters].reverse();
    stored.clusters = stored.clusters.map((cluster) =>
      cluster.id === "data" ? { ...cluster, title: "Data & Databases (admin)" } : cluster,
    );
    stored.filter = { label: "STALE", levels: [] };

    const result = reconcileHomeStack(PT, stored);

    expect(result.clusters.map((cluster) => cluster.id)).toEqual(
      PT.clusters.map((cluster) => cluster.id),
    );
    expect(result.clusters.find((cluster) => cluster.id === "data")?.title).toBe(
      "Data & Databases (admin)",
    );
    // The filter strip is editorial, never read from the database.
    expect(result.filter).toEqual(PT.filter);
  });

  it("does not accept an empty cluster as complete", () => {
    const emptied = clone(PT);
    emptied.clusters = emptied.clusters.map((cluster, index) =>
      index === 2 ? { ...cluster, items: [] } : cluster,
    );

    expect(reconcileHomeStack(PT, emptied)).toBe(PT);
  });
});
