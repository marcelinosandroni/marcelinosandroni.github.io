import type { HomeStackSection } from "./home-content";

/**
 * Reconciles the database-backed arsenal (`tech_stack_cluster` rows) with the
 * typed editorial contract.
 *
 * The home page promises six strategic fronts in its title. The database is
 * allowed to own the copy and the chips for those fronts, but a database row
 * set that no longer matches the contract — older seed with four clusters, a
 * row removed, an incomplete deployment — must not silently render a shorter
 * grid under a "six fronts" heading. In that case the typed catalog is the
 * fallback, exactly like a database that never answered.
 *
 * When the stored set is complete, its content wins (admin edits remain the
 * source of truth), and the order is pinned to the typed contract so the band
 * does not reshuffle because of a `sort_order` edit on one row.
 */
export function reconcileHomeStack(
  typed: HomeStackSection,
  stored: HomeStackSection | null | undefined,
): HomeStackSection {
  if (stored === null || stored === undefined || stored.clusters.length === 0) {
    return typed;
  }

  const typedIds = typed.clusters.map((cluster) => cluster.id);
  const storedById = new Map(stored.clusters.map((cluster) => [cluster.id, cluster]));

  const complete =
    stored.clusters.length === typed.clusters.length &&
    typedIds.every((id) => {
      const cluster = storedById.get(id);
      return cluster !== undefined && cluster.items.length > 0;
    });

  if (!complete) {
    return typed;
  }

  return {
    ...typed,
    clusters: typedIds.map((id) => storedById.get(id) as HomeStackSection["clusters"][number]),
  };
}
