import { NextResponse } from "next/server";

import { COPILOT_RATE_LIMIT } from "@/domain/rate-limit/rate-limit";
import { negotiateLocale } from "@/infrastructure/i18n";
import { clientKeyFrom, createInMemoryRateLimiter } from "@/infrastructure/rate-limit/in-memory-rate-limiter";
import { getListArticles, getArticle } from "@/infrastructure/repositories";
import { AskResumeCopilot } from "@/application/ai/ask-resume-copilot";
import { getDictionary } from "@/i18n";

/**
 * The per-address ceiling for this endpoint.
 *
 * Module scope on purpose: one counter per server instance, shared by every
 * request this instance serves. See `in-memory-rate-limiter.ts` for what that is
 * and is not worth.
 */
const limiter = createInMemoryRateLimiter(COPILOT_RATE_LIMIT);

/**
 * Answers an incoming question from published content.
 *
 * Anonymous and read-only by construction: no session, no cookie, no personal
 * data, and the answer is assembled only from passages that already existed in
 * the public resume or the published blog.
 *
 * The locale comes from `Accept-Language` via the shared negotiator rather than
 * a bespoke parser, so the copilot answers in the language the visitor is
 * already reading.
 *
 * ## Why a rate limit on a read-only endpoint
 *
 * Because "read-only" is not "cheap". One question loads the published catalog
 * and runs retrieval over it, so an anonymous caller with a loop turns this route
 * into a database load generator. The limit is per address and generous for a
 * person (see `COPILOT_RATE_LIMIT`); `429` with `retry-after` is the honest answer
 * to the caller that exceeds it.
 */
export async function POST(request: Request) {
  const decision = limiter.check(clientKeyFrom(request));

  if (!decision.allowed) {
    return NextResponse.json(
      { error: "rate_limited" },
      {
        status: 429,
        headers: {
          "cache-control": "no-store",
          "retry-after": String(decision.retryAfterSeconds),
        },
      },
    );
  }

  const locale = negotiateLocale(request.headers.get("accept-language"));
  const t = await getDictionary(locale);

  const labels = {
    topMatch: t.copilot.topMatch,
    nothingFound: t.copilot.nothingFound,
    questionTooShort: t.copilot.questionTooShort,
    questionTooLong: t.copilot.questionTooLong,
    sourcesLabel: t.copilot.sourcesLabel,
  };

  let question: unknown;

  try {
    ({ question } = (await request.json()) as { question?: unknown });
  } catch {
    return NextResponse.json({ status: "rejected", text: labels.questionTooShort, citations: [] }, { status: 400 });
  }

  if (typeof question !== "string") {
    return NextResponse.json({ status: "rejected", text: labels.questionTooShort, citations: [] }, { status: 400 });
  }

  // Reuses the blog composition root, so the copilot inherits its circuit
  // breaker: a database outage degrades to the versioned catalog instead of
  // adding a timeout to every question.
  const listArticles = await getListArticles();
  const getArticleBySlug = await getArticle();

  const copilot = await AskResumeCopilot.create(
    locale,
    labels,
    {
      listPublished: (requestedLocale, limit) => listArticles.execute({ locale: requestedLocale, limit }),
      findPublishedBySlug: (requestedLocale, slug) =>
        getArticleBySlug.execute({ locale: requestedLocale, slug: slug.toString() }),
    },
  );

  return NextResponse.json(copilot.ask(question));
}
