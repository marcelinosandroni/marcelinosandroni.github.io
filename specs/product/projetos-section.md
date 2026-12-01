# Especificação: Seção "Projetos" no Portfólio

## Visão Geral
Este documento é o **refinamento SDD** para a criação da seção "Projetos" (vitrine de trabalhos) no portfólio `marcelinosandroni.github.io`. É apenas **planejamento e documentação** — nenhuma execução de código deve partir daqui sem uma chamada separada do usuário.

**Regra do usuário**: toda alteração, mesmo documentação/planejamento, sobe no versionamento (git) junto com o projeto.

---

## Contexto (situação atual)

### Domínios próprios já configurados na Vercel (conta `marcelinosandronis-projects`)

| Subdomínio | Projeto Vercel | Status |
|---|---|---|
| `consigport.marcelinosandroni.com` | `consigport` | ✔ Ativo, Edge Network OK, nameservers Vercel |
| `benchhub.marcelinosandroni.com` | `bench-hub` | ✔ Ativo, Edge Network OK, nameservers Vercel |
| `sdd.marcelinosandroni.com` | `sdd-ai-stack` | ✔ Ativo, Edge Network OK, nameservers Vercel |

Domínio apex: `marcelinosandroni.com` (registrado em terceiros, nameservers da Vercel, 68 dias).

### Projetos locais disponíveis para vitrine

| Pasta local | Projeto Vercel | Domínio próprio | Stack | Pronto para vitrine? |
|---|---|---|---|---|
| `consigport-platform` | `consigport` | `consigport.marcelinosandroni.com` | Java | Sim |
| `bench-hub` | `bench-hub` | `benchhub.marcelinosandroni.com` | Next/Node | Sim |
| `hermes-tv-chat` | `hermes-tv-chat` | não configurado | TV client | Sim (se quiser expor) |
| `marcelinosandroni.github.io` | `marcelinosandroni-github-io` | não configurado | Portfolio | Próprio site |
| `roboafiado` | não há deploy | não configurado | ? | Verificar |
| `sdd-ai-stack` | `sdd-ai-stack` | `sdd.marcelinosandroni.com` | Stack base | Sim |

### Onde guardar informações para compartilhar entre calls

O contexto da conversa não persiste automaticamente entre sessões. Para que qualquer call futura saiba o que foi decidido, use estes arquivos **dentro do projeto** (que sobem no git):

- `docs/product/projetos-section.md` — este refinamento (visão, requisitos, tarefas)
- `specs/product/projetos-section.md` — cópia SDD (esta mesma especificação)
- `specs/tasks/projetos-tasks.md` — catálogo de tarefas em pedaços < 1 h
- `docs/adr/` — ADR se houver decisão de arquitetura (ex: onde lista os projetos, fonte de dados)
- `~/ideias/IDEIAS.md` — skill `registro-de-ideias` para ideias soltas fora do projeto

**Nunca confie só na memória da conversa**: se uma informação importa para a próxima call, escreva em um dos arquivos acima e faça commit.

---

## Épico

### EPIC-06: Vitrine de Projetos no Portfólio
**Descrição**: Adicionar uma seção "Projetos" no portfólio que liste os principais projetos com link para os domínios próprios e repositórios.
**User Stories**: US-06
**Prioridade**: Média (P2.5 no planejamento existente)
**Status**: 🔴 Planejado — apenas refinamento SDD, sem execução

---

## User Story Detalhada

### US-06: Listar projetos selecionados com domínio próprio

**Como**: Visitante do portfólio (recrutador, cliente, parceiro)  
**Quero**: Ver uma lista de projetos reais com descrição, stack, link para o domínio próprio e link para o repositório  
**Para**: Avaliar a profundidade e variedade do trabalho além do próprio portfólio

#### Critérios de Aceite
- [ ] Página `/projetos` (ou seção na home/resume) listando 3 a 5 projetos selecionados
- [ ] Cada projeto tem: nome, descrição curta, stack, link do domínio próprio (se houver), link do GitHub
- [ ] Projetos com domínio próprio: `consigport`, `benchhub`, `sdd-ai-stack`
- [ ] Layout responsivo (mobile, tablet, desktop)
- [ ] Bilíngue pt-BR / en-US (seguir padrão i18n do site)
- [ ] Nenhum dado inventado — links e descrições verdadeiros

#### Especificações Técnicas
- Dados dos projetos tipados em TypeScript (pasta `src/domain/projetos/` ou similar)
- Conteúdo em arquivos Markdown ou JSON estático (sem CMS, sem banco)
- Link para domínio próprio usa HTTPS: `https://consigport.marcelinosandroni.com`, etc.
- Link para GitHub: `https://github.com/marcelinosandroni/<repo>`
- Seguir o padrão de componentes existentes (shadcn/ui, Tailwind)
- Testes unitários para o componente de lista de projetos

---

## Arquitetura (resumo do refinamento)

### Fonte de dados
Arquivo estático: `src/domain/projetos/projetos.data.ts` (ou `.json`) exportando array tipado `Projeto[]`.

```ts
export interface Projeto {
  id: string
  nome: string
  descricao: string
  stack: string[]
  dominioProprio?: string   // ex: "https://consigport.marcelinosandroni.com"
  repositorio: string       // ex: "https://github.com/marcelinosandroni/consigport-platform"
  destaque: boolean         // se aparece na home
  locale: 'pt-BR' | 'en-US' // se houver tradução separada
}
```

### Componente
`src/components/projetos/ProjetosList.tsx` — lista renderizada no lado servidor (estático), sem `searchParams` que quebre cache (diferente do problema P1.1 do /resumo).

### Rotas
- `/pt-br/projetos` e `/en-us/projects` (ou seção dentro de `/resume`)
- Seguir padrão i18n existente (hreflang, x-default, alternates)

---

## Tarefas (catálogo — pedaços < 1 h)

Ver `specs/tasks/projetos-tasks.md` para o catálogo detalhado.

Resumo das tarefas previstas:
1. Criar `src/domain/projetos/projetos.data.ts` com dados tipados dos 3 projetos com domínio + 2 adicionais
2. Criar componente `ProjetosList.tsx`
3. Criar página `/projetos` pt-BR e `/projects` en-US
4. Adicionar link de navegação (header/footer) para a seção Projetos
5. Adicionar hreflang e metadados SEO para a nova rota
6. Testes unitários do componente e dos dados
7. Build + verificação de tipos
8. Commit e push no versionamento

---

## Critérios de Aceite Gerais (Definição de Pronto)
- [ ] `pnpm build` passa sem erros
- [ ] `pnpm test:unit` passa (cobertura mantida)
- [ ] Tipo de dados `Projeto[]` exportado e tipado
- [ ] Links de domínio próprio resolvem (consigport, benchhub, sdd)
- [ ] Página acessível anonimamente, sem badge de admin
- [ ] Commit feito com mensagem descritiva seguindo commitlint

---

## Estratégia de Compartilhamento entre Calls (obrigatório)

Para que qualquer futura call saiba onde está esse refinamento sem depender da memória da conversa:

1. **Este arquivo** (`specs/product/projetos-section.md`) é a fonte da verdade do que foi planejado.
2. **`specs/tasks/projetos-tasks.md`** é o catálogo de tarefas executáveis.
3. Quando houver decisão de arquitetura (ex: onde guardar os dados dos projetos), crie um ADR em `docs/adr/ADR-XXXX-titulo.md`.
4. Qualquer ideia nova sobre projetos ou domínios vai para `~/ideias/IDEIAS.md` (skill `registro-de-ideias`).
5. Antes de encerrar qualquer call que toque neste tema, confirme que o arquivo relevante foi editado e commitado.

---

## Versionamento (regra do usuário)

Toda alteração neste refinamento, nas tarefas, em ADRs ou em qualquer arquivo de documentação/planejamento relacionado a esta feature **deve ser commitada e pushada** no repo `marcelinosandroni/marcelinosandroni.github.io` antes de considerar o trabalho desta call concluído. Não deixe planejamento "solto" sem subir no git. **Push direto na main é proibido**: sempre via branch própria + PR.
