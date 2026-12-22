/**
 * Vitrine de projetos: dois blocos, mesma linguagem visual.
 *
 * - **Destaque** (6/6): os projetos marcados com `destaque` — dois cartões
 *   grandes, mesma altura.
 * - **Outros projetos** (2×2): o restante, grade uniforme de duas colunas.
 *
 * Componente de servidor: recebe os dados tipados de `projetos.data.ts` e o
 * dicionário já resolvido pelo chamador. Não lê `searchParams`, então a rota
 * continua pré-renderizável (ISR).
 */

import type { Locale } from "@/domain/i18n";

import { ProjetoCard, type ProjetoCardLabels } from "@/components/projetos/ProjetoCard";
import { PROJETOS, type Projeto } from "@/domain/projetos";
import type { Dictionary } from "@/i18n";

interface ProjetosListProps {
  locale: Locale;
  isDev: boolean;
  t: Dictionary;
}

function SectionHeading({ id, title }: { id: string; title: string }): React.ReactNode {
  return (
    <div className="mb-space-xl flex items-center gap-space-lg">
      <h2
        id={id}
        className="shrink-0 font-headline-lg text-headline-lg text-text-primary"
      >
        {title}
      </h2>
      <div aria-hidden="true" className="h-px flex-1 bg-border-subtle" />
    </div>
  );
}

/**
 * Lista completa dos projetos no ar, dividida em destaque e restante.
 *
 * Sempre renderiza todos os projetos do idioma — não há filtro, busca nem
 * contador: a vitrine é a lista.
 */
export function ProjetosList({ locale, isDev, t }: ProjetosListProps): React.ReactNode {
  const projetos: readonly Projeto[] = PROJETOS.filter(
    (p: Projeto) => p.locale === locale,
  );
  const destaques: readonly Projeto[] = projetos.filter(
    (p: Projeto) => p.destaque,
  );
  const outros: readonly Projeto[] = projetos.filter(
    (p: Projeto) => !p.destaque,
  );

  const labels: ProjetoCardLabels = {
    dominioProprio: t.projetos.dominioProprio,
    stackLabel: t.projetos.stackLabel,
    ctaAcessar: t.projetos.ctaAcessar,
    ctaGithub: t.projetos.ctaGithub,
    accessGitHub: t.projetos.accessGitHub,
    acessar: t.projetos.acessar,
  };

  return (
    <>
      {destaques.length > 0 && (
        <section
          aria-labelledby="destaque-heading"
          className="border-t border-border-subtle py-space-2xl"
        >
          <SectionHeading id="destaque-heading" title={t.projetos.destaque} />
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {destaques.map((projeto: Projeto) => (
              <ProjetoCard
                key={projeto.id}
                projeto={projeto}
                isDev={isDev}
                variant="destaque"
                labels={labels}
              />
            ))}
          </div>
        </section>
      )}

      {outros.length > 0 && (
        <section
          aria-labelledby="outros-projetos-heading"
          className="pb-space-2xl pt-space-md lg:pb-space-3xl"
        >
          <SectionHeading id="outros-projetos-heading" title={t.projetos.outros} />
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {outros.map((projeto: Projeto) => (
              <ProjetoCard
                key={projeto.id}
                projeto={projeto}
                isDev={isDev}
                variant="outro"
                labels={labels}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
