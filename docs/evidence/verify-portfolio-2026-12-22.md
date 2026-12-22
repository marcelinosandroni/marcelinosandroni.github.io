# Evidência — verificação do portfólio (prod v0.57.0 × dev)

Data: 2026-12-22 (America/Sao_Paulo)
Repo: `marcelinosandroni/marcelinosandroni.github.io`
Escopo: auditoria prod×dev + correção do `#arsenal` + quick wins em dev. **Nada foi promovido para `main`/prod.**

## 1. Prod × dev (antes do deploy das correções)

| Item | Produção `marcelinosandroni.com` | Dev `dev.marcelinosandroni.com` |
|---|---|---|
| Versão servida | `v0.57.0` | `v0.57.0` |
| Header pt-BR | Agente / Currículo / Blog / Projetos | idem |
| Header en-US | Agent / Resume / Blog / Projects | idem |
| Hero portrait | presente (`/portrait-1280.webp` etc.) | idem |
| Typewriter sem reflow | e2e `home-polish.spec.ts:117` (check de linhas reservadas) | idem |
| Career history (6 posições LinkedIn) | 6 empresas presentes no HTML (DGT, BNP Paribas, Itaú, Zup, Contabilizei, FCAP) | idem |
| WhatsApp `wa.me` | `wa.me/5511914461993` (pt e en) | idem |
| PDF currículo pt-BR | `GET /api/resume/pt-BR/pdf` → 200 `application/pdf` 342368 bytes `%PDF` | idem |
| PDF currículo en-US | `GET /api/resume/en-US/pdf` → 200 `application/pdf` 312018 bytes `%PDF` | idem |
| Redirect de idioma | `Accept-Language: pt-BR` → 307 `/pt-br`; `en-US` → 307 `/en-us`; sem header → 307 `/en-us` | idem |
| `#arsenal` clusters | **4** (`frontend, backend, platform, intelligence`) sob título "Seis frentes…" | **6** (`frontend, backend, architecture, data, platform, intelligence`) |
| Atalhos J/K/H/L/W/setas | código `HomeKeyboardNav`/`NavShortcuts` + e2e `home-polish.spec.ts` (rodado em dev: 11/11) | idem |

Comando de auditoria: `curl`/`urllib` em `/pt-br`, `/en-us`, `/api/resume/{pt-BR,en-US}/pdf` e `/` com `Accept-Language`.

## 2. Bug do `#arsenal` — causa raiz

- A página lê `tech_stack_cluster`/`tech_stack_item` do Supabase (`SupabaseResumeRepository.readHomeStack`).
- O Supabase de **prod** foi semeado com o catálogo antigo de 4 clusters; `scripts/db-seed-resume.ts` é **insert-only por design** (`resolution=ignore-duplicates`, nunca sobrescreve edição do admin — ver comentário no script) e não foi reexecutado depois que o catálogo tipado passou a ter 6 frentes. Logo o banco de prod nunca recebeu `architecture` e `data`.
- Em dev o banco tem os 6 clusters, por isso o bug só aparecia em prod.
- `HomeView` confiava cegamente no resultado do banco (`stack.clusters`), sem validar o contrato editorial de seis frentes.

### Correção aplicada (dev, PR #117)

- Novo `src/domain/portfolio/home-stack.ts` — `reconcileHomeStack(typed, stored)`:
  - banco nulo/vazio → catálogo tipado;
  - conjunto armazenado **incompleto** (menos de 6 ids, id faltando, cluster sem itens) → fallback total para o catálogo tipado;
  - conjunto **completo** (6 ids + itens) → conteúdo do banco vence (admin continua dono), ordenado pelos ids do contrato; `filter` permanece editorial.
- `HomeView` passou a usar `reconcileHomeStack(typed.stack, stack)`.
- Testes unitários: `tests/unit/portfolio/home-stack.test.ts` (5 casos, incluindo o payload exato de prod com 4 clusters).

## 3. Gates locais (branch `fix/home-arsenal-cluster-fallback`, commit 418f2c0)

| Comando | Resultado |
|---|---|
| `npx vitest run tests/unit/portfolio/home-stack.test.ts` | 5 passed (exit 0) |
| `pnpm run typecheck && pnpm run typecheck:scripts && pnpm run lint` | exit 0 |
| `pnpm run test:unit:coverage` | exit 0 — Statements 97.85%, Branches 95.55%, Functions 96.99%, Lines 98.07% |
| `NEXT_PUBLIC_FEATURE_WHATSAPP=on NEXT_PUBLIC_FEATURE_RESUME_DOWNLOAD=on pnpm run build` | exit 0 |

## 4. CI / CD

- PR #117 (`fix/home-arsenal-cluster-fallback` → `develop`): checks `verify` ✅, `e2e-dev` ✅.
  - Observação: workflow `Hermes Review` (`dispatch`) falha por secrets ausentes no repo (`HERMES_WEBHOOK_URL`/`HERMES_WEBHOOK_SECRET`), não relacionado ao código.
- Merge squash/merge em `develop` (`a5b64be`) → `CI Dev` run 51090814978: **completed / success**
  - `verify` ✅, `e2e-dev` ✅, `release-dev` ✅ (bump `0.57.0` → `0.57.1`, tag `dev-v0.57.1`), `deploy-dev` ✅ (self-hosted), `cleanup-branches` ✅.
- Pós-deploy em `https://dev.marcelinosandroni.com`:
  - `/pt-br` e `/en-us` → 200, versão **v0.57.1**, **6 clusters** (`architecture, backend, data, frontend, intelligence, platform`);
  - headers presentes: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`;
  - PDFs pt-BR/en-US → 200 `application/pdf` (342368 / 312018 bytes).
- E2E focado contra dev:
  `BASE_URL=https://dev.marcelinosandroni.com npx playwright test --config playwright.config.dev.ts tests/e2e/home-{overview,redesign,polish}.spec.ts tests/e2e/dev-environment.spec.ts --grep "..." --reporter=line`
  → **11 passed (48.4s)** — inclui arsenal 6 frentes (pt/en), typewriter sem reflow (mobile/desktop), J/K/setas, H/L/setas, W WhatsApp e dev domain links.

## 5. E2E contra prod (linha de base, antes da promoção)

`BASE_URL=https://marcelinosandroni.com npx playwright test --config playwright.config.dev.ts --reporter=line`

- **323 passed / 43 failed** (366 testes), 18.9 min.
- As **3 falhas do bug conhecido** são exatamente:
  - `home-overview.spec.ts:120` — "groups the arsenal into exactly the six strategic fronts" (prod tem 4 h3);
  - `home-redesign.spec.ts:194` — "arsenal: six strategic fronts, every chip traceable" (espera 6 artigos);
  - `home-redesign.spec.ts:361` — "en-US carries the same redesign, translated" (espera 6 artigos).
- As outras 40 falhas são **específicas de ambiente** da suíte (foi escrita para dev/local): `dev-environment.spec.ts` espera links `.dev`; `admin*`/`chat-credentials`/`theme-feedback` esperam Supabase/GoTrue local configurado; `build-readout` espera build não-produção; `easter-eggs`/`section-artwork`/`first-visit-intro` dependem de timing/feature flags locais. Não indicam regressão de prod.
- **Prod não foi alterada**: `https://marcelinosandroni.com` continua em `v0.57.0` com 4 clusters; `origin/main` continua `2c14d48`. A correção do arsenal em prod depende de promoção `develop → main` (aprovação explícita). Enquanto não houver promoção, `e2e prod` seguirá com as 3 falhas do arsenal.

## 6. Quick wins aplicados em dev (todos já deployados em v0.57.1)

1. `fix(home)`: reconciliação do arsenal com fallback tipado (bug prod 4×6) + 5 testes unitários.
2. `ci(release)`: removido pin duplicado `version: 10` do `pnpm/action-setup@v4` em `release.yml` e `compile-pdf.yml`; node alinhado para `lts/*` como no CI — corrige o erro "Multiple versions of pnpm specified" (pnpm@10 vs `packageManager: pnpm@12.15.0`).
3. `security`: headers baseline (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) em `next.config.ts` para todas as rotas (valem para Vercel e Caddy→Node).

## 7. Observações / riscos

- `Release` na `main` continua vermelho enquanto o fix do workflow não for promovido (workflow de `workflow_run` roda com o arquivo da `main`).
- E2E local completo das specs `home-*` estourou 900s no runner (testes de animação/scroll); rodar sempre fatiado por `--grep` ou em runner de CI dedicado.
- `next.config.ts` mantém `typescript.ignoreBuildErrors: true` — o typecheck do CI cobre, mas builds Vercel não falham por tipo.
- `tech_stack_cluster` de prod só será corrigido pela via de código (fallback) após promoção; alternativamente re-semear/editar no admin, mas o `db:bootstrap` é insert-only por design.
