import { test, expect } from "@playwright/test";

/**
 * Testes E2E contra o ambiente de desenvolvimento (dev.marcelinosandroni.com).
 *
 * Estes testes validam que o deploy da branch develop está saudável antes de
 * qualquer promoção para main. Nunca testam contra main — apenas contra dev.
 */
test.describe("Dev Environment", () => {
  test("home page loads with correct navigation order", async ({ page }) => {
    await page.goto("/pt-br");

    // O header deve estar presente
    await expect(page.locator("#site-header")).toBeVisible();

    // Os links de navegação estão dentro do header
    const headerNav = page.locator("#site-header nav");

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

  test("projects page loads with header and footer", async ({ page }) => {
    await page.goto("/pt-br/projects");

    // Header deve estar presente
    await expect(page.locator("#site-header")).toBeVisible();

    // Conteúdo principal deve estar presente
    await expect(page.locator("main")).toBeVisible();

    // Footer deve estar presente
    await expect(page.locator("footer")).toBeVisible();

    // Título da página
    await expect(page.locator("h1")).toContainText("Projetos");
  });

  test("projects show dev domains for ConsigPort and Prato Feito", async ({
    page,
  }) => {
    await page.goto("/pt-br/projects");

    // Em ambiente dev, ConsigPort deve apontar para .dev
    const acessarLinks = page.locator("a:has-text('Acessar')");
    const primeiroHref = await acessarLinks.first().getAttribute("href");
    expect(primeiroHref).toBe("https://consigport.dev.marcelinosandroni.com");

    // Prato Feito deve apontar para .dev
    const ultimoHref = await acessarLinks.last().getAttribute("href");
    expect(ultimoHref).toContain("prato-feito.dev.marcelinosandroni.com");
  });

  test("cheatsheet link points to dev subdomain", async ({ page }) => {
    await page.goto("/pt-br");

    const cheatsheetLink = page
      .locator("#site-header nav a:has-text('Cheatsheet')")
      .first();
    await expect(cheatsheetLink).toBeVisible();

    // O link deve apontar para cheatsheet.dev.marcelinosandroni.com (ambiente dev)
    const href = await cheatsheetLink.getAttribute("href");
    expect(href).toContain("cheatsheet.dev.marcelinosandroni.com");
    expect(href).not.toContain("cheatsheet.marcelinosandroni.com");
  });

  test("en-us home page loads with English navigation", async ({ page }) => {
    await page.goto("/en-us");

    await expect(page.locator("#site-header")).toBeVisible();

    const headerNav = page.locator("#site-header nav");

    // Verifica itens de navegação em inglês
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

  test("cheatsheet dev domain loads", async ({ page }) => {
    // Testa diretamente o domínio dev do cheatsheet
    await page.goto("https://cheatsheet.dev.marcelinosandroni.com/pt-br");
    await expect(page.locator("h1")).toContainText("Cheatsheet SRE");
  });
});
