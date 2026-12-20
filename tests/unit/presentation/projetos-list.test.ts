/**
 * Markup da vitrine de projetos (`.test.ts` para entrar no `test:unit`).
 *
 * O componente é um Server Component síncrono — dá para renderizar direto com
 * `renderToStaticMarkup`, sem DOM, e conferir o HTML que o leitor recebe.
 */

import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import { ProjetosList } from "@/components/projetos/ProjetosList";
import { PROJETOS } from "@/domain/projetos";
import { enUS } from "@/i18n/dictionaries/en-US";
import { ptBR } from "@/i18n/dictionaries/pt-BR";

function render(locale: "pt-BR" | "en-US", isDev = false): string {
  const t = locale === "pt-BR" ? ptBR : enUS;
  return renderToStaticMarkup(
    ProjetosList({ locale, isDev, t }) as React.ReactElement,
  );
}

describe("ProjetosList — markup", () => {
  it("renderiza os dois blocos com os títulos traduzidos", () => {
    const pt = render("pt-BR");
    expect(pt).toContain("Destaque");
    expect(pt).toContain("Outros projetos");

    const en = render("en-US");
    expect(en).toContain("Featured");
    expect(en).toContain("Other projects");
    expect(en).not.toContain("Outros projetos");
  });

  it("renderiza exatamente os seis projetos no ar", () => {
    const nomes = ["ConsigPort", "Bench Hub", "MiMoney", "SDD AI Stack", "Portfolio", "MemoryView"];
    for (const locale of ["pt-BR", "en-US"] as const) {
      const html = render(locale);
      for (const nome of nomes) {
        expect(html.split(nome).length - 1).toBeGreaterThanOrEqual(1);
      }
      expect(html).not.toContain("Prato Feito");
      expect(html).not.toContain("Cheatsheet");
      expect(html).not.toContain("prato");
      expect(html).not.toContain("pratocheio");
    }
  });

  it("usa a descrição e a stack reais de cada projeto", () => {
    const html = render("pt-BR");
    for (const projeto of PROJETOS.filter((p) => p.locale === "pt-BR")) {
      expect(html).toContain(projeto.descricao.replace(/'/g, "&#x27;"));
      for (const tecnologia of projeto.stack) {
        expect(html).toContain(tecnologia);
      }
    }
  });

  it("mostra badge só para projetos com domínio próprio e nunca Acessar sem domínio", () => {
    const html = render("pt-BR");
    const badges = html.split("Domínio próprio").length - 1;
    // 6 projetos no ar, Portfolio não tem domínio próprio.
    expect(badges).toBe(5);

    const portfolio = PROJETOS.find((p) => p.id === "portfolio" && p.locale === "pt-BR");
    expect(portfolio?.dominioProd).toBeUndefined();

    // Cada link "Acessar" aponta para um domínio real; Portfolio só tem GitHub.
    const anchors = [...html.matchAll(/<a\s[^>]*>/g)].map((m) => m[0]);
    const acessarHrefs = anchors
      .filter((tag) => tag.includes("no próprio domínio"))
      .map((tag) => /href="([^"]+)"/.exec(tag)?.[1] ?? "");
    expect(acessarHrefs).toHaveLength(5);
    expect(acessarHrefs).toContain("https://consigport.marcelinosandroni.com");
    expect(acessarHrefs).toContain("https://memoryview.marcelinosandroni.com");
    expect(acessarHrefs.every((href) => href.startsWith("https://"))).toBe(true);
  });

  it("em dev, os links de domínio usam dominioDev quando existe", () => {
    const html = render("pt-BR", true);
    expect(html).toContain("https://consigport.dev.marcelinosandroni.com");
    expect(html).not.toContain("https://consigport.marcelinosandroni.com");
  });

  it("mantém a linha de topo com altura fixa em todos os cartões", () => {
    const html = render("pt-BR");
    const topRows = html.split('class="mb-space-sm flex h-7 items-center"').length - 1;
    expect(topRows).toBe(6);
  });

  it("ordena os CTAs: Acessar antes de GitHub em todos os cartões com domínio", () => {
    const html = render("pt-BR");
    for (const nome of ["ConsigPort", "Bench Hub", "MiMoney", "SDD AI Stack", "MemoryView"]) {
      const acessar = html.indexOf(`Acessar ${nome} no próprio domínio`);
      const github = html.indexOf(`Repositório GitHub do ${nome}`);
      expect(acessar).toBeGreaterThan(-1);
      expect(github).toBeGreaterThan(acessar);
    }
  });

  it("aplica foco de teclado lime em todos os links dos cartões", () => {
    const html = render("pt-BR");
    const links = html.split("<a ").length - 1;
    const focusRings = html.split("focus-visible:outline-primary-container").length - 1;
    expect(links).toBe(11); // 5 Acessar + 6 GitHub
    expect(focusRings).toBe(links);
  });

  it("não renderiza filtros, busca nem contadores inventados", () => {
    for (const html of [render("pt-BR"), render("en-US")]) {
      expect(html).not.toContain("<input");
      expect(html).not.toContain("<select");
      expect(html).not.toContain("search");
      expect(html).not.toContain("Filtro");
      expect(html).not.toContain("Filter");
    }
  });
});
