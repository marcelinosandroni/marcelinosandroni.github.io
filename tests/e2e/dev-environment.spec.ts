import { test, expect } from "@playwright/test";

/**
 * Testes E2E contra o ambiente de desenvolvimento (dev.marcelinosandroni.com).
 *
 * Estes testes validam que o deploy da branch develop está saudável antes de
 * qualquer promoção para main. Nunca testam contra main — apenas contra dev.
 */
test.describe("Dev Environment", () => {
  test("home page loads successfully (pt-BR)", async ({ page }) => {
    const response = await page.goto("/pt-br");
    expect(response?.status()).toBe(200);
    await expect(page.locator("#site-header")).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
  });

  test("home page loads successfully (en-US)", async ({ page }) => {
    const response = await page.goto("/en-us");
    expect(response?.status()).toBe(200);
    await expect(page.locator("#site-header")).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
  });

  test("projects page loads successfully (pt-BR)", async ({ page }) => {
    const response = await page.goto("/pt-br/projects");
    expect(response?.status()).toBe(200);
    await expect(page.locator("#site-header")).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
    await expect(page.locator("h1")).toContainText("Projetos");
  });

  test("projects page loads successfully (en-US)", async ({ page }) => {
    const response = await page.goto("/en-us/projects");
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("projects show dev domain links", async ({ page }) => {
    await page.goto("/pt-br/projects");

    // Em ambiente dev, ConsigPort deve apontar para .dev
    const acessarLinks = page.locator("a:has-text('Acessar')");
    const primeiroHref = await acessarLinks.first().getAttribute("href");
    expect(primeiroHref).toBe("https://consigport.dev.marcelinosandroni.com");

    // O último card com domínio próprio (MemoryView) aponta para o domínio de produção,
    // porque só ConsigPort tem dominioDev. Portfolio não tem "Acessar".
    const ultimoHref = await acessarLinks.last().getAttribute("href");
    expect(ultimoHref).toBe("https://memoryview.vercel.app");
  });

  test("navigation menu has correct order (pt-BR)", async ({ page }) => {
    await page.goto("/pt-br");

    const headerNav = page.locator("#site-header nav");
    await expect(headerNav).toBeVisible();

    // The Stitch 469b rail: four destinations, no per-section anchors.
    await expect(headerNav.locator("a")).toHaveCount(4);
    await expect(headerNav.locator("a").nth(0)).toContainText("Agente");
    await expect(headerNav.locator("a").nth(1)).toContainText("Currículo");
    await expect(headerNav.locator("a").nth(2)).toContainText("Blog");
    await expect(headerNav.locator("a").nth(3)).toContainText("Projetos");
  });

  test("navigation menu has correct order (en-US)", async ({ page }) => {
    await page.goto("/en-us");

    const headerNav = page.locator("#site-header nav");
    await expect(headerNav).toBeVisible();

    await expect(headerNav.locator("a")).toHaveCount(4);
    await expect(headerNav.locator("a").nth(0)).toContainText("Agent");
    await expect(headerNav.locator("a").nth(1)).toContainText("Resume");
    await expect(headerNav.locator("a").nth(2)).toContainText("Blog");
    await expect(headerNav.locator("a").nth(3)).toContainText("Projects");
  });

  // Cheatsheet saiu do header e da vitrine; o link .dev é coberto por
  // "projects show dev domain links".

  test("whatsapp e download do currículo ficam ativos em dev (pt-BR e en-US)", async ({
    page,
  }) => {
    // As flags são lidas em runtime no ISR (revalidate=3600) — se sumirem do
    // env do processo, a primeira revalidação apaga os links wa.me.
    for (const path of ["/pt-br", "/en-us"]) {
      await page.goto(path);
      await expect(page.locator('a[href^="https://wa.me/"]').first()).toBeVisible();
    }
    const pdf = await page.request.get("/api/resume/pt-br/pdf");
    expect(pdf.status()).toBe(200);
  });

  test("cheatsheet dev domain loads", async ({ page }) => {
    const response = await page.goto(
      "https://cheatsheet.dev.marcelinosandroni.com/pt-br",
    );
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText("Cheatsheet SRE");
  });
});
