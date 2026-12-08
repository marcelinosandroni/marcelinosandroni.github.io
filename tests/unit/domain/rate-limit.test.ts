import { describe, expect, it } from "vitest";

import {
  CLICK_RATE_LIMIT,
  COPILOT_RATE_LIMIT,
  PRESENCE_RATE_LIMIT,
  evaluateRateLimit,
  type RateLimitPolicy,
} from "@/domain/rate-limit/rate-limit";

const POLICY: RateLimitPolicy = { limit: 2, windowMs: 60_000 };

describe("evaluateRateLimit", () => {
  it("allows while the count is under the limit", () => {
    expect(evaluateRateLimit(POLICY, { count: 0, oldestAt: null }, 0)).toEqual({
      allowed: true,
      remaining: 2,
    });
    expect(evaluateRateLimit(POLICY, { count: 1, oldestAt: 0 }, 0)).toEqual({
      allowed: true,
      remaining: 1,
    });
  });

  it("refuses at the limit", () => {
    expect(evaluateRateLimit(POLICY, { count: 2, oldestAt: 1_000 }, 2_000)).toEqual({
      allowed: false,
      retryAfterSeconds: 59,
    });
  });

  it("never returns a retry shorter than a second", () => {
    // Two clocks disagreeing: the oldest counted event is dated in the future.
    const decision = evaluateRateLimit(POLICY, { count: 2, oldestAt: 90_000 }, 60_000);

    expect(decision.allowed).toBe(false);
    if (!decision.allowed) {
      expect(decision.retryAfterSeconds).toBeGreaterThanOrEqual(1);
    }
  });

  it("waits a whole window when there is no timestamp to count from", () => {
    expect(evaluateRateLimit(POLICY, { count: 5, oldestAt: null }, 0)).toEqual({
      allowed: false,
      retryAfterSeconds: 60,
    });
  });
});

describe("the anonymous endpoint policies", () => {
  const policies: ReadonlyArray<readonly [string, RateLimitPolicy]> = [
    ["copilot", COPILOT_RATE_LIMIT],
    ["click", CLICK_RATE_LIMIT],
    ["presence", PRESENCE_RATE_LIMIT],
  ];

  it.each(policies)("%s allows at least one request and has a window", (_name, policy) => {
    expect(policy.limit).toBeGreaterThan(0);
    expect(policy.windowMs).toBeGreaterThan(0);
  });

  it("keeps the copilot tighter than the click counter", () => {
    // A question is a catalog read plus retrieval; a click is one increment.
    expect(COPILOT_RATE_LIMIT.limit).toBeLessThan(CLICK_RATE_LIMIT.limit);
  });

  it("gives the heartbeat room for more than one tab", () => {
    // The widget beats once a minute; twenty a minute is twenty tabs.
    expect(PRESENCE_RATE_LIMIT.limit).toBeGreaterThanOrEqual(10);
  });
});
