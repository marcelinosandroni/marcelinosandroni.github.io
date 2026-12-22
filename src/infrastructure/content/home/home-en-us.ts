import type { HomeContent } from "@/domain/portfolio";
import { toWhatsAppHref } from "@/domain/portfolio";
import { blogPath, resumePath } from "@/domain/site/routes";
import { SITE_OWNER } from "@/domain/site/site-info";
import { CAREER_HISTORY, careerFacts, currentCareerCompany } from "@/domain/portfolio/career-history";

/** Prefilled message, so the conversation starts with context instead of "hi". */
const WHATSAPP_MESSAGE = "Hi Marcelino,\n\nCompany: {company}\nI need help with: {scope}\n";

/**
 * Home page content — en-US.
 *
 * Structurally identical to the pt-BR catalog (enforced by the `satisfies
 * HomeContent` contract and by the bilingual content tests), but independently
 * written: it states the same career in the language an international hiring
 * panel actually reads. American spelling throughout, because the audience is
 * readers based in the US and a British spelling is a tell that the copy was
 * translated rather than written.
 *
 * The same copy rules apply as in pt-BR: no fiction naming, every figure
 * measurable and traceable to the resume, and the career arithmetic stated
 * explicitly.
 */
export const homeContentEnUS: HomeContent = {
  locale: "en-US",

  hero: {
    statusPill: "SYSTEMS ARCHITECT & FULL-SPECTRUM AGENT",
    name: "Marcelino Sandroni Dias",
    headlineLead: "Systems Engineering and",
    headlineAccent: "Artificial Intelligence",
    headlineTail: "with Balance-Sheet Returns.",
    headlineAlternates: [
      "at Production Scale.",
      "with Zero Tolerance for Failure.",
      "from Capital to Critical Code.",
    ],
    role: "Senior Software Engineer",
    narrative:
      "Software & AI Engineer pairing more than fifteen years of corporate financial governance (2003–2019) with more than seven years of distributed systems and production AI (2019–2026). I work from architectural design to the inference cluster, with technical precision and EBITDA impact.",
    metaDescription:
      "Senior Software Engineer: Go, distributed systems, ClickHouse and Kafka at fintech scale. R$ 24M/year in contract value rescued, 100M telemetry events/day, deploys cut from 4h to 15min.",
    primaryAction: {
      label: "Get in touch",
      href: "#contact",
      icon: "calendar",
    },
    secondaryAction: {
      label: "About",
      href: "#kpis",
    },
    availability: "Engagement: CLT / PJ · Remote",
    proof: [
      { id: "contractValueSaved", label: "Revenue protected" },
      { id: "messagesPerDay", label: "Scale handled" },
      { id: "deployAfterMinutes", label: "Deploy, from 4h" },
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
      alt: "Portrait of Marcelino Sandroni Dias, Tech Lead and Software Architect",
      cornerMarks: ["// ID: MSD-01", "[NOMINAL]", "// STACK: FULL", "LATENCY < 0.1ms"],
      badge: "100% ACCURACY",
      caption: "// TECH LEAD & SOFTWARE ARCHITECT",
      captionMeta: "Go · .NET · Java · Kafka",
      ticker: ["THROUGHPUT: 100M MSGS/DAY", "100% SLA COMPLIANT"],
    },
  },

  kpis: {
    id: "kpis",
    kicker: "01 // AUDITABLE RESULTS MATRIX • ROI & GOVERNANCE",
    title: "What the engineering was worth:",
    titleAccent: "Real business impact",
    note: "Capital protected, scale absorbed and operational risk mitigated before it became a cost on the balance sheet.",
    audit: {
      label: "AUDITED:",
      value: "Figures validated in production and referenced on the resume.",
    },
    items: [
      {
        id: "contractValue",
        label: "DIRECT RETURN // ROI",
        index: "01 / AUDIT",
        value: "R$ 24M",
        unit: "/year",
        title: "Protected Revenue & FinOps",
        scale: "monumental",
        description:
          "Public and private contracts saved from sanctions by restructuring critical software, governing data and removing cloud waste.",
        facts: [
          { label: "SCOPE", value: "Governments & CCOs" },
          { label: "STATUS", value: "100% SLA Audited" },
        ],
        icon: "account",
        accent: "primary",
      },
      {
        id: "throughput",
        label: "DISTRIBUTED THROUGHPUT",
        index: "02 / SCALE",
        value: "100M+",
        unit: "msgs/day",
        title: "Scale in Production Without Bottlenecks",
        scale: "monumental",
        description:
          "Telemetry pipeline on partitioned Apache Kafka with ClickHouse columnar storage, processing hundreds of events per second at stable latency.",
        facts: [
          { label: "LATENCY", value: "p99 < 10ms" },
          { label: "INFRA", value: "Kafka + ClickHouse" },
        ],
        icon: "server",
        accent: "secondary",
      },
      {
        id: "platform",
        label: "DEVOPS & RESILIENCE",
        index: "03 / SRE",
        value: "-95%",
        unit: "Deploy Time",
        title: "Cost Optimization & CI/CD",
        scale: "monumental",
        description:
          "Deploy windows cut from 4 hours to 15 minutes with automated pipelines, zero downtime and up to 50% lower monthly cloud cost.",
        facts: [
          { label: "ROLLBACK", value: "< 2 min automated" },
          { label: "COST", value: "-50% on AWS" },
        ],
        icon: "cloud",
        accent: "primary",
      },
      {
        id: "ai",
        label: "AI & AUTOMATION",
        index: "04 / AGENTS",
        value: "+10x",
        unit: "Performance",
        title: "AI & Agent Engineering",
        scale: "monumental",
        description:
          "10x faster processing after moving MySQL to ClickHouse with Databricks ETL, alongside autonomous swarms, contextual RAG pipelines and TensorRT inference for critical operations.",
        facts: [
          { label: "AUTONOMY", value: "RAG + Multi-LLM" },
          { label: "ACCURACY", value: "100% at the Edge (CV)" },
        ],
        icon: "cpu",
        accent: "secondary",
      },
    ],
  },

  /**
   * Executive core — the "why this architecture" band (Stitch Redesign §2).
   */
  manifesto: {
    id: "arquitetura",
    kicker: "// EXECUTIVE CORE: HOW I ARCHITECT CRITICAL SYSTEMS & AI AT SCALE",
    title: "Accounting rigor as the engine of",
    titleAccent: "resilient distributed architecture",
    note: "More than fifteen years of corporate financial governance and audit on top of more than seven years of distributed software engineering and production AI. Here, technical debt is not a metaphor: it is a balance-sheet liability with compound interest payable in latency, infrastructure and EBITDA.",
    paragraphs: [],
    convergence: {
      title: "The Capital ↔ Code Convergence",
      body: "Most failures in mission-critical systems do not come from unfamiliar algorithms but from a missing discipline of capital. Oversized architectures waste cloud spend; poorly drawn microservices create relational contention and contract-cancellation risk.",
      facts: [
        { label: "CONVERGENCE", value: "15+ years finance + 7+ years systems" },
        { label: "TECHNICAL DEBT", value: "Auditable balance-sheet liability" },
        { label: "p99 LATENCY", value: "< 10ms in continuous production" },
      ],
    },
    quote: {
      text: "If you cannot measure the cost per message processed on the balance sheet, you do not have an architecture; you have a high-risk bet.",
      attribution: "— Marcelino Sandroni Dias",
    },
    blueprint: {
      label: "// BLUEPRINT: HIGH-THROUGHPUT DISTRIBUTED PIPELINE",
      volume: "100M+ MSGS/DAY",
      stages: [
        { index: "STAGE 01", name: "Kafka Broker", metric: "100M msgs/day", tag: "Partitioned" },
        { index: "STAGE 02", name: "Go Workers", metric: "< 0.1ms overhead", tag: "Zero-Allocation" },
        { index: "STAGE 03", name: "pgvector / RAG", metric: "HNSW Index", tag: "Multi-LLM Swarm" },
        { index: "STAGE 04", name: "ClickHouse", metric: "Columnar OLAP", tag: "p99 < 10ms" },
        { index: "STAGE 05", name: "C-Level Cockpit", metric: "Sub-second sync", tag: "Realtime FinOps" },
      ],
      flowLabel: "// REALTIME EXECUTION FLOW:",
      flow: "Events arrive through a partitioned Kafka broker keyed by public contract and dynamic-balancing consumers. Go-compiled workers handle sanitization, deduplication and deterministic routing. Semantic indexing runs in pgvector alongside sub-second analytical consolidation in ClickHouse, feeding executive dashboards with no relational contention.",
    },
  },

  stack: {
    id: "arsenal",
    kicker: "// TECH STACK",
    title: "Six strategic fronts, one decision per problem",
    note: "Specialized categories aligned with executive engineering. Every technology listed reflects real production use on critical systems, with architectural rigor and technical depth.",
    filter: {
      label: "FILTER BY MATURITY:",
      levels: [
        { id: "all", label: "All", hint: "100%" },
        { id: "junior", label: "Junior", hint: "Base" },
        { id: "pleno", label: "Mid-level", hint: "Core" },
        { id: "senior", label: "Senior", hint: "Production" },
        { id: "staff", label: "Staff", hint: "Leadership" },
        { id: "principal", label: "Principal", hint: "Architecture" },
      ],
    },
    clusters: [
      {
        id: "frontend",
        title: "Frontend & UI",
        description:
          "Enterprise microfrontends, accessible design systems and high-frequency rendering with no performance regression.",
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
        title: "Backend Core & Execution",
        description:
          "Deep command of compiled and concurrent languages for high-throughput, fault-tolerant microservices.",
        icon: "server",
        accent: "secondary",
        items: [
          "Go",
          "Java (Spring Boot)",
          "C# (.NET Core)",
          "Node.js (NestJS)",
          "Python",
          "Microservices",
          "Clean Arch",
          "DDD",
        ],
      },
      {
        id: "architecture",
        title: "Architecture, APIs & Messaging",
        description:
          "Low-latency distributed patterns, transactional decoupling with partition tolerance and strict contracts.",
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
        title: "Data & High-Volume Stores",
        description:
          "Columnar, relational and in-memory modeling for analytics, streaming and transactional persistence with robust replication.",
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
          "Elastic containerized infrastructure, end-to-end observability and continuous delivery pipelines with cost containment.",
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
        title: "Artificial Intelligence & GenAI",
        description:
          "Production AI engineering, autonomous swarm orchestration, contextual RAG retrieval and edge inference.",
        icon: "cpu",
        accent: "secondary",
        items: [
          "LLM Integration (OpenAI, Claude, Gemini)",
          "RAG",
          "pgvector",
          "Qdrant",
          "TensorRT",
          "LangChain",
          "Autonomous Agents",
          "AI Code Review",
        ],
      },
    ],
  },

  /**
   * Applied AI paradigm — determinism over chatbot (Stitch Redesign §4).
   */
  aiParadigm: {
    id: "ia-producao",
    kicker: "// APPLIED AI PARADIGM: BEYOND THE CHATBOT, DETERMINISTIC ENGINEERING",
    title: "Production AI Engineering:",
    titleAccent: "Hard Contracts, Telemetry & Autonomous Swarms",
    note: "Every model call in a corporate system needs guaranteed structured output, deterministic verification and a hard cost ceiling.",
    cards: [
      {
        index: "01.",
        title: "Generative AI Without Audit is a Financial Liability",
        body: "Chatbots without schema contracts are cost traps. In corporate systems, every model call needs guaranteed structured output (strict JSON Schema), deterministic type checking, programmatic fallback and a hard cost-per-token ceiling.",
        tags: ["DETERMINISTIC SCHEMA", "CIRCUIT BREAKER", "COST-PER-TOKEN LIMIT"],
      },
      {
        index: "02.",
        title: "Multi-Agent Swarms & Autonomous RAG",
        body: "Isolated agents fail on high-complexity problems. Swarm architecture splits work across dedicated agents: one agent synthesizes intent, a second validates fiscal compliance rules and a third runs vectorized queries on pgvector or Qdrant with cross-encoder re-ranking.",
        tags: ["STRICT FUNCTION CALLING", "TENSORRT OPTIMIZATION", "LANGCHAIN / LANGGRAPH"],
      },
    ],
    code: {
      caption: "// Telemetry & Schema",
      filename: "agent_contract.py",
      stack: "PYDANTIC V2 · PYTHON 3.12",
      lines: [
        "from pydantic import BaseModel, Field",
        "from typing import Literal, List",
        "",
        "# Deterministic contract for financial audit",
        "class FinancialAuditResponse(BaseModel):",
        '    contract_id: str = Field(..., pattern=r"^CT-[0-9]{6}$")',
        "    risk_score: float = Field(..., ge=0.0, le=1.0)",
        '    verdict: Literal["APPROVED", "FLAGGED", "REJECTED"]',
        "    anomalies: List[str] = Field(default_factory=list)",
        "    latency_ms: float",
        "    cost_usd: float",
        "",
        "# Active telemetry in production",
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
    title: "End-to-End Mastery: From Capital to Code",
    note: "Six pillars of autonomous execution and senior technical leadership. No communication gap between corporate strategy and production delivery.",
    pillars: [
      {
        id: "capital",
        index: "01",
        kicker: "// BALANCE SHEET & ROI",
        tag: "GOVERNANCE",
        title: "Business, Finance & ROI",
        body: "More than 15 years of corporate financial governance and audit. Infrastructure cost priced as a balance-sheet liability instead of an intuitive estimate, with strict FinOps discipline and efficient capital allocation.",
        facts: [
          { label: "IMPACT", value: "R$ 24M saved / year" },
          { label: "EFFICIENCY", value: "-83% closing time" },
        ],
        icon: "account",
      },
      {
        id: "distributed",
        index: "02",
        kicker: "// DISTRIBUTED CORE",
        tag: "HIGH VOLUME",
        title: "Distributed Systems & High Volume",
        body: "Event-driven microservice architecture in Go, Java Spring and .NET Core. ClickHouse analytical clusters, partitioned Apache Kafka and delivery guarantees with p99 edge latency under 10ms.",
        facts: [
          { label: "VOLUME", value: "100M+ msgs / day" },
          { label: "LATENCY", value: "p99 < 10ms (ClickHouse)" },
        ],
        icon: "server",
      },
      {
        id: "agents",
        index: "03",
        kicker: "// AI & AGENTS",
        tag: "REAL INFERENCE",
        title: "AI Engineering & Autonomous Agents",
        body: "Orchestration of autonomous swarms, RAG contextual retrieval with pgvector and Qdrant, corporate multi-LLM integration and high-speed computer vision pipelines with TensorRT-accelerated inference.",
        facts: [
          { label: "ACCURACY", value: "100% license plate accuracy" },
          { label: "FRAMEWORKS", value: "TensorRT, LangChain, RAG" },
        ],
        icon: "cpu",
      },
      {
        id: "fullstack",
        index: "04",
        kicker: "// FULL-STACK & UI",
        tag: "PERFORMANCE",
        title: "Full-Stack Engineering & Experience",
        body: "Resilient microfrontends in React, Next.js (RSC/SSR), Angular and cross-platform mobile apps in Flutter and React Native. Corporate design systems built and scaled with Storybook documentation and no visual regression.",
        facts: [
          { label: "ACCELERATION", value: "40% less dev time" },
          { label: "SYSTEM", value: "50+ components / 15+ apps" },
        ],
        icon: "devices",
      },
      {
        id: "cloud",
        index: "05",
        kicker: "// CLOUD & SRE",
        tag: "ZERO-DOWNTIME",
        title: "Cloud, DevOps & Resilient SRE",
        body: "Declarative infrastructure with Terraform and Kubernetes orchestration (Helm, HPA) on AWS, Azure and GCP. Distributed observability with OpenTelemetry, zero-downtime deploys and automated rollbacks in < 2 min.",
        facts: [
          { label: "SPEED", value: "Deploy from 4h to 15min" },
          { label: "INFRA COST", value: "-50% cloud cost" },
        ],
        icon: "cloud",
      },
      {
        id: "lead",
        index: "06",
        kicker: "// TECH LEAD",
        tag: "EXECUTION",
        title: "Leadership, Product & Process",
        body: "Fluent communication in the language of the C-level and board. Technical mentoring, continuous removal of operational bottlenecks, an automated testing culture and a predictable delivery pace without turnover.",
        facts: [
          { label: "ONBOARDING", value: "From 3 months to 3 weeks" },
          { label: "MANAGEMENT", value: "Teams of 10+ devs, QAs and PMs" },
        ],
        icon: "shield",
      },
    ],
    cta: {
      kicker: "// DETAILED PROFESSIONAL HISTORY",
      title: "Looking for the company-by-company history with every role?",
      note: `The full track record (${CAREER_HISTORY.map((entry) => entry.company["en-US"]).join(", ")}) is documented with complete metrics in the structured resume.`,
      primaryAction: { label: "HIRE FOR THE TEAM", href: "#contact", icon: "arrow-right" },
      secondaryAction: { label: "REQUEST FULL RESUME (PDF)", href: resumePath("en-US"), icon: "download" },
    },
  },

  /**
   * BNP Paribas case study (Stitch Redesign §6).
   */
  caseStudy: {
    id: "estudo-de-caso",
    kicker: "// PAYMENTS ARCHITECTURE & AI: SCALE IN INSTITUTIONAL MARKETS",
    title: "Real Case Study: BNP Paribas",
    note: "Modernization of a critical banking ecosystem for real-time payments and intelligent fund orchestration with AI, Kafka and zero tolerance for transactional failure.",
    stats: [
      {
        label: "PAYMENT SETTLEMENT",
        value: "D+1 → Real Time",
        detail: "Zero latency bottleneck",
      },
      {
        label: "ASSETS UNDER MANAGEMENT",
        value: "+45%",
        detail: "Portfolio expansion in 1 year",
      },
      {
        label: "QUALITY & TESTING",
        value: "95%+ coverage",
        detail: "CI/CD and zero production drift",
      },
    ],
    blocks: [
      {
        title: "THE BANKING CHALLENGE / DOMAIN:",
        body: "Modernization of critical legacy monoliths (COBOL, VB and C#) into Java Spring Boot and domain-driven microservices (DDD) with Hexagonal Architecture, integrating B3, ETFs and institutional settlement.",
      },
      {
        title: "DISTRIBUTED SYSTEMS & EVENTS:",
        body: "Distributed event pipeline over Apache Kafka and Kubernetes with transactional idempotency, high-throughput messaging and partition tolerance, removing manual reconciliation and saving R$ 500k per year.",
      },
      {
        title: "AI, TESTING & PRODUCTIVITY:",
        body: "Automated three-layer test pipelines with over 95% coverage, AI agents assisting code reviews and validating banking schema contracts, accelerating the delivery cycle from months to D0 (same day).",
      },
    ],
    panel: {
      label: "KAFKA PIPELINE + HEXAGONAL ARCHITECTURE",
      status: "STATUS: CRITICAL PRODUCTION",
      flowLabel: "// ARCHITECTURE & SETTLEMENT LATENCY",
      before: { label: "Legacy Monolith", value: "D+1 (Nightly Batch)" },
      after: { label: "Event-Driven + Go/Java", value: "Real Time" },
      note: "Decoupled architecture through ports and adapters (Hexagonal), fully isolating financial business rules from brokers, banking providers and B3 gateways.",
      tags: [
        "Java Spring Boot",
        "Apache Kafka",
        "Kubernetes",
        "Hexagonal Architecture",
        "Coverage > 95%",
        "AI Review Assistance",
      ],
      facts: [
        { label: "UPTIME", value: "95% → 100%" },
        { label: "SETTLEMENT", value: "24h → < 1s" },
        { label: "TEST COVERAGE", value: "95%+ automated" },
      ],
    },
  },

  trackRecord: {
    id: "experience",
    kicker: "// TRACK RECORD",
    title: "Track Record: Production Systems Experience",
    note: "Every role, with what it changed and who it was for.",
    ctaLabel: "Open the full resume",
    resumeCtaLabel: "FULL RESUME",
    currentCompany: currentCareerCompany("en-US"),
    annotations: [
      {
        company: careerFacts("dgt").company["en-US"],
        impact: { label: "IMPACT", value: "R$ 24M/YEAR SAVED", accent: "primary" },
        blueprintLabel: "// ROLE STACK",
        blueprint: ["Go", "ClickHouse", "Kafka", "RabbitMQ", "Kubernetes", ".NET Core"],
        teamLine: "LEADERSHIP: 10 PEOPLE (DEV, QA, BA, PO, PM) // CLIENTS: DGT",
      },
      {
        company: careerFacts("bnp").company["en-US"],
        impact: { label: "ASSETS UNDER MANAGEMENT", value: "+45% IN 1 YEAR", accent: "primary" },
        blueprintLabel: "// ROLE STACK",
        blueprint: ["Java Spring", "Angular", "Kafka", "Kubernetes", "Jenkins", "Docker"],
        teamLine: "SQUAD: 8 DEVS // 95%+ TEST COVERAGE // B3 AND ETFs",
      },
      {
        company: careerFacts("itau").company["en-US"],
        impact: { label: "SCALE", value: "+R$ 100 BILLION IN CUSTODY", accent: "primary" },
        blueprintLabel: "// ROLE STACK",
        blueprint: [".NET Core", "Flutter", "Angular", "AWS", "Messaging"],
        teamLine: "MULTIDISCIPLINARY SQUAD: 9 PEOPLE",
      },
      {
        company: careerFacts("zup").company["en-US"],
        impact: { label: "CLOUD COST", value: "-50% INFRA", accent: "secondary" },
        blueprintLabel: "// ROLE STACK",
        blueprint: ["TypeScript", "AWS", "Serverless", "React", "Python"],
        teamLine: "PROMOTED FROM JUNIOR TO MID IN 3 MONTHS // 80% OF PROJECTS AHEAD OF SCHEDULE",
      },
      {
        company: careerFacts("contabilizei").company["en-US"],
        impact: { label: "MONTHLY CLOSE", value: "30 → 5 DAYS (-83%)", accent: "primary" },
        blueprintLabel: "// DISCIPLINES",
        blueprint: [
          "Integrated Accounting Systems",
          "Integration APIs",
          "Financial Dashboards",
          "Automation Tools",
          "Cloud Platforms",
        ],
        teamLine: "20+ PEOPLE REALLOCATED // PRODUCTIVITY +40%",
      },
      {
        company: careerFacts("fcap").company["en-US"],
        impact: { label: "TAX PLANNING", value: "R$ 1M/YEAR", accent: "tertiary" },
        blueprintLabel: "// DISCIPLINES",
        blueprint: [
          "Integrated Accounting Systems",
          "Financial Dashboards",
          "Advanced Spreadsheets (Macros/VBA)",
          "ERP Management Systems",
        ],
        teamLine: "R$ 2M IN INVESTMENTS // 12–15% P.A.",
      },
    ],
  },

  /**
   * How I lead.
   *
   * The track record above is achievement-dense: 24 case studies, 96 metrics, and
   * almost nothing about how a team is actually run. That is the gap a hiring
   * manager for a tech lead reads this section to close — what does he do on the
   * first day, in a code review, when a deadline is at risk.
   *
   * Every `evidence` line here is traceable to a case study already on the resume.
   * Nothing in this section is a claim that is not made somewhere else with the
   * detail to support it.
   */
  leadership: {
    id: "leadership",
    kicker: "// HOW I LEAD",
    title: "The part that is not a project",
    note: "A tech lead is judged on decisions and people, not on commits. These are the decisions and the people, with what came out of them.",
    items: [
      {
        id: "crisis",
        title: "Crises, first",
        practice:
          "A production problem is a prioritization problem before it is a technical one. I map the defects, rank them by business impact, and put the team on the critical path within hours.",
        evidence:
          "Took over a public-sector contract that was weeks from cancellation, mapped 47 critical defects in 48 hours, and shipped daily hotfixes to production until the accuracy gap closed.",
        icon: "bolt",
      },
      {
        id: "decisions",
        title: "Decisions in the open",
        practice:
          "Architecture goes through pull requests and written rationale, not hallway agreement. When I overrule the room I write down why, so the next person can disagree with the reason instead of the outcome.",
        evidence:
          "Moved a monolith onto 12 Go and .NET services with a columnar store behind it, and the split became the reference pattern other teams adopted.",
        icon: "shield",
      },
      {
        id: "reuse",
        title: "Leave the team faster than you found it",
        practice:
          "Anything solved twice gets written down once. Shared libraries, a design system and real onboarding docs are how a team stops being one person's memory.",
        evidence:
          "Onboarding went from 3 months to 3 weeks, new features 40% faster, and 50+ shared components across 15+ projects.",
        icon: "devices",
      },
      {
        id: "commercial",
        title: "Translate for the room that pays",
        practice:
          "I can defend a cost decision in the language of the balance sheet, not only in the language of the codebase. More than fifteen years of financial governance is what makes that a habit rather than a translation.",
        evidence:
          "A MySQL columnar migration turned a 30s dashboard query into 200ms and cut infrastructure load 70% — reported to leadership as time and storage, not as a benchmark.",
        icon: "verified",
      },
    ],
  },

  blog: {
    id: "blog",
    kicker: "// TECHNICAL BLOG",
    title: "Whitepapers and field notes",
    note: "DATA ENGINEERING AND TECHNICAL LEADERSHIP",
    ctaLabel: "Read all articles",
    limit: 4,
    items: [
      {
        slug: "engineering-delivery-with-ai-agents",
        category: "AI AGENTS",
        readingTimeMinutes: 9,
        title: "What changed in delivery: engineering with AI agents",
        excerpt:
          "The diff stopped being the unit of work and review became the bottleneck. What an engineer now has to master to stay accountable for the outcome.",
        ctaLabel: "READ ESSAY",
        accent: "primary",
      },
      {
        slug: "resilient-agent-swarms-on-kafka",
        category: "DISTRIBUTED SYSTEMS",
        readingTimeMinutes: 8,
        title: "Architecting resilient swarms with Kafka event streams",
        excerpt:
          "Zero-loss event brokers, partition strategies and idempotent consumers when orchestrating distributed AI agent fleets.",
        ctaLabel: "READ ESSAY",
        accent: "primary",
      },
      {
        slug: "rds-to-clickhouse-100m-messages-a-day",
        category: "DATA PLATFORMS",
        readingTimeMinutes: 12,
        title: "From RDS to ClickHouse: 100M messages/day at p99 under 10ms",
        excerpt:
          "How to eliminate concurrency contention in relational databases and move analytics to columnar storage with sub-second queries.",
        ctaLabel: "READ BENCHMARK",
        accent: "secondary",
      },
      {
        slug: "dual-core-leader-accounting-rigor",
        category: "TECHNICAL LEADERSHIP",
        readingTimeMinutes: 6,
        title: "The dual-core leader: why accounting rigor makes better software architects",
        excerpt:
          "How financial discipline converts technical debt into a calculated liability and moves development velocity from cost center to profit engine.",
        ctaLabel: "READ ESSAY",
        accent: "primary",
      },
    ],
  },

  contact: {
    id: "contact",
    kicker: "// CONTACT",
    title: "Let's talk about your hardest problem.",
    narrative:
      "Describe the problem on WhatsApp and we will develop it from there. If you would rather write, the brief below is already structured for you.",
    // See the note on the Portuguese pair in `home-pt-br.ts`: new copy, marked for
    // review, and the two locales must keep promising the same thing.
    narrativeWithoutWhatsApp:
      "Describe the problem by email and the brief below is already structured for you, so the reply can pick up the context on its first line.",
    statusNoteWithoutWhatsApp: "EMAIL // RESPONSE WITHIN 1 BUSINESS DAY",
    portalLabel: "// DIRECT CONTACT CHANNEL",
    statusNote: "WHATSAPP OR EMAIL // RESPONSE WITHIN 1 BUSINESS DAY",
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
        label: "EMAIL",
        href: "mailto:" + SITE_OWNER.email,
        value: SITE_OWNER.email,
        icon: "mail",
        external: false,
      },
      {
        id: "location",
        label: "BASE",
        href: "https://www.google.com/maps/search/?api=1&query=Fortaleza+CE+Brazil",
        value: "Fortaleza, CE · Remote worldwide",
        icon: "location",
        external: true,
      },
      {
        id: "response",
        label: "RESPONSE",
        href: "mailto:" + SITE_OWNER.email,
        value: "Real time",
        icon: "verified",
        external: false,
        link: false,
      },
    ],
    whatsapp: {
      ctaLabel: "Message on WhatsApp",
      message: WHATSAPP_MESSAGE,
    },
    brief: {
      ctaLabel: "Open structured brief",
      subject: "Technical conversation — {company}",
      bodyTemplate:
        "Hello Marcelino,\n\nCompany: {company}\nScope: {scope}\n\nGoal for the conversation:\n\nDesired timeline:\n\nThank you!",
    },
    briefing: {
      title: "Start a Strategic Dialogue",
      subtitle:
        "For technical leadership roles (Tech Lead / Principal / Staff) or high-scale architecture consulting.",
      name: { label: "Your Name and Company / Fund", placeholder: "e.g. Ana Souza — Acme Capital" },
      contact: {
        label: "Your Corporate Email or WhatsApp",
        placeholder: "you@company.com · +1 555 0...",
      },
      type: {
        label: "Opportunity Type",
        options: [
          "Executive Role (Tech Lead / Staff)",
          "Consulting / Ad-hoc",
          "Architecture & AI Diagnostic",
          "Other",
        ],
      },
      scope: {
        label: "Challenge Details / Scope",
        placeholder: "System context, volume, deadline and what needs to be decided.",
      },
      timeline: {
        label: "Timeline Estimate / Urgency",
        options: [
          "Immediate (within the month)",
          "Next weeks (15 to 45 days)",
          "Strategic Q3/Q4 Pipeline",
          "Initial mapping only",
        ],
      },
      response: {
        label: "DIRECT RESPONSE",
        value:
          "Average response time: < 24 business hours | Guaranteed reply with a prior assessment of technical fit and allocation availability.",
      },
      submitLabel: "Send Brief by Email",
      copyLabel: "Copy Brief Text",
      copiedLabel: "Text copied",
      closeLabel: "Close brief",
      textLabel: "// TEXT",
      template:
        "Hello Marcelino,\n\nName/Company: {name}\nContact: {contact}\nOpportunity type: {type}\n\nChallenge / Scope:\n{scope}\n\nTimeline: {timeline}\n",
    },
  },

  footer: {
    id: "footer",
    kicker: "// CONTACT",
    title: "Architecture, scale and financial return",
    narrative:
      "Available for strategic advisory, principal architecture consulting and fractional leadership in high-volume enterprise systems.",
    columns: [
      {
        id: "direct",
        title: "DIRECT",
        items: [
          {
            id: "session",
            label: "Schedule a conversation",
            href: "#contact",
            value: "Schedule a conversation",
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
            label: "Email",
            href: "mailto:" + SITE_OWNER.email,
            value: SITE_OWNER.email,
            icon: "mail",
            external: false,
          },
          {
            id: "resume",
            label: "Resume PDF",
            href: resumePath("en-US"),
            value: "Download PDF",
            icon: "download",
            external: false,
          },
        ],
      },
      {
        id: "networks",
        title: "NETWORKS",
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
            label: "Technical blog",
            href: blogPath("en-US"),
            value: "Whitepapers",
            icon: "document",
            external: false,
          },
        ],
      },
    ],
    legalNote: "All rights reserved.",
  },
};
