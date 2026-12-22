# Relatório — Verificação & melhoria do portfólio (prod v0.57.0 × dev)

Data: 2026-12-22 · Escopo: prod `https://marcelinosandroni.com` (v0.57.0) × dev `https://dev.marcelinosandroni.com` (agora v0.57.1).
Evidência completa: [`docs/evidence/verify-portfolio-2026-12-22.md`](./evidence/verify-portfolio-2026-12-22.md).

## Veredito

- **Prod está saudável** nos itens verificados (versão, header bilíngue, hero/portrait, 6 experiências LinkedIn, WhatsApp, PDFs pt/en, redirect de idioma, atalhos), **exceto o `#arsenal`**, que renderiza 4 cards sob o título "Seis frentes" por dados defasados no Supabase de prod.
- **Causa raiz do bug**: `tech_stack_cluster` de prod tem 4 clusters (seed antigo); o bootstrap é insert-only por design e não atualizou os clusters novos (`architecture`, `data`). `HomeView` usava o banco sem validar o contrato de seis frentes.
- **Correção**: `reconcileHomeStack` valida o conjunto armazenado contra os seis ids do catálogo tipado e faz fallback total quando está incompleto; quando completo, o banco continua sendo a fonte (admin não perde edição). 5 testes unitários. Já em dev via PR #117.
- **Prod não foi tocada** (continua v0.57.0 / `main` em `2c14d48`). A promoção `develop → main` precisa de aprovação explícita; só depois dela o `#arsenal` de prod e o Release ficam verdes.

## Quick wins entregues em dev (v0.57.1, CI Dev 51090814978 verde)

1. Fallback/reconciliação do arsenal de seis frentes (`home-stack.ts` + testes).
2. Fix dos workflows `release.yml` e `compile-pdf.yml` (pin duplicado de pnpm vs `packageManager@12.15.0`, node `lts/*`).
3. Headers de segurança baseline no `next.config.ts`.
4. Cobertura unitária do reconciliador (5 testes) — cobertura global 97.85% statements.

Verificação pós-deploy em dev: versão v0.57.1, 6 clusters em pt/en, PDFs 200, headers presentes; 11/11 e2e focados (arsenal, typewriter sem reflow, J/K/H/L/W/setas, dev links).

## Lista de melhorias priorizada

### P0 — bloqueia valor/confiabilidade imediata
1. **Promover PR #117 a `main`** (com aprovação) para corrigir o `#arsenal` em prod e destravar o workflow Release (hoje vermelho na main por pin de pnpm).
2. **Verificação de prod dedicada no CI**: suíte atual é escrita para dev/local e gera 40 falsos positivos; criar `tests/e2e/prod-smoke.spec.ts` (header, hero, arsenal 6, carreira 6, wa.me, PDFs, redirect) e rodar schedule/manual contra `marcelinosandroni.com`.
3. **Drift de conteúdo no Supabase**: o seed insert-only não propaga novas linhas para bancos existentes. Criar rotina de checagem (ex.: `db:check` comparando contagem de linhas-contrato) ou registrar no admin que os 6 clusters precisam ser confirmados; hoje o fallback de código cobre, mas o banco segue defasado.

### P1 — qualidade técnica
4. Remover `typescript.ignoreBuildErrors: true` (typecheck já é gate no CI; build Vercel deveria falhar também).
5. **E2E no CI para specs `home-*`**: `ci-dev` hoje roda só `dev-environment.spec.ts`; rodar ao menos arsenal/hero/atalhos em dev a cada PR (com `--grep`, ~50s como evidenciado).
6. **Segurança**: avaliar CSP com nonces (hoje só headers baseline; inline scripts do Next impedem CSP simples) e HSTS no Caddy de dev.
7. **Acessibilidade**: adicionar scan automático (axe) no e2e, conferir contraste dos chips dimmed e foco do skip-link/atalhos.

### P2 — produto/conteúdo
8. **Performance/Lighthouse**: rodar Lighthouse CI (home pt/en mobile) e fixar metas (LCP/CLS/INP); medir custo dos 4 links Google Fonts com preload atual e do wall de animações.
9. **Conteúdo/cases**: revisar descrições/chips das 6 frentes (as de prod ainda são antigas se não houver promoção); considerar 1–2 cases adicionais com métricas e depoimentos reais quando existirem (`resume_testimonial` está vazio por design até haver citações reais).
10. **Blog**: já tem CMS, i18n, OG image e JSON-LD; falta RSS/Atom, artigos relacionados e "reading time" (ganhos de retenção/SEO).
11. **SEO/OG**: já cobre canonical, hreflang, OG/Twitter, sitemap, robots, JSON-LD; validar futuramente as imagens OG en-US e dados estruturados no Rich Results Test.

### P3 — evolução
12. **Analytics**: `@vercel/analytics` + click analytics já presentes; documentar eventos e privacidade (sem cookies) e acompanhar conversão WhatsApp/e-mail.
13. **Formulário de contato**: hoje é intencionalmente WhatsApp + e-mail pré-preenchido (sem backend, sem alert falso). Se quiser formulário real, criar `/api/contact` com rate-limit/CAPTCHA e fila de e-mail; não usar form local que descarta mensagem.
14. **i18n**: custo de novos idiomas baixo (dictionaries tipados); só adicionar sob demanda (ex.: es-ES) com hreflang/sitemap.
15. **PWA**: não há manifest/service worker; adicionar `manifest.webmanifest` + ícones maskable se instalação offline fizer sentido (baixa prioridade para portfólio).
16. **Testes**: manter cobertura ≥95%; adicionar testes unitários para `headers()` do `next.config.ts` e contract test de paridade de clusters `pt-BR`×`en-US`.

## Compliance

- `main`/prod não alterados (`2c14d48`, prod v0.57.0). Nenhum segredo impresso.
- Mudanças somente em `develop` (via PR #117) e deploy automático no dev self-hosted.
- Evidências: `docs/evidence/verify-portfolio-2026-12-22.md`.
