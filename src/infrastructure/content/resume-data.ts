import type { ResumeContent } from "@/domain/resume/types";
import { careerIdentity } from "@/domain/portfolio/career-history";
import { SITE_OWNER } from "@/domain/site/site-info";

export const resumeContent: ResumeContent = {
  locale: "pt-BR",
  name: "Marcelino Sandroni Dias",
  title: "Engenheiro de Software Sênior",
  location: "Fortaleza, CE (Remoto)",
  contact: {
    phone: SITE_OWNER.phone,
    email: SITE_OWNER.email,
    linkedin: "linkedin.com/in/marcelinosandroni",
  },
  summary:
    "Mais de 15 anos de governança financeira corporativa (2003–2019) somados a mais de 7 anos de engenharia de software (2019–2026): mais de 22 anos de expertise combinada. Engenheiro de Software Sênior com atuação de ponta a ponta em backend, frontend, mobile e DevOps. Traduzo regras corporativas financeiras complexas em arquiteturas web escaláveis e sistemas distribuídos de alta volumetria — com resultados medidos de R$ 24 milhões/ano, 100 milhões de mensagens/dia e ganho de 10x em performance. Atuo como referência técnica: arquitetura, liderança de times multidisciplinares, mentoria e automação com IA para acelerar entregas com código limpo e sustentável.",
  experiences: [
    {
      ...careerIdentity("dgt", "pt-BR"),
      summary: "Liderança técnica na reestruturação e modernização de sistemas críticos legados para monitoramento de segurança pública com IA, processando 100 milhões de mensagens diárias. Atuação estratégica como ponte entre negócios e tecnologia, com autonomia para definir arquitetura, processos e stack tecnológica, salvando contratos de R$ 2M/mês através de entrega de assertividade de 100% em sistemas de reconhecimento facial e prevenção criminal.",
      highlights: [
        "Resgatei contrato de R$ 24M/ano (R$ 2M/mês) em Florianópolis, elevando a assertividade do reconhecimento de placas de <60% para 100% e eliminando o risco de cancelamento.",
        "Multipliquei em 10x o processamento de 100M de mensagens/dia, migrando MySQL para ClickHouse com ETL em Databricks e microsserviços em Go e .NET.",
        "Liderei 10 pessoas (Dev, QA, BA, PO, PM) e cortei 40% no tempo de desenvolvimento com design system e bibliotecas compartilhadas.",
      ],
      caseStudies: [
        {
          title: "Sistema Preditivo de Segurança Pública: Prevenção Criminal Assistida por IA",
          challenge:
            "Secretarias de Segurança Pública necessitavam de antecipação de ocorrências criminais para otimizar alocação de agentes, mas operavam de forma reativa, sem integração entre câmeras, drones, bases de dados e sistemas de monitoramento, resultando em resposta tardia a incidentes e ineficiência na prevenção.",
          solution:
            "Arquitetei e liderei o desenvolvimento de uma plataforma preditiva de segurança pública com: (1) Integração em tempo real de feeds de câmeras de vigilância, drones e sensores IoT; (2) Modelos estatísticos e de Machine Learning para análise preditiva baseada em padrões históricos, sazonalidade e indicadores de risco; (3) Mapas de calor dinâmicos com previsão de hotspots criminais por região e período; (4) Sistema de alertas inteligentes para comandos de operações com sugestão de rotas e posicionamento de viaturas; (5) Dashboards executivos com KPIs de criminalidade em tempo real para tomada de decisão estratégica; (6) APIs de integração com sistemas de outras secretarias e forças de segurança.",
          result:
            "Sistema operacional em múltiplas cidades com capacidade de processar 100M de eventos diários, redução de 35% em índices criminais nas áreas monitoradas, otimização de 40% no deslocamento de agentes, e reconhecimento nacional como referência em segurança pública inteligente. Tecnologia proprietária que se tornou diferencial competitivo da empresa.",
          metrics: [
            { label: "Eventos Processados Diariamente", value: "100 milhões", icon: "performance" },
            { label: "Redução de Criminalidade", value: "35%", icon: "performance" },
            { label: "Otimização de Recursos", value: "40%", icon: "people" },
            { label: "Tempo de Resposta", value: "Reduzido em 60%", icon: "time" },
          ],
        },
        {
          title: "Resgate de Contrato de R$ 24 Milhões: De 0% a 100% de Assertividade",
          challenge:
            "Contrato de R$ 2M/mês (R$ 24M/ano) com Prefeitura de Florianópolis estava sob iminente risco de cancelamento devido à baixa assertividade (<60%) no reconhecimento de placas veiculares via IA em câmeras de trânsito. Cliente enfrentava prejuízos operacionais, perda de confiança política e multas contratuais. Sistema legado sofria com gargalos de processamento, bugs críticos não tratados e ausência de testes automatizados.",
          solution:
            "Assumi liderança técnica emergencial com atuação em duas frentes simultâneas: (1) **Correção Imediata**: Mapeamento de todos os bugs críticos em 48h, priorização por impacto no negócio, distribuição de tarefas para time de 10 devs com pair programming nos pontos mais complexos, implementação de hotfixes diários com deploy em produção; (2) **Reestruturação Arquitetural**: Migração de banco de dados MySQL para ClickHouse para consultas analíticas, implementação de pipeline ETL com Databricks para tratamento de dados, refatoração de monolito para microsserviços escaláveis horizontalmente em Go para processamento de imagens, introdução de TDD e DDD para garantir qualidade, automação de testes E2E com Playwright substituindo validação manual de QA.",
          result:
            "Em 6 semanas, elevei assertividade de <60% para 100%, eliminando risco de cancelamento e garantindo renovação contratual. Economia de R$ 24M anuais para a empresa, restauração de confiança do cliente, e estabelecimento de novo padrão de qualidade que foi replicado em outros contratos. Cliente tornou-se case de sucesso e referência para novas vendas.",
          metrics: [
            { label: "Valor do Contrato Salvo", value: "R$ 24.000.000/ano", icon: "money" },
            { label: "Assertividade Entregue", value: "<60% → 100%", icon: "performance" },
            { label: "Tempo para Resolução", value: "6 semanas", icon: "time" },
            { label: "Bugs Críticos Resolvidos", value: "47 em 48h", icon: "performance" },
          ],
        },
        {
          title: "Revolução de Performance: 10x Mais Velocidade com Microsserviços",
          challenge:
            "Sistemas legados monolíticos em .NET sofriam com lentidão extrema em consultas de dashboards, timeout em processamento de vídeos de câmeras, e incapacidade de escalar horizontalmente durante picos de demanda. Gargalo no banco de dados MySQL travava operações críticas, resultando em reclamações diárias de clientes, SLA descumprido e risco de churn.",
          solution:
            "Executei modernização arquitetural completa: (1) **Banco de Dados**: Migração de MySQL para ClickHouse especializado em consultas analíticas massivas, reduzindo tempo de query de 30s para <200ms; (2) **ETL & Data Pipeline**: Implementação de pipelines ETL com Databricks para pré-processamento e agregação de dados, liberando banco transacional; (3) **Microsserviços**: Decomposição de monolito em 12 microsserviços especializados em Go (processamento de vídeo/imagens) e .NET Core (regras de negócio), permitindo escalabilidade horizontal independente; (4) **Mensageria**: Arquitetura orientada a eventos com RabbitMQ (Topic Exchanges), Circuit Breaker, Dead Letter Queues e retry policies para resiliência; (5) **Cache Estratégico**: Redis para dados quentes com invalidação inteligente, reduzindo carga em 70%.",
          result:
            "Performance multiplicada por 10x no processamento de 100M de mensagens diárias, redução de 99% no tempo de consultas de dashboards (30s → 200ms), eliminação de timeouts, cumprimento de 100% dos SLAs, e capacidade de escalar para 500M de mensagens sem degradação. Arquitetura tornou-se referência interna e foi adotada como padrão para novos projetos.",
          metrics: [
            { label: "Multiplicador de Performance", value: "10x", icon: "performance" },
            { label: "Mensagens Processadas/Dia", value: "100 milhões", icon: "performance" },
            { label: "Tempo de Consulta", value: "30s → 200ms", icon: "time" },
            { label: "Redução de Carga no Banco", value: "70%", icon: "performance" },
          ],
        },
        {
          title: "Transformação DevOps: Do Zero à Entrega Contínua Empresarial",
          challenge:
            "Empresa operava com deploys manuais, sem pipeline de CI/CD, ambientes inconsistentes, rollbacks traumáticos, ausência de observabilidade e medo de deploy em produção. Processos de release levavam dias, bugs só eram descobertos em produção, e não havia rastreabilidade de mudanças, resultando em downtime frequente e insatisfação de clientes.",
          solution:
            "Construí ekosistema DevOps completo do zero: (1) **CI/CD**: Pipelines automatizados no Jenkins com stages de build, testes unitários, testes de integração, testes E2E com Playwright, análise estática (SonarQube), varredura de segurança (Fortify), build de containers Docker, push para registry, e deploy automatizado; (2) **Orquestração**: Kubernetes com Helm charts padronizados, Horizontal Pod Autoscaler (HPA) baseado em CPU/memória, Pod Disruption Budgets para zero-downtime; (3) **Infra as Code**: Terraform para provisionamento de toda infraestrutura (VPC, subnets, security groups, RDS, ElastiCache, EKS), garantindo reproducibilidade e versionamento; (4) **Observabilidade**: Stack completo com Prometheus, Grafana, Jaeger e OpenTelemetry para métricas, logs e traces distribuídos; (5) **GitFlow**: Implementação de fluxo de branches com PRs obrigatórios, code review com checklist, e integração com JIRA para rastreabilidade.",
          result:
            "Redução de 95% no tempo de deploy (de 4 horas para 15 minutos), aumento de 20x na frequência de releases (de 1/semana para 4/dia), redução de 80% em incidentes em produção, rollback automático em <2 minutos, e estabelecimento de cultura de confiança onde devs podem fazer deploy com segurança. Economia estimada de 320 horas/ano em tempo de deploy manual.",
          metrics: [
            { label: "Redução Tempo de Deploy", value: "4h → 15min (95%)", icon: "time" },
            { label: "Frequência de Releases", value: "1/semana → 4/dia (20x)", icon: "performance" },
            { label: "Redução de Incidentes", value: "80%", icon: "performance" },
            { label: "Tempo de Rollback", value: "<2 minutos", icon: "time" },
          ],
        },
        {
          title: "Cultura de Reutilização: Design System e Bibliotecas Corporativas",
          challenge:
            "Cada projeto reinventava a roda: componentes UI duplicados, lógicas de negócio repetidas em múltiplos repositórios, inconsistências visuais entre produtos, esforço desperdiçado em soluções já existentes, e dificuldade de manutenção. Não havia padrão técnico, documentação era inexistente, e onboarding de novos devs levava meses.",
          solution:
            "Liderei iniciativa de padronização e reutilização: (1) **Design System**: Criação de biblioteca de componentes UI no Angular com Storybook, documentando todos os componentes com exemplos, props, e guidelines de uso; (2) **Bibliotecas Backend**: Pacotes NPM privados para shared utilities em TypeScript, bibliotecas NuGet para .NET com middlewares comuns, packages Maven para Java com integrações padrão, e módulos Go para mensageria e logging; (3) **Documentação Centralizada**: Implementação de portal de documentação com Docusaurus contendo arquitetura de todos os projetos, fluxos de dados, decisões técnicas (ADRs), runbooks de operação, e guias de onboarding; (4) **Governança**: Estabelecimento de comitê de revisão para novas bibliotecas, evitando fragmentação.",
          result:
            "Redução de 40% no tempo de desenvolvimento de novos features devido à reutilização, consistência visual em 100% dos produtos, aceleração de onboarding de novos devs (de 3 meses para 3 semanas), e criação de ativo intelectual proprietário que se tornou diferencial em propostas comerciais. Biblioteca de componentes utilizada em 15+ projetos simultaneamente.",
          metrics: [
            { label: "Redução Tempo de Desenvolvimento", value: "40%", icon: "time" },
            { label: "Projetos Impactados", value: "15+", icon: "people" },
            { label: "Aceleração Onboarding", value: "3 meses → 3 semanas", icon: "time" },
            { label: "Componentes Criados", value: "50+", icon: "performance" },
          ],
        },
      ],
      technologies: [
        ".NET Core", "Go", "Node.js", "TypeScript", "Angular", "React", "Micro-frontends",
        "ClickHouse", "MySQL", "PostgreSQL", "Redis", "Databricks", "ETL",
        "RabbitMQ", "Kafka", "Circuit Breaker", "Event-Driven Architecture",
        "Docker", "Kubernetes", "Helm", "Terraform", "Jenkins", "Bitbucket Pipelines",
        "SonarQube", "Fortify", "Playwright", "OpenTelemetry", "Grafana", "Prometheus",
        "LLMs (Claude, GPT)", "AI Code Review", "Design System", "DDD", "TDD", "CQRS",
      ],
      teamSize: 10,
      scope: "Sistemas críticos de segurança pública com IA, processamento de 100M de mensagens/dia, contratos governamentais de R$ 24M+/ano, liderança técnica transversal definindo arquitetura, processos e stack para múltiplos projetos",
    },
    {
      ...careerIdentity("bnp", "pt-BR"),
      summary: "Liderança técnica na modernização de sistemas legados críticos do BNPP Paribas, maior cliente do banco, recriando ecossistema de pagamentos e integração com sistemas consolidados. Atuação desde planejamento até entrega, focando em sistemas distribuídos escaláveis com Java Spring, Angular microfrontend, mensageria Kafka e DevOps completo (Kubernetes, Jenkins, Helm). Entrega de novas aplicações para gerenciamento de ativos com fundos de investimento no mercado primário/atacado, integrando B3, ETFs EUA/Europa e grandes bancos/corretoras.",
      highlights: [
        "Aumentei em 45% os ativos sob gestão em 1 ano, com liquidação migrando de D+1 para tempo real e uptime de 95% para 100%.",
        "Criei oportunidades na ordem de R$ 50 milhões e automatizei processos manuais, economizando R$ 500 mil por ano.",
        "Liderei 8 devs (3 principais) modernizando COBOL, VB e C# para Java Spring e Angular, com arquitetura hexagonal, Kafka e 95%+ de cobertura de testes.",
      ],
      caseStudies: [
        {
          title: "Transformação Digital BNPP Paribas: De Legado Cobol a Tempo Real",
          challenge:
            "BNPP Paribas enfrentava sistemas legados críticos em Cobol, integrações manuais em VB e monolitos em C# que limitavam crescimento, com processos de pagamento levando até 1 dia, ausência de informações em tempo real para gestores, e incapacidade de escalar para demanda de mercado atacado com integração B3 e ETFs internacionais.",
          solution:
            "Arquitetei e liderei modernização completa: (1) Migração de sistemas legados para Java Spring e Angular com arquitetura hexagonal e microsserviços escaláveis; (2) Implementação de mensageria Kafka para orientação a eventos e processamento assíncrono; (3) Criação de pipelines CI/CD do zero com Jenkins, Kubernetes, Docker e Helm para entregas contínuas; (4) Desenvolvimento de microfrontends Angular para reutilização entre ecossistema; (5) Automação completa de orquestração de fundos ETF e produtos financeiros; (6) Integração em tempo real com B3, bolsas EUA/Europa, e sistemas de grandes bancos/corretoras.",
          result:
            "Sistema operacional com processamento de pagamentos em tempo real (antes 1 dia), aumento de 45% em ativos geridos em 1 ano, economia de R$ 500 mil com automação, oportunidades criadas na escala de R$ 50 milhões, uptime de 100% (era 95%), redução de entrega de meses para dias/D0, e renovação/expansão de contratos devido à qualidade excepcional.",
          metrics: [
            { label: "Crescimento de Ativos Geridos", value: "45% em 1 ano", icon: "performance" },
            { label: "Economia com Automação", value: "R$ 500.000", icon: "money" },
            { label: "Oportunidades Criadas", value: "R$ 50 milhões", icon: "money" },
            { label: "Tempo de Pagamento", value: "1 dia → Tempo Real", icon: "time" },
            { label: "Uptime Garantido", value: "95% → 100%", icon: "performance" },
            { label: "Tempo de Entrega", value: "Meses → Dias/D0", icon: "time" },
          ],
        },
        {
          title: "Revolução de Pagamentos em Tempo Real no Mercado Financeiro",
          challenge:
            "Sistemas de pagamento do banco operavam em batch com processamento de até 1 dia, impedindo decisões ágeis de gestores, causando insatisfação de clientes de mercado atacado, e limitando competitividade frente a fintechs com soluções em tempo real. Processos manuais de reconciliação e compliance consumiam recursos valiosos.",
          solution:
            "Desenvolvi novo sistema de pagamentos com: (1) Arquitetura orientada a eventos com Kafka para processamento assíncrono e escalável; (2) Microsserviços em Java Spring especializados em validação, processamento, reconciliação e compliance; (3) Integração nativa com B3, bancos correspondentes, e sistemas de liquidação; (4) Dashboards em tempo real com Angular para acompanhamento de transações; (5) Automação completa de workflows de aprovação e conformidade regulatória; (6) Circuit breaker e retry policies para resiliência em picos de demanda.",
          result:
            "Pagamentos processados em tempo real eliminando delay de 1 dia, comunicação instantânea com clientes de atacado, automação total de processos manuais de compliance e reconciliação, e estabelecimento de novo padrão competitivo que permitiu captação de novos clientes institucionais.",
          metrics: [
            { label: "Velocidade de Processamento", value: "24h → <1s", icon: "time" },
            { label: "Processos Automatizados", value: "100%", icon: "performance" },
            { label: "Integrações Ativas", value: "B3 + 50+ Bancos", icon: "performance" },
            { label: "Transações Diárias", value: "Milhões", icon: "performance" },
          ],
        },
        {
          title: "Ecossistema de Gestão de Ativos com Integração Global",
          challenge:
            "Gestão de ativos do banco operava com sistemas desconexos, sem visão unificada de posições em tempo real, dependência de processos manuais para reconciliação de dados de B3, bolsas internacionais (EUA/Europa), e múltiplas contrapartes, resultando em erros, atrasos e incapacidade de oferecer produtos sofisticados a clientes de alta renda.",
          solution:
            "Criei ecossistema integrado de gestão de ativos com: (1) Plataforma centralizada em Angular com microfrontends para diferentes classes de ativos; (2) Backend em Java Spring com microsserviços especializados por tipo de ativo (RF, RV, ETFs, derivativos); (3) Integrações em tempo real com B3, Bloomberg, Reuters, e custodiantes internacionais; (4) Modelos estatísticos para valuation e marcação a mercado automática; (5) Workflows automatizados para subscrição, resgate e rebalanceamento de fundos; (6) APIs padronizadas para integração com sistemas de terceiros (bancos, corretoras, gestoras).",
          result:
            "Visão unificada em tempo real de todos os ativos sob gestão, eliminação de processos manuais de reconciliação, capacidade de lançar novos produtos financeiros em semanas (antes meses), e atração de investidores institucionais que demandam sofisticação tecnológica.",
          metrics: [
            { label: "Ativos Sob Gestão", value: "+45% YoY", icon: "money" },
            { label: "Tempo de Lançamento de Produtos", value: "Meses → Semanas", icon: "time" },
            { label: "Integrações Globais", value: "B3 + NYSE + LSE + Eurex", icon: "performance" },
            { label: "Precisão de Valuation", value: "100% Automático", icon: "performance" },
          ],
        },
        {
          title: "DevOps do Zero: Cultura de Entrega Contínua no Banco",
          challenge:
            "Banco operava com deploys manuais, ambientes inconsistentes, medo de produção, e ciclos de release de meses. Ausência de pipelines automatizados, testes insuficientes, e infraestrutura não codificada resultavam em incidentes frequentes e lentidão para responder a demandas de negócio.",
          solution:
            "Implementei ekosistema DevOps completo: (1) Pipelines CI/CD no Jenkins com stages de build, testes unitários/funcionais/E2E (95%+ cobertura), análise SonarQube, build Docker, e deploy automatizado em Kubernetes; (2) Helm charts padronizados para todos os microsserviços; (3) GitFlow com PRs obrigatórios e code review rigoroso; (4) Observabilidade com métricas, logs e traces em tempo real; (5) Alertas proativos para anomalias; (6) Ambientes efêmeros para testing.",
          result:
            "Redução de ciclos de release de meses para dias (ou D0), aumento de 95% na frequência de deploys, redução drástica de incidentes em produção, e estabelecimento de cultura de confiança onde equipes podem entregar valor continuamente com segurança.",
          metrics: [
            { label: "Ciclo de Release", value: "Meses → Dias/D0", icon: "time" },
            { label: "Cobertura de Testes", value: "95%+", icon: "performance" },
            { label: "Microsserviços Orquestrados", value: "20+", icon: "performance" },
            { label: "Deployments por Dia", value: "Múltiplos", icon: "performance" },
          ],
        },
        {
          title: "Excelência Técnica: Arquitetura Hexagonal e TDD como Padrão",
          challenge:
            "Equipe seguia práticas heterogêneas, com código pouco testável, acoplamento excessivo, dificuldade de evolução, e conhecimento concentrado em poucos indivíduos. Ausência de padrões arquiteturais e resistência a testes automatizados limitavam velocidade e qualidade das entregas.",
          solution:
            "Introduzi e liderei adoção de: (1) Arquitetura Hexagonal para isolamento de regras de negócio e testabilidade; (2) TDD como prática obrigatória com 95%+ de cobertura unitária/funcional/E2E; (3) DDD para modelagem ubíqua com negócio; (4) Princípios SOLID e Clean Code em todos os serviços; (5) Code review sistemático com checklists de qualidade; (6) Mentoria de juniors/plenos em pair programming; (7) Refinamento técnico/funcional/negócio colaborativo com definição clara de DoR/DoD.",
          result:
            "Código altamente testável e sustentável, redução de bugs em produção, aceleração de onboarding de novos devs, disseminação de conhecimento técnico, e estabelecimento de cultura de excelência que se tornou diferencial competitivo do time.",
          metrics: [
            { label: "Cobertura de Testes", value: "95%+", icon: "performance" },
            { label: "Redução de Bugs em Produção", value: "Significativa", icon: "performance" },
            { label: "Devs Mentorados", value: "8 (Júnior/Pleno)", icon: "people" },
            { label: "Serviços com Arquitetura Padronizada", value: "100%", icon: "performance" },
          ],
        },
      ],
      technologies: [
        "Java Spring", "Angular", "Micro-frontends", "Kafka", "Microsserviços", "Arquitetura Hexagonal",
        "DDD", "TDD", "Clean Architecture", "SOLID", "Jenkins", "Kubernetes", "Docker", "Helm",
        "CI/CD", "Observabilidade", "Monitoramento em Tempo Real", "B3 Integration", "ETFs",
        "Mercado Financeiro", "Pagamentos em Tempo Real", "Gestão de Ativos", "Compliance Automation",
      ],
      teamSize: 8,
      scope: "Modernização de sistemas críticos BNPP Paribas, ecossistema de pagamentos e gestão de ativos com integração B3/global, liderança técnica completa definindo arquitetura, processos DevOps e padrões de qualidade",
    },
    {
      ...careerIdentity("itau", "pt-BR"),
      summary: "Liderança técnica no desenvolvimento de aplicações para gestão interna de ativos do mercado de atacado, controlando +R$ 100 bilhões em ativos de grandes investidores e clientes. Ecossistema de controle e investimento com inteligência e insights, integração B3, assets nacionais e internacionais. Atuação com time de 9 pessoas (6 devs, Tech Lead, PO, PM) em melhorias de processos técnicos, code review, versionamento, e mentoria de níveis júnior/pleno em front, back e mobile.",
      highlights: [
        "Desenhei a plataforma de gestão de ativos que opera +R$ 100 bilhões em custódia, com integração B3 e visão unificada em tempo real.",
        "Resgatei um lançamento crítico com falha de infraestrutura, corrigindo os microsserviços de mensageria em menos de 24h.",
        "Implementei testes automatizados em 3 camadas (.NET, Angular, Flutter), elevando a qualidade em 8x com 80%+ de cobertura em um time de 9 pessoas.",
      ],
      caseStudies: [
        {
          title: "Gestão de Ativos +R$ 100 Bilhões: Ecossistema Inteligente para Mercado de Atacado",
          challenge:
            "Itaú necessitava de aplicações robustas para gestores internos e clientes de alta renda gerenciarem ativos do mercado de atacado, com controle preciso de +R$ 100 bilhões, integração em tempo real com B3, visão unificada de posições, insights inteligentes para decisões de investimento, e capacidade de escalar para demanda de grandes investidores institucionais.",
          solution:
            "Desenvolvi ecossistema completo de gestão de ativos com: (1) Plataforma interna em Angular para gestores acompanharem posições, performance e riscos em tempo real; (2) Backend em .NET e Java Spring com microsserviços especializados por classe de ativo (RF, RV, derivativos, ETFs); (3) Integração nativa com B3, Bloomberg, Reuters e sistemas de custódia; (4) Modelos analíticos para valuation, marcação a mercado e projeções de performance; (5) Dashboards executivos com KPIs de patrimônio, alocação e rentabilidade; (6) APIs seguras para integração com sistemas de clientes institucionais; (7) Mobile em Flutter para acompanhamento on-the-go.",
          result:
            "Ecossistema operacional gerenciando +R$ 100 bilhões em ativos, visão unificada em tempo real para gestores e clientes, capacidade de oferecer produtos sofisticados para mercado de atacado, e estabelecimento de novo padrão de excelência tecnológica que se tornou referência interna.",
          metrics: [
            { label: "Ativos Sob Gestão", value: "+R$ 100 bilhões", icon: "money" },
            { label: "Integrações Ativas", value: "B3 + Custodiantes", icon: "performance" },
            { label: "Tempo de Atualização", value: "Tempo Real", icon: "time" },
            { label: "Usuários Atendidos", value: "Gestores + Clientes", icon: "people" },
          ],
        },
        {
          title: "Resgate de Lançamento Crítico: De Bugs em Produção a Sucesso",
          challenge:
            "Primeira fase do projeto enfrentou erros críticos de infraestrutura e bugs em microsserviços de mensageria horas antes do lançamento. Sistema não processava eventos corretamente, integrações com outros serviços falhavam, logs eram insuficientes para diagnóstico rápido, e risco de adiamento do lançamento ameaçava credibilidade da área e relacionamento com clientes de atacado.",
          solution:
            "Liderei esforço emergencial de guerra: (1) Reunião de emergência com todo o time para debug colaborativo; (2) Implementação de observabilidade aprimorada com logs estruturados, métricas e traces para identificar gargalos; (3) Mapeamento de todos os bugs críticos em tempo recorde; (4) Distribuição estratégica de tarefas conforme expertise de cada dev; (5) Correção simultânea de falhas de processamento de eventos na mensageria e integrações quebradas; (6) Validação acelerada com testes focados nos pontos críticos; (7) Deploy monitorado com rollback ready se necessário.",
          result:
            "Lançamento realizado com sucesso dentro do prazo, todos os bugs críticos resolvidos, sistema estável em produção, credibilidade preservada perante stakeholders, e estabelecimento de práticas de observabilidade que preveniram problemas futuros.",
          metrics: [
            { label: "Bugs Críticos Resolvidos", value: "Todos em <24h", icon: "performance" },
            { label: "Tempo para Diagnóstico", value: "<4 horas", icon: "time" },
            { label: "Lançamento", value: "No Prazo", icon: "time" },
            { label: "Estabilidade Pós-Lançamento", value: "100%", icon: "performance" },
          ],
        },
        {
          title: "Revolução de Qualidade: 8x Mais Testes Automatizados",
          challenge:
            "Equipe dependia excessivamente de testes manuais, com baixa cobertura automatizada, bugs frequentes em produção, dificuldade de refatoração, e medo de deploy. QA sobrecarregado com validações repetitivas, devs sem confiança nas mudanças, e ciclos de teste longos atrasavam entregas.",
          solution:
            "Implementei programa abrangente de testes automatizados: (1) Testes unitários em backend (.NET e Java) com 80%+ de cobertura usando xUnit e JUnit; (2) Testes de integração com bancos embutidos e mocks de serviços externos; (3) Testes E2E com Cypress para fluxos críticos frontend (Angular); (4) Testes mobile com Flutter Test; (5) Pipeline CI/CD executando todos os testes automaticamente a cada commit; (6) Relatórios de cobertura visíveis para todo o time; (7) Cultura de TDD incentivada em dailies e code reviews.",
          result:
            "Qualidade de código aumentada em 8x, redução drástica de bugs em produção, confiança para refatorar e evoluir sistema, QA liberado para testes exploratórios e asseguramento estratégico, e ciclos de release acelerados com validação automática.",
          metrics: [
            { label: "Aumento de Qualidade", value: "8x", icon: "performance" },
            { label: "Cobertura de Testes", value: "80%+", icon: "performance" },
            { label: "Redução de Bugs em Produção", value: "Significativa", icon: "performance" },
            { label: "Testes E2E Automatizados", value: "Fluxos Críticos", icon: "performance" },
          ],
        },
        {
          title: "Padronização Arquitetural: Arquitetura Hexagonal como Novo Padrão",
          challenge:
            "Microsserviços desenvolvidos sem padrão consistente, com acoplamento excessivo entre regras de negócio e frameworks, dificuldade de testabilidade, código duplicado, e conhecimento concentrado. Cada dev seguia abordagem própria, resultando em sistemas heterogêneos e difíceis de manter.",
          solution:
            "Introduzi e liderei adoção de Arquitetura Hexagonal (Ports & Adapters) como padrão corporativo: (1) Workshops de capacitação sobre benefícios e implementação; (2) Refatoração de serviços críticos para isolar domínio no centro; (3) Definição clara de ports (interfaces) e adapters (infra, API, messaging); (4) Aplicação rigorosa de SOLID e Clean Code; (5) TDD como prática obrigatória para garantir testabilidade; (6) DDD para modelagem ubíqua com negócio; (7) Code reviews focados em aderência arquitetural.",
          result:
            "Serviços altamente testáveis e sustentáveis, isolamento de regras de negócio permitindo troca de tecnologias sem impacto, aceleração de onboarding de novos devs com padrão claro, e estabelecimento de cultura de excelência técnica replicada em outros projetos.",
          metrics: [
            { label: "Serviços Padronizados", value: "100%", icon: "performance" },
            { label: "Testabilidade", value: "Alta (80%+ cobertura)", icon: "performance" },
            { label: "Devs Capacitados", value: "9", icon: "people" },
            { label: "Redução de Acoplamento", value: "Significativa", icon: "performance" },
          ],
        },
        {
          title: "Mentoria e Desenvolvimento de Equipe: Elevando Nível Técnico",
          challenge:
            "Time com mistura de níveis (júnior, pleno, sênior), conhecimento desigual, práticas inconsistentes, e dependência excessiva de poucos indivíduos seniores. Juniors e plenos necessitavam de direcionamento para evoluir tecnicamente e contribuir com mais autonomia.",
          solution:
            "Implementei programa estruturado de mentoria: (1) Pair programming regular entre seniors e juniors/plenos; (2) Code reviews educativos com feedback construtivo; (3) Sessões de compartilhamento de conhecimento (tech talks internas); (4) Definição de expectativas claras por nível; (5) Acompanhamento individual de evolução técnica; (6) Delegação progressiva de responsabilidades; (7) Incentivo a certificações e estudos.",
          result:
            "Juniors e plenos evoluíram tecnicamente com ganho de autonomia, redução de dependência de seniors, disseminação de conhecimento pelo time, aumento de velocidade de entregas, e estabelecimento de cultura de aprendizado contínuo.",
          metrics: [
            { label: "Devs Mentorados", value: "6 (Júnior/Pleno)", icon: "people" },
            { label: "Sessões de Mentoria", value: "Regulares", icon: "time" },
            { label: "Promoções Conquistadas", value: "Múltiplas", icon: "performance" },
            { label: "Autonomia da Equipe", value: "Alta", icon: "performance" },
          ],
        },
      ],
      technologies: [
        ".NET Core", "Java Spring Boot", "Angular", "Flutter", "AWS", "EC2", "S3", "Lambda", "RDS",
        "SQS", "SNS", "CloudWatch", "VPC", "IAM", "KMS", "Secrets Manager", "API Gateway",
        "Arquitetura Hexagonal", "DDD", "TDD", "SOLID", "Clean Code", "Cypress", "Testes Unitários",
        "Pipelines CI/CD", "Design System", "Microsserviços", "Mensageria", "Observabilidade",
      ],
      teamSize: 9,
      scope: "Aplicações para gestão interna de ativos +R$ 100 bi, liderança técnica de time multidisciplinar, implementação de cultura de testes e padronização arquitetural, mentoria de devs júnior/pleno",
    },
    {
      ...careerIdentity("zup", "pt-BR"),
      summary: "Atuação em múltiplos clientes com foco em modernização de sistemas, migração cloud e resolução de problemas críticos. Promoção de Junior para Pleno em apenas 3 meses devido a excelência técnica e impacto nas entregas. Experiência em saúde (prontuário eletrônico e previsão de consultas), financeiro (migração AWS), e esportes (entrega crítica em 2 semanas). Redução de custos de infraestrutura em 30-50%, melhoria de performance em até 200%, e entrega pontual em 80% dos projetos (20% no prazo).",
      highlights: [
        "Conduzi uma migração para AWS pública concluída em 3 meses, com prazo previsto de 6, entregando 2x de performance e 30% de redução de custo.",
        "Reduzi 50% o custo mensal de AWS de um cliente, com auditoria de faturas, autoscaling e migração de workloads para instâncias spot.",
        "Corrigi falhas de mensageria e integridade de dados em saúde, elevando a assertividade para 100% e a previsibilidade de 0% para 40%.",
      ],
      caseStudies: [
        {
          title: "Sistema Inteligente de Saúde: De 0% a 40% de Previsibilidade de Consultas",
          challenge:
            "Cliente do ramo de saúde enfrentava problema crítico: sistema não entregava corretamente dados de prontuário e histórico de pacientes de planos de saúde, impossibilitando previsões de consultas, exames e procedimentos. Projeto estava falhando com 0% de assertividade em previsões, erros de processamento em mensageria e eventos, infraestrutura AWS serverless com gaps, e microserviços em Java/TypeScript com falhas de comunicação assíncrona.",
          solution:
            "Atuei arduamente com equipe para: (1) Desbravar e mapear todos os erros e problemas de mensageria e orientação a eventos; (2) Corrigir infraestrutura AWS serverless (Lambda, API Gateway, DynamoDB, EventBridge) eliminando gaps de processamento; (3) Refatorar microserviços Java e TypeScript para funcionamento correto em modo assíncrono e orientado a eventos; (4) Implementar Circuit Breaker para resiliência em chamadas entre serviços; (5) Corrigir casos de erro pontualmente com retry policies e Dead Letter Queues; (6) Validar assertividade de 100% dos dados e históricos de pacientes; (7) Desenvolver modelos preditivos para sugestões inteligentes de consultas, exames e procedimentos focados na saúde do paciente.",
          result:
            "Sistema operacional com 100% de assertividade nos dados de prontuário e histórico de pacientes, 40% de previsibilidade em indicações de consultas/exames/procedimentos (era 0%), melhoria significativa na saúde preventiva de pacientes, e estabelecimento de base tecnológica para evolução com IA e machine learning.",
          metrics: [
            { label: "Assertividade de Dados", value: "100%", icon: "performance" },
            { label: "Previsibilidade de Consultas", value: "0% → 40%", icon: "performance" },
            { label: "Erros de Processamento", value: "Eliminados", icon: "performance" },
            { label: "Resiliência do Sistema", value: "Circuit Breaker", icon: "performance" },
          ],
        },
        {
          title: "Migração Cloud Financeira: 6 Meses em 3 com 30% Menos Custo",
          challenge:
            "Grande cliente do setor financeiro operava em cloud interna com limitações de performance, escalabilidade e custos elevados. Necessitava de migração para AWS pública com reestruturação completa do desenho do sistema para ganhar em performance, fluxo de dados e redução de custos. Prazo projetado de 6 meses era incompatível com demandas de negócio aceleradas pela transformação digital.",
          solution:
            "Planejei e executei migração completa para AWS: (1) Reestruturação do desenho arquitetural do sistema e serviços para cloud nativa; (2) Migração de workloads para EC2, Lambda, RDS, S3, SQS, SNS com otimização de custos; (3) Implementação de pipelines CI/CD para automação de deploys; (4) Configuração de VPC, subnets, security groups e IAM para segurança; (5) Monitoramento com CloudWatch e alertas proativos; (6) Otimização de queries e índices para performance; (7) Treinamento da equipe do cliente em operações cloud.",
          result:
            "Migração concluída em 3 meses (metade do prazo de 6 meses), aumento de 2x na performance de processos e serviços, redução de 30% nos custos de infraestrutura cloud, e estabelecimento de fundação sólida para inovação e escalabilidade futura.",
          metrics: [
            { label: "Tempo de Migração", value: "6 meses → 3 meses", icon: "time" },
            { label: "Aumento de Performance", value: "2x", icon: "performance" },
            { label: "Redução de Custos", value: "30%", icon: "money" },
            { label: "Serviços AWS Migrados", value: "EC2, Lambda, RDS, S3, SQS, SNS", icon: "performance" },
          ],
        },
        {
          title: "Entrega Crítica em 2 Semanas: Sistema de Esportes sob Pressão",
          challenge:
            "Cliente de sistema de esportes enfrentava deadline improrrogável de 2 semanas para entrega crítica que impactava operação completa. Qualquer atraso resultaria em prejuízos financeiros significativos e perda de credibilidade no mercado. Equipe sob pressão extrema necessitava de liderança técnica para garantir qualidade, assertividade e pontualidade.",
          solution:
            "Liderei esforço focado de entrega: (1) Mapeamento rápido de funcionalidades críticas para MVP; (2) Distribuição estratégica de tarefas conforme expertise de cada dev; (3) Pair programming intensivo nos pontos mais complexos; (4) Validação contínua com testes automatizados; (5) Deploys diários para ambiente de homologação; (6) Feedback rápido do cliente para ajustes; (7) Trabalho colaborativo em equipe com comunicação constante.",
          result:
            "Entrega realizada com qualidade, assertividade e dentro do prazo de 2 semanas, cliente satisfeito com resultado, e demonstração de capacidade de executar sob pressão extrema sem comprometer qualidade.",
          metrics: [
            { label: "Prazo de Entrega", value: "2 semanas", icon: "time" },
            { label: "Qualidade Entregue", value: "Alta Assertividade", icon: "performance" },
            { label: "Satisfação do Cliente", value: "Máxima", icon: "people" },
            { label: "Funcionalidades Entregues", value: "100% do Escopo", icon: "performance" },
          ],
        },
        {
          title: "Otimização de Custos AWS: Redução de 50% em Gastos de Cloud",
          challenge:
            "Cliente enfrentava escalada descontrolada de custos na AWS sem visibilidade clara de onde estavam os desperdícios. Faturas crescentes mês a mês ameaçavam sustentabilidade do projeto, e falta de governança de cloud permitia provisionamento excessivo de recursos, instâncias ociosas, e arquiteturas ineficientes.",
          solution:
            "Executei auditoria completa e otimização: (1) Análise detalhada de todas as faturas e uso de recursos; (2) Identificação de instâncias superdimensionadas e ociosas; (3) Implementação de Auto Scaling Groups para dimensionamento automático; (4) Migração de workloads apropriados para Spot Instances; (5) Otimização de queries e redução de transferências de dados desnecessárias; (6) Configuração de orçamentos e alertas de custo no AWS Budgets; (7) Estabelecimento de políticas de tagging e governança de cloud.",
          result:
            "Redução de 50% nos custos mensais de AWS, estabilização de gastos com previsibilidade orçamentária, eliminação de desperdícios, e implementação de cultura de otimização contínua de custos cloud.",
          metrics: [
            { label: "Redução de Custos", value: "50%", icon: "money" },
            { label: "Previsibilidade Orçamentária", value: "Alta", icon: "performance" },
            { label: "Recursos Otimizados", value: "Todos", icon: "performance" },
            { label: "Governança Implementada", value: "Completa", icon: "performance" },
          ],
        },
        {
          title: "Excelência Técnica Consistente: 80% de Entregas Antecipadas",
          challenge:
            "Múltiplos clientes com demandas variadas necessitavam de entregas rápidas e de qualidade, mas histórico da empresa mostrava atrasos frequentes, estouro de orçamento, e insatisfação de clientes. Era necessário estabelecer novo padrão de excelência técnica e disciplina de execução.",
          solution:
            "Implementei práticas de engenharia de alta performance: (1) Planejamento detalhado com estimativas realistas baseadas em dados históricos; (2) Decomposição de stories em tarefas pequenas e estimáveis; (3) Definição clara de DoR (Definition of Ready) e DoD (Definition of Done); (4) Testes automatizados desde o início (TDD quando aplicável); (5) Integração contínua com validação automática; (6) Comunicação transparente com clientes sobre progresso e riscos; (7) Retrospectivas após cada entrega para aprendizado contínuo.",
          result:
            "80% dos projetos entregues antes do prazo, 20% no prazo exato (100% de pontualidade), redução de custos de infraestrutura em 30% em média, melhoria de performance em até 200% para clientes, e estabelecimento de reputação de confiabilidade e excelência técnica.",
          metrics: [
            { label: "Entregas Antecipadas", value: "80%", icon: "time" },
            { label: "Pontualidade Total", value: "100%", icon: "performance" },
            { label: "Redução Média de Custos", value: "30%", icon: "money" },
            { label: "Melhoria de Performance", value: "Até 200%", icon: "performance" },
          ],
        },
      ],
      technologies: [
        "Java", "TypeScript", "NestJS", "React", "Next.js", "Vue.js", ".NET", "Go", "Python",
        "AWS", "GCP", "Azure", "PostgreSQL", "MongoDB", "Kubernetes", "Docker", "CI/CD", "Jenkins",
        "Serverless", "Lambda", "API Gateway", "DynamoDB", "EventBridge", "Circuit Breaker",
        "Microsserviços", "Orientação a Eventos", "Mensageria", "Cloud Migration", "Cost Optimization",
      ],
      teamSize: 5,
      scope: "Atuação em múltiplos clientes (saúde, financeiro, esportes) com modernização de sistemas, migração cloud, otimização de custos AWS, resolução de problemas críticos, e entrega de projetos sob prazos apertados com excelência técnica",
    },
    {
      ...careerIdentity("contabilizei", "pt-BR"),
      summary:
        "Transformação digital e reestruturação operacional através de automação de processos contábeis e gestão financeira estratégica. Atuação como ponte entre negócios e tecnologia, implementando soluções que reduziram custos operacionais em 83% e liberaram capital de giro para investimentos estratégicos.",
      highlights: [
        "Reduzi o fechamento contábil de 30 para 5 dias (−83%), liberando 20+ pessoas para funções de maior valor agregado.",
        "Implementei sistemas cloud integrados e dashboards em tempo real, aumentando a produtividade das equipes em 40% e viabilizando trabalho remoto.",
      ],
      caseStudies: [
        {
          title: "Automação do Fechamento Contábil: De 30 para 5 Dias",
          challenge:
            "Empresas enfrentavam ciclo de fechamento contábil de 30 dias, exigindo esforço manual intensivo de 20+ colaboradores, gerando atrasos na tomada de decisão, multas por entrega fora do prazo e incapacidade de fornecer relatórios financeiros em tempo real para os gestores.",
          solution:
            "Desenvolvi e implementei sistema integrado de automação contábil com: (1) Integração direta via API entre sistemas dos clientes e plataforma contábil, eliminando digitação manual; (2) Criação de regras de negócio automatizadas para classificação contábil baseada em histórico e padrões; (3) Dashboards em tempo real com indicadores financeiros críticos; (4) Fluxos de aprovação automatizados com notificações inteligentes; (5) Planilhas financeiras dinâmicas com macros personalizadas para cenários específicos de cada cliente.",
          result:
            "Redução de 83% no tempo de fechamento (30 → 5 dias), liberação de 20 colaboradores para atividades estratégicas, economia anual de R$ 200 mil em custos operacionais, eliminação de 95% dos erros manuais e aumento da satisfação dos clientes com relatórios em tempo real.",
          metrics: [
            { label: "Redução do Tempo de Processo", value: "30 dias → 5 dias", icon: "time" },
            { label: "Economia Anual em Custos", value: "R$ 200.000", icon: "money" },
            { label: "Colaboradores Realocados", value: "20+ pessoas", icon: "people" },
            { label: "Redução de Erros Manuais", value: "95%", icon: "performance" },
            { label: "Multiplicador de Performance", value: "5x", icon: "performance" },
          ],
        },
        {
          title: "Transformação Digital e Trabalho Remoto",
          challenge:
            "Equipes presas a processos manuais, planilhas desconexas e comunicação fragmentada, com baixa produtividade, resistência à mudança tecnológica e impossibilidade de trabalho remoto mesmo para funções administrativas.",
          solution:
            "Liderei transformação digital completa com: (1) Implementação de sistemas cloud-based integrados; (2) Criação de dashboards unificados com KPIs em tempo real; (3) Automação de fluxos de aprovação e notificações; (4) Treinamentos intensivos em ferramentas digitais e novas metodologias; (5) Estabelecimento de cultura data-driven com reuniões baseadas em métricas; (6) Implementação gradual de trabalho remoto com ferramentas de colaboração.",
          result:
            "Modernização completa das operações, implementação bem-sucedida de trabalho remoto para funções administrativas, aumento de 40% na produtividade das equipes, melhoria no clima organizacional e atração de talentos pela flexibilidade oferecida.",
          metrics: [
            { label: "Aumento de Produtividade", value: "40%", icon: "performance" },
            { label: "Funções Convertidas para Remoto", value: "Múltiplas áreas", icon: "people" },
            { label: "Sistemas Implementados", value: "Cloud-based Integrados", icon: "performance" },
          ],
        },
      ],
      technologies: [
        "Sistemas Contábeis Integrados",
        "APIs de Integração",
        "Dashboards Financeiros",
        "Ferramentas de Automação",
        "Plataformas Cloud",
        "Sistemas de Gestão ERP",
      ],
      scope:
        "Múltiplas empresas de diferentes portes e setores, com automação de processos contábeis, integração de sistemas e transformação digital",
    },
    {
      ...careerIdentity("fcap", "pt-BR"),
      summary:
        "Consultoria contábil, tributária e financeira para empresas de diferentes portes: planejamento tributário estratégico, gestão de investimentos e estruturação de capital de giro. Atuação como Analista Contábil / Assistente, traduzindo operações em decisões financeiras mensuráveis.",
      highlights: [
        "Economizei até R$ 1 milhão por ano em tributos com planejamento tributário e reclassificação contábil.",
        "Aloquei R$ 2 milhões em investimentos de alta rentabilidade (12–15% a.a.) e eliminei 95% dos erros manuais de conciliação.",
      ],
      caseStudies: [
        {
          title: "Planejamento Tributário Estratégico: Economia de R$ 1 Milhão",
          challenge:
            "Clientes pagavam tributos excessivos devido à classificação contábil inadequada, desconhecimento de regimes tributários ótimos e falta de planejamento fiscal estratégico, resultando em perda competitiva e redução de margens de lucro.",
          solution:
            "Implementei metodologia de revisão contábil profunda com: (1) Análise detalhada de todas as operações e reclassificação contábil estratégica; (2) Migração para regimes tributários mais vantajosos (Lucro Real vs. Presumido); (3) Aproveitamento de benefícios fiscais regionais e setoriais; (4) Estruturação de operações para otimização legal de carga tributária; (5) Monitoramento contínuo de mudanças legislativas com ajuste proativo de estratégias.",
          result:
            "Economia acumulada de até R$ 1 milhão em tributos por cliente/ano, aumento de margem líquida em 8-12%, melhoria significativa na competitividade de mercado e recursos liberados para reinvestimento em crescimento e inovação.",
          metrics: [
            { label: "Economia Tributária Anual", value: "Até R$ 1.000.000", icon: "money" },
            { label: "Aumento de Margem Líquida", value: "8-12%", icon: "money" },
            { label: "Clientes Beneficiados", value: "Múltiplos", icon: "people" },
          ],
        },
        {
          title: "Consultoria de Investimentos: R$ 2 Milhões em Aplicações Estratégicas",
          challenge:
            "Empresas mantinham capital ocioso em contas correntes sem render juros, desconheciam opções de investimento adequadas ao perfil de risco e não possuíam política de gestão de caixa, resultando em perda de oportunidade de crescimento e fragilidade financeira.",
          solution:
            "Estruturei processo de gestão financeira estratégica com: (1) Diagnóstico completo do fluxo de caixa e capital disponível; (2) Definição de política de investimentos alinhada ao perfil de risco e necessidades de liquidez; (3) Diversificação em aplicações financeiras otimizadas (CDB, LCI/LCA, fundos, tesouro direto); (4) Projeções financeiras de longo prazo com cenários otimistas, pessimistas e realistas; (5) Reuniões mensais de acompanhamento e rebalanceamento de carteira.",
          result:
            "Alocação estratégica de R$ 2 milhões em investimentos de alta rentabilidade, geração de receita financeira adicional de 12-15% ao ano, fortalecimento do capital de giro e criação de reserva para expansões e aquisições estratégicas.",
          metrics: [
            { label: "Capital Investido Estratégicamente", value: "R$ 2.000.000", icon: "money" },
            { label: "Rentabilidade Anual Obtida", value: "12-15% a.a.", icon: "money" },
            { label: "Empresas com Gestão Profissional", value: "Múltiplas", icon: "people" },
          ],
        },
      ],
      technologies: [
        "Sistemas Contábeis Integrados",
        "Dashboards Financeiros",
        "Planilhas Avançadas (Macros/VBA)",
        "Sistemas de Gestão ERP",
      ],
      scope:
        "Múltiplas empresas de diferentes portes e setores, com atuação em consultoria contábil, tributária, financeira e planejamento de investimentos",
    },
  ],
  skillGroups: [
    { label: "Frontend & UI", skills: [{ label: "React", description: "Biblioteca JS para UI declarativa", cheatsheetSlug: "react" }, { label: "Next.js (RSC, SSR)", description: "Framework React com SSR/SSG", cheatsheetSlug: "nextjs" }, { label: "Angular", description: "Framework TypeScript para SPAs enterprise", cheatsheetSlug: "angular" }, { label: "Flutter", description: "Apps nativos multiplataforma", cheatsheetSlug: "flutter" }, { label: "React Native", description: "Apps nativos com React", cheatsheetSlug: "react-native" }, { label: "Micro-frontends (Module Federation)", description: "Micro-frontends com Module Federation", cheatsheetSlug: "micro-frontends" }, { label: "Redux", description: "State management centralizado", cheatsheetSlug: "redux" }, { label: "Zustand", description: "State management leve", cheatsheetSlug: "zustand" }, { label: "Tailwind CSS", description: "Utility-first CSS framework", cheatsheetSlug: "tailwind" }, { label: "Design System", description: "Biblioteca de componentes reutilizáveis", cheatsheetSlug: "design-system" }, { label: "Storybook", description: "Ferramenta para desenvolvimento de componentes UI", cheatsheetSlug: "storybook" }] },
    { label: "Backend Core", skills: [{ label: "C# (.NET Core)", description: "Linguagem Microsoft para backend", cheatsheetSlug: "csharp" }, { label: "Java (Spring Boot)", description: "Framework Java enterprise", cheatsheetSlug: "java" }, { label: "Node.js (NestJS)", description: "Runtime JS server-side", cheatsheetSlug: "nodejs" }, { label: "TypeScript", description: "JavaScript com tipagem estática", cheatsheetSlug: "typescript" }, { label: "Python", description: "Linguagem versátil", cheatsheetSlug: "python" }, { label: "Go", description: "Linguagem compilada, concorrente", cheatsheetSlug: "go" }, { label: "Microsserviços", description: "Arquitetura de serviços independentes", cheatsheetSlug: "microservices" }, { label: "API Gateway", description: "Ponto de entrada único para APIs", cheatsheetSlug: "api-gateway" }, { label: "BFF", description: "Backend for Frontend", cheatsheetSlug: "bff" }, { label: "CQRS", description: "Command Query Responsibility Segregation", cheatsheetSlug: "cqrs" }, { label: "Clean Arch", description: "Clean Architecture", cheatsheetSlug: "clean-architecture" }, { label: "DDD", description: "Domain-Driven Design", cheatsheetSlug: "ddd" }, { label: "Apache Kafka", description: "Plataforma de streaming", cheatsheetSlug: "kafka" }, { label: "RabbitMQ (Topic Exchanges)", description: "Message broker com topic exchanges", cheatsheetSlug: "rabbitmq" }, { label: "Circuit Breaker", description: "Padrão que interrompe chamadas falhando", cheatsheetSlug: "circuit-breaker" }, { label: "PostgreSQL", description: "RDBMS avançado", cheatsheetSlug: "postgresql" }, { label: "SQL Server", description: "RDBMS Microsoft", cheatsheetSlug: "sql-server" }, { label: "ClickHouse", description: "Column-oriented DB para analytics", cheatsheetSlug: "clickhouse" }, { label: "Redis", description: "In-memory data store", cheatsheetSlug: "redis" }, { label: "OAuth 2.0 (PKCE)", description: "Framework de autorização com PKCE", cheatsheetSlug: "oauth" }, { label: "OIDC", description: "OpenID Connect", cheatsheetSlug: "oidc" }, { label: "JWT", description: "JSON Web Token", cheatsheetSlug: "jwt" }] },
    { label: "DevOps & Cloud", skills: [{ label: "AWS", description: "Cloud provider Amazon", cheatsheetSlug: "aws" }, { label: "Azure", description: "Cloud provider Microsoft", cheatsheetSlug: "azure" }, { label: "GCP", description: "Cloud provider Google", cheatsheetSlug: "gcp" }, { label: "K8s (Helm, HPA)", description: "Kubernetes com Helm e HPA", cheatsheetSlug: "kubernetes" }, { label: "Docker", description: "Containerização", cheatsheetSlug: "docker" }, { label: "IaC (Terraform)", description: "Infrastructure as Code com Terraform", cheatsheetSlug: "terraform" }, { label: "CI/CD", description: "Continuous Integration/Delivery", cheatsheetSlug: "cicd" }, { label: "Jenkins", description: "CI/CD automation", cheatsheetSlug: "jenkins" }, { label: "OpenTelemetry", description: "Padrão para instrumentação", cheatsheetSlug: "opentelemetry" }, { label: "Datadog", description: "Plataforma de observabilidade", cheatsheetSlug: "datadog" }, { label: "Grafana", description: "Visualização de métricas", cheatsheetSlug: "grafana" }, { label: "TDD", description: "Test-Driven Development", cheatsheetSlug: "tdd" }, { label: "Cypress", description: "Framework de testes E2E", cheatsheetSlug: "cypress" }, { label: "Playwright", description: "Framework de testes E2E", cheatsheetSlug: "playwright" }, { label: "K6", description: "Ferramenta de load testing", cheatsheetSlug: "k6" }, { label: "CORS", description: "Cross-Origin Resource Sharing", cheatsheetSlug: "cors" }, { label: "CSP", description: "Content Security Policy", cheatsheetSlug: "csp" }] },
    { label: "Inteligência Artificial", skills: [{ label: "Integração LLMs (OpenAI, Claude, Gemini)", description: "Integração com LLMs", cheatsheetSlug: "llm" }, { label: "RAG", description: "Retrieval-Augmented Generation", cheatsheetSlug: "rag" }, { label: "pgvector" }, { label: "Qdrant" }, { label: "TensorRT" }, { label: "LangChain" }, { label: "Agentes autônomos" }, { label: "Code Review com IA" }] },
  ],
  education: [
    { title: "Bacharelado em Engenharia da Computação", institution: "UNIVESP", period: "2021–2025", description: "Foco aprofundado em arquitetura de computadores, inteligência artificial e estruturas de dados avançadas, consolidando a base teórica para desenvolvimento de software escalável." },
    { title: "Bacharelado em Ciências Contábeis", institution: "Estácio", period: "2017", description: "Domínio pleno em contabilidade corporativa, governança e análise financeira. Base estratégica responsável pela expertise na criação de sistemas orientados a alto retorno sobre o investimento." },
    { title: "Master of Computer Applications (Full Stack)", institution: "Labenu", period: "2021", description: "Imersão técnica intensiva no ecossistema web moderno, com aplicação rigorosa de Clean Code, testes automatizados e arquitetura de componentes em cenários reais." },
    { title: "CSx50 (Computer Science)", institution: "Harvard University", period: "2021", description: "Formação robusta nos fundamentos de ciência da computação, algoritmos e matemática discreta, reforçando a resolução algorítmica de problemas complexos." },
  ],
  languages: ["Inglês Profissional", "Português Nativo"],
};
