import { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './AppHeader.module.css';

export interface AppHeaderProps {
  /** Logo ou nome do produto (ex.: `<img src="…" alt="Nome do produto" />`). */
  logo?: ReactNode;
  /** Conteúdo do lado direito (ex.: menu do usuário, botão de entrar). */
  actions?: ReactNode;
  /** `center` centraliza a logo (telas públicas simples); `start` alinha à esquerda ao lado das ações. */
  align?: 'center' | 'start' | 'balanced';
  /** Conteúdo do lado esquerdo (ex.: botão Voltar). Com `balanced`, a logo fica sempre no meio, com `leading` à esquerda e `actions` à direita. */
  leading?: ReactNode;
}

/** Barra superior fixa (sticky) de 60px para telas públicas ou de conteúdo sem Sidebar. */
export function AppHeader({ logo, actions, align = 'center', leading }: AppHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={cx(styles.inner, align === 'start' && styles.start, align === 'balanced' && styles.balanced)}>
        {align === 'balanced' && <div className={styles.leading}>{leading}</div>}
        {logo && <div className={styles.logo}>{logo}</div>}
        {(actions || align === 'balanced') && <div className={cx(styles.actions, align === 'balanced' && styles.trailing)}>{actions}</div>}
      </div>
    </header>
  );
}
