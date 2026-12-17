import { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import styles from './Button.module.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: ação principal da tela (use 1 por área) · secondary: ação alternativa ·
   *  destructive: ações irreversíveis · ghost: ações de baixa ênfase · outline: ação secundária de
   *  configuração da tela (ex.: personalizar colunas), com borda neutra e sem cor da marca. */
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  /** Só ícone, sem texto. Exige `aria-label` para ter nome acessível. */
  iconOnly?: boolean;
  /**
   * Ação em andamento (salvando, enviando): mostra um spinner no lugar do conteúdo **sem mudar a largura** do botão
   * e ignora cliques (inclusive o envio do formulário). Continua focável (`aria-disabled` + `aria-busy`), para o foco
   * não se perder durante a espera.
   */
  loading?: boolean;
  /** Texto lido por leitores de tela enquanto `loading` (i18n). */
  loadingLabel?: string;
  children?: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  iconOnly = false,
  loading = false,
  loadingLabel = 'Carregando',
  children,
  className,
  type = 'button',
  onClick,
  ...props
}: ButtonProps) {
  const classes = [
    styles.btn,
    styles[variant],
    styles[size],
    iconOnly   ? styles.iconOnly  : '',
    iconLeft   ? styles.hasLeft   : '',
    iconRight  ? styles.hasRight  : '',
    loading    ? styles.loading   : '',
    className ?? '',
  ].filter(Boolean).join(' ');

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    // Carregando: não repete a ação nem envia o formulário de novo
    if (loading) { e.preventDefault(); return; }
    onClick?.(e);
  };

  return (
    <button
      type={type}
      className={classes}
      aria-busy={loading || undefined}
      aria-disabled={loading || props['aria-disabled'] || undefined}
      onClick={handleClick}
      {...props}
    >
      {/* Conteúdo continua ocupando espaço (só fica transparente) para a largura não mudar ao carregar */}
      <span className={styles.content}>
        {iconLeft && <span className={styles.icon} aria-hidden="true">{iconLeft}</span>}
        {!iconOnly && children}
        {iconRight && <span className={styles.icon} aria-hidden="true">{iconRight}</span>}
      </span>
      {loading && (
        <span className={styles.spinner}>
          <span className={styles.ring} aria-hidden="true" />
          <span className={styles.srOnly}>{loadingLabel}</span>
        </span>
      )}
    </button>
  );
}
