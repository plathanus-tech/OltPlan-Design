import { CSSProperties, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Skeleton.module.css';

export interface SkeletonProps {
  /**
   * Formato do placeholder: `text` (linhas na altura do texto ao redor), `rect` (imagens, cards, campos)
   * ou `circle` (avatares, ícones).
   */
  variant?: 'text' | 'rect' | 'circle';
  /** Largura (número = px). Padrão: 100% em `text`/`rect`; em `circle`, igual à altura. */
  width?: number | string;
  /** Altura (número = px). Padrão: `rect` 120px, `circle` 40px; em `text`, segue o tamanho da fonte. */
  height?: number | string;
  /** `text`: quantidade de linhas; a última fica mais curta, como num parágrafo. */
  lines?: number;
  /** Arredondamento: `sm` (controles), `md` (cards), `full` (pílulas). Padrão: `sm`; `circle` é sempre redondo. */
  radius?: 'sm' | 'md' | 'full';
  className?: string;
}

const px = (v: number | string | undefined) => (typeof v === 'number' ? `${v}px` : v);

/**
 * Placeholder de conteúdo que ainda está carregando: mostra a estrutura da tela no lugar do dado, para a espera
 * parecer menor e a página não “pular” quando o conteúdo chega. É decorativo (`aria-hidden`): quem avisa que está
 * carregando é o `SkeletonGroup` ao redor. Para ações (botão salvando, envio), use `Spinner`.
 */
export function Skeleton({ variant = 'text', width, height, lines = 1, radius = 'sm', className }: SkeletonProps) {
  const shape = cx(styles.skeleton, styles[variant], variant !== 'circle' && styles[`radius-${radius}`], className);
  if (variant === 'text') {
    return (
      <span className={styles.lines} style={{ width: px(width) }} aria-hidden="true">
        {Array.from({ length: Math.max(1, lines) }, (_, i) => (
          <span
            key={i}
            className={shape}
            style={{ height: px(height), width: lines > 1 && i === lines - 1 ? '60%' : undefined }}
          />
        ))}
      </span>
    );
  }
  const size = variant === 'circle' ? (height ?? width ?? 40) : height;
  const style: CSSProperties = {
    width: px(variant === 'circle' ? (width ?? size) : width),
    height: px(size),
  };
  return <span className={shape} style={style} aria-hidden="true" />;
}

export interface SkeletonGroupProps {
  /** Texto anunciado ao leitor de tela enquanto carrega (i18n). */
  label?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Área que está carregando: marca `aria-busy` e anuncia `label` uma vez ao leitor de tela.
 * Envolva os `Skeleton` de um mesmo bloco (card, lista, formulário) num único grupo.
 */
export function SkeletonGroup({ label = 'Carregando', children, className }: SkeletonGroupProps) {
  return (
    <div className={cx(styles.group, className)} aria-busy="true">
      <span className={styles.srOnly} role="status">{label}</span>
      {children}
    </div>
  );
}
