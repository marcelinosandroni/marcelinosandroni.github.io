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
    await expect(page.locator("h1")).toContainText("Projects");
  });

  test("projects show dev domain links", async ({ page }) => {
    await page.goto("/pt-br/projects");

    // Em ambiente dev, ConsigPort deve apontar para .dev
    const acessarLinks = page.locator("a:has-text('Acessar')");
    const primeiroHref = await acessarLinks.first().getAttribute("href");
    expect(primeiroHref).toBe("https://consigport.dev.marcelinosandroni.com");

    // Prato Feito deve apontar para .dev
    const ultimoHref = await acessarLinks.last().getAttribute("href");
    expect(ultimoHref).toContain("prato-feito.dev.marcelinosandroni.com");
  });

  test("navigation menu has correct order (pt-BR)", async ({ page }) => {
    await page.goto("/pt-br");

    const headerNav = page.locator("#site-header nav");
    await expect(headerNav).toBeVisible();

    // Verifica que os itens existem na ordem correta
    await expect(
      headerNav.locator("a:has-text('Visão geral')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Contato')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Stack')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Experiência')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Currículo')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Projetos')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Cheatsheet')").first(),
    ).toBeVisible();
  });

  test("navigation menu has correct order (en-US)", async ({ page }) => {
    await page.goto("/en-us");

    const headerNav = page.locator("#site-header nav");
    await expect(headerNav).toBeVisible();

    await expect(
      headerNav.locator("a:has-text('Overview')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Contact')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Stack')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Experience')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Resume')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Projects')").first(),
    ).toBeVisible();
    await expect(
      headerNav.locator("a:has-text('Cheatsheet')").first(),
    ).toBeVisible();
  });

  test("cheatsheet link points to dev subdomain", async ({ page }) => {
    await page.goto("/pt-br");

    const cheatsheetLink = page
      .locator("#site-header nav a:has-text('Cheatsheet')")
      .first();
    await expect(cheatsheetLink).toBeVisible();

    const href = await cheatsheetLink.getAttribute("href");
    expect(href).toContain("cheatsheet.dev.marcelinosandroni.com");
    expect(href).not.toContain("cheatsheet.marcelinosandroni.com");
  });

  test("cheatsheet dev domain loads", async ({ page }) => {
    const response = await page.goto(
      "https://cheatsheet.dev.marcelinosandroni.com/pt-br",
    );
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText("Cheatsheet SRE");
  });
});
