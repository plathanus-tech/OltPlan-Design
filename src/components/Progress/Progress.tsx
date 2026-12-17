import { CheckCircle, WarningCircle, XCircle } from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import styles from './Progress.module.css';

export interface ProgressProps {
  /** Quanto já foi usado/feito. */
  value: number;
  /** Total (o 100%). */
  max: number;
  /** Nome da barra (também é o nome acessível). */
  label: string;
  /** Texto do valor à direita do nome (ex.: “R$ 58.900,00 de R$ 81.000,00”). Sem ele, mostra só o percentual. */
  valueText?: string;
  /**
   * Situação. Por padrão sai do percentual: até 69% `success`, de 70% a 89% `warning`, a partir de 90% `error`.
   * Passe `status` para forçar (ex.: `neutral` quando não há bom nem ruim).
   */
  status?: 'neutral' | 'success' | 'warning' | 'error';
  /** Frases de cada situação, depois do percentual (i18n). */
  statusLabels?: Partial<Record<'success' | 'warning' | 'error', string>>;
}

const DEFAULT_LABELS = { success: 'dentro do esperado', warning: 'atenção', error: 'perto de estourar' };
const ICONS = { success: CheckCircle, warning: WarningCircle, error: XCircle };

/** Barra de progresso com valor em texto e ícone de situação: a cor nunca é a única pista. */
export function Progress({ value, max, label, valueText, status, statusLabels }: ProgressProps) {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  const level = status ?? (pct >= 90 ? 'error' : pct >= 70 ? 'warning' : 'success');
  const labels = { ...DEFAULT_LABELS, ...statusLabels };
  const Icon = level === 'neutral' ? null : ICONS[level];
  return (
    <div className={styles.root}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        {valueText && <span className={styles.value}>{valueText}</span>}
      </div>
      <div className={styles.track} role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className={cx(styles.bar, styles[level])} style={{ width: `${pct}%` }} />
      </div>
      <div className={cx(styles.state, styles[level])}>
        {Icon && <Icon size={16} weight="fill" aria-hidden="true" />}
        {pct}% {level === 'neutral' ? '' : `· ${labels[level]}`}
      </div>
    </div>
  );
}
