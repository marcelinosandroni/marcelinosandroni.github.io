import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/*
 * `createSupabaseServerClient` is the only reason these tests can exist without
 * a provider: the function under test re-derives authorisation from the
 * allowlist on top of whatever Supabase says about the session, and that
 * composition is exactly the security property. The client is stubbed so the
 * session it hands to the gate is a value the test controls.
 */
const mockGetUser = vi.fn();

vi.mock("@/infrastructure/supabase/server", async (importOriginal) => {
  const actual = await importOriginal<Record<string, unknown>>();
  return {
    ...actual,
    createSupabaseServerClient: vi.fn(async () => ({ auth: { getUser: mockGetUser } })),
  };
});

import { getOwnerSession, isAuthEnabled } from "@/infrastructure/auth/owner-session";

const OWNER = "owner@example.com";

describe("getOwnerSession", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("NODE_ENV", "production");
    delete process.env.ADMIN_AUTH_BYPASS;
    process.env.SUPABASE_URL = "http://127.0.0.1:9998";
    process.env.SUPABASE_SECRET_KEY = "test-secret-key";
    process.env.ADMIN_EMAIL = OWNER;
  });

  it("reports auth as enabled when Supabase is configured", () => {
    expect(isAuthEnabled()).toBe(true);
  });

  it("returns null when auth is not configured at all", async () => {
    delete process.env.SUPABASE_SECRET_KEY;
    delete process.env.SUPABASE_URL;
    expect(await getOwnerSession()).toBeNull();
  });

  it("grants a bypassed session on a development build", async () => {
    process.env.ADMIN_AUTH_BYPASS = "on";
    vi.stubEnv("NODE_ENV", "development");
    expect(await getOwnerSession()).toEqual({ email: OWNER, bypassed: true });
  });

  afterEach(() => {
      vi.unstubAllEnvs();
    });

    it("grants a valid session for an allowlisted address", async () => {
    mockGetUser.mockResolvedValue({
      data: { user: { email: OWNER } },
      error: null,
    });
    expect(await getOwnerSession()).toEqual({ email: OWNER, bypassed: false });
  });

  it("refuses a valid session whose address is not on the allowlist", async () => {
    // The boundary: a real Supabase session is not enough. Authorisation is
    // re-derived from the allowlist, never trusted from the token.
    mockGetUser.mockResolvedValue({
      data: { user: { email: "stranger@example.com" } },
      error: null,
    });
    expect(await getOwnerSession()).toBeNull();
  });

  it("refuses when Supabase returns an error", async () => {
    mockGetUser.mockResolvedValue({ data: { user: null }, error: { message: "boom" } });
    expect(await getOwnerSession()).toBeNull();
  });

  it("refuses when there is no user at all", async () => {
    mockGetUser.mockResolvedValue({ data: { user: null }, error: null });
    expect(await getOwnerSession()).toBeNull();
  });

  it("fails closed on an empty allowlist even with a real session", async () => {
    process.env.ADMIN_EMAIL = "";
    mockGetUser.mockResolvedValue({
      data: { user: { email: OWNER } },
      error: null,
    });
    expect(await getOwnerSession()).toBeNull();
  });
});