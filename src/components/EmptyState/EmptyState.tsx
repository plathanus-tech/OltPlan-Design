import { ReactNode } from 'react';
import { MagnifyingGlassMinus, Tray } from '@phosphor-icons/react';
import { Button } from '../Button/Button';
import { cx } from '../../utils/cx';
import styles from './EmptyState.module.css';

export interface EmptyStateProps {
  /**
   * Por que está vazio (opcional; sem ele o estado vazio é livre, como antes):
   * - `'no-records'`: o módulo ainda não tem cadastros. Mostra o **ícone do módulo** (`icon`), um título
   *   contextual ("Nenhum equipamento cadastrado"), a orientação em `description` e o botão de criação em `action`.
   * - `'no-results'`: busca/filtros não retornaram nada. Ícone **fixo** (lupa; `icon` é ignorado), textos padrão
   *   e, com `onClearFilters`, o botão para limpar busca e filtros.
   */
  variant?: 'no-records' | 'no-results';
  /** Ícone decorativo (ex.: `<Inbox size={32} />`). Em `no-records`, use o ícone do módulo. Ignorado em `no-results`. */
  icon?: ReactNode;
  /** Título. Obrigatório sem `variant` e em `no-records` (contextual ao módulo); em `no-results` tem texto padrão. */
  title?: string;
  description?: string;
  /** Ação principal (ex.: `<Button>Criar item</Button>`). Em `no-results`, substitui o botão de limpar filtros. */
  action?: ReactNode;
  /** `variant="no-results"`: limpa busca e filtros (exibe o botão de ação do estado vazio). */
  onClearFilters?: () => void;
  /** Textos padrão do `variant="no-results"` (i18n). */
  labels?: { noResultsTitle?: string; noResultsDescription?: string; clearFilters?: string };
  /** Nível do heading do título (1–6; use 1 só quando o estado vazio é o conteúdo principal da página). Ajuste conforme a hierarquia da tela onde o EmptyState é usado. */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Versão compacta (menos espaço vertical): para cartões pequenos e telas de celular, onde o estado vazio não deve dominar a página. */
  compact?: boolean;
}

/** Estado vazio de lista/seção: explica por que não há dados e oferece o próximo passo. */
export function EmptyState({
  variant, icon, title, description, action, onClearFilters, labels, headingLevel = 3, compact = false,
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const;
  const noResults = variant === 'no-results';
  const noRecords = variant === 'no-records';

  const shownIcon = noResults ? <MagnifyingGlassMinus size={compact ? 32 : 40} /> : noRecords ? (icon ?? <Tray size={compact ? 32 : 40} />) : icon;
  const shownTitle = title ?? (noResults ? labels?.noResultsTitle ?? 'Nenhum resultado encontrado' : noRecords ? 'Nenhum registro cadastrado' : '');
  const shownDescription = description ?? (noResults ? labels?.noResultsDescription ?? 'Tente outros termos de busca ou ajuste os filtros.' : undefined);
  const shownAction = action ?? (noResults && onClearFilters ? (
    <Button variant="secondary" onClick={onClearFilters}>{labels?.clearFilters ?? 'Limpar busca e filtros'}</Button>
  ) : undefined);

  return (
    <div className={cx(styles.empty, compact && styles.compact)}>
      {shownIcon && <div className={styles.icon} aria-hidden="true">{shownIcon}</div>}
      <Heading className={styles.title}>{shownTitle}</Heading>
      {shownDescription && <p className={styles.description}>{shownDescription}</p>}
      {shownAction && <div className={styles.action}>{shownAction}</div>}
    </div>
  );
}
