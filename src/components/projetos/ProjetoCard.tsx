"use client";

/**
 * Cartão individual de um projeto da vitrine.
 *
 * Renderiza nome, descrição, stack (como pills), link para o domínio próprio
 * quando existe e link para o repositório. Nunca inventa dados: campos
 * ausentes simplesmente não renderizam.
 * 
 * O parâmetro `isDev` controla qual domínio é exibido: em desenvolvimento
 * usa `dominioDev` quando disponível, senão cai de volta para `dominioProd`.
 */

import Link from "next/link";

import { dominioProjeto, type Projeto } from "@/domain/projetos";

export function ProjetoCard({
  projeto,
  isDev,
}: {
  projeto: Projeto;
  isDev: boolean;
}): React.ReactNode {
  const dominio = dominioProjeto(projeto, isDev);

  return (
    <article className="group relative rounded-xl border border-border-subtle bg-surface-base p-space-lg transition-all duration-200 hover:border-primary-container hover:shadow-sm">
      <div className="flex flex-col gap-space-sm">
        <div className="flex items-start justify-between gap-space-md">
          <h3 className="text-heading-lg font-heading-bold text-text-primary leading-tight">
            {projeto.nome}
          </h3>
          {dominio ? (
            <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface-muted px-space-xs py-space-xxs text-caption text-text-muted">
              <span className="mr-space-xs">🌐</span>
              Domínio próprio
            </span>
          ) : null}
        </div>

        <p className="text-body-sm text-text-secondary leading-relaxed">
          {projeto.descricao}
        </p>

        <div className="flex flex-wrap gap-space-xs mt-space-sm">
          {projeto.stack.map((tecnologia: string) => (
            <span
              key={tecnologia}
              className="inline-flex items-center rounded-full border border-border-subtle bg-surface-muted px-space-sm py-space-xxs text-caption text-text-muted"
            >
              {tecnologia}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-space-md pt-space-sm border-t border-border-subtle flex flex-wrap items-start justify-between gap-space-sm">
        <Link
          href={projeto.repositorio}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-space-xs rounded-full border border-primary-container bg-primary-container px-space-sm py-space-xxs text-caption font-mono text-on-primary-container hover:bg-primary-container-hover transition-colors"
          aria-label={`Repositório GitHub do ${projeto.nome}`}
        >
          <span className="mr-space-xs">↗</span>
          GitHub
        </Link>
        {dominio ? (
          <Link
            href={dominio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-space-xs rounded-full border border-primary-container bg-surface-base px-space-sm py-space-xxs text-caption text-text-primary hover:bg-surface-muted transition-colors"
            aria-label={`Abrir ${projeto.nome} no próprio domínio`}
          >
            <span className="mr-space-xs">🔗</span>
            Acessar
          </Link>
        ) : null}
      </div>
    </article>
  );
}
