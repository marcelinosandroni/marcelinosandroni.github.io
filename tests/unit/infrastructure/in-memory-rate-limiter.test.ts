import { describe, expect, it } from "vitest";

import {
  clientKeyFrom,
  createInMemoryRateLimiter,
} from "@/infrastructure/rate-limit/in-memory-rate-limiter";

const POLICY = { limit: 3, windowMs: 1_000 } as const;

describe("createInMemoryRateLimiter", () => {
  it("allows up to the limit and then refuses", () => {
    const limiter = createInMemoryRateLimiter(POLICY);

    expect(limiter.check("a", 0).allowed).toBe(true);
    expect(limiter.check("a", 10).allowed).toBe(true);
    expect(limiter.check("a", 20).allowed).toBe(true);

    const refused = limiter.check("a", 30);

    expect(refused.allowed).toBe(false);
    if (!refused.allowed) {
      expect(refused.retryAfterSeconds).toBeGreaterThanOrEqual(1);
    }
  });

  it("counts each key on its own", () => {
    const limiter = createInMemoryRateLimiter(POLICY);

    limiter.check("a", 0);
    limiter.check("a", 0);
    limiter.check("a", 0);

    expect(limiter.check("b", 0).allowed).toBe(true);
  });

  it("slides: an event that left the window stops counting", () => {
    const limiter = createInMemoryRateLimiter(POLICY);

    limiter.check("a", 0);
    limiter.check("a", 100);
    limiter.check("a", 200);

    expect(limiter.check("a", 300).allowed).toBe(false);
    // At 1_001 the first event is outside the window again.
    expect(limiter.check("a", 1_001).allowed).toBe(true);
  });

  it("does not store a refused attempt, so a hammering client cannot push the window forward", () => {
    const limiter = createInMemoryRateLimiter(POLICY);

    limiter.check("a", 0);
    limiter.check("a", 0);
    limiter.check("a", 0);

    for (let attempt = 0; attempt < 50; attempt += 1) {
      limiter.check("a", 500);
    }

    // The window is still measured from the three stored events at t=0.
    expect(limiter.check("a", 1_001).allowed).toBe(true);
  });

  it("forgets everything on reset", () => {
    const limiter = createInMemoryRateLimiter(POLICY);

    limiter.check("a", 0);
    limiter.check("a", 0);
    limiter.check("a", 0);
    limiter.reset();

    expect(limiter.check("a", 0).allowed).toBe(true);
  });
});

describe("clientKeyFrom", () => {
  it("uses the left-most forwarded address", () => {
    const request = new Request("https://example.com", {
      headers: { "x-forwarded-for": "203.0.113.9, 10.0.0.1, 10.0.0.2" },
    });

    expect(clientKeyFrom(request)).toBe("203.0.113.9");
  });

  it("falls back to x-real-ip", () => {
    const request = new Request("https://example.com", {
      headers: { "x-real-ip": "198.51.100.4" },
    });

    expect(clientKeyFrom(request)).toBe("198.51.100.4");
  });

  it("shares one key when no address header is present", () => {
    // A local `next dev` request. One key for every loopback caller is the only
    // honest answer: this process cannot tell them apart.
    expect(clientKeyFrom(new Request("http://127.0.0.1:3000"))).toBe("unknown");
  });

  it("ignores an empty forwarded header", () => {
    const request = new Request("https://example.com", {
      headers: { "x-forwarded-for": "", "x-real-ip": "192.0.2.7" },
    });

    expect(clientKeyFrom(request)).toBe("192.0.2.7");
  });
});
