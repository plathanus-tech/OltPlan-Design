import { ReactNode } from 'react';
import { CaretRight } from '@phosphor-icons/react';
import styles from './Breadcrumb.module.css';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  /** Navegação por roteador: quando definido, o clique chama a função (Ctrl/Cmd+clique abre o `href` normalmente). */
  onClick?: () => void;
  icon?: ReactNode;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      <ol className={styles.list}>
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className={styles.item}>
              {isLast ? (
                /* Selected — texto bold + ícone opcional */
                <span className={styles.current} aria-current="page">
                  {item.label}
                  {item.icon && <span className={styles.icon} aria-hidden="true">{item.icon}</span>}
                </span>
              ) : (
                /* Default — link + separador chevron embutido */
                <a
                  href={item.href ?? '#'} className={styles.link}
                  onClick={item.onClick ? (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); item.onClick?.(); } : undefined}
                >
                  {item.label}
                  <span className={styles.sep} aria-hidden="true">
                    <CaretRight size={12} />
                  </span>
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
