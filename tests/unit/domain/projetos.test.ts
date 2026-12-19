import { describe, expect, it } from "vitest";

import {
  PROJETOS,
  PROJETOS_COM_DOMINIO,
  PROJETOS_DESTAQUE,
  buscarProjeto,
  projetosPorLocale,
} from "@/domain/projetos";

describe("projetos.data", () => {
  it("exporta dezesseis projetos bilíngues com dados verdadeiros", () => {
    expect(PROJETOS).toHaveLength(16);
    const idsUnicos = new Set(PROJETOS.map((p) => p.id));
    expect(idsUnicos.size).toBe(8);
    expect([...idsUnicos].sort()).toEqual([
      "bench-hub",
      "cheatsheet",
      "consigport",
      "memoria-mac",
      "mimoney",
      "portfolio",
      "prato-feito",
      "sdd-ai-stack",
    ]);
  });

  it("todos os projetos têm id, nome, descrição, stack, repositório e locale", () => {
    for (const projeto of PROJETOS) {
      expect(projeto.id).toBeTruthy();
      expect(projeto.nome).toBeTruthy();
      expect(projeto.descricao).toBeTruthy();
      expect(projeto.stack.length).toBeGreaterThan(0);
      expect(projeto.repositorio).toMatch(/^https:\/\/github\.com\/marcelinosandroni\//);
      expect(["pt-BR", "en-US"]).toContain(projeto.locale);
    }
  });

  it("projetos com domínio próprio usam HTTPS", () => {
    for (const projeto of PROJETOS_COM_DOMINIO) {
      expect(projeto.dominioProd).toMatch(/^https:\/\//);
    }
  });

  it("PROJETOS_COM_DOMINIO contém apenas projetos com domínio", () => {
    const comDominio = PROJETOS.filter((p) => p.dominioProd);
    expect(PROJETOS_COM_DOMINIO.map((p) => p.id)).toEqual(
      comDominio.map((p) => p.id),
    );
  });

  it("PROJETOS_DESTAQUE contém apenas projetos com destaque", () => {
    const emDestaque = PROJETOS.filter((p) => p.destaque);
    expect(PROJETOS_DESTAQUE.map((p) => p.id)).toEqual(
      emDestaque.map((p) => p.id),
    );
  });

  it("buscarProjeto lança quando o id não existe", () => {
    expect(() => buscarProjeto("nao-existe")).toThrow(/não encontrado/i);
  });

  it("buscarProjeto retorna o projeto correto por id", () => {
    const projeto = buscarProjeto("consigport");
    expect(projeto.nome).toBe("ConsigPort");
    expect(projeto.dominioProd).toBe("https://consigport.marcelinosandroni.com");
  });

  it("projetosPorLocale filtra pelo idioma", () => {
    const pt = projetosPorLocale("pt-BR");
    const en = projetosPorLocale("en-US");
    expect(pt.length).toBeGreaterThan(0);
    expect(en.length).toBeGreaterThan(0);
    expect(pt.every((p) => p.locale === "pt-BR")).toBe(true);
    expect(en.every((p) => p.locale === "en-US")).toBe(true);
  });
});
