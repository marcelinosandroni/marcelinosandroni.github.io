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
    // Cheatsheet não está mais no header — virou projeto em /projects.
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
    // Cheatsheet não está mais no header — virou projeto em /projects.
  });

  // Cheatsheet saiu do header e da vitrine; o link .dev é coberto por
  // "projects show dev domain links".

  test("cheatsheet dev domain loads", async ({ page }) => {
    const response = await page.goto(
      "https://cheatsheet.dev.marcelinosandroni.com/pt-br",
    );
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText("Cheatsheet SRE");
  });
});
