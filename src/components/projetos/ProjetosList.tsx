/**
 * Lista de projetos da vitrine.
 *
 * Componente de servidor: recebe os dados tipados de `projetos.data.ts` e
 * renderiza os cards. Não lê `searchParams`, então a rota continua pré-renderizável
 * (ISR) — diferente do problema P1.1 do /resumo, que lia `?stack` server-side
 * e forçava renderização dinâmica.
 */

import type { Locale } from "@/domain/i18n";

import { PROJETOS, type Projeto } from "@/domain/projetos";
import { ProjetoCard } from "@/components/projetos/ProjetoCard";

interface ProjetosListProps {
  locale: Locale;
  isDev: boolean;
}

/**
 * Lista completa dos projetos, dividida em destaque e restante.
 *
 * Sempre renderiza todos os projetos do idioma; o parâmetro `foco` opcional
 * destaca um só (usado quando o leitor chega de um link direto).
 */
export function ProjetosList({ locale, isDev }: ProjetosListProps): React.ReactNode {
  const projetos: readonly Projeto[] = PROJETOS.filter(
    (p: Projeto) => p.locale === locale,
  );
  const destaques: readonly Projeto[] = projetos.filter(
    (p: Projeto) => p.destaque,
  );
  const outros: readonly Projeto[] = projetos.filter(
    (p: Projeto) => !p.destaque,
  );

  return (
    <section className="mt-space-xl">
      <div className="flex flex-col gap-space-xl">
        {destaques.length > 0 && (
          <div>
            <h2 className="text-heading-md font-heading-bold text-text-primary">
              Destaque
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-lg">
              {destaques.map((projeto: Projeto) => (
                <ProjetoCard key={projeto.id} projeto={projeto} isDev={isDev} />
              ))}
            </div>
          </div>
        )}
        {outros.length > 0 && (
          <div>
            <h2 className="text-heading-md font-heading-bold text-text-primary">
              Outros projetos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-lg">
              {outros.map((projeto: Projeto) => (
                <ProjetoCard key={projeto.id} projeto={projeto} isDev={isDev} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
