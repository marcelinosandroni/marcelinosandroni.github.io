"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

import { DownloadPDFButton } from "@/components/download-pdf-button";
import { StackProfileSelector } from "@/components/resume/stack-profile-selector";
import { Icon } from "@/components/ui/icon";
import { homePath } from "@/domain/site/routes";
import type { Locale } from "@/domain/i18n";

/** The labels and messages the island needs, passed in rather than read here. */
export interface ResumeViewProps {
  locale: Locale;
  /**
   * The documents the selector offers — and the set a `?stack=` is resolved
   * against.
   *
   * The same list, deliberately: a slug the page cannot serve is a slug the
   * reader's download button must not fetch, because the endpoint answers a
   * link it does not carry with a 400 rather than with the general document.
   */
  profiles: ReadonlyArray<{ slug: string; label: string; description: string }>;
  /** Whether the download button is rendered at all, decided at build time. */
  downloadEnabled: boolean;
  selectorLabels: { all: string; choose: string; focusedOn: string; narrowed: string };
  pdfMessages: {
    download: string;
    generating: string;
    failed: string;
    unknownError: string;
  };
  backToOverview: string;
}

/**
 * The résumé's interactive region, and the reason the page around it is static.
 *
 * ## Why the stack is read here and not in the page
 *
 * The page is the document of record and it caches: `revalidate = 3_600` says
 * the rendered HTML is served for an hour and rebuilt after that. Reading
 * `?stack=` in the page's `searchParams` would end that, because a server
 * component that reads a query parameter has a different answer for every URL
 * and cannot be prerendered — the whole document would be re-rendered on every
 * request, and the cache header would say so.
 *
 * On the fixed source the query parameter chooses *which PDF the download
 * button fetches*, not which document the page renders: the specialised
 * versions are separate documents, and this page is always the general one.
 * So the reader's choice lives in the URL — shareable, bookmarkable — while
 * the page around it stays one cached artefact.
 *
 * ## Why `useSearchParams` inside `Suspense`
 *
 * `useSearchParams` reads the browser's location, which does not exist during
 * prerender. Next bails a static route into client-side rendering when it meets
 * the hook, unless the call sits inside a Suspense boundary: the boundary is
 * prerendered as its fallback and the real controls stream in on hydration.
 * Without it the build fails the route; with it, `/[locale]/resume` prerenders
 * as HTML and the island fills in.
 *
 * ## Why the whole control region and not only the button
 *
 * The selector highlights the entry the URL names, and the download button
 * fetches the document the URL names. Both are the same decision made visible
 * twice, so they are read from the same place: a region split into two readers
 * of one parameter is two places to disagree about what it means.
 */
export function ResumeView(props: ResumeViewProps): React.ReactElement {
  return (
    <Suspense fallback={null}>
      <ResumeControls {...props} />
    </Suspense>
  );
}

/**
 * The controls themselves.
 *
 * A `?stack=` the page cannot offer resolves to `null` — the general document,
 * with the selector offering it — which is the same answer the page used to
 * give for an unrecognised slug. A shareable URL must not break because a
 * document was renamed, and the general résumé is the default that is always
 * correct.
 */
function ResumeControls({
  locale,
  profiles,
  downloadEnabled,
  selectorLabels,
  pdfMessages,
  backToOverview,
}: ResumeViewProps): React.ReactElement {
  const searchParams = useSearchParams();
  const stack = searchParams.get("stack");
  const selected = profiles.find((profile) => profile.slug === stack)?.slug ?? null;

  return (
    <>
      <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
        {/*
          `NEXT_PUBLIC_FEATURE_RESUME_DOWNLOAD`, off unless set. The button is
          not rendered at all rather than rendered disabled: a greyed-out
          download is an invitation to ask why, and the answer ("it is off in
          this environment") is not something a reader needs. The route is
          gated separately, because a hidden button over a live endpoint is
          not a disabled feature.
        */}
        {downloadEnabled ? (
          <DownloadPDFButton
            locale={locale}
            /*
              The stack travels into the PDF request.

              Without it the download is always the generic résumé while the
              page shows the Java + Angular one — and a recruiter who reads the
              narrowed page and then downloads gets a different document. There
              is no second control: the choice was made by the selector above,
              as a URL, so it is shareable and this button only has to follow it.
            */
            stack={selected}
            messages={pdfMessages}
          />
        ) : null}
        <a href={homePath(locale)} className="button button-quiet">
          <Icon name="arrow-back" size={18} />
          {backToOverview}
        </a>
      </div>

      {/*
        Below the download, as asked.

        The download is the primary action, so the selector sits under it
        rather than competing with it above: a reader who wants the whole
        document should reach for the button without having to pass a choice.
      */}
      <div className="pt-space-sm">
        <StackProfileSelector
          locale={locale}
          profiles={profiles}
          selected={selected}
          showAllLink={!profiles.some((profile) => profile.slug === "all")}
          labels={selectorLabels}
        />
      </div>
    </>
  );
}