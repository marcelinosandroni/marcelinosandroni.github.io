# Catálogo de Tarefas — Seção "Projetos" (EPIC-06 / US-06)

Todas as tarefas são pedaços de **menos de 1 h**, seguindo a restrição de TDAH do usuário.

## Legenda
- 🔴 Não iniciada
- 🟡 Em progresso
- 🟢 Concluída
- ⚪ Bloqueada

## Tarefas

| ID | Tarefa | Esforço | Critério de aceite | Status |
|---|---|---|---|---|
| TASK-PJ-01 | Criar `src/domain/projetos/projetos.data.ts` com interface `Projeto[]` tipada e dados dos 4 projetos com domínio próprio + portfolio | < 1 h | Array tipado exportado; links verdadeiros (consigport, benchhub, sdd, portfolio) | 🟢 Concluída |
| TASK-PJ-02 | Criar componente `src/components/projetos/ProjetosList.tsx` renderizado no servidor | < 1 h | Componente aceita `Projeto[]` e renderiza cards responsivos | 🟢 Concluída |
| TASK-PJ-03 | Criar página `/pt-br/projetos` e `/en-us/projects` | < 1 h | Rotas bilíngues respondem 200; hreflang presente | 🟢 Concluída |
| TASK-PJ-04 | Adicionar link de navegação para Projetos (header da home) | < 1 h | Link visível e funcional em pt-BR e en-US | 🟢 Concluída |
| TASK-PJ-05 | Adicionar metadados SEO (title, description, og-image) para a rota Projetos | < 1 h | Metadata dinâmica por locale | 🟢 Concluída |
| TASK-PJ-06 | Testes unitários para `ProjetosList` e validação dos dados | < 1 h | Testes passam; cobertura mantida | 🟢 Concluída |
| TASK-PJ-07 | Rodar `pnpm build` e `pnpm test:unit` | < 1 h | Build verde; testes verdes | 🟡 Em progresso |
| TASK-PJ-08 | Commit e push no versionamento via branch própria + PR | < 1 h | PR aberto para main; merge feito via PR | 🔴 Planejado |
| TASK-PJ-09 | Atualizar `ci.yml`, `release.yml`, `compile-pdf.yml` de npm para pnpm | < 1 h | Workflows usam `pnpm install --frozen-lockfile` e `pnpm run` | 🟡 Em progresso |

## Rastreabilidade com o planejamento existente

- `planejamento-portfolio.md` P2.5: "Projetos não têm vitrine própria" — esta feature resolve esse item.
- Os 3 projetos com domínio próprio já estão confirmados na Vercel (consigport, benchhub, sdd-ai-stack).
- O portfolio próprio (`marcelinosandroni.github.io`) é o site que está sendo editado.

## Regras de execução

1. Execute uma tarefa por vez.
2. Após cada tarefa concluída, rode os testes e o build relevantes.
3. **Sempre faça commit e push via branch própria + PR** antes de encerrar a call — nunca push direto na main.
4. Se houver dúvida de arquitetura (ex: onde guardar os dados), crie um ADR em `docs/adr/` antes de codificar.
