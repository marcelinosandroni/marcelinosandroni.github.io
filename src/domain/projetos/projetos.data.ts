/**
 * Projetos selecionados para a vitrine do portfólio.
 *
 * Fonte de dados estática e tipada — nada vem de CMS nem de banco. Cada
 * entrada tem nome, descrição curta, stack, domínio próprio (quando existe)
 * e link para o repositório. Links e descrições são verdadeiros: nada aqui
 * é inventado ou aspiracional.
 *
 * Regras de domínio por ambiente:
 * - `dominioProd` é o domínio de produção (sempre HTTPS).
 * - `dominioDev` é opcional: quando presente, é usado no ambiente de
 *   desenvolvimento (dev.marcelinosandroni.com). Quando ausente, cai de
 *   volta para `dominioProd`.
 * A ordem aqui é a ordem de renderização na página.
 */

import type { Locale } from "@/domain/i18n";

export interface Projeto {
  /** Identificador estável da entrada. Usado em chaves de React e testes. */
  readonly id: string;
  /** Nome do projeto, como aparece ao leitor. */
  readonly nome: string;
  /** Descrição curta, uma ou duas frases, no idioma da entrada. */
  readonly descricao: string;
  /** Tecnologias principais, na ordem em que devem ser lidas. */
  readonly stack: readonly string[];
  /** Domínio próprio de produção com HTTPS, quando o projeto tem um. Ausente caso contrário. */
  readonly dominioProd?: string;
  /** Domínio próprio de desenvolvimento, quando diferente do de produção.
   * Usado apenas no ambiente dev. Quando ausente, cai de volta para dominioProd. */
  readonly dominioDev?: string;
  /** Repositório no GitHub. Sempre presente. */
  readonly repositorio: string;
  /** Se verdadeiro, o projeto também aparece na home. */
  readonly destaque: boolean;
  /** Idioma desta entrada. Nem todo projeto precisa de tradução em ambos. */
  readonly locale: Locale;
}

/** Retorna o domínio próprio baseado no ambiente. */
export function dominioProjeto(projeto: Projeto, isDev: boolean): string | undefined {
  if (isDev && projeto.dominioDev) {
    return projeto.dominioDev;
  }
  return projeto.dominioProd;
}

/** Todos os projetos, em ambos os idiomas quando houver tradução. */
export const PROJETOS: readonly Projeto[] = [
  // pt-BR
  {
    id: "consigport",
    locale: "pt-BR",
    nome: "ConsigPort",
    descricao:
      "Plataforma fullstack para portabilidade de convênios de desconto em folha, com orquestração assíncrona, integridade criptográfica HMAC-SHA256, idempotência estrita e trilha de auditoria append-only imutável.",
    stack: ["Java 21", "Spring Boot 3.5", "React 19", "PostgreSQL 16", "OpenAPI 3.1", "Docker Compose"],
    dominioProd: "https://consigport.marcelinosandroni.com",
    dominioDev: "https://consigport.dev.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/consigport-platform",
    destaque: true,
  },
  {
    id: "bench-hub",
    locale: "pt-BR",
    nome: "Bench Hub",
    descricao:
      "Painel público de ranking medido dos modelos de chat do provider NVIDIA NIM: quem responde, com que latência e com que velocidade de tokens — com o método e o histórico das rodadas. Dado só de request real.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Vercel"],
    dominioProd: "https://benchhub.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/bench-hub",
    destaque: true,
  },
  {
    id: "mimoney",
    locale: "pt-BR",
    nome: "MiMoney",
    descricao:
      "Controle financeiro pessoal em um só ledger: contas e carteiras, lançamentos com estornos pareados, transferências internas neutras, realizado por período, previsão de caixa e cálculo de salário líquido — tudo exposto também como servidor MCP (HTTP e stdio) sobre a mesma camada de domínio.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Tailwind 4", "Vercel"],
    dominioProd: "https://mimoney.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/mimoney",
    destaque: false,
  },
  {
    id: "sdd-ai-stack",
    locale: "pt-BR",
    nome: "SDD AI Stack",
    descricao:
      "Kit de desenvolvimento para projetos com Spec-Driven Development (SDD) + design system Matrix. Regras para agentes, templates Next.js 16 e Vite, componentes próprios com tokens.",
    stack: ["Next.js 16", "TypeScript", "Tailwind 4", "Node.js", "npm"],
    dominioProd: "https://sdd.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/sdd-ai-stack",
    destaque: false,
  },
  {
    id: "portfolio",
    locale: "pt-BR",
    nome: "Portfolio",
    descricao:
      "Este portfólio: site bilíngue (pt-BR/en-US) em Next.js 16 com Clean Architecture, i18n first-class, 1.300+ testes, analytics com privacidade por schema e copilot de currículo BM25.",
    stack: ["Next.js 16", "TypeScript", "Tailwind 4", "Clean Architecture", "Supabase", "Vercel"],
    dominioProd: undefined,
    repositorio: "https://github.com/marcelinosandroni/marcelinosandroni.github.io",
    destaque: false,
  },
  {
    id: "prato-feito",
    locale: "pt-BR",
    nome: "Prato Feito",
    descricao:
      "Prato de comida feita na hora, com opções variadas e preço justo. Pedido rápido e entrega direta.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Vercel"],
    dominioProd: "https://pratocheio.marcelinosandroni.com",
    dominioDev: "https://prato-feito.dev.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/prato-cheio",
    destaque: false,
  },
  {
    id: "memoria-mac",
    locale: "pt-BR",
    nome: "Memória Mac",
    descricao:
      "Dashboard de memória do macOS com insights gerados por IA: uso por app com ícones reais, swap e pressão de memória, e o que fechar para liberar RAM — no design system Matrix.",
    stack: ["Python", "HTML", "CSS", "Vercel", "OpenCode Go"],
    dominioProd: "https://memoria-mac.vercel.app",
    repositorio: "https://github.com/marcelinosandroni/memoria-mac",
    destaque: false,
  },
  // en-US
  {
    id: "consigport",
    locale: "en-US",
    nome: "ConsigPort",
    descricao:
      "Full-stack platform for payroll loan agreement portability, with asynchronous orchestration, HMAC-SHA256 cryptographic integrity, strict idempotency, and an immutable append-only audit trail.",
    stack: ["Java 21", "Spring Boot 3.5", "React 19", "PostgreSQL 16", "OpenAPI 3.1", "Docker Compose"],
    dominioProd: "https://consigport.marcelinosandroni.com",
    dominioDev: "https://consigport.dev.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/consigport-platform",
    destaque: true,
  },
  {
    id: "bench-hub",
    locale: "en-US",
    nome: "Bench Hub",
    descricao:
      "Public benchmark panel of NVIDIA NIM chat model providers: who responds, with what latency and token speed — with the method and round history. Real-request data only.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Vercel"],
    dominioProd: "https://benchhub.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/bench-hub",
    destaque: true,
  },
  {
    id: "mimoney",
    locale: "en-US",
    nome: "MiMoney",
    descricao:
      "Personal finance control in a single ledger: accounts and wallets, transactions with paired refunds, neutral internal transfers, realized totals by period, cash forecast and net payroll calculation — all exposed as an MCP server (HTTP and stdio) over the same domain layer.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Tailwind 4", "Vercel"],
    dominioProd: "https://mimoney.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/mimoney",
    destaque: false,
  },
  {
    id: "sdd-ai-stack",
    locale: "en-US",
    nome: "SDD AI Stack",
    descricao:
      "Development kit for Spec-Driven Development (SDD) projects + Matrix design system. Agent rules, Next.js 16 and Vite templates, components with tokens.",
    stack: ["Next.js 16", "TypeScript", "Tailwind 4", "Node.js", "npm"],
    dominioProd: "https://sdd.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/sdd-ai-stack",
    destaque: false,
  },
  {
    id: "portfolio",
    locale: "en-US",
    nome: "Portfolio",
    descricao:
      "This portfolio: bilingual (pt-BR/en-US) Next.js 16 site with Clean Architecture, first-class i18n, 1.300+ tests, schema-privacy analytics and BM25 resume copilot.",
    stack: ["Next.js 16", "TypeScript", "Tailwind 4", "Clean Architecture", "Supabase", "Vercel"],
    dominioProd: undefined,
    repositorio: "https://github.com/marcelinosandroni/marcelinosandroni.github.io",
    destaque: false,
  },
  {
    id: "prato-feito",
    locale: "en-US",
    nome: "Prato Feito",
    descricao:
      "Fresh meal made on the spot, with varied options and fair price. Fast order and direct delivery.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Vercel"],
    dominioProd: "https://pratocheio.marcelinosandroni.com",
    dominioDev: "https://prato-feito.dev.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/prato-cheio",
    destaque: false,
  },
  {
    id: "cheatsheet",
    locale: "pt-BR",
    nome: "Cheatsheet",
    descricao:
      "Guia rápido de termos, conceitos e arquiteturas de engenharia de software. Leitura direta, referência pronta para SREs, desenvolvedores backend e AI Engineers.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Vercel"],
    dominioProd: "https://cheatsheet.marcelinosandroni.com",
    dominioDev: "https://cheatsheet.dev.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/cheatsheet",
    destaque: false,
  },
  {
    id: "cheatsheet",
    locale: "en-US",
    nome: "Cheatsheet",
    descricao:
      "Quick reference of software engineering terms, concepts and architectures. Direct reading, ready reference for SREs, backend developers and AI Engineers.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Vercel"],
    dominioProd: "https://cheatsheet.marcelinosandroni.com",
    dominioDev: "https://cheatsheet.dev.marcelinosandroni.com",
    repositorio: "https://github.com/marcelinosandroni/cheatsheet",
    destaque: false,
  },
  {
    id: "memoria-mac",
    locale: "en-US",
    nome: "Mac Memory",
    descricao:
      "macOS memory dashboard with AI-generated insights: per-app usage with real icons, swap and memory pressure, and what to close to free RAM — in the Matrix design system.",
    stack: ["Python", "HTML", "CSS", "Vercel", "OpenCode Go"],
    dominioProd: "https://memoria-mac.vercel.app",
    repositorio: "https://github.com/marcelinosandroni/memoria-mac",
    destaque: false,
  },
];

/** Projetos com domínio próprio, na ordem de renderização. */
export const PROJETOS_COM_DOMINIO = PROJETOS.filter(
  (projeto) => projeto.dominioProd !== undefined,
);

/** Projetos marcados para aparecer também na home. */
export const PROJETOS_DESTAQUE = PROJETOS.filter((projeto) => projeto.destaque);

/** Busca um projeto pelo id, ou lança se não existir. */
export function buscarProjeto(id: string): Projeto {
  const projeto = PROJETOS.find((p) => p.id === id);
  if (!projeto) {
    throw new Error(`Projeto não encontrado: ${id}`);
  }
  return projeto;
}

/** Busca projetos pelo idioma. Retorna cópia para evitar mutação acidental. */
export function projetosPorLocale(locale: Locale): readonly Projeto[] {
  return PROJETOS.filter((projeto) => projeto.locale === locale);
}
