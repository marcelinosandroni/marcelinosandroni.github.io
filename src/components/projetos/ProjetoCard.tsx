/**
 * Cartão individual de um projeto da vitrine.
 *
 * Renderiza nome, descrição, stack (como chips), badge de domínio próprio
 * quando existe e os CTAs (`Acessar` no domínio próprio + `GitHub`). Nunca
 * inventa dados: campo ausente simplesmente não renderiza.
 *
 * O parâmetro `isDev` controla qual domínio é exibido: em desenvolvimento usa
 * `dominioDev` quando disponível, senão cai de volta para `dominioProd`.
 *
 * Duas variantes, com a mesma estrutura e a mesma ordem de leitura:
 * - `destaque`: cartão grande (6/6 no grid), CTA primário preenchido em lime.
 * - `outro`: cartão da grade 2×2, CTA primário em contorno lime.
 *
 * A linha de topo tem altura fixa (`h-7`) mesmo sem badge, para que os títulos
 * fiquem alinhados entre vizinhos de uma mesma linha — o Portfolio não tem
 * domínio próprio e por isso não tem badge.
 */

import { Icon } from "@/components/ui/icon";
import { dominioProjeto, type Projeto } from "@/domain/projetos";
import { formatMessage } from "@/i18n/format-message";

export type ProjetoCardVariant = "destaque" | "outro";

export interface ProjetoCardLabels {
  /** Rótulo do badge de domínio próprio. */
  dominioProprio: string;
  /** Rótulo mono acima dos chips de stack. */
  stackLabel: string;
  /** Texto do CTA primário. */
  ctaAcessar: string;
  /** Texto do CTA secundário. */
  ctaGithub: string;
  /** Template acessível do link do repositório, com `{nome}`. */
  accessGitHub: string;
  /** Template acessível do link do domínio próprio, com `{nome}`. */
  acessar: string;
}

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container";

export function ProjetoCard({
  projeto,
  isDev,
  variant = "outro",
  labels,
}: {
  projeto: Projeto;
  isDev: boolean;
  variant?: ProjetoCardVariant;
  labels: ProjetoCardLabels;
}): React.ReactNode {
  const dominio = dominioProjeto(projeto, isDev);
  const destaque = variant === "destaque";

  return (
    <article
      className={`flex flex-col rounded-xl border border-border-subtle bg-surface-raised transition-colors duration-200 hover:border-border-prominent hover:bg-surface-overlay ${
        destaque ? "p-6 md:p-9" : "p-6 md:p-7"
      }`}
    >
      <div className="mb-space-sm flex h-7 items-center">
        {dominio ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/10 px-2.5 py-0.5 font-label-mono text-label-mono text-secondary">
            <Icon name="globe" size={13} />
            {labels.dominioProprio}
          </span>
        ) : null}
      </div>

      <h3
        className={
          destaque
            ? "mb-space-md font-headline-lg text-headline-lg font-extrabold tracking-tight text-text-primary md:text-[40px] md:leading-[44px]"
            : "mb-space-sm font-headline-md text-headline-md font-extrabold text-text-primary"
        }
      >
        {projeto.nome}
      </h3>

      <p
        className={
          destaque
            ? "mb-space-xl max-w-[620px] font-body-md text-body-md leading-[1.65] text-text-secondary"
            : "mb-space-lg font-body-md text-body-md leading-[1.6] text-text-secondary"
        }
      >
        {projeto.descricao}
      </p>

      <div className="mt-auto">
        <p className="mb-space-sm font-label-mono text-label-mono uppercase text-text-muted">
          {labels.stackLabel}
        </p>
        <div
          className={`flex flex-wrap gap-2 ${destaque ? "mb-space-xl" : "mb-space-lg"}`}
        >
          {projeto.stack.map((tecnologia: string) => (
            <span
              key={tecnologia}
              className="rounded-lg border border-border-subtle bg-surface-base px-2.5 py-1 font-label-mono text-label-mono text-text-secondary"
            >
              {tecnologia}
            </span>
          ))}
        </div>

        <div
          className={`flex flex-wrap items-center gap-3 border-t border-border-subtle ${
            destaque ? "pt-5" : "pt-4"
          }`}
        >
          {dominio ? (
            <a
              href={dominio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={formatMessage(labels.acessar, { nome: projeto.nome })}
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl transition-all active:scale-[0.98] ${FOCUS_RING} ${
                destaque
                  ? "bg-primary-container px-[18px] text-[14px] font-bold text-surface-base hover:opacity-95"
                  : "border border-primary-container/40 bg-primary-container/10 px-4 text-[13px] font-semibold text-primary-container hover:bg-primary-container/20"
              }`}
            >
              <span>{labels.ctaAcessar}</span>
              <Icon name="external" size={15} />
            </a>
          ) : null}

          <a
            href={projeto.repositorio}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={formatMessage(labels.accessGitHub, { nome: projeto.nome })}
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-border-prominent font-semibold text-text-primary transition-all active:scale-[0.98] ${FOCUS_RING} ${
              destaque
                ? "bg-transparent px-[18px] text-[14px] hover:border-text-secondary hover:bg-surface-overlay"
                : "bg-surface-base px-4 text-[13px] hover:bg-surface-overlay"
            }`}
          >
            <Icon name="github" size={15} />
            <span>{labels.ctaGithub}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
