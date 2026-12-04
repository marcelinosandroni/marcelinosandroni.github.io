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

    // O menu deve começar com "Visão geral" (overview) como solicitado
    const navLinks = page.locator("nav a");
    await expect(navLinks.first()).toContainText("Visão geral");

    // Verifica a ordem: Visão geral → Contato → Stack → Experiência → Currículo → Projetos → blog → Cheatsheet
    const navTexts = await navLinks.allTextContents();
    expect(navTexts[0]).toContain("Visão geral");
    expect(navTexts[1]).toContain("Contato");
    expect(navTexts[2]).toContain("Stack");
    expect(navTexts[3]).toContain("Experiência");
    expect(navTexts[4]).toContain("Currículo");
    expect(navTexts[5]).toContain("Projetos");
    expect(navTexts[6]).toContain("Cheatsheet");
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

    const navLinks = page.locator("nav a");
    const navTexts = await navLinks.allTextContents();
    expect(navTexts[0]).toContain("Overview");
    expect(navTexts[1]).toContain("Contact");
    expect(navTexts[2]).toContain("Stack");
    expect(navTexts[3]).toContain("Experience");
    expect(navTexts[4]).toContain("Resume");
    expect(navTexts[5]).toContain("Projects");
    expect(navTexts[6]).toContain("Cheatsheet");
  });

  test("cheatsheet dev domain loads", async ({ page }) => {
    // Testa diretamente o domínio dev do cheatsheet
    await page.goto("https://cheatsheet.dev.marcelinosandroni.com/pt-br");
    await expect(page.locator("h1")).toContainText("Cheatsheet SRE");
  });
});
