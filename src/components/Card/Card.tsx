import { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Card.module.css';

export interface CardProps {
  /** Título do cartão (renderizado como heading). Aceita texto ou conteúdo rico (ex.: texto + `Badge`). */
  title?: ReactNode;
  /** Texto de apoio (ou um Badge/tag) logo abaixo do título, a 8px dele. */
  subtitle?: ReactNode;
  /** Ações no canto do cabeçalho (ex.: `<Button size="sm">`). */
  actions?: ReactNode;
  /** Rodapé (ex.: botões de salvar). */
  footer?: ReactNode;
  /** Espaçamento interno do corpo. Use `none` para tabelas/listas que ocupam toda a largura. */
  padding?: 'none' | 'md' | 'lg';
  /** Espaço entre o título e o conteúdo: 16px, no desktop e no celular (regra do produto, por isso é o padrão). Use `false` só em caso excepcional. Sem efeito sem título ou com `padding="none"`. */
  compactHeader?: boolean;
  /** Nível do heading do título (2–6). */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  children?: ReactNode;
  className?: string;
}

/** Superfície que agrupa conteúdo relacionado (formulário, resumo, tabela). */
export function Card({ title, subtitle, actions, footer, padding = 'md', compactHeader = true, headingLevel = 2, children, className }: CardProps) {
  const Heading = `h${headingLevel}` as const;
  const hasHeader = title || subtitle || actions;

  return (
    <section className={cx(styles.card, !!hasHeader && compactHeader && padding !== 'none' && styles.compactHeader, className)} data-card="">
      {hasHeader && (
        <header className={styles.header}>
          <div className={styles.headings}>
            {title && <Heading className={styles.title}>{title}</Heading>}
            {subtitle && (typeof subtitle === 'string' ? <p className={styles.subtitle}>{subtitle}</p> : <div className={styles.subtitle}>{subtitle}</div>)}
          </div>
          {actions && <div className={styles.actions}>{actions}</div>}
        </header>
      )}
      <div className={cx(styles.body, styles[`pad-${padding}`])}>{children}</div>
      {footer && <footer className={styles.footer}>{footer}</footer>}
    </section>
  );
}
