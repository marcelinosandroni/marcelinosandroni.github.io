import { describe, expect, it, vi } from "vitest";

import { EmailDeliveryError } from "@/domain/email";
import { ResendEmailSender, resendConfigFromEnv } from "@/infrastructure/email/resend-email-sender";

const ORIGIN = "https://dev.example.com";
const MESSAGE = { to: "owner@example.com", subject: "Sign in", body: "click {link}" };

function clientReturning(result: {
  data: { properties: { hashed_token: string } | null } | null;
  error: { message: string } | null;
}) {
  return { auth: { admin: { generateLink: vi.fn(async () => result) } } };
}

describe("resendConfigFromEnv", () => {
  it("is configured with both key and sender", () => {
    expect(resendConfigFromEnv({ RESEND_API_KEY: "k", RESEND_FROM: "a@b.com" })).toEqual({
      configured: true,
      apiKey: "k",
      from: "a@b.com",
    });
  });

  it("names the missing variable, never an address", () => {
    expect(resendConfigFromEnv({ RESEND_FROM: "a@b.com" })).toEqual({
      configured: false,
      reason: "RESEND_API_KEY is not set",
    });
    const missingFrom = resendConfigFromEnv({ RESEND_API_KEY: "k" });
    expect(missingFrom.configured).toBe(false);
    if (!missingFrom.configured) expect(missingFrom.reason).toBe("RESEND_FROM is not set");
  });
});

describe("ResendEmailSender.sendMagicLink", () => {
  it("emails a token-hash link on the callback path", async () => {
    const client = clientReturning({
      data: { properties: { hashed_token: "abc123" } },
      error: null,
    });
    const transport = vi.fn(async () => ({ ok: true, status: 200 }));

    const sender = new ResendEmailSender({
      apiKey: "k",
      from: "a@b.com",
      origin: ORIGIN,
      client: async () => client,
      transport,
    });
    await sender.sendMagicLink(MESSAGE);

    expect(client.auth.admin.generateLink).toHaveBeenCalledOnce();
    const [, init] = transport.mock.calls[0] as unknown as [string, { body: string }];
    const sent = JSON.parse(init.body) as { text: string };
    expect(sent.text).toContain(`${ORIGIN}/api/auth/callback?token_hash=abc123&type=magiclink`);
  });

  it("throws when Supabase refuses to mint the token", async () => {
    const client = clientReturning({ data: null, error: { message: "refused" } });
    const sender = new ResendEmailSender({
      apiKey: "k",
      from: "a@b.com",
      origin: ORIGIN,
      client: async () => client,
      transport: vi.fn(),
    });
    await expect(sender.sendMagicLink(MESSAGE)).rejects.toBeInstanceOf(EmailDeliveryError);
  });

  it("throws when the token comes back empty", async () => {
    const client = clientReturning({ data: { properties: { hashed_token: "" } }, error: null });
    const sender = new ResendEmailSender({
      apiKey: "k",
      from: "a@b.com",
      origin: ORIGIN,
      client: async () => client,
      transport: vi.fn(),
    });
    await expect(sender.sendMagicLink(MESSAGE)).rejects.toBeInstanceOf(EmailDeliveryError);
  });

  it("throws with the status, never the provider body, when Resend refuses", async () => {
    const client = clientReturning({
      data: { properties: { hashed_token: "t" } },
      error: null,
    });
    const transport = vi.fn(async () => ({ ok: false, status: 422 }));
    const sender = new ResendEmailSender({
      apiKey: "k",
      from: "a@b.com",
      origin: ORIGIN,
      client: async () => client,
      transport,
    });
    await expect(sender.sendMagicLink(MESSAGE)).rejects.toThrow(/status 422/);
  });
});