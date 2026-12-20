# Code review no Hermes da VM

O review de pull request não roda no runner do GitHub. O runner só entrega o
evento; quem lê o diff, roda os testes que precisar e escreve o comentário é o
Hermes Agent instalado na VM (EC2) — que tem o repositório clonado, os perfis de
modelo e o histórico das sessões.

```
GitHub Actions (hermes-review.yml)
        │  POST assinado com HMAC-SHA256
        ▼
Hermes na VM  /webhooks/code-review
        │  sessão do agente
        ▼
comentário no PR (deliver: github_comment)
```

## 1. Rota no Hermes (na VM)

O adapter de webhook precisa estar habilitado e com uma rota própria para este
repositório. Em `~/.hermes/config.yaml`:

```yaml
platforms:
  webhook:
    enabled: true
    extra:
      port: 8644
      public_url: "https://<host-da-vm>"
      routes:
        code-review:
          events: ["pull_request"]
          secret: "<segredo-longo-aleatorio>"
          signature: github
          # Só o que chega para develop. Um PR para main também passa por aqui se
          # a pergunta for "promover ou não", mas o fluxo atual revisa develop.
          filters:
            - field: "pull_request.base.ref"
              equals: "develop"
          # Push em sequência no mesmo PR vira uma revisão só.
          coalesce:
            key: "{repository.full_name}#{pull_request.number}"
            window_seconds: 30
          prompt: |
            Revise o pull request abaixo e publique o resultado como comentário.

            Repositório: {repository.full_name}
            PR #{number}: {pull_request.title}
            Autor: {pull_request.user.login}
            Base: {pull_request.base.ref} <- {pull_request.head.ref}
            URL: {pull_request.html_url}
            Diff: {pull_request.diff_url}
            Ação: {action}

            Regras do projeto: leia AGENTS.md e specs/ antes de julgar.
            Aponte apenas o que tem evidência no diff ou nos testes.
          skills: ["requesting-code-review"]
          deliver: "github_comment"
          deliver_extra:
            repo: "{repository.full_name}"
            pr_number: "{pull_request.number}"
```

Detalhes que importam:

- `signature: github` fixa o esquema de assinatura no `X-Hub-Signature-256`.
  Sem isso a rota aceita qualquer esquema suportado, e o cabeçalho de outro
  provedor pode ser reaproveitado.
- `filters` roda antes de acordar o agente: um PR para `main` não gasta sessão.
- `coalesce` evita cinco revisões para cinco pushes do mesmo PR.
- `deliver: github_comment` precisa de um token do GitHub no `.env` do Hermes
  (`GITHUB_TOKEN`, escopo `repo`).

Após editar, reinicie o gateway (`hermes gateway restart`) e confira:

```bash
curl -s http://127.0.0.1:8644/health
# {"status": "ok", "platform": "webhook"}
```

## 2. Secrets no GitHub

Settings → Secrets and variables → Actions:

| Secret | Valor |
|---|---|
| `HERMES_WEBHOOK_URL` | `https://<host-da-vm>/webhooks/code-review` |
| `HERMES_WEBHOOK_SECRET` | o mesmo `secret` da rota |

Sem os dois o workflow falha na primeira etapa, de propósito: um review que não
aconteceu não pode aparecer como verde.

## 3. Como funciona a assinatura

O `hermes-review.yml` grava o payload do evento uma vez (`body.json`), assina os
bytes exatos com `openssl dgst -sha256 -hmac` e envia o mesmo arquivo com
`--data-binary`. Reescrever o JSON entre assinar e enviar quebra o HMAC — uma
quebra de linha final já basta para a VM responder `401`.

## 4. Teste manual

```bash
secret="$HERMES_WEBHOOK_SECRET"
url="$HERMES_WEBHOOK_URL"

printf '%s' '{"action":"review_requested","number":1,"repository":{"full_name":"marcelinosandroni/marcelinosandroni.github.io"},"pull_request":{"base":{"ref":"develop"}}}' > /tmp/body.json
sig=$(openssl dgst -sha256 -hmac "$secret" -binary /tmp/body.json | xxd -p -c 256)

curl -i -X POST "$url" \
  -H 'content-type: application/json' \
  -H 'X-GitHub-Event: pull_request' \
  -H "X-Hub-Signature-256: sha256=$sig" \
  --data-binary @/tmp/body.json
```

Resposta esperada: `200` e `{"status":"accepted",...}`. `401` é assinatura ou
segredo errado; `404` é rota inexistente ou esquema de assinatura não bater com
o `signature:` da rota.

## 5. O que saiu do `code-review.yml`

O workflow anterior rodava `pnpm install`, `build` e `test:unit` no runner e
depois testava `$?` **depois de um pipe** (`... | tail -30`), o que devolve o
status do `tail` — sempre 0. Resultado: `build_failed`, `tests_failed` e
`bad_commits` nunca eram verdadeiros e o job reportava sucesso sempre. O
`ci-dev.yml` já cobre typecheck, lint, cobertura e build no mesmo PR, então o
trabalho foi removido em vez de duplicado.
