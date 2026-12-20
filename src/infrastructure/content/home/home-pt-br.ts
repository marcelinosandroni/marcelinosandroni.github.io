import type { HomeContent } from "@/domain/portfolio";
import { toWhatsAppHref } from "@/domain/portfolio";
import { SITE_OWNER } from "@/domain/site/site-info";

/** Prefixed message, so the conversation starts with context instead of "oi". */
const WHATSAPP_MESSAGE =
  "Olá Marcelino,\n\nEmpresa: {company}\nPreciso de ajuda com: {scope}\n";

/**
 * Home page content — pt-BR.
 *
 * Every visitor-facing string on the home route lives here. The resume remains
 * the document of record: this file frames the *same* career as an executive
 * landing page without altering a single resume fact (DESIGN.md §12).
 *
 * Copy rules enforced by the test suite, not by good intentions:
 *  - no fiction naming: no codenames, no film or pop-culture references, and no
 *    invented project names. Systems are named for what they do;
 *  - every figure is measurable — R$, %, or volumetry — and traceable to the
 *    resume, so nothing here is a vanity metric or a rounding of a rounding;
 *  - the career arithmetic is stated explicitly rather than left for the reader
 *    to infer from two date ranges.
 */
export const homeContentPtBR: HomeContent = {
  locale: "pt-BR",

  hero: {
    statusPill: "Aberto a vagas de engenharia sênior e tech lead",
    name: "Marcelino Sandroni Dias",
    headlineLead: "Engenharia de Sistemas e",
    headlineAccent: "Inteligência Artificial",
    headlineTail: "com Retorno em Balanço.",
    role: "Engenheiro de Software Sênior & Tech Lead",
    narrative:
      "Seis anos escrevendo software (2021–2026), somados a quinze anos de governança financeira corporativa (2005–2020). Atuação de ponta a ponta em arquitetura, backend, frontend e DevOps — Go, sistemas distribuídos, ClickHouse, Kafka e Kubernetes em escala fintech — e lidero os times que entregam isso. A base em contabilidade não é um desvio: é o que me permite precificar custo de computação e risco operacional como passivo de balanço, em vez de estimar.",
    metaDescription:
      "Engenheiro de Software Sênior e Tech Lead: Go, sistemas distribuídos, ClickHouse e Kafka em escala fintech. R$ 24M/ano em contrato resgatado, 100M eventos de telemetria/dia, deploy de 4h para 15min.",
    primaryAction: {
      label: "Fale comigo",
      href: "#contact",
      icon: "calendar",
    },
    secondaryAction: {
      label: "Sobre",
      href: "#arquitetura",
    },
    availability: "Disponível para vagas de engenheiro sênior e tech lead",
    proof: [
      { id: "contractValueSaved", label: "Receita protegida" },
      { id: "messagesPerDay", label: "Escala operada" },
      { id: "deployAfterMinutes", label: "Deploy, de 4h" },
    ],
    channels: [
      {
        id: "github",
        label: "GITHUB",
        href: "https://github.com/marcelinosandroni",
        value: "github.com/marcelinosandroni",
        icon: "code",
        external: true,
      },
      {
        id: "linkedin",
        label: "LINKEDIN",
        href: "https://linkedin.com/in/marcelinosandroni",
        value: "linkedin.com/in/marcelinosandroni",
        icon: "external",
        external: true,
      },
      {
        id: "whatsapp",
        label: "WHATSAPP",
        href: toWhatsAppHref(SITE_OWNER.phone),
        value: SITE_OWNER.phone,
        icon: "whatsapp",
        external: true,
      },
      {
        id: "email",
        label: "E-MAIL",
        href: "mailto:" + SITE_OWNER.email,
        value: SITE_OWNER.email,
        icon: "mail",
        external: false,
      },
    ],
    portrait: {
      src: "/portrait-1280.webp",
      alt: "Retrato de Marcelino Sandroni Dias, Tech Lead e Arquiteto de Software",
      cornerMarks: ["// ID: MSD-01", "[NOMINAL]", "// STACK: FULL", "LATÊNCIA < 0.1ms"],
      badge: "ASSERTIVIDADE 100%",
      caption: "// TECH LEAD & ARQUITETO DE SOFTWARE",
      captionMeta: "Go · .NET · Java · Kafka",
      ticker: ["PROCESSAMENTO: 100M MSGS/DIA", "100% DE SLA"],
    },
  },

  kpis: {
    id: "kpis",
    kicker: "// IMPACTO",
    title: "Quanto valeu a engenharia",
    note: "Capital protegido, escala absorvida e custo operacional de entrega eliminado. Todo número abaixo está no currículo com o detalhe por trás dele.",
    items: [
      {
        id: "track",
        label: "EXPERIÊNCIA COMBINADA",
        value: "21 anos",
        scale: "monumental",
        description:
          "15 anos de governança financeira corporativa (2005–2020) somados a 6 anos de engenharia de software (2021–2026). A base contábil é o que permite avaliar custo computacional e risco operacional como passivo de balanço.",
        icon: "account",
        accent: "primary",
        footnote: { label: "FECHAMENTO", value: "30→5 DIAS (-83%)" },
      },
      {
        id: "throughput",
        label: "BACKEND CORE",
        value: "100M+",
        scale: "monumental",
        description:
          "Mensagens de telemetria processadas por dia em pipelines distribuídos, com particionamento Apache Kafka, armazenamento colunar em ClickHouse e latência p99 de borda abaixo de 10ms.",
        icon: "server",
        accent: "secondary",
        footnote: { label: "RECEITA PROTEGIDA", value: "R$ 24M/ANO" },
      },
      {
        id: "platform",
        label: "DEVOPS & CLOUD",
        value: "-95%",
        scale: "monumental",
        description:
          "Tempo de deploy reduzido de 4 horas para 15 minutos, com rollback automático em menos de 2 minutos, 80% menos incidentes em produção e infraestrutura como código em AWS, Azure e GCP.",
        icon: "cloud",
        accent: "primary",
        footnote: { label: "DEPLOY", value: "4H → 15MIN" },
      },
      {
        id: "ai",
        label: "INTELIGÊNCIA ARTIFICIAL",
        value: "100%",
        scale: "monumental",
        description:
          "Assertividade de 100% em reconhecimento de placas com visão computacional, somada a RAG empresarial, similaridade com pgvector e inferência otimizada com TensorRT em fluxos de vídeo.",
        icon: "cpu",
        accent: "secondary",
        footnote: { label: "RECALL", value: "100% PROD" },
      },
    ],
  },

  /**
   * Núcleo executivo — the "why this architecture" band (Stitch Redesign §2).
   *
   * Every figure here is one the résumé already states: R$ 24M/ano rescued,
   * 100M+ msgs/day, p99 < 10ms, 47 defects mapped in 48h.
   */
  manifesto: {
    id: "arquitetura",
    kicker: "// NÚCLEO EXECUTIVO: COMO ARQUITETO SISTEMAS CRÍTICOS & IA EM LARGA ESCALA",
    title: "O rigor contábil como motor de arquitetura distribuída resiliente",
    note: "Quinze anos de governança financeira corporativa e auditoria somados a seis anos de engenharia de software distribuído e IA em produção. Aqui, dívida técnica não é metáfora: é passivo de balanço com juros compostos calculáveis em latência, infraestrutura e EBITDA.",
    paragraphs: [
      {
        index: "01",
        text: "A maioria das falhas em sistemas de missão crítica não ocorre por desconhecimento de algoritmos, mas pela ausência de disciplina de capital. Arquiteturas superdimensionadas geram desperdício em nuvem; microsserviços mal concebidos criam contenção de banco relacional e risco de rescisão contratual.",
      },
      {
        index: "02",
        text: "Assumi um contrato público que estava a semanas do cancelamento, mapeei 47 defeitos críticos em 48 horas e entreguei hotfixes diários em produção até fechar a lacuna de assertividade — R$ 24M/ano de valor de contrato resgatado do cancelamento.",
      },
    ],
    convergence: {
      title: "A Convergência Capital ↔ Código",
      body: "Dívida técnica entra no balanço como passivo: custo de nuvem que cresce sem receita, latência que vira multa de SLA, incidente que vira rescisão. Por isso cada decisão de arquitetura aqui é escrita com o número que ela protege.",
      facts: [
        { label: "CONVERGÊNCIA", value: "15 anos finanças + 6 anos sistemas" },
        { label: "DÍVIDA TÉCNICA", value: "Passivo de balanço auditável" },
        { label: "LATÊNCIA p99", value: "< 10ms em produção contínua" },
      ],
    },
    quote: {
      text: "Se você não consegue mensurar o custo por mensagem processada no balanço patrimonial, você não tem uma arquitetura; tem uma aposta de alto risco.",
      attribution: "— Marcelino Sandroni Dias",
    },
    blueprint: {
      label: "// BLUEPRINT: PIPELINE DISTRIBUÍDO DE ALTA VAZÃO",
      volume: "100M+ MSGS/DIA",
      stages: [
        { index: "STAGE 01", name: "Kafka Broker", metric: "100M msgs/dia", tag: "Particionado" },
        { index: "STAGE 02", name: "Go Workers", metric: "< 0.1ms overhead", tag: "Zero-Allocation" },
        { index: "STAGE 03", name: "pgvector / RAG", metric: "HNSW Index", tag: "Multi-LLM Swarm" },
        { index: "STAGE 04", name: "ClickHouse", metric: "Colunar OLAP", tag: "p99 < 10ms" },
        { index: "STAGE 05", name: "Cockpit C-Level", metric: "Sub-second sync", tag: "FinOps Realtime" },
      ],
      flowLabel: "// FLUXO DE EXECUÇÃO EM TEMPO REAL:",
      flow: "Eventos entram via Kafka particionado e consumidor com balanceamento dinâmico. Workers em Go fazem sanitização, deduplicação e roteamento determinístico. A indexação semântica ocorre em pgvector em paralelo à consolidação analítica de sub-segundo em ClickHouse, alimentando dashboards executivos sem contenção relacional.",
    },
  },

  stack: {
    id: "arsenal",
    kicker: "// STACK TÉCNICA",
    title: "Seis frentes estratégicas, uma decisão por problema",
    note: "Categorias fechadas e rastreáveis ao currículo. Cada tecnologia listada aqui aparece no currículo.",
    clusters: [
      {
        id: "frontend",
        title: "Frontend & UI",
        description:
          "Microfrontends empresariais, design systems acessíveis e renderização de alta frequência sem regressão de desempenho.",
        icon: "devices",
        accent: "primary",
        items: [
          "React",
          "Next.js (RSC, SSR)",
          "Angular",
          "Flutter",
          "React Native",
          "Micro-frontends (Module Federation)",
          "Tailwind CSS",
          "Design System",
          "Storybook",
        ],
      },
      {
        id: "backend",
        title: "Backend Core & Execução",
        description:
          "Serviços em Go, Java Spring e .NET Core com arquitetura hexagonal, DDD e entrega determinística em produção.",
        icon: "server",
        accent: "secondary",
        items: [
          "Go",
          "Java (Spring Boot)",
          "C# (.NET Core)",
          "Node.js (NestJS)",
          "Python",
          "Microsserviços",
          "Clean Arch",
          "DDD",
        ],
      },
      {
        id: "architecture",
        title: "Arquitetura, APIs & Mensageria",
        description:
          "Desenho de contratos, mensageria de alta vazão e padrões de resiliência entre serviços e sistemas legados.",
        icon: "code",
        accent: "primary",
        items: [
          "API Gateway",
          "BFF",
          "CQRS",
          "Circuit Breaker",
          "Apache Kafka",
          "RabbitMQ (Topic Exchanges)",
          "OAuth 2.0 (PKCE)",
          "OIDC",
        ],
      },
      {
        id: "data",
        title: "Dados & Bancos de Alta Volumetria",
        description:
          "Modelagem relacional, colunar e vetorial com contenção de concorrência sob controle e consultas de sub-segundo.",
        icon: "brain",
        accent: "secondary",
        items: [
          "PostgreSQL",
          "SQL Server",
          "ClickHouse",
          "Redis",
          "pgvector",
          "Qdrant",
        ],
      },
      {
        id: "platform",
        title: "DevOps, Cloud & SRE",
        description:
          "Infraestrutura como código, orquestração com Kubernetes, observabilidade distribuída e entrega contínua com quality gates.",
        icon: "cloud",
        accent: "primary",
        items: [
          "Docker",
          "K8s (Helm, HPA)",
          "IaC (Terraform)",
          "AWS",
          "Azure",
          "GCP",
          "OpenTelemetry",
          "Grafana",
          "CI/CD",
        ],
      },
      {
        id: "intelligence",
        title: "Inteligência Artificial & GenAI",
        description:
          "GenAI aplicada ao ciclo de desenvolvimento, recuperação aumentada por contexto e inferência de borda em tempo real.",
        icon: "cpu",
        accent: "secondary",
        items: [
          "Integração LLMs (OpenAI, Claude, Gemini)",
          "RAG",
          "pgvector",
          "Qdrant",
          "TensorRT",
          "LangChain",
          "Agentes autônomos",
          "Code Review com IA",
        ],
      },
    ],
  },

  /**
   * Paradigma de IA aplicada — determinismo acima de chatbot (Stitch Redesign §4).
   *
   * The code panel is an illustrative contract shape, not a claim about a
   * specific vendor: it shows the guardrails (strict schema, cost ceiling,
   * latency budget) the two cards describe.
   */
  aiParadigm: {
    id: "ia-producao",
    kicker: "// PARADIGMA DE IA APLICADA: ALÉM DO CHATBOT, ENGENHARIA DETERMINÍSTICA",
    title: "Engenharia de IA em Produção: Contratos Rígidos, Telemetria & Swarms Autônomos",
    note: "Toda chamada de modelo em sistema corporativo precisa de saída estruturada garantida, verificação determinística e teto de custo.",
    cards: [
      {
        index: "01.",
        title: "IA Generativa Sem Auditoria é Passivo Financeiro",
        body: "Chatbots sem contratos de schema são armadilhas de custo. Em sistemas corporativos, toda chamada de modelo precisa de saída estruturada garantida (JSON Schema estrito), verificação determinística de tipos, fallback programático e teto rígido de custo por token.",
        tags: ["SCHEMA DETERMINÍSTICO", "CIRCUIT BREAKER", "COST-PER-TOKEN LIMIT"],
      },
      {
        index: "02.",
        title: "Multi-Agent Swarms & Autonomous RAG",
        body: "Agentes isolados falham em problemas de alta complexidade. A arquitetura de swarms divide tarefas em especialistas: um agente sintetiza intenção, o segundo valida regras de conformidade fiscal e o terceiro executa queries vetorizadas em pgvector ou Qdrant com re-ranking de cross-encoder.",
        tags: ["FUNCTION CALLING ESTRITO", "TENSORRT OPTIMIZATION", "LANGCHAIN / LANGGRAPH"],
      },
    ],
    code: {
      caption: "// Telemetria & Schema",
      filename: "agent_contract.py",
      stack: "PYDANTIC V2 · PYTHON 3.12",
      lines: [
        "from pydantic import BaseModel, Field",
        "from typing import Literal, List",
        "",
        "# Contrato determinístico para auditoria financeira",
        "class FinancialAuditResponse(BaseModel):",
        '    contract_id: str = Field(..., pattern=r"^CT-[0-9]{6}$")',
        "    risk_score: float = Field(..., ge=0.0, le=1.0)",
        '    verdict: Literal["APPROVED", "FLAGGED", "REJECTED"]',
        "    anomalies: List[str] = Field(default_factory=list)",
        "    latency_ms: float",
        "    cost_usd: float",
        "",
        "# Telemetria ativa em produção",
        "async def dispatch_agent_swarm(payload: dict) -> FinancialAuditResponse:",
        "    client = AgentSwarm(timeout_ms=1200, retries=2)",
        "    return await client.execute_with_schema(",
        "        schema=FinancialAuditResponse,",
        "        guardrails=[StrictJsonGuardrail(), LatencySLABudget(1200)],",
        "    )",
      ],
      status: [
        { label: "AUDIT STATUS", value: "PASS" },
        { label: "SCHEMA", value: "STRICT JSON" },
        { label: "TIMEOUT", value: "1.2s MAX" },
      ],
    },
  },

  /**
   * The Full-Spectrum Agent — six pillars (Stitch Redesign §5) plus the résumé
   * banner that replaces the old track-record band.
   */
  fullSpectrum: {
    id: "full-spectrum",
    kicker: "// THE FULL-SPECTRUM AGENT",
    title: "Domínio de Ponta a Ponta: Do Capital ao Código",
    note: "Seis pilares de execução autônoma e liderança técnica de alto escalão. Sem lacunas de comunicação entre estratégia corporativa e entrega em produção.",
    pillars: [
      {
        id: "capital",
        index: "01",
        kicker: "// BALANÇO & ROI",
        tag: "GOVERNANÇA",
        title: "Negócio, Finanças & ROI",
        body: "15 anos de governança financeira corporativa e auditoria. Precificação de custo de infraestrutura como passivo de balanço em vez de estimativa intuitiva, com disciplina rigorosa de FinOps e alocação de capital eficiente.",
        facts: [
          { label: "IMPACTO", value: "R$ 24M salvos / ano" },
          { label: "EFICIÊNCIA", value: "-83% tempo de fechamento" },
        ],
        icon: "account",
      },
      {
        id: "distributed",
        index: "02",
        kicker: "// DISTRIBUTED CORE",
        tag: "HIGH VOLUME",
        title: "Sistemas Distribuídos & Alta Volumetria",
        body: "Arquitetura de microsserviços orientada a eventos em Go, Java Spring e .NET Core. Clusters analíticos ClickHouse, Apache Kafka particionado e garantia de entrega com latência de borda p99 < 10ms.",
        facts: [
          { label: "VOLUME", value: "100M+ msgs / dia" },
          { label: "LATÊNCIA", value: "p99 < 10ms (ClickHouse)" },
        ],
        icon: "server",
      },
      {
        id: "agents",
        index: "03",
        kicker: "// IA & AGENTES",
        tag: "INFERÊNCIA REAL",
        title: "Engenharia de IA & Agentes Autônomos",
        body: "Orquestração de swarms autônomos, recuperação contextual RAG com pgvector e Qdrant, integração multi-LLM corporativa e pipelines de visão computacional de alta velocidade com inferência acelerada por TensorRT.",
        facts: [
          { label: "PRECISÃO", value: "100% assertividade placas" },
          { label: "FRAMEWORKS", value: "TensorRT, LangChain, RAG" },
        ],
        icon: "cpu",
      },
      {
        id: "fullstack",
        index: "04",
        kicker: "// FULL-STACK & UI",
        tag: "PERFORMANCE",
        title: "Engenharia Full-Stack & Experiência",
        body: "Microfrontends resilientes em React, Next.js (RSC/SSR), Angular e apps mobile multiplataforma em Flutter e React Native. Criação e escala de design systems corporativos documentados em Storybook sem regressão visual.",
        facts: [
          { label: "ACELERAÇÃO", value: "40% menos tempo de dev" },
          { label: "SISTEMA", value: "50+ componentes / 15+ apps" },
        ],
        icon: "devices",
      },
      {
        id: "cloud",
        index: "05",
        kicker: "// CLOUD & SRE",
        tag: "ZERO-DOWNTIME",
        title: "Cloud, DevOps & SRE de Resiliência",
        body: "Infraestrutura declarativa com Terraform e orquestração Kubernetes (Helm, HPA) em AWS, Azure e GCP. Observabilidade distribuída com OpenTelemetry, zero-downtime deploys e rollbacks automatizados em < 2 min.",
        facts: [
          { label: "VELOCIDADE", value: "Deploy de 4h para 15min" },
          { label: "INFRA COST", value: "-50% custo em nuvem" },
        ],
        icon: "cloud",
      },
      {
        id: "lead",
        index: "06",
        kicker: "// TECH LEAD",
        tag: "EXECUÇÃO",
        title: "Liderança, Produto & Processos",
        body: "Comunicação fluida na linguagem do C-level e conselho diretor. Mentoria técnica, eliminação contínua de gargalos operacionais, cultura de testes automatizados e ritmo de entrega previsível e sustentável sem turnover.",
        facts: [
          { label: "ONBOARDING", value: "De 3 meses para 3 semanas" },
          { label: "GESTÃO", value: "Times de 10+ devs, QAs e PMs" },
        ],
        icon: "shield",
      },
    ],
    cta: {
      kicker: "// HISTÓRICO PROFISSIONAL DETALHADO",
      title: "Procura o histórico empresa a empresa com todas as passagens?",
      note: "A trajetória completa de atuação (DGT, BNP Paribas, ITAÚ, ZUP e Consultoria Contábil) está documentada com métricas completas no currículo estruturado.",
      primaryAction: { label: "CONTRATAR PARA O TIME", href: "#contact", icon: "arrow-right" },
      secondaryAction: { label: "SOLICITAR CV COMPLETO (PDF)", href: "/resume", icon: "download" },
    },
  },

  /**
   * BNP Paribas case study (Stitch Redesign §6). Every figure is from the
   * résumé's BNPP case studies: +45% AUM, R$ 500k/ano, D+1 → real time,
   * uptime 95% → 100%, 95%+ coverage, 8 devs.
   */
  caseStudy: {
    id: "estudo-de-caso",
    kicker: "// ARQUITETURA DE PAGAMENTOS & IA: ESCALA EM MERCADO INSTITUCIONAL",
    title: "Estudo de Caso Real: BNP Paribas",
    note: "Modernização de ecossistema bancário crítico de pagamentos em tempo real e orquestração inteligente de fundos com IA, Kafka e tolerância zero a falhas transacionais.",
    stats: [
      {
        label: "LIQUIDAÇÃO DE PAGAMENTOS",
        value: "D+1 → Tempo Real",
        detail: "Zero gargalo de latência",
      },
      {
        label: "ATIVOS SOB GESTÃO",
        value: "+45%",
        detail: "Expansão de carteira em 1 ano",
      },
      {
        label: "QUALIDADE & TESTES",
        value: "95%+ cobertura",
        detail: "CI/CD e zero desvio em produção",
      },
    ],
    blocks: [
      {
        title: "O DESAFIO BANCÁRIO / DOMÍNIO:",
        body: "Modernização de monólitos legados críticos (COBOL, VB e C#) para Java Spring Boot e microsserviços orientados a domínio (DDD) com Arquitetura Hexagonal, integrando B3, ETFs e liquidação institucional.",
      },
      {
        title: "SISTEMAS DISTRIBUÍDOS & EVENTOS:",
        body: "Pipeline de eventos distribuídos via Apache Kafka e Kubernetes com idempotência transacional, mensageria de alta vazão e tolerância a partições, eliminando reconciliações manuais e economizando R$ 500 mil por ano.",
      },
      {
        title: "IA, TESTES & PRODUTIVIDADE:",
        body: "Pipelines automatizados de testes em três camadas com mais de 95% de cobertura, agentes de IA assistindo code reviews e validação de contratos de schema bancários, acelerando o ciclo de entrega de meses para D0 (mesmo dia).",
      },
    ],
    panel: {
      label: "PIPELINE KAFKA + HEXAGONAL ARCHITECTURE",
      status: "STATUS: PRODUÇÃO CRÍTICA",
      flowLabel: "// ARQUITETURA & LATÊNCIA DE LIQUIDAÇÃO",
      before: { label: "Legacy Monolith", value: "D+1 (Batch Noturno)" },
      after: { label: "Event-Driven + Go/Java", value: "Tempo Real" },
      note: "Arquitetura desacoplada via portas e adaptadores (Hexagonal), garantindo total isolamento das regras de negócio financeiras em relação a brokers, provedores bancários e gateways da B3.",
      tags: [
        "Java Spring Boot",
        "Apache Kafka",
        "Kubernetes",
        "Arquitetura Hexagonal",
        "Cobertura > 95%",
        "AI Review Assistance",
      ],
      facts: [
        { label: "UPTIME", value: "95% → 100%" },
        { label: "LIQUIDAÇÃO", value: "24h → < 1s" },
        { label: "COBERTURA DE TESTES", value: "95%+ automatizada" },
      ],
    },
  },

  trackRecord: {
    id: "experience",
    kicker: "// TRAJETÓRIA",
    title: "Experiência: Execução em Sistemas de Produção",
    note: "Cada função, com o que mudou e para quem.",
    ctaLabel: "Abrir o currículo completo",
    resumeCtaLabel: "CURRÍCULO COMPLETO",
    currentCompany: "DGT",
    annotations: [
      {
        company: "DGT",
        impact: { label: "IMPACTO", value: "R$ 24M/ANO SALVOS", accent: "primary" },
        blueprintLabel: "// STACK DO PAPEL",
        blueprint: ["Go", "ClickHouse", "Kafka", "Docker", "Kubernetes", "Playwright"],
        teamLine: "LIDERANÇA: 10 PESSOAS (DEV, QA, BA, PO, PM)",
      },
      {
        company: "BNP Paribas",
        impact: { label: "IMPACTO", value: "+45% DE ATIVOS SOB GESTÃO", accent: "secondary" },
        blueprintLabel: "// STACK DO PAPEL",
        blueprint: ["Java Spring", "Kafka", "Angular", "Arquitetura Hexagonal", "Kubernetes"],
        teamLine: "LIDERANÇA: 8 DEVS (3 PRINCIPAIS) + PO, QA, PM, 2 BAs",
      },
      {
        company: "ITAÚ",
        impact: { label: "ESCALA", value: "+R$ 100 BI EM CUSTÓDIA", accent: "primary" },
        blueprintLabel: "// STACK DO PAPEL",
        blueprint: [".NET Core", "Flutter", "Angular", "AWS", "Mensageria"],
        teamLine: "SQUAD MULTIDISCIPLINAR: 9 PESSOAS",
      },
      {
        company: "ZUP",
        impact: { label: "CUSTO EM NUVEM", value: "-50% DE INFRA", accent: "secondary" },
        blueprintLabel: "// STACK DO PAPEL",
        blueprint: ["TypeScript", "AWS", "Serverless", "React", "Python"],
        teamLine: "PROMOVIDO DE JÚNIOR A PLENO EM 3 MESES // 80% DOS PROJETOS ANTES DO PRAZO",
      },
      {
        company: "Consultoria",
        impact: { label: "FECHAMENTO MENSAL", value: "30 → 5 DIAS (-83%)", accent: "primary" },
        blueprintLabel: "// DISCIPLINAS",
        blueprint: [
          "Sistemas Contábeis Integrados",
          "APIs de Integração",
          "Plataformas Cloud",
          "Sistemas de Gestão ERP",
        ],
        teamLine: "BACHARELADO EM CIÊNCIAS CONTÁBEIS // 20+ PESSOAS REALOCADAS",
      },
    ],
  },

  /**
   * Como eu lidero.
   *
   * A trajetória acima é densa em entregas: 24 estudos de caso, 96 métricas, e
   * quase nada sobre como um time é conduzido na prática. É a lacuna que quem
   * contrata um tech lead vem ler aqui — o que a pessoa faz no primeiro dia, em
   * uma revisão de código, quando o prazo está em risco.
   *
   * Cada linha de `evidence` aqui é rastreável a um estudo de caso que já está
   * no currículo. Nada nesta seção é uma afirmação que não seja feita em outro
   * lugar com o detalhe que a sustenta.
   */
  leadership: {
    id: "leadership",
    kicker: "// COMO EU LIDO",
    title: "A parte que não é projeto",
    note: "Um tech lead é avaliado por decisões e pessoas, não por commits. Estas são as decisões e as pessoas, com o que resulted delas.",
    items: [
      {
        id: "crisis",
        title: "Crise primeiro",
        practice:
          "Um problema em produção é um problema de priorização antes de ser um problema técnico. Mapeio os defeitos, ranqueio por impacto no negócio e coloco o time no caminho crítico em horas.",
        evidence:
          "Assumi um contrato público que estava a semanas do cancelamento, mapeei 47 defeitos críticos em 48 horas e entreguei hotfixes diários em produção até fechar a lacuna de assertividade.",
        icon: "bolt",
      },
      {
        id: "decisions",
        title: "Decisão documentada",
        practice:
          "Arquitetura passa por pull request e por justificativa escrita, não por acordo de corredor. Quando viro a sala, escrevo o porquê, para que a próxima pessoa discuta o motivo em vez do resultado.",
        evidence:
          "Decom um monolito em 12 microsserviços em Go e .NET com armazenamento colunar atrás, e a divisão virou o padrão de referência que outros times adotaram.",
        icon: "shield",
      },
      {
        id: "reuse",
        title: "Sair com o time mais rápido do que chegou",
        practice:
          "O que foi resolvido duas vezes é escrito uma vez. Bibliotecas compartilhadas, design system e documentação real de onboarding são como um time deixa de ser a memória de uma pessoa só.",
        evidence:
          "Onboarding foi de 3 meses para 3 semanas, features novas 40% mais rápidas, e 50+ componentes compartilhados em 15+ projetos.",
        icon: "devices",
      },
      {
        id: "commercial",
        title: "Traduzir para a sala que paga",
        practice:
          "Defendo uma decisão de custo na linguagem do balanço, e não só na linguagem do código. Quinze anos de governança financeira é o que torna isso hábito, e não tradução.",
        evidence:
          "Uma migração para armazenamento colunar levou uma consulta de dashboard de 30s para 200ms e cortou 70% da carga de infraestrutura — reportado à liderança como tempo e armazenamento, não como benchmark.",
        icon: "verified",
      },
    ],
  },

  blog: {
    id: "blog",
    kicker: "// BLOG TÉCNICO",
    title: "Whitepapers e notas de campo",
    note: "ENGENHARIA DE DADOS E LIDERANÇA TÉCNICA",
    ctaLabel: "Ver todos os artigos",
    limit: 4,
    items: [
      {
        slug: "engineering-delivery-with-ai-agents",
        category: "AGENTES DE IA",
        readingTimeMinutes: 9,
        title: "O que mudou na entrega: engenharia com agentes de IA",
        excerpt:
          "O diff deixou de ser a unidade de trabalho e a revisão virou o gargalo. O que um engenheiro precisa dominar agora para continuar responsável pelo resultado.",
        ctaLabel: "LER O ENSAIO",
        accent: "primary",
      },
      {
        slug: "resilient-agent-swarms-on-kafka",
        category: "SISTEMAS DISTRIBUÍDOS",
        readingTimeMinutes: 8,
        title: "Arquitetando swarms resilientes com event streams Kafka",
        excerpt:
          "Broker de eventos sem perda, estratégias de particionamento e consumidores idempotentes ao orquestrar swarms de agentes de IA distribuídos.",
        ctaLabel: "LER O ENSAIO",
        accent: "primary",
      },
      {
        slug: "rds-to-clickhouse-100m-messages-a-day",
        category: "PLATAFORMAS DE DADOS",
        readingTimeMinutes: 12,
        title: "De RDS para ClickHouse: 100M de mensagens/dia com p99 abaixo de 10ms",
        excerpt:
          "Como eliminar contenção de concorrência em bancos relacionais e mover a análise para armazenamento colunar com consultas de sub-segundo.",
        ctaLabel: "LER O BENCHMARK",
        accent: "secondary",
      },
      {
        slug: "dual-core-leader-accounting-rigor",
        category: "LIDERANÇA TÉCNICA",
        readingTimeMinutes: 6,
        title: "O líder de núcleo duplo: por que a rigor contábil forma melhores arquitetos",
        excerpt:
          "Como a disciplina financeira converte dívida técnica em passivo calculado e move a velocidade de desenvolvimento de centro de custo para motor de lucro.",
        ctaLabel: "LER O ENSAIO",
        accent: "primary",
      },
    ],
  },

  contact: {
    id: "contact",
    kicker: "// CONTATO",
    title: "Vamos conversar sobre o seu problema mais difícil.",
    narrative:
      "Descreva o problema no WhatsApp e desenrolamos a partir daí. Se preferir escrever por e-mail, o briefing abaixo já vem preenchido com a estrutura certa.",
    /*
       Variants for `NEXT_PUBLIC_FEATURE_WHATSAPP=off`, which is the default.

       The narrative above tells the reader to use WhatsApp, so leaving it in place
       on a build with no WhatsApp link would have the page describing a button
       that is not rendered. Same for the status line.

       The English pair lives in `home-en-us.ts` and the two must keep saying the
       same thing — a flag that changes the promise between locales would be worse
       than the bug it fixes.

       TODO(review): these four strings are new copy written to fit an existing
       layout, not a translation of the originals. They should be read by whoever
       owns the tone before this ships with the flag on, because with the flag off
       they are the only contact copy the site has.
     */
    narrativeWithoutWhatsApp:
      "Descreva o problema por e-mail e o briefing abaixo já vem preenchido com a estrutura certa, para responder com o contexto na primeira linha.",
    statusNoteWithoutWhatsApp: "EMAIL // RESPOSTA EM 1 DIA ÚTIL",
    portalLabel: "// CANAL DE CONTATO DIRETO",
    statusNote: "WHATSAPP OU EMAIL // RESPOSTA EM 1 DIA ÚTIL",
    channels: [
      {
        id: "whatsapp",
        label: "WHATSAPP",
        href: toWhatsAppHref(SITE_OWNER.phone),
        value: SITE_OWNER.phone,
        icon: "whatsapp",
        external: true,
      },
      {
        id: "email",
        label: "E-MAIL",
        href: "mailto:" + SITE_OWNER.email,
        value: SITE_OWNER.email,
        icon: "mail",
        external: false,
      },
      {
        id: "location",
        label: "BASE",
        href: "https://www.google.com/maps/search/?api=1&query=Fortaleza+CE+Brasil",
        value: "Fortaleza, CE (remoto global)",
        icon: "location",
        external: true,
      },
      {
        id: "response",
        label: "RESPOSTA",
        href: "mailto:" + SITE_OWNER.email,
        value: "Até 1 dia útil",
        icon: "verified",
        external: false,
        link: false,
      },
    ],
    whatsapp: {
      ctaLabel: "Falar no WhatsApp",
      message: WHATSAPP_MESSAGE,
    },
    brief: {
      ctaLabel: "Abrir briefing por e-mail",
      subject: "Conversa técnica — {company}",
      bodyTemplate:
        "Olá Marcelino,\n\nEmpresa: {company}\nEscopo: {scope}\n\nObjetivo da conversa:\n\nPrazo desejado:\n\nObrigado!",
    },
  },

  footer: {
    id: "footer",
    kicker: "// CONTATO",
    title: "Arquitetura, escala e retorno financeiro",
    narrative:
      "Disponível para consultoria estratégica, arquitetura principal e liderança fracionada em sistemas corporativos de altíssimo volume.",
    columns: [
      {
        id: "direct",
        title: "DIRETO",
        items: [
          {
            id: "session",
            label: "Agendar conversa",
            href: "#contact",
            value: "Agendar conversa",
            icon: "calendar",
            external: false,
          },
          {
            id: "whatsapp",
            label: "WhatsApp",
            href: toWhatsAppHref(SITE_OWNER.phone),
            value: SITE_OWNER.phone,
            icon: "whatsapp",
            external: true,
          },
          {
            id: "mail",
            label: "E-mail",
            href: "mailto:" + SITE_OWNER.email,
            value: SITE_OWNER.email,
            icon: "mail",
            external: false,
          },
          {
            id: "resume",
            label: "Currículo em PDF",
            href: "/resume",
            value: "Baixar PDF",
            icon: "download",
            external: false,
          },
        ],
      },
      {
        id: "networks",
        title: "REDES",
        items: [
          {
            id: "github",
            label: "GitHub",
            href: "https://github.com/marcelinosandroni",
            value: "github.com/marcelinosandroni",
            icon: "code",
            external: true,
          },
          {
            id: "linkedin",
            label: "LinkedIn",
            href: "https://linkedin.com/in/marcelinosandroni",
            value: "linkedin.com/in/marcelinosandroni",
            icon: "external",
            external: true,
          },
          {
            id: "blog",
            label: "Blog técnico",
            href: "/blog",
            value: "Whitepapers",
            icon: "document",
            external: false,
          },
        ],
      },
    ],
    legalNote: "Todos os direitos reservados.",
  },
};
