import { blogPath, homePath, resumePath } from "@/domain/site/routes";
import { toLocaleSegment, type Locale } from "@/domain/i18n";
import type { Dictionary } from "@/i18n";

/**
 * The four primary destinations of the header, in the reference's order.
 *
 * Names the Stitch screen 469b87e3 shows: `Agente`, `Currículo`, `Blog`,
 * `Projetos`. The rail used to carry one link per home section; the reference
 * does not, so the section anchors live in the page itself and the header stays
 * a map of the site rather than a table of contents.
 */
export type PrimaryNavItem = {
  key: "agent" | "resume" | "writing" | "projects";
  label: string;
  href: string;
};

export function primarySections(locale: Locale, t: Dictionary): PrimaryNavItem[] {
  return [
    { key: "agent", label: t.nav.home, href: homePath(locale) },
    { key: "resume", label: t.nav.resume, href: resumePath(locale) },
    /*
     * The reference labels this destination "Blog" in both locales; the
     * dictionary keeps the product noun for the prose ("blog" in pt-BR, "Writing"
     * in en-US) and the rail prints the product name.
     */
    { key: "writing", label: "Blog", href: blogPath(locale) },
    { key: "projects", label: t.nav.projects, href: `/${toLocaleSegment(locale)}/projects` },
  ];
}
