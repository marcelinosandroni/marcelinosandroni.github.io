import { defineConfig, devices } from "@playwright/test";

/**
 * Configuração para testes E2E contra o ambiente de desenvolvimento
 * (dev.marcelinosandroni.com), executados no CI da branch develop.
 *
 * Não inicia webServer local — testa contra o deployment já feito na Vercel.
 */
// O ambiente de dev é auto-hospedado na VM (Caddy em HTTP, :80). HTTPS exigiria
// certificado ACME no Caddy — por isso a URL base é HTTP aqui.
const baseURL = process.env.BASE_URL ?? "http://dev.marcelinosandroni.com";

export default defineConfig({
  testDir: "./tests/e2e",
  testIgnore: /feature-flags-off\.spec\.ts/,
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  timeout: 45_000,
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
