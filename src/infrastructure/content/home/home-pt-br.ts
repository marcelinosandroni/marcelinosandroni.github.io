import type { HomeContent } from "@/domain/portfolio";
import { toWhatsAppHref } from "@/domain/portfolio";
import { blogPath, resumePath } from "@/domain/site/routes";
import { SITE_OWNER } from "@/domain/site/site-info";
import { CAREER_HISTORY, careerFacts, currentCareerCompany } from "@/domain/portfolio/career-history";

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
    statusPill: "SYSTEMS ARCHITECT & FULL-SPECTRUM AGENT",
    name: "Marcelino Sandroni Dias",
    headlineLead: "Engenharia de Sistemas e",
    headlineAccent: "Inteligência Artificial",
    headlineTail: "com Retorno em Balanço.",
    headlineAlternates: [
      "em Escala de Produção.",
      "com Tolerância Zero a Falhas.",
      "do Capital ao Código Crítico.",
    ],
    role: "Engenheiro de Software Sênior",
    narrative:
      "Engenheiro de Software & IA unindo mais de 15 anos de governança financeira corporativa (2003–2019) a mais de 7 anos de sistemas distribuídos e IA em produção (2019–2026). Atuo do desenho arquitetural ao cluster de inferência, com precisão técnica e impacto em EBITDA.",
    metaDescription:
      "Engenheiro de Software Sênior: Go, sistemas distribuídos, ClickHouse e Kafka em escala fintech. R$ 24M/ano em contrato resgatado, 100M eventos de telemetria/dia, deploy de 4h para 15min.",
    primaryAction: {
      label: "Fale comigo",
      href: "#contact",
      icon: "calendar",
    },
    secondaryAction: {
      label: "Sobre",
      href: "#kpis",
    },
    availability: "Modalidades: CLT / PJ · Remoto",
    proof: [
      { id: "contractValueSaved", label: "Receita protegida" },
      { id: "messagesPerDay", label: "Escala operada" },
      { id: "deployAfterMinutes", label: "Deploy, de 4h" },
    ],
    channels: [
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
        id: "whatsapp",
        label: "WHATSAPP",
        href: toWhatsAppHref(SITE_OWNER.phone),
        value: SITE_OWNER.phone,
        icon: "whatsapp",
        external: true,
      },
      {
        id: "email",
        label: "E-mail",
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
    kicker: "01 // MATRIZ DE RESULTADOS AUDITÁVEIS • ROI & GOVERNANÇA",
    title: "Quanto valeu a engenharia:",
    titleAccent: "Impacto real nos negócios",
    note: "Capital protegido, escala absorvida e risco operacional mitigado antes de virar custo de balanço.",
    audit: {
      label: "AUDITADO:",
      value: "Números validados em produção e referenciados no currículo.",
    },
    items: [
      {
        id: "contractValue",
        label: "RETORNO DIRETO // ROI",
        index: "01 / AUDIT",
        value: "R$ 24M",
        unit: "/ano",
        title: "Receita Protegida & FinOps",
        scale: "monumental",
        description:
          "Contratos públicos e privados salvos de sanções através da reestruturação de software crítico, governança de dados e eliminação de desperdício em nuvem.",
        facts: [
          { label: "ESCOPO", value: "Governos & CCOs" },
          { label: "STATUS", value: "100% SLA Auditado" },
        ],
        icon: "account",
        accent: "primary",
      },
      {
        id: "throughput",
        label: "THROUGHPUT DISTRIBUÍDO",
        index: "02 / SCALE",
        value: "100M+",
        unit: "msgs/dia",
        title: "Escala em Produção Sem Gargalos",
        scale: "monumental",
        description:
          "Pipeline de telemetria com Apache Kafka particionado e armazenamento colunar ClickHouse, processando centenas de eventos por segundo com latência estável.",
        facts: [
          { label: "LATÊNCIA", value: "p99 < 10ms" },
          { label: "INFRA", value: "Kafka + ClickHouse" },
        ],
        icon: "server",
        accent: "secondary",
      },
      {
        id: "platform",
        label: "DEVOPS & RESILIÊNCIA",
        index: "03 / SRE",
        value: "-95%",
        unit: "Tempo Deploy",
        title: "Otimização de Custos & CI/CD",
        scale: "monumental",
        description:
          "Redução de janelas de deploy de 4 horas para 15 minutos com pipelines automatizados, zero downtime e corte de até 50% de custos mensais em nuvem.",
        facts: [
          { label: "ROLLBACK", value: "< 2 min automatizado" },
          { label: "CUSTO", value: "-50% em AWS" },
        ],
        icon: "cloud",
        accent: "primary",
      },
      {
        id: "ai",
        label: "IA & AUTOMAÇÃO",
        index: "04 / AGENTS",
        value: "+10x",
        unit: "Performance",
        title: "Engenharia de IA & Agentes",
        scale: "monumental",
        description:
          "Processamento 10x mais rápido ao migrar MySQL para ClickHouse com ETL em Databricks, somado a swarms autônomos, esteiras de RAG contextual e inferência TensorRT para operações críticas.",
        facts: [
          { label: "AUTONOMIA", value: "RAG + Multi-LLM" },
          { label: "PRECISÃO", value: "100% em Borda (CV)" },
        ],
        icon: "cpu",
        accent: "secondary",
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
    title: "O rigor contábil como motor de",
    titleAccent: "arquitetura distribuída resiliente",
    note: "Mais de quinze anos de governança financeira corporativa e auditoria somados a mais de sete anos de engenharia de software distribuído e IA em produção. Aqui, dívida técnica não é metáfora: é passivo de balanço com juros compostos calculáveis em latência, infraestrutura e EBITDA.",
    paragraphs: [],
    convergence: {
      title: "A Convergência Capital ↔ Código",
      body: "A maioria das falhas em sistemas de missão crítica não ocorre por desconhecimento de algoritmos, mas pela ausência de disciplina de capital. Arquiteturas superdimensionadas geram desperdício em nuvem; microsserviços mal concebidos criam contenção de banco relacional e risco de rescisão contratual.",
      facts: [
        { label: "CONVERGÊNCIA", value: "15+ anos finanças + 7+ anos sistemas" },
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
      flow: "Eventos entram via Kafka particionado por chave de contrato governamental e consumidor com balanceamento dinâmico. Workers compilados em Go realizam sanitização, deduplicação e roteamento determinístico. A indexação semântica ocorre em pgvector paralelamente à consolidação analítica de sub-segundo em ClickHouse, alimentando dashboards executivos sem contenção relacional.",
    },
  },

  stack: {
    id: "arsenal",
    kicker: "// STACK TÉCNICA",
    title: "Seis frentes estratégicas, uma decisão por problema",
    note: "Categorias especializadas e alinhadas à engenharia executiva. Cada tecnologia listada reflete aplicação real em produção crítica, com rigor arquitetural e domínio técnico.",
    filter: {
      label: "FILTRAR POR MATURIDADE:",
      levels: [
        { id: "all", label: "Todos", hint: "100%" },
        { id: "junior", label: "Júnior", hint: "Base" },
        { id: "pleno", label: "Pleno", hint: "Core" },
        { id: "senior", label: "Sênior", hint: "Produção" },
        { id: "staff", label: "Staff", hint: "Liderança" },
        { id: "principal", label: "Principal", hint: "Arquitetura" },
      ],
    },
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
          "Domínio profundo em linguagens compiladas e concorrentes para microsserviços de alto throughput e tolerância a falhas.",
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
          "Padrões distribuídos de baixa latência, desacoplamento transacional com tolerância a partições e contratos estritos.",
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
          "Modelagem colunar, relacional e em memória para analytics, streaming e persistência transacional com replicação robusta.",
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
          "Infraestrutura elástica conteinerizada, observabilidade ponta a ponta e esteiras de entrega contínua com contenção de custos.",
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
          "Engenharia de IA em produção, orquestração de swarms autônomos, recuperação contextual RAG e inferência em borda.",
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
    title: "Engenharia de IA em Produção:",
    titleAccent: "Contratos Rígidos, Telemetria & Swarms Autônomos",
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
        body: "Mais de 15 anos de governança financeira corporativa e auditoria. Precificação de custo de infraestrutura como passivo de balanço em vez de estimativa intuitiva, com disciplina rigorosa de FinOps e alocação de capital eficiente.",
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
      note: `A trajetória completa de atuação (${CAREER_HISTORY.map((entry) => entry.company["pt-BR"]).join(", ")}) está documentada com métricas completas no currículo estruturado.`,
      primaryAction: { label: "CONTRATAR PARA O TIME", href: "#contact", icon: "arrow-right" },
      secondaryAction: { label: "SOLICITAR CV COMPLETO (PDF)", href: resumePath("pt-BR"), icon: "download" },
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
    currentCompany: currentCareerCompany("pt-BR"),
    annotations: [
      {
        company: careerFacts("dgt").company["pt-BR"],
        impact: { label: "IMPACTO", value: "R$ 24M/ANO SALVOS", accent: "primary" },
        blueprintLabel: "// STACK DO PAPEL",
        blueprint: ["Go", "ClickHouse", "Kafka", "RabbitMQ", "Kubernetes", ".NET Core"],
        teamLine: "LIDERANÇA: 10 PESSOAS (DEV, QA, BA, PO, PM) // CLIENTES: DGT",
      },
      {
        company: careerFacts("bnp").company["pt-BR"],
        impact: { label: "ATIVOS SOB GESTÃO", value: "+45% EM 1 ANO", accent: "primary" },
        blueprintLabel: "// STACK DO PAPEL",
        blueprint: ["Java Spring", "Angular", "Kafka", "Kubernetes", "Jenkins", "Docker"],
        teamLine: "SQUAD: 8 DEVS // COBERTURA DE TESTES 95%+ // B3 E ETFs",
      },
      {
        company: careerFacts("itau").company["pt-BR"],
        impact: { label: "ESCALA", value: "+R$ 100 BI EM CUSTÓDIA", accent: "primary" },
        blueprintLabel: "// STACK DO PAPEL",
        blueprint: [".NET Core", "Flutter", "Angular", "AWS", "Mensageria"],
        teamLine: "SQUAD MULTIDISCIPLINAR: 9 PESSOAS",
      },
      {
        company: careerFacts("zup").company["pt-BR"],
        impact: { label: "CUSTO EM NUVEM", value: "-50% DE INFRA", accent: "secondary" },
        blueprintLabel: "// STACK DO PAPEL",
        blueprint: ["TypeScript", "AWS", "Serverless", "React", "Python"],
        teamLine: "PROMOVIDO DE JÚNIOR A PLENO EM 3 MESES // 80% DOS PROJETOS ANTES DO PRAZO",
      },
      {
        company: careerFacts("contabilizei").company["pt-BR"],
        impact: { label: "FECHAMENTO MENSAL", value: "30 → 5 DIAS (-83%)", accent: "primary" },
        blueprintLabel: "// DISCIPLINAS",
        blueprint: [
          "Sistemas Contábeis Integrados",
          "APIs de Integração",
          "Dashboards Financeiros",
          "Ferramentas de Automação",
          "Plataformas Cloud",
        ],
        teamLine: "20+ PESSOAS REALOCADAS // PRODUTIVIDADE +40%",
      },
      {
        company: careerFacts("fcap").company["pt-BR"],
        impact: { label: "PLANEJAMENTO TRIBUTÁRIO", value: "R$ 1M/ANO", accent: "tertiary" },
        blueprintLabel: "// DISCIPLINAS",
        blueprint: [
          "Sistemas Contábeis Integrados",
          "Dashboards Financeiros",
          "Planilhas Avançadas (Macros/VBA)",
          "Sistemas de Gestão ERP",
        ],
        teamLine: "R$ 2M EM INVESTIMENTOS // 12–15% A.A.",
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
          "Arquitetura passa por pull request e por justificativa escrita, não por acordo de corredor. Quando contrario a sala, escrevo o porquê, para que a próxima pessoa discuta o motivo em vez do resultado.",
        evidence:
          "Decomponho um monolito em 12 microsserviços em Go e .NET com armazenamento colunar atrás, e a divisão virou o padrão de referência que outros times adotaram.",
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
          "Defendo uma decisão de custo na linguagem do balanço, e não só na linguagem do código. Mais de quinze anos de governança financeira é o que torna isso hábito, e não tradução.",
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
      "Descreva o problema no WhatsApp e desenvolvemos a partir daí. Se preferir escrever por e-mail, o briefing abaixo já vem preenchido com a estrutura certa.",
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
        value: "Fortaleza, CE · Remoto global",
        icon: "location",
        external: true,
      },
      {
        id: "response",
        label: "RESPOSTA",
        href: "mailto:" + SITE_OWNER.email,
        value: "Tempo real",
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
      ctaLabel: "Abrir briefing estruturado",
      subject: "Conversa técnica — {company}",
      bodyTemplate:
        "Olá Marcelino,\n\nEmpresa: {company}\nEscopo: {scope}\n\nObjetivo da conversa:\n\nPrazo desejado:\n\nObrigado!",
    },
    briefing: {
      title: "Iniciar Diálogo Estratégico",
      subtitle:
        "Para posições de liderança técnica (Tech Lead / Principal / Staff) ou consultoria de arquitetura de alta escala.",
      name: { label: "Seu Nome e Empresa / Fundo", placeholder: "Ex.: Ana Souza — Acme Capital" },
      contact: {
        label: "Seu E-mail Corporativo ou WhatsApp",
        placeholder: "voce@empresa.com · +55 11 9...",
      },
      type: {
        label: "Tipo de Oportunidade",
        options: [
          "Posição Executiva (Tech Lead / Staff)",
          "Consultoria / Ad-hoc",
          "Diagnóstico de Arquitetura & IA",
          "Outro",
        ],
      },
      scope: {
        label: "Detalhes do Desafio / Escopo",
        placeholder: "Contexto do sistema, volume, prazo e o que precisa ser decidido.",
      },
      timeline: {
        label: "Estimativa de Prazo / Urgência",
        options: [
          "Imediato (Dentro do mês)",
          "Próximas semanas (15 a 45 dias)",
          "Pipeline Estratégico Q3/Q4",
          "Apenas mapeamento inicial",
        ],
      },
      response: {
        label: "RESPOSTA DIRETA",
        value:
          "Tempo médio de resposta: < 24h úteis | Resposta garantida com análise prévia de aderência técnica e disponibilidade de alocação.",
      },
      submitLabel: "Enviar Briefing por E-mail",
      copyLabel: "Copiar Texto do Briefing",
      copiedLabel: "Texto copiado",
      closeLabel: "Fechar briefing",
      textLabel: "// TEXT",
      template:
        "Olá Marcelino,\n\nNome/Empresa: {name}\nContato: {contact}\nTipo de oportunidade: {type}\n\nDesafio / Escopo:\n{scope}\n\nPrazo: {timeline}\n",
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
            href: resumePath("pt-BR"),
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
            href: blogPath("pt-BR"),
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
