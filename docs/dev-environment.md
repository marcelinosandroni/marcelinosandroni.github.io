# Ambiente dev (dev.marcelinosandroni.com)

O ambiente dev é **auto-hospedado nesta VM** (não é Vercel). É o alvo real do
job `e2e-dev` do `CI Dev`: se o dev cai, o CI fica vermelho mesmo com o código
correto — foi exatamente o que aconteceu em 09/12/2026 (7 de 8 specs falhando
com 502 do Caddy, porque o processo Node morria sem supervisor).

## Topologia

| Peça | Onde |
|------|------|
| App Next (standalone) | `~/marcelinosandroni.github.io/.next/standalone`, porta `3005` |
| Supervisão | unit systemd **de usuário** `portfolio-dev.service` (linger ligado) |
| Reverse proxy | Caddy (`hermes-caddy.service`), `~/.hermes/tools/Caddyfile` → `127.0.0.1:3005` |
| Env do app | `/opt/dev/portfolio-dev.env` (Supabase/GoTrue local, allowlist do login) |
| Log | `/opt/dev/logs/portfolio-dev.log` |
| Cheatsheet (estático) | `/var/www/cheatsheet.dev.marcelinosandroni.com` |

## Redeploy

**Automático:** todo push em `develop` publica na VM. Pipeline do `CI Dev`:
`verify` → `e2e-dev` (pré-voo, ambiente tem que estar de pé) → `release-dev`
(bump de versão + tag `dev-vX.Y.Z`) → **`deploy-dev`** → `cleanup-branches`.
O `deploy-dev` roda no runner self-hosted da própria VM (label
`portfolio-dev`), sincroniza `origin/develop` no checkout canônico, builda,
reinicia a unit, e **falha se a versão servida não bater com o `package.json`**.
Ou seja: `dev.marcelinosandroni.com` sempre mostra a última tag de `develop`.

**Manual:**
```bash
bash scripts/deploy-dev.sh          # build + restart + health-check
bash scripts/deploy-dev.sh --no-build   # só restart (build já está bom)
```

Operar a unit:

```bash
systemctl --user status  portfolio-dev.service
systemctl --user restart portfolio-dev.service
journalctl --user -u portfolio-dev.service -n 100
```

## Armadilhas

- **O Next não copia `.next/static` para o standalone.** Sem o `cp -r`, o site
  responde 200 no HTML e serve CSS/JS 404 — o script faz a cópia.
- **`NEXT_PUBLIC_*` é fixado no build.** Os links `.dev` do `/projects` são
  resolvidos por *host* em runtime (`page.tsx` compara `Host:
  dev.marcelinosandroni.com`), então build e acesso precisam estar no mesmo
  host.
- **`3000` é do whatsapp-bridge** — o portfolio dev usa `3005` de propósito.
- **Rodar como unit de usuário exige linger** (`loginctl show-user ec2-user` →
  `Linger=yes`); sem isso o serviço morre quando a sessão SSH termina.
- **e2e local:** `BASE_URL=https://dev.marcelinosandroni.com npx playwright test
  --config playwright.config.dev.ts tests/e2e/dev-environment.spec.ts`.
