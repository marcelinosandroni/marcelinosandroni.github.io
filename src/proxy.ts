import { NextResponse, type NextRequest } from "next/server";

import {
  canonicalizeSegment,
  resolveLocale,
  toLocaleFromSegment,
  toLocaleSegment,
  type Locale,
} from "@/domain/i18n";
import { negotiateLocale } from "@/infrastructure/i18n";

/**
 * Locale-aware edge proxy.
 *
 * Responsibilities, in order:
 * 1. Every page URL is served under a canonical locale prefix. A path without
 *    one (`/resume`, `/curriculum`, `/blog/...`) is sent to the same path under
 *    the visitor's locale with a 307 — temporary because the target depends on
 *    `Accept-Language`/cookie, so a shared cache must not pin one language's
 *    target to the URL.
 * 2. Honor legacy `?locale=` / `?lang=` links from the previous query-string
 *    based implementation, rewriting them to a path and stripping only those
 *    parameters (utm/other query state survives).
 * 3. Normalize non-canonical locale casing (`/PT-BR` -> `/pt-br`) with 308.
 * 4. Read the visitor's language from `NEXT_LOCALE` cookie, then
 *    `Accept-Language`, then the default locale.
 * 5. Leave private/owner surfaces and framework metadata routes alone:
 *    `/admin`, `/api`, `/_next`, `/robots.txt`, `/sitemap.xml` and the icon /
 *    Open Graph image routes are locale-independent.
 *
 * Runs on the edge/runtime boundary before rendering: pure computation only —
 * no Node.js APIs, no database, no shared state. Redirects are deterministic
 * functions of the request, and the locale prefix makes the second hop a
 * no-op, so a redirect can never loop (`/x` → `/pt-br/x` → next()).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";

  const canonicalSegment = canonicalizeSegment(firstSegment);

  if (canonicalSegment) {
    const locale = toLocaleFromSegment(canonicalSegment);

    if (firstSegment === canonicalSegment) {
      const response = NextResponse.next();
      persistLocale(request, response, locale);
      return response;
    }

    const url = request.nextUrl.clone();
    url.pathname = `/${canonicalSegment}${pathname.slice(firstSegment.length + 1)}`;
    const response = NextResponse.redirect(url, 308);
    persistLocale(request, response, locale);
    return response;
  }

  if (isLocaleIndependent(pathname)) {
    return NextResponse.next();
  }

  const locale = resolveRequestedLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${toLocaleSegment(locale)}${pathname === "/" ? "" : pathname}`;

  if (url.searchParams.has("locale") || url.searchParams.has("lang")) {
    url.searchParams.delete("locale");
    url.searchParams.delete("lang");
  }

  const response = NextResponse.redirect(url, 307);
  // The redirect target varies by language header/cookie; tell caches so.
  response.headers.set("Vary", "Accept-Language, Cookie");
  persistLocale(request, response, locale);
  return response;
}

/**
 * Localized document, or locale-independent endpoint that must never be
 * swallowed by the locale redirect (the owner's `/admin` callback URL is the
 * one the admin suite guards).
 */
const LOCALE_INDEPENDENT_PREFIXES = [
  "/admin",
  "/api",
  "/_next",
  "/icon",
  "/apple-icon",
  "/opengraph-image",
];
const LOCALE_INDEPENDENT_PATHS = new Set(["/robots.txt", "/sitemap.xml", "/favicon.ico", "/loading"]);

function isLocaleIndependent(pathname: string): boolean {
  if (LOCALE_INDEPENDENT_PATHS.has(pathname)) {
    return true;
  }

  return LOCALE_INDEPENDENT_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/** Visitor preference cookie; stores the canonical tag (e.g. `pt-BR`). */
const LOCALE_COOKIE = "NEXT_LOCALE";
const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function cookieLocale(request: NextRequest): Locale | null {
  for (const name of [LOCALE_COOKIE, "locale"]) {
    const value = request.cookies.get(name)?.value;
    if (value) {
      const resolved = resolveLocale(value);
      if (resolved) {
        return resolved;
      }
    }
  }
  return null;
}

/**
 * An explicit `?locale=`/`?lang=` wins over the stored preference so legacy
 * shared links keep working; the cookie wins over the browser header; the
 * header decides on a first visit; and the default locale is the last resort.
 * `resolveLocale` normalizes casing and matches language-only tags
 * (`pt` → `pt-BR`).
 */
function resolveRequestedLocale(request: NextRequest): Locale {
  const requested =
    request.nextUrl.searchParams.get("locale") ?? request.nextUrl.searchParams.get("lang");

  if (requested) {
    const resolved = resolveLocale(requested);
    if (resolved) {
      return resolved;
    }
  }

  const stored = cookieLocale(request);
  if (stored) {
    return stored;
  }

  return negotiateLocale(request.headers.get("accept-language"));
}

/**
 * Keep the preference cookie in sync with the locale the visitor is reading,
 * without rewriting identical cookies on every request (only a mismatch adds a
 * `Set-Cookie` header, keeping repeat visits clean and cache-friendly).
 */
function persistLocale(request: NextRequest, response: NextResponse, locale: Locale): void {
  const current = request.cookies.get(LOCALE_COOKIE)?.value;
  if (current !== undefined && resolveLocale(current) === locale) {
    return;
  }

  response.cookies.set({
    name: LOCALE_COOKIE,
    value: locale,
    path: "/",
    maxAge: LOCALE_COOKIE_MAX_AGE,
    sameSite: "lax",
  });
}

export const config = {
  matcher: [
    /*
     * Every request except API routes, Next.js internals and files that carry an
     * extension. The negative lookahead keeps the proxy off the hot path for
     * assets, so it never delays static file delivery.
     */
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.[\\w]+$).*)",
  ],
};
