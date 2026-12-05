import { defineConfig, devices } from "@playwright/test";

/**
 * Config dedicada ao teste E2E do login passwordless do /admin no ambiente de
 * DEV hospedado na VM.
 *
 * Difere do playwright.config.dev.ts (que aponta https://dev... na Vercel):
 *  - baseURL em HTTP, porque o Caddy da VM serve em :80 com auto_https off;
 *  - --host-resolver-rules mapeia dev.marcelinosandroni.com -> 127.0.0.1 para o
 *    browser bater no Caddy da VM sem depender do DNS público (que hoje ainda
 *    aponta para a Vercel);
 *  - o teste lê o magic link capturado pelo Mailpit local (127.0.0.1:8025).
 */
const baseURL = process.env.BASE_URL ?? "http://dev.marcelinosandroni.com";

export default defineConfig({
  testDir: "./tests/e2e",
  testMatch: /admin-auth\.spec\.ts/,
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  use: {
    baseURL,
    ignoreHTTPSErrors: true,
    screenshot: "only-on-failure",
    // Por padrão mapeia dev->127.0.0.1 (não depende do DNS público). Com
    // DNS_PUBLIC=1 usa o DNS real (que já aponta para a VM) —evidência "host real".
    launchOptions: process.env.DNS_PUBLIC
      ? undefined
      : { args: ["--host-resolver-rules=MAP dev.marcelinosandroni.com 127.0.0.1"] },
  },
  timeout: 60_000,
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});