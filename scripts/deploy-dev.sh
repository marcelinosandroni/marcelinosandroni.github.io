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
# Env de RUNTIME do standalone. Não basta passar as flags no build: as páginas
# têm ISR (`revalidate = 3600`) e o processo do servidor re-renderiza lendo
# `process.env` de novo — sem as chaves aqui, a primeira revalidação apaga os
# links `wa.me` e o /api/resume/*/pdf volta a 404.
ENV_FILE="${PORTFOLIO_DEV_ENV_FILE:-/opt/dev/portfolio-dev.env}"

# Garante KEY=VALUE no env de runtime, sem tocar no resto do arquivo.
set_runtime_flag() {
  local key="$1" value="$2"
  [[ -w "$ENV_FILE" ]] || { echo "ERRO: $ENV_FILE não é gravável" >&2; exit 1; }
  if grep -qE "^${key}=" "$ENV_FILE"; then
    sed -i "s|^${key}=.*|${key}=${value}|" "$ENV_FILE"
  else
    # Garante newline antes de anexar (arquivo pode não terminar em \n).
    [[ -z "$(tail -c 1 "$ENV_FILE")" ]] || echo >> "$ENV_FILE"
    printf '%s=%s\n' "$key" "$value" >> "$ENV_FILE"
  fi
}

echo "==> flags de feature no env de runtime ($ENV_FILE)"
set_runtime_flag NEXT_PUBLIC_FEATURE_WHATSAPP on
set_runtime_flag NEXT_PUBLIC_FEATURE_RESUME_DOWNLOAD on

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

  # O standalone só traceia os arquivos de public/ que o build referenciou
  # estaticamente (hoje: public/artifacts). Sem este passo, os retratos e os
  # vídeos de public/media ficam 404 em dev — o card do herói renderiza vazio.
  echo "==> copiando public para o standalone"
  rm -rf "$STANDALONE/public"
  cp -r "$REPO_DIR/public" "$STANDALONE/public"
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

for path in /pt-br /en-us /pt-br/projects /en-us/projects /portrait-1280.webp /media/portrait-poster.bf14ad93.webp; do
  code="$(curl -s -o /dev/null -w '%{http_code}' "$BASE$path")"
  printf '  %-34s %s\n' "$path" "$code"
  [[ "$code" == "200" ]] || { echo "FALHOU: $path retornou $code"; exit 1; }
done

echo "==> dev saudável"
