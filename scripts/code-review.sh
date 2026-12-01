#!/usr/bin/env bash
# Code Review Local — rode antes de abrir um PR
# Uso: ./scripts/code-review.sh [branch-base]
set -euo pipefail

BASE="${1:-main}"
RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
NC='\033[0m'

ERROS=0
AVISOS=0

echo "=== Code Review Local — base: $BASE ==="

# 1. Verificar se não está na main
ATUAL=$(git branch --show-current)
if [ "$ATUAL" = "main" ]; then
  echo "${RED}[CRÍTICO]${NC} Você está na branch main. Crie uma branch própria antes de commitar."
  ERROS=$((ERROS+1))
else
  echo "${GREEN}[OK]${NC} Branch própria: $ATUAL"
fi

# 2. Verificar segredos expostos nos arquivos modificados
echo ""
echo "--- Verificando segredos ---"
if git diff --name-only "$BASE..HEAD" | xargs -I{} sh -c 'grep -iE "sk_live|sk_test|ghp_|github_pat|AKIA|-----BEGIN.*KEY" "{}" 2>/dev/null || true' | grep -q .; then
  echo "${RED}[CRÍTICO]${NC} Possíveis segredos encontrados nos arquivos modificados."
  ERROS=$((ERROS+1))
else
  echo "${GREEN}[OK]${NC} Nenhum segredo óbvio detectado."
fi

# 3. Verificar conventional commits nos commits da branch
echo ""
echo "--- Verificando conventional commits ---"
if ! npx commitlint --from "$BASE" --to HEAD 2>/dev/null; then
  echo "${RED}[CRÍTICO]${NC} Alguns commits não seguem conventional commits em inglês."
  echo "   Use: feat, fix, docs, refactor, perf, test, build, ci, chore, revert"
  ERROS=$((ERROS+1))
else
  echo "${GREEN}[OK]${NC} Commits seguem conventional commits."
fi

# 4. Verificar se há spec para nova feature
echo ""
echo "--- Verificando SDD (specs) ---"
MUDANCAS=$(git diff --name-only "$BASE..HEAD")
if echo "$MUDANCAS" | grep -qE 'src/(domain|application|infrastructure|components)/' && \
   ! echo "$MUDANCAS" | grep -qE 'specs/(product|tasks|architecture)/'; then
  echo "${YELLOW}[MÉDIO]${NC} Novo código detectado sem alteração em specs/. Considere adicionar spec em specs/product/ ou specs/tasks/."
  AVISOS=$((AVISOS+1))
else
  echo "${GREEN}[OK]${NC} Alterações acompanhadas de specs ou não afetam código de domínio."
fi

# 5. Verificar se .env ou arquivos sensíveis estão sendo adicionados
echo ""
echo "--- Verificando arquivos sensíveis ---"
if echo "$MUDANCAS" | grep -qE '\.env$|\.env\.local|pem|private\.key|\.p12|\.jks'; then
  echo "${RED}[CRÍTICO]${NC} Arquivo sensível pode estar sendo commitado."
  ERROS=$((ERROS+1))
else
  echo "${GREEN}[OK]${NC} Nenhum arquivo sensível detectado."
fi

# 6. Rodar build
echo ""
echo "--- Rodando pnpm build ---"
if pnpm build >/dev/null 2>&1; then
  echo "${GREEN}[OK]${NC} Build passou."
else
  echo "${RED}[CRÍTICO]${NC} Build falhou. Rode pnpm build para ver os erros."
  ERROS=$((ERROS+1))
fi

# 7. Rodar testes
echo ""
echo "--- Rodando pnpm test:unit ---"
if pnpm test:unit >/dev/null 2>&1; then
  echo "${GREEN}[OK]${NC} Testes passaram."
else
  echo "${YELLOW}[MÉDIO]${NC} Testes falharam. Verifique antes do merge."
  AVISOS=$((AVISOS+1))
fi

echo ""
echo "=== Resumo ==="
echo "${RED}Erros críticos: $ERROS${NC}"
echo "${YELLOW}Avisos: $AVISOS${NC}"

if [ "$ERROS" -gt 0 ]; then
  echo "${RED}❌ NÃO ABRA O PR AINDA. Corrija os erros críticos primeiro.${NC}"
  exit 1
else
  echo "${GREEN}✅ Pronto para abrir o PR.${NC}"
  exit 0
fi
