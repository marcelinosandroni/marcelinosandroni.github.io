#!/usr/bin/env bash
# Reconstrói e reinicia o ambiente dev (dev.marcelinosandroni.com).
#
# O e2e-dev do CI testa a VM real, então o dev precisa estar no ar e servindo
# o código de develop. Este script é a forma canônica de fazer isso:
#   1. build standalone com as feature flags ligadas (igual ao CI)
#   2. copia .next/static para dentro do standalone (o Next não copia)
#   3. reinicia a unit systemd de usuário portfolio-dev.service
#   4. health-check nas rotas que o CI cobre
#
# Uso: bash scripts/deploy-dev.sh [--no-build]
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STANDALONE="$REPO_DIR/.next/standalone"
UNIT="portfolio-dev.service"
BASE="https://dev.marcelinosandroni.com"

cd "$REPO_DIR"

if [[ "${1:-}" != "--no-build" ]]; then
  echo "==> build standalone"
  NEXT_PUBLIC_FEATURE_WHATSAPP=on \
  NEXT_PUBLIC_FEATURE_RESUME_DOWNLOAD=on \
  NEXT_PUBLIC_APP_URL="$BASE" \
  NEXT_PUBLIC_CHEATSHEET_URL="https://cheatsheet.dev.marcelinosandroni.com" \
    pnpm run build

  echo "==> copiando .next/static para o standalone"
  rm -rf "$STANDALONE/.next/static"
  cp -r "$REPO_DIR/.next/static" "$STANDALONE/.next/static"
fi

echo "==> reiniciando $UNIT"
systemctl --user daemon-reload
systemctl --user restart "$UNIT"

echo "==> aguardando health-check"
for _ in $(seq 1 30); do
  code="$(curl -s -o /dev/null -w '%{http_code}' "$BASE/pt-br" || true)"
  [[ "$code" == "200" ]] && break
  sleep 2
done

for path in /pt-br /en-us /pt-br/projects /en-us/projects; do
  code="$(curl -s -o /dev/null -w '%{http_code}' "$BASE$path")"
  printf '  %-18s %s\n' "$path" "$code"
  [[ "$code" == "200" ]] || { echo "FALHOU: $path retornou $code"; exit 1; }
done

echo "==> dev saudável"
