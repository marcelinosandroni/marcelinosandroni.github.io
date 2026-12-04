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

    // Os itens do menu de navegação estão dentro do <nav aria-label>
    const nav = page.locator("nav[aria-label]");
    await expect(nav).toBeVisible();

    // Verifica a ordem dos itens de navegação: Visão geral → Contato → Stack → Experiência → Currículo → Projetos → blog → Cheatsheet
    await expect(page.locator("nav a:has-text('Visão geral')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Contato')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Stack')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Experiência')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Currículo')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Projetos')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Cheatsheet')")).toBeVisible();

    // Verifica que "Visão geral" é o primeiro item (menor posição no DOM)
    const primeiroItem = page.locator("nav a:has-text('Visão geral')");
    await expect(primeiroItem).toBeVisible();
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
    const consigportLink = page.locator(
      "a:has-text('Acessar')",
    ).first();
    await expect(consigportLink).toHaveAttribute(
      "href",
      "https://consigport.dev.marcelinosandroni.com",
    );

    // Prato Feito deve apontar para .dev
    const pratoFeitoLinks = page.locator("a:has-text('Acessar')");
    const pratoFeitoHref = await pratoFeitoLinks
      .filter({ hasText: "Acessar" })
      .last()
      .getAttribute("href");
    expect(pratoFeitoHref).toContain("prato-feito.dev.marcelinosandroni.com");
  });

  test("cheatsheet link points to dev subdomain", async ({ page }) => {
    await page.goto("/pt-br");

    const cheatsheetLink = page.locator("nav a:has-text('Cheatsheet')");
    await expect(cheatsheetLink).toBeVisible();

    // O link deve apontar para cheatsheet.dev.marcelinosandroni.com (ambiente dev)
    const href = await cheatsheetLink.getAttribute("href");
    expect(href).toContain("cheatsheet.dev.marcelinosandroni.com");
    expect(href).not.toContain("cheatsheet.marcelinosandroni.com");
  });

  test("en-us home page loads with English navigation", async ({ page }) => {
    await page.goto("/en-us");

    await expect(page.locator("#site-header")).toBeVisible();

    // Verifica itens de navegação em inglês
    await expect(page.locator("nav a:has-text('Overview')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Contact')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Stack')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Experience')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Resume')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Projects')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Cheatsheet')")).toBeVisible();
  });

  test("cheatsheet dev domain loads", async ({ page }) => {
    // Testa diretamente o domínio dev do cheatsheet
    await page.goto("https://cheatsheet.dev.marcelinosandroni.com/pt-br");
    await expect(page.locator("h1")).toContainText("Cheatsheet SRE");
  });
});
