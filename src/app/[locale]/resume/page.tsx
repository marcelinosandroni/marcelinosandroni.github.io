import type { Metadata } from "next";

import { ResumeDocument } from "@/components/resume/resume-document";
import { ResumeView } from "@/components/resume/resume-view";
import {
  LOCALE_SEGMENTS,
  getAlternateLanguageMap,
  getAlternateOpenGraphLocales,
  toLocale,
  toOpenGraphLocale,
} from "@/domain/i18n";
import { isFeatureEnabled } from "@/domain/feature-flags/feature-flags";
import { readResume, readResolvedProfiles } from "@/infrastructure/repositories";
import { resolveResumePdfSource } from "@/domain/publication/resume-pdf-source";
import {
  availableResumeVariants,
  type ResumeVariant,
} from "@/infrastructure/pdf/fixed-resume-artifact";
import { resumeVariantLabel } from "@/domain/publication/resume-variant";
import { getDictionary } from "@/i18n";
import { AdminEditIndicator } from "@/components/admin/admin-edit-indicator";

const SUFFIX = "/resume";

/**
 * Time-based revalidation, and the reason this page still counts as static.
 *
 * The document now comes from the database, so the page cannot be finished at
 * build time or an admin edit would need a redeploy to appear. But reading it
 * on every request is the other extreme: a page view spent waiting on a network
 * round trip is a page view that costs a recruiter.
 *
 * So the page stays prerendered and regenerates at most hourly, and an admin
 * save calls `revalidatePath` to make the change visible immediately. The
 * hourly figure is the safety net for the case where that call is missed — a
 * restore, a direct database edit, a webhook that did not arrive — not the
 * expected path to an edit going live.
 */
export const revalidate = 3_600;

/**
 * Resume document route metadata.
 *
 * This route is the document of record: every role, deliverable and measured
 * outcome from the original resume content, in full. The home route summarises
 * it; nothing here is derived from the home configuration.
 *
 * `alternates` and `openGraph` are restated in full — including the `hreflang`
 * set and the `og:locale` pair — because Next.js replaces those objects rather
 * than merging them, and a page declaring only `canonical` would strip the
 * alternate-language links the layout provides.
 */
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/resume">): Promise<Metadata> {
  const locale = toLocale((await params).locale);

  if (!locale) {
    return {};
  }

  const t = await getDictionary(locale);
  const title = `${t.resume.title} | ${t.metadata.title}`;
  const canonical = `/${LOCALE_SEGMENTS[locale]}${SUFFIX}`;

  return {
    title,
    description: t.resume.subtitle,
    alternates: { canonical, languages: getAlternateLanguageMap(SUFFIX) },
    openGraph: {
      type: "article",
      siteName: t.metadata.siteName,
      title,
      description: t.resume.subtitle,
      url: canonical,
      locale: toOpenGraphLocale(locale),
      alternateLocale: getAlternateOpenGraphLocales(locale),
    },
  };
}

/**
 * The page no longer reads `?stack=`, and that is the whole point.
 *
 * It used to take the stack out of `searchParams` here, which is a dynamic
 * read: a server component answering a query parameter has a different answer
 * for every URL, so Next rendered the route per request and served it
 * `no-store` — the hourly revalidation above never applied, and a recruiter
 * paid a full render for every view of a page whose content does not depend on
 * the parameter.
 *
 * On the fixed source the parameter chooses which PDF the download button
 * fetches, not which document this page renders — the specialised versions are
 * separate files, and this page is always the general one. So the read moved to
 * `ResumeView`, a client component inside a Suspense boundary, where a query
 * parameter is free: the URL stays exactly as shareable as it was and the page
 * around it is one prerendered artefact again.
 */
export default async function Page({ params }: PageProps<"/[locale]/resume">) {
  const { locale: segment } = await params;
  const locale = toLocale(segment);

  if (!locale) {
    return null;
  }

  /*
    Which résumé the reader is looking at.

    With the fixed source a stack selects a *document*, not a slice of one: the
    specialised versions are written for their stack rather than narrowed out of
    the general one. So the selector offers the documents that actually exist
    rather than the profiles the database happens to hold - a selector that
    offers something the endpoint cannot serve is worse than no selector, because
    the reader picks it and gets something else.
  */
  const focusable = resolveResumePdfSource() === "fixed";

  const t = await getDictionary(locale);

  /*
    Every variant is labelled with the same thing its file is named after.

    Backend plus frontend, in the reader's language, from the one table in
    `resume-variant.ts`. The label used to be a seniority-led string written out
    here — "Enterprise Java + Angular", "Modern Node + Go + React" — which made two
    of the three look like they were for more senior work than the third. That is
    not what separates them, and it is not what anyone choosing between them is
    comparing.

    A label and a filename that disagree is also how the same stack ends up written
    two ways on one page: the button says one thing and the file it produces is
    called something else.
  */
  const profiles: ReadonlyArray<{ slug: string; label: string; description: string }> = focusable
    ? (await availableResumeVariants(locale)).map((slug: ResumeVariant) => ({
        slug,
        label: resumeVariantLabel(locale, slug, t.resume.stackComplete),
        description: "",
      }))
    : (await readResolvedProfiles(locale)).map((entry) => ({
        slug: entry.profile.slug,
        label: entry.profile.label,
        description: entry.profile.description,
      }));

  /*
    A selector with one entry is not a choice.

    On the fixed source only the general document is rendered today, so offering a
    control with a single "Completo" button would be decoration dressed as a
    choice - it implies a specialisation is available and none is. It stays hidden
    until a second document exists, and then appears on its own.

    On the database path the selector stays a single-entry control as before: there
    it drives the download, so it keeps its own history.
  */
  const selectable = focusable && profiles.length < 2 ? [] : profiles;

  /*
    `"resume"` rather than `"both"`: this is the document of record, so every row
    the owner has written appears here regardless of where it is also shown. A
    role marked résumé-only is invisible for exactly this reason — it is not on
    the summary and it does not belong to be removed from the document.

    The general document, whatever the URL says. The stack chooses the download
    and highlights the selector — both client-side, in `ResumeView` — and never
    changes which document this page renders. That is what keeps the page one
    cached artefact: the narrowing the database path used to do here read
    `searchParams` server-side, which is what made the route dynamic.
  */
  const resume = await readResume(locale, "resume");

  return (
    <>
      <ResumeDocument
        locale={locale}
        resume={resume}
        controls={
          <ResumeView
            locale={locale}
            profiles={selectable}
            downloadEnabled={isFeatureEnabled("resumeDownload")}
            selectorLabels={{
              all: t.resume.stackAll,
              choose: t.resume.stackChoose,
              focusedOn: t.resume.stackFocusedOn,
              narrowed: t.resume.stackNarrowed,
            }}
            pdfMessages={{
              download: t.pdf.download,
              generating: t.pdf.generating,
              failed: t.pdf.failed,
              unknownError: t.pdf.unknownError,
            }}
            backToOverview={t.hero.backToOverview}
          />
        }
      />
      <AdminEditIndicator section="resume" label="Edit Resume" />
    </>
  );
}