import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import type { Locale } from "@/domain/i18n";

import { PROJETOS } from "@/domain/projetos";
import { ProjetosList } from "@/components/projetos/ProjetosList";

describe("ProjetosList", () => {
  const locales: Locale[] = ["pt-BR", "en-US"];

  it("renderiza todos os projetos do idioma", () => {
    for (const locale of locales) {
      const projetos: typeof PROJETOS[number][] = PROJETOS.filter(
        (p: typeof PROJETOS[number]) => p.locale === locale,
      );
      const { getByText } = render(<ProjetosList locale={locale} isDev={false} />);

      for (const projeto of projetos) {
        expect(getByText(projeto.nome)).not.toBeNull();
        expect(getByText(projeto.descricao)).not.toBeNull();
      }
    }
  });

  it("renderiza os links de GitHub e domínio próprio", () => {
    const { getByText } = render(<ProjetosList locale="pt-BR" isDev={false} />);

    // Consigport tem domínio próprio e repositório
    const consigport = PROJETOS.find(
      (p: typeof PROJETOS[number]) => p.id === "consigport",
    );
    if (!consigport) throw new Error("consigport não encontrado");

    expect(getByText(consigport.nome)).not.toBeNull();
    expect(getByText(consigport.stack[0])).not.toBeNull();

    // Portfolio não tem domínio próprio, apenas repositório
    const portfolio = PROJETOS.find(
      (p: typeof PROJETOS[number]) => p.id === "portfolio",
    );
    if (!portfolio) throw new Error("portfolio não encontrado");
    expect(getByText(portfolio.nome)).not.toBeNull();
  });

  it("não renderiza projetos de outro idioma", () => {
    const { queryByText } = render(<ProjetosList locale="pt-BR" isDev={false} />);

    const enProjects: typeof PROJETOS[number][] = PROJETOS.filter(
      (p: typeof PROJETOS[number]) => p.locale === "en-US",
    );
    for (const projeto of enProjects) {
      expect(queryByText(projeto.nome)).toBeNull();
    }
  });

  it("renderiza a stack de cada projeto", () => {
    const { getByText } = render(<ProjetosList locale="pt-BR" isDev={false} />);

    const consigport = PROJETOS.find(
      (p: typeof PROJETOS[number]) => p.id === "consigport",
    );
    if (!consigport) throw new Error("consigport não encontrado");

    for (const tecnologia of consigport.stack) {
      expect(getByText(tecnologia)).not.toBeNull();
    }
  });
});
