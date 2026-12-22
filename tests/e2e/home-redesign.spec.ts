import { expect, test } from "@playwright/test";

/**
 * The Stitch redesign contract ("Marcelino Sandroni Dias — Portfólio Redesign",
 * screen 469b87e32f094344a1e9bc80fc9771b0), asserted against the rendered page.
 *
 * One test per band of the reference, in the order the reference stacks them:
 * hero (with the production portrait loop in place of the mock photo) → KPIs →
 * executive core → six-front arsenal → applied AI paradigm → full-spectrum
 * pillars → BNP Paribas case study → leadership → whitepapers → contact.
 *
 * If a band is dropped, reordered, or its CTA loses its target, this file fails.
 */

const SKIP_INTRO = () => {
  try {
    window.localStorage.setItem(
      "msd:intro-seen:v1",
      JSON.stringify({ seenAt: Date.now(), lastActiveAt: Date.now() }),
    );
  } catch {
    /* private mode */
  }
};

const BAND_ORDER = [
  "top",
  "kpis",
  "arquitetura",
  "arsenal",
  "ia-producao",
  "full-spectrum",
  "estudo-de-caso",
  "leadership",
  "blog",
  "contact",
];

test.describe("Home redesign — Stitch reference", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(SKIP_INTRO);
  });

  test("stacks every band of the reference in order, once each", async ({ page }) => {
    await page.goto("/pt-br");

    const tops = await page.evaluate((ids) => {
      return ids.map((id) => {
        const element = document.getElementById(id);
        return element === null ? null : element.getBoundingClientRect().top + window.scrollY;
      });
    }, BAND_ORDER);

    for (const [index, id] of BAND_ORDER.entries()) {
      await expect(page.locator(`#${id}`), id).toHaveCount(1);
      expect(tops[index], `${id} present`).not.toBeNull();

      if (index > 0) {
        expect(tops[index]!, `${id} comes after ${BAND_ORDER[index - 1]}`).toBeGreaterThan(
          tops[index - 1]!,
        );
      }
    }
  });

  test("hero: headline, the two actions, the channel row and no proof band", async ({ page }) => {
    await page.goto("/pt-br");

    const hero = page.locator("#top");

    await expect(hero.locator("h1")).toContainText("Engenharia de Sistemas e");
    await expect(hero.locator("h1")).toContainText("Inteligência Artificial");
    await expect(hero.locator("h1")).toContainText("Retorno em Balanço");
    await expect(hero).toContainText("SYSTEMS ARCHITECT & FULL-SPECTRUM AGENT");

    // The two CTAs of the reference: WhatsApp (primary) and "Sobre" jumping to the matrix.
    const secondary = hero.getByRole("link", { name: /Sobre/ });
    await expect(secondary).toHaveAttribute("href", "#kpis");
    await expect(secondary.locator("kbd").nth(0)).toHaveText("J");
    await expect(secondary.locator('kbd').nth(1)).toHaveText("↓");

    const primary = hero.locator("a.button-primary").first();
    await expect(primary).toBeVisible();
    await expect(primary).toHaveAttribute("href", /wa\.me/);
    await expect(primary).toContainText("WhatsApp");
    await expect(primary.locator("kbd")).toHaveText("W");

    // Channel row: GitHub, LinkedIn, E-mail — then the availability line.
    const row = hero.locator("div.border-t").last();
    await expect(row.getByRole("link", { name: /github/i })).toBeVisible();
    await expect(row.getByRole("link", { name: /linkedin/i })).toBeVisible();
    await expect(row.getByRole("link", { name: /e-mail/i })).toBeVisible();
    await expect(row).toContainText("Modalidades: CLT / PJ · Remoto");

    // The reference hero has no proof band; the claims live in the KPI matrix.
    await expect(hero.locator("ul li")).toHaveCount(0);
  });

  /**
   * The mock photo in the Stitch screen is a placeholder. What ships in its
   * place is the production portrait loop — the same muted, inline, looping
   * `<video>` production serves — over the still that acts as its fallback.
   */
  test("hero: plays the production portrait loop instead of a static photo", async ({ page }) => {
    const videoRequests: string[] = [];
    page.on("response", (response) => {
      const url = response.url();
      if (url.includes("portrait-loop") || url.includes("portrait-poster")) {
        videoRequests.push(`${response.status()} ${url}`);
      }
    });

    await page.goto("/pt-br");

    const anchor = page.locator('[data-portrait-anchor="hero"]');

    // The still (LCP + fallback) is server-rendered and decoded.
    const still = anchor.locator("img").first();
    await expect(still).toBeVisible();
    await expect(still).toHaveAttribute("src", /portrait/);

    // The animation from production mounts after hydration.
    const video = anchor.locator("video");
    await expect(video).toHaveCount(1, { timeout: 10_000 });
    await expect(video).toHaveAttribute("loop", "");
    await expect(video).toHaveAttribute("autoplay", "");
    // `muted` is a DOM property React sets directly; the attribute may be absent.
    expect(await video.evaluate((element) => (element as HTMLVideoElement).muted)).toBe(true);

    const src = await video.evaluate(
      (element) => (element as HTMLVideoElement).currentSrc || element.getAttribute("src") || "",
    );
    const sources = await video.locator("source").evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("src") ?? ""),
    );
    const playlist = [src, ...sources].join(" ");

    expect(playlist, "portrait loop asset").toContain("portrait-loop");
    expect(playlist).toMatch(/\.(mp4|webm)/);

    await expect
      .poll(async () => videoRequests.length, { timeout: 10_000 })
      .toBeGreaterThan(0);

    for (const entry of videoRequests) {
      expect(entry, entry).toMatch(/^2\d\d /);
    }
  });

  test("kpis: four auditable result cards with their indexes", async ({ page }) => {
    await page.goto("/pt-br");

    const band = page.locator("#kpis");

    await expect(band.locator("article.home-card")).toHaveCount(4);
    await expect(band).toContainText("R$ 24M");
    await expect(band).toContainText("100M+");
    await expect(band).toContainText("-95%");
    await expect(band).toContainText("+10x");
    await expect(band).toContainText("01 / AUDIT");
    await expect(band).toContainText("Impacto real nos negócios");
  });

  test("executive core: thesis, convergence card, quote and the five-stage blueprint", async ({
    page,
  }) => {
    await page.goto("/pt-br");

    const band = page.locator("#arquitetura");

    await expect(band.locator("h2")).toHaveText(
      "O rigor contábil como motor de arquitetura distribuída resiliente",
    );
    await expect(band).toContainText("A Convergência Capital ↔ Código");
    await expect(band).toContainText("CONVERGÊNCIA");
    await expect(band).toContainText("DÍVIDA TÉCNICA");
    await expect(band).toContainText("LATÊNCIA p99");

    await expect(band.locator("blockquote")).toContainText(
      "não tem uma arquitetura; tem uma aposta de alto risco",
    );

    // Blueprint: five hops, from broker to the C-level cockpit.
    const stages = band.locator("ol li");
    await expect(stages).toHaveCount(5);
    await expect(stages.nth(0)).toContainText("Kafka Broker");
    await expect(stages.nth(1)).toContainText("Go Workers");
    await expect(stages.nth(2)).toContainText("pgvector / RAG");
    await expect(stages.nth(3)).toContainText("ClickHouse");
    await expect(stages.nth(4)).toContainText("Cockpit C-Level");
    await expect(band).toContainText("100M+ MSGS/DIA");
  });

  test("arsenal: six strategic fronts, every chip traceable", async ({ page }) => {
    await page.goto("/pt-br");

    const band = page.locator("#arsenal");

    await expect(band.locator("h2")).toHaveText(
      "Seis frentes estratégicas, uma decisão por problema",
    );

    const clusters = band.locator("article");
    await expect(clusters).toHaveCount(6);

    for (const [index, title] of [
      "Frontend & UI",
      "Backend Core & Execução",
      "Arquitetura, APIs & Mensageria",
      "Dados & Bancos de Alta Volumetria",
      "DevOps, Cloud & SRE",
      "Inteligência Artificial & GenAI",
    ].entries()) {
      await expect(clusters.nth(index).locator("h3"), title).toHaveText(title);
      // Chips are non-interactive spans, never fake buttons.
      expect(await clusters.nth(index).locator("span").count(), title).toBeGreaterThan(4);
    }
  });

  test("arsenal: maturity filter dims the chips outside the selected level", async ({ page }) => {
    await page.goto("/pt-br");

    const band = page.locator("#arsenal");
    const senior = band.locator('[data-maturity-level="senior"]');

    await expect(senior).toHaveAttribute("aria-pressed", "false");
    await senior.click();
    await expect(senior).toHaveAttribute("aria-pressed", "true");

    // Kafka is classified as senior+; Storybook is mid-level only.
    await expect(band.getByText("Apache Kafka", { exact: true })).not.toHaveClass(/opacity-25/);
    await expect(band.getByText("Storybook", { exact: true })).toHaveClass(/opacity-25/);

    await band.locator('[data-maturity-level="all"]').click();
    await expect(band.getByText("Storybook", { exact: true })).not.toHaveClass(/opacity-25/);
  });

  test("applied AI paradigm: two contracts, the schema panel and its audit strip", async ({
    page,
  }) => {
    await page.goto("/pt-br");

    const band = page.locator("#ia-producao");

    await expect(band.locator("h2")).toHaveText(
      "Engenharia de IA em Produção: Contratos Rígidos, Telemetria & Swarms Autônomos",
    );

    const cards = band.locator("article");
    await expect(cards).toHaveCount(2);
    await expect(cards.nth(0)).toContainText("IA Generativa Sem Auditoria é Passivo Financeiro");
    await expect(cards.nth(1)).toContainText("Multi-Agent Swarms & Autonomous RAG");
    await expect(cards.nth(0)).toContainText("SCHEMA DETERMINÍSTICO");
    await expect(cards.nth(1)).toContainText("LANGCHAIN / LANGGRAPH");

    // The code panel: the contract itself, not a screenshot of one.
    const panel = band.locator("pre");
    await expect(panel).toContainText("class FinancialAuditResponse(BaseModel):");
    await expect(panel).toContainText("verdict: Literal[\"APPROVED\", \"FLAGGED\", \"REJECTED\"]");
    await expect(band).toContainText("agent_contract.py");
    await expect(band).toContainText("AUDIT STATUS");
    await expect(band).toContainText("PASS");
  });

  test("full-spectrum: six pillars and the resume hand-off", async ({ page }) => {
    await page.goto("/pt-br");

    const band = page.locator("#full-spectrum");

    await expect(band.locator("h2")).toHaveText(
      "Domínio de Ponta a Ponta: Do Capital ao Código",
    );

    const pillars = band.locator("article.home-card");
    await expect(pillars).toHaveCount(6);
    await expect(pillars.nth(0)).toContainText("Negócio, Finanças & ROI");
    await expect(pillars.nth(1)).toContainText("Sistemas Distribuídos & Alta Volumetria");
    await expect(pillars.nth(2)).toContainText("Engenharia de IA & Agentes Autônomos");
    await expect(pillars.nth(3)).toContainText("Engenharia Full-Stack & Experiência");
    await expect(pillars.nth(4)).toContainText("Cloud, DevOps & SRE de Resiliência");
    await expect(pillars.nth(5)).toContainText("Liderança, Produto & Processos");

    // Every pillar carries exactly its two-fact strip.
    for (let index = 0; index < 6; index += 1) {
      await expect(pillars.nth(index).locator("dt"), `pillar ${index}`).toHaveCount(2);
    }

    await expect(band).toContainText("Procura o histórico empresa a empresa com todas as passagens?");

    const hire = band.getByRole("link", { name: /CONTRATAR PARA O TIME/ });
    await expect(hire).toHaveAttribute("href", "#contact");

    const resume = band.getByRole("link", { name: /SOLICITAR CV COMPLETO/ });
    await expect(resume).toHaveAttribute("href", "/pt-br/resume");
  });

  test("case study: BNP Paribas results, story and architecture panel", async ({ page }) => {
    await page.goto("/pt-br");

    const band = page.locator("#estudo-de-caso");

    await expect(band.locator("h2")).toHaveText("Estudo de Caso Real: BNP Paribas");

    const stats = band.locator("article.home-card");
    await expect(stats).toHaveCount(3);
    await expect(stats.nth(0)).toContainText("D+1 → Tempo Real");
    await expect(stats.nth(1)).toContainText("+45%");
    await expect(stats.nth(2)).toContainText("95%+ cobertura");

    await expect(band).toContainText("O DESAFIO BANCÁRIO / DOMÍNIO:");
    await expect(band).toContainText("SISTEMAS DISTRIBUÍDOS & EVENTOS:");
    await expect(band).toContainText("IA, TESTES & PRODUTIVIDADE:");

    await expect(band).toContainText("STATUS: PRODUÇÃO CRÍTICA");
    await expect(band).toContainText("Legacy Monolith");
    await expect(band).toContainText("Event-Driven + Go/Java");
    await expect(band).toContainText("UPTIME");
    await expect(band).toContainText("95% → 100%");
    await expect(band).toContainText("Arquitetura Hexagonal");
  });

  test("closes with leadership, whitepapers and the contact gateway", async ({ page }) => {
    await page.goto("/pt-br");

    await expect(page.locator("#leadership article")).toHaveCount(4);
    await expect(page.locator("#blog article.home-card")).toHaveCount(4);

    /*
      The email channel and the structured brief are the contact band's
      unconditional contract. The WhatsApp channel is behind
      NEXT_PUBLIC_FEATURE_WHATSAPP, which is inlined at build time — asserting it
      here would test the build's env, not the page.
    */
    const contact = page.locator("#contact");
    await expect(contact).toContainText("marcelino@marcelinosandroni.com");
    await expect(contact.locator("[data-brief-launcher]")).toHaveAttribute("href", /^mailto:/);
  });

  test("contact: the structured brief opens as a drawer and composes the draft", async ({ page }) => {
    await page.goto("/pt-br");

    const launcher = page.locator("[data-brief-launcher]");

    // With JS off the affordance is still a real, pre-addressed mailto draft.
    await expect(launcher).toHaveAttribute("href", /^mailto:.*subject=/);

    await launcher.click();

    const drawer = page.locator("[data-briefing-drawer]");
    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText("Iniciar Diálogo Estratégico");
    await expect(drawer).toContainText("Enviar Briefing por E-mail");

    await drawer.locator('input[name="brief-name"]').fill("Ana Souza — Acme Capital");
    await expect(drawer.locator("pre")).toContainText("Ana Souza — Acme Capital");

    await page.keyboard.press("Escape");
    await expect(drawer).toHaveCount(0);
  });

  test("en-US carries the same redesign, translated", async ({ page }) => {
    await page.goto("/en-us");

    await expect(page.locator("#top h1")).toContainText("Systems Engineering and");
    await expect(page.locator("#arquitetura h2")).toHaveText(
      "Accounting rigor as the engine of resilient distributed architecture",
    );
    await expect(page.locator("#arsenal article")).toHaveCount(6);
    await expect(page.locator("#ia-producao h2")).toHaveText(
      "Production AI Engineering: Hard Contracts, Telemetry & Autonomous Swarms",
    );
    await expect(page.locator("#full-spectrum h2")).toHaveText(
      "End-to-End Mastery: From Capital to Code",
    );
    await expect(page.locator("#estudo-de-caso h2")).toHaveText("Real Case Study: BNP Paribas");
    await expect(page.locator("#full-spectrum")).toContainText("REQUEST FULL RESUME (PDF)");
  });

  test("never scrolls sideways on desktop or mobile", async ({ page }) => {
    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto("/pt-br");

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );

      expect(overflow, `${viewport.width}px horizontal overflow`).toBeLessThanOrEqual(1);
    }
  });

  test("hero: the headline keeps the full sentence and rotates its closing phrase", async ({ page }) => {
    await page.goto("/pt-br");

    const h1 = page.locator("#top h1");

    /* The sentence a screen reader, a crawler and the reduced-motion reader get. */
    await expect(h1.locator(".sr-only")).toContainText(
      "Engenharia de Sistemas e Inteligência Artificial com Retorno em Balanço.",
    );
    await expect(h1.locator(".home-caret")).toHaveCount(1);

    /* The visible phrase is the server-rendered first one, then it moves on. */
    const rotating = h1.locator('[aria-hidden="true"]').nth(1);
    await expect(rotating).toHaveText("com Retorno em Balanço.");
    await expect
      .poll(async () => rotating.innerText(), { timeout: 15_000, intervals: [250] })
      .not.toBe("com Retorno em Balanço.");
  });

  test("header: keycap shortcuts are advertised and the primary action is the hero's", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/pt-br");

    const header = page.locator("#site-header");

    await expect(header.locator("nav a")).toHaveCount(4);
    await expect(header.locator("nav kbd")).toHaveCount(4);
    await expect(header.locator('a[data-shortcut="a"]')).toContainText("Agente");
    await expect(header.locator('a[data-shortcut="c"]')).toContainText("Currículo");
    await expect(header.locator('a[data-shortcut="b"]')).toContainText("Blog");
    await expect(header.locator('a[data-shortcut="p"]')).toContainText("Projetos");
    await expect(header.locator('a[data-shortcut="a"]')).toHaveAttribute("aria-current", "page");

    const cta = header.locator('a[data-shortcut="f"]');
    await expect(cta).toHaveAttribute("href", /wa\.me/);
    await expect(cta).toContainText("Falar com o Agente");
    await expect(cta.locator("kbd")).toHaveText("F");
  });

  test("header: a shortcut key follows its link", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/pt-br");

    await page.keyboard.press("b");

    await expect(page).toHaveURL(/\/pt-br\/blog$/);
  });

  test("header nav carries only the four site destinations, never section anchors", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/pt-br");

    const links = page.locator("#site-header nav a");
    await expect(links).toHaveCount(4);

    const hrefs = await links.evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("href") ?? ""),
    );
    expect(hrefs).toEqual(["/pt-br", "/pt-br/resume", "/pt-br/blog", "/pt-br/projects"]);
  });
});
