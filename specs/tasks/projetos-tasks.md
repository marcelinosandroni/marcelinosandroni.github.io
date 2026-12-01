# Catálogo de Tarefas — Seção "Projetos" (EPIC-06 / US-06)

Todas as tarefas são pedaços de **menos de 1 h**, seguindo a restrição de TDAH do usuário. Nenhuma deve ser executada sem uma chamada separada — este arquivo é apenas planejamento.

## Tarefas

| ID | Tarefa | Esforço | Critério de aceite | Status |
|---|---|---|---|---|
| TASK-PJ-01 | Criar `src/domain/projetos/projetos.data.ts` com interface `Projeto[]` tipada e dados dos 3 projetos com domínio próprio + 2 adicionais | < 1 h | Array tipado exportado; links verdadeiros (consigport, benchhub, sdd) | 🔴 Planejado |
| TASK-PJ-02 | Criar componente `src/components/projetos/ProjetosList.tsx` renderizado no servidor | < 1 h | Componente aceita `Projeto[]` e renderiza cards responsivos | 🔴 Planejado |
| TASK-PJ-03 | Criar página `/pt-br/projetos` e `/en-us/projects` | < 1 h | Rotas bilíngues respondem 200; hreflang presente | 🔴 Planejado |
| TASK-PJ-04 | Adicionar link de navegação para Projetos (header e/ou footer) | < 1 h | Link visível e funcional em pt-BR e en-US | 🔴 Planejado |
| TASK-PJ-05 | Adicionar metadados SEO (title, description, og-image) para a rota Projetos | < 1 h | Metadata dinâmica por locale | 🔴 Planejado |
| TASK-PJ-06 | Testes unitários para `ProjetosList` e validação dos dados | < 1 h | Testes passam; cobertura mantida | 🔴 Planejado |
| TASK-PJ-07 | Rodar `pnpm build` e `pnpm test:unit` | < 1 h | Build verde; testes verdes | 🔴 Planejado |
| TASK-PJ-08 | Commit e push no versionamento (`marcelinosandroni/marcelinosandroni.github.io`) | < 1 h | Push feito; `main` atualizado | 🔴 Planejado |

## Rastreabilidade com o planejamento existente

- `planejamento-portfolio.md` P2.5: "Projetos não têm vitrine própria" — esta feature resolve esse item.
- Os 3 projetos com domínio próprio já estão confirmados na Vercel (consigport, benchhub, sdd-ai-stack).

## Regras de execução

1. Execute uma tarefa por vez.
2. Após cada tarefa concluída, rode os testes e o build relevantes.
3. **Sempre faça commit e push** antes de encerrar a call — nunca deixe alterações não commitadas.
4. Se houver dúvida de arquitetura (ex: onde guardar os dados), crie um ADR em `docs/adr/` antes de codificar.
