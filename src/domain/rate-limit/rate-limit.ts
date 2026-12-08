/**
 * Rate limiting, as a pure function.
 *
 * ## Why this is not in `domain/chat`
 *
 * It used to be. The chat was the first endpoint that needed a limit, and the
 * rules lived next to the messages because that was the only caller. The copilot,
 * the click counter and the presence heartbeat need the same rule now, and a
 * limiter for an anonymous analytics write has no business importing the chat
 * message contract to get it.
 *
 * So the rule moved here and `domain/chat/message.ts` re-exports it, which keeps
 * every existing import working and leaves one implementation.
 */

export type RateLimitPolicy = {
  /** How many requests are allowed inside one window. */
  readonly limit: number;
  readonly windowMs: number;
};

export type RateLimitDecision =
  | { readonly allowed: true; readonly remaining: number }
  | { readonly allowed: false; readonly retryAfterSeconds: number };

/**
 * What the caller observed for this key in the current window.
 *
 * `count` is **already scoped to the window** — whoever counts asks for the
 * events since `now - windowMs` — so the limit is a sliding window rather than a
 * bucket that refills on a boundary. `oldestAt` is the oldest of those counted
 * events, because that is the one that leaves the window first and therefore the
 * one `Retry-After` has to be computed from.
 *
 * It is nullable because a count with no timestamps cannot produce a meaningful
 * wait, and guessing a short one would let a client hammer a limiter that is
 * working perfectly well.
 */
export type RateLimitObservation = {
  readonly count: number;
  readonly oldestAt: number | null;
};

/**
 * The limit itself, as a pure function.
 *
 * A window that slides, evaluated against the current time — not a fixed window
 * that resets on the minute, because a fixed window lets a client send twice the
 * limit across a boundary and is trivially timed by anyone who reads this file.
 *
 * The retry is clamped to a second. Through a real counter the wait is always
 * positive, since an event old enough to have left the window is not counted at
 * all — so the clamp exists for the case the arithmetic cannot otherwise catch: a
 * writer and a reader whose clocks disagree, where the oldest "recent" event is
 * dated in the future. `Retry-After: 0` there would invite an immediate retry,
 * which is the opposite of what the caller needs told.
 */
export function evaluateRateLimit(
  policy: RateLimitPolicy,
  observation: RateLimitObservation,
  now: number,
): RateLimitDecision {
  if (observation.count < policy.limit) {
    return { allowed: true, remaining: policy.limit - observation.count };
  }

  const waitMs =
    observation.oldestAt === null
      ? policy.windowMs
      : observation.oldestAt + policy.windowMs - now;

  return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil(waitMs / 1000)) };
}

/* -------------------------------------------------------------------------
 * Policies for the anonymous endpoints
 * ---------------------------------------------------------------------- */

/**
 * The copilot: twenty questions a minute per address.
 *
 * The endpoint is anonymous by design and answering one question is a database
 * read plus a retrieval pass over every published article, so it is the most
 * expensive thing a stranger can make this deployment do. A person reading the
 * resume asks three or four questions; twenty is a ceiling on scripts, not a
 * budget for readers.
 */
export const COPILOT_RATE_LIMIT: RateLimitPolicy = { limit: 20, windowMs: 60_000 };

/**
 * The click counter: two a second per address.
 *
 * Every page of the site posts at most a handful of clicks per visit — one per
 * link a reader actually follows. The counter is public and inflatable by
 * construction, and the limit is here so that inflating it costs a script a real
 * amount of time rather than one `while` loop.
 */
export const CLICK_RATE_LIMIT: RateLimitPolicy = { limit: 120, windowMs: 60_000 };

/**
 * The presence heartbeat: one every three seconds per address.
 *
 * The widget refreshes once a minute, so this is thirty times the honest rate.
 * It exists because each heartbeat is a write, and an unauthenticated endpoint
 * with an unbounded write rate is a table that grows on somebody else's schedule.
 */
export const PRESENCE_RATE_LIMIT: RateLimitPolicy = { limit: 20, windowMs: 60_000 };
