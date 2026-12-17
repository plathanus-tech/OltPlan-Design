import { ReactNode } from 'react';
import styles from './BottomNav.module.css';

export interface BottomNavItem {
  id: string;
  label: string;
  /** Ícone de 24 px. */
  icon: ReactNode;
  /** Quando é o destino atual (ou o grupo dele). */
  active?: boolean;
  /** Para o item "Mais" que abre um menu. */
  expanded?: boolean;
  controls?: string;
  buttonId?: string;
}

export interface BottomNavProps {
  items: BottomNavItem[];
  onSelect: (id: string) => void;
  /** Nome da região de navegação (leitor de tela). */
  label?: string;
}

/**
 * Barra de navegação inferior do app (celular): 3 a 5 destinos de uso frequente, sempre com ícone e texto.
 * Use no lugar do menu lateral em telas pequenas.
 */
export function BottomNav({ items, onSelect, label = 'Navegação principal' }: BottomNavProps) {
  return (
    <nav className={styles.bar} aria-label={label}>
      {items.map((it) => (
        <button
          key={it.id}
          id={it.buttonId}
          type="button"
          className={styles.item}
          aria-current={it.active ? 'page' : undefined}
          aria-expanded={it.expanded}
          aria-controls={it.controls}
          onClick={() => onSelect(it.id)}
        >
          {it.icon}
          <span>{it.label}</span>
        </button>
      ))}
    </nav>
  );
}
