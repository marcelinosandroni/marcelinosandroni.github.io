import { describe, expect, it, vi } from "vitest";

/*
 * The two client factories each adapter hands to its sender. Both are stubbed
 * at the seam (the SDK client and the server-side cookie client) so the only
 * thing asserted is "a client is built per call" — the exact shape is the
 * library's job, and a stub proves the wiring without a live provider.
 */
vi.mock("@supabase/supabase-js", () => ({
  createClient: vi.fn(() => ({ __adminClient: true })),
}));

vi.mock("@/infrastructure/supabase/server", async (importOriginal) => {
  const actual = await importOriginal<Record<string, unknown>>();
  return {
    ...actual,
    requireSupabaseConfig: () => ({ url: "http://127.0.0.1:9998", secretKey: "secret" }),
    createSupabaseServerClient: vi.fn(async () => ({ __serverClient: true })),
  };
});

import {
  createMagicLinkAdminClient,
} from "@/infrastructure/email/resend-email-sender";
import { createMagicLinkOtpClient } from "@/infrastructure/email/supabase-email-sender";

describe("adapter client factories", () => {
  it("builds a privileged admin client for the Resend adapter", async () => {
    await expect(createMagicLinkAdminClient()).resolves.toEqual({ __adminClient: true });
  });

  it("builds the cookie-bound server client for the Supabase adapter", async () => {
    await expect(createMagicLinkOtpClient()).resolves.toEqual({ __serverClient: true });
  });
});