import { expect, test, type APIRequestContext } from "@playwright/test";

/**
 * E2E do login passwordless do /admin contra o ambiente de DEV hospedado na VM.
 *
 * A stack local (docker-compose.auth.yml) sobe GoTrue + Mailpit: o app pede o
 * magic link, o GoTrue entrega via SMTP no Mailpit, e o teste LÊ o link lá e o
 * consome — provando o fluxo completo sem depender de e-mail real.
 *
 * O host dev.marcelinosandroni.com é resolvido para 127.0.0.1 pelo
 * --host-resolver-rules do playwright.admin-auth.config.ts.
 */

const MAILPIT = "http://127.0.0.1:8025/api/v1";

async function purgeMailpit(api: APIRequestContext): Promise<void> {
  const res = await api.get(`${MAILPIT}/messages`);
  const data = (await res.json()) as { messages?: Array<{ ID: string }> };
  for (const m of data.messages ?? []) {
    await api.delete(`${MAILPIT}/messages/${m.ID}`);
  }
}

async function waitMessageFor(
  api: APIRequestContext,
  email: string,
  timeoutMs = 25_000,
): Promise<string> {
  const start = Date.now();
  for (;;) {
    const res = await api.get(`${MAILPIT}/messages`);
    const data = (await res.json()) as {
      messages?: Array<{ ID: string; To?: Array<{ Address?: string }> }>;
    };
    for (const m of data.messages ?? []) {
      const to = (m.To ?? []).map((t) => t.Address).filter(Boolean) as string[];
      if (to.includes(email)) return m.ID;
    }
    if (Date.now() - start > timeoutMs) {
      throw new Error(`nenhum e-mail para ${email} no Mailpit em ${timeoutMs}ms`);
    }
    await new Promise((r) => setTimeout(r, 700));
  }
}

async function extractVerifyLink(api: APIRequestContext, id: string): Promise<string> {
  const res = await api.get(`${MAILPIT}/message/${id}`);
  const m = (await res.json()) as { Text?: string; HTML?: string };
  const text = `${m.Text ?? ""} ${m.HTML ?? ""}`;
  const match = text.match(/https?:\/\/[^\s"'<>)]*\/verify[^\s"'<>)]*/);
  if (!match) throw new Error("link /verify não encontrado no corpo do e-mail");
  return match[0].replace(/&/g, "&");
}

test.beforeEach(async ({ request }) => {
  await purgeMailpit(request);
});

test("o /admin oferece login por e-mail, sem campo de senha (passwordless)", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.locator("#admin-email")).toBeVisible();
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
});

test("informar o e-mail e enviar gera um magic link entregue (endereço @marcelinosandroni.com)", async ({
  page,
  request,
}) => {
  const email = "dev-login@marcelinosandroni.com";
  await page.goto("/admin");
  await page.locator("#admin-email").fill(email);
  await page.locator('form button[type="submit"]').click();

  await expect(page.getByRole("status")).toBeVisible({ timeout: 10_000 });

  const id = await waitMessageFor(request, email);
  const link = await extractVerifyLink(request, id);
  // eslint-disable-next-line no-console
  console.log("MAGIC_LINK_CAPTURADO:", link);

  // Primeiro acesso chega como type=signup (confirmação); retorno como
  // type=magiclink. Os dois são links de autenticação válidos do GoTrue.
  expect(link).toMatch(/type=(magiclink|signup)/);
  // Aceita http e https: o ambiente dev passou a servir HTTPS (ACME), e o
  // redir http->https é automático.
  expect(link).toMatch(/redirect_to=https?:\/\/dev\.marcelinosandroni\.com\/api\/auth\/callback/);
});

test("login completo: o magic link autentica e entrega o painel do owner", async ({
  page,
  request,
}) => {
  const email = "marcelino.sandroni@gmail.com";
  await page.goto("/admin");
  await page.locator("#admin-email").fill(email);
  await page.locator('form button[type="submit"]').click();
  await expect(page.getByRole("status")).toBeVisible({ timeout: 10_000 });

  const id = await waitMessageFor(request, email);
  const link = await extractVerifyLink(request, id);
  // eslint-disable-next-line no-console
  console.log("LOGOUT_LINK:", link);

  await page.goto(link);
  // O callback troca o code PKCE pela sessão e volta ao /admin autenticado,
  // onde o formulário de login deixa de existir.
  await page.waitForURL(/\/admin/, { timeout: 25_000 });
  await expect(page.locator("#admin-email")).toHaveCount(0, { timeout: 15_000 });

  const cookies = await page.context().cookies();
  const hasSession = cookies.some(
    (c) => c.name.startsWith("sb-") && c.name.includes("auth-token"),
  );
  expect(hasSession).toBeTruthy();
});