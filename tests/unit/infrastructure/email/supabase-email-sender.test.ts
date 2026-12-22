import { describe, expect, it, vi } from "vitest";

import { EmailDeliveryError } from "@/domain/email";
import { SupabaseEmailSender } from "@/infrastructure/email/supabase-email-sender";

const ORIGIN = "https://dev.example.com";
const MESSAGE = { to: "owner@example.com", subject: "Sign in", body: "click {link}" };

describe("SupabaseEmailSender.sendMagicLink", () => {
  it("asks signInWithOtp for a redirect bound to this origin's callback", async () => {
    const signInWithOtp = vi.fn(async () => ({ error: null }));
    const sender = new SupabaseEmailSender({
      origin: ORIGIN,
      client: async () => ({ auth: { signInWithOtp } }),
    });

    await sender.sendMagicLink(MESSAGE);

    expect(signInWithOtp).toHaveBeenCalledWith({
      email: MESSAGE.to,
      options: {
        emailRedirectTo: `${ORIGIN}/api/auth/callback`,
        shouldCreateUser: true,
      },
    });
  });

  it("surfaces a provider refusal as a delivery error", async () => {
    const signInWithOtp = vi.fn(async () => ({ error: { message: "refused" } }));
    const sender = new SupabaseEmailSender({
      origin: ORIGIN,
      client: async () => ({ auth: { signInWithOtp } }),
    });

    await expect(sender.sendMagicLink(MESSAGE)).rejects.toBeInstanceOf(EmailDeliveryError);
  });
});