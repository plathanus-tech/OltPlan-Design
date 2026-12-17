import { cx } from '../../utils/cx';
import styles from './PasswordStrength.module.css';

export interface PasswordStrengthProps {
  /** Nível de 0 (nada digitado) a 4 (forte). Quem calcula é a tela. */
  level: 0 | 1 | 2 | 3 | 4;
  /** Nome do medidor (nome acessível). */
  label?: string;
  /** Texto de cada nível, de 0 a 4. */
  levelLabels?: [string, string, string, string, string];
}

const DEFAULT_LABELS: [string, string, string, string, string] = ['Força da senha', 'Muito fraca', 'Fraca', 'Boa', 'Forte'];
const TONE = { 1: 'error', 2: 'warning', 3: 'success', 4: 'success' } as const;

/**
 * Medidor de força da senha: quatro traços que acendem e um texto à direita com o nível.
 * A cor nunca é a única pista: o nível também vem escrito.
 */
export function PasswordStrength({ level, label = 'Força da senha', levelLabels = DEFAULT_LABELS }: PasswordStrengthProps) {
  const texto = levelLabels[level];
  return (
    <div className={styles.root}>
      <div
        className={styles.bars} role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={4}
        aria-valuenow={level} aria-valuetext={level === 0 ? 'Ainda sem senha' : texto}
      >
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={cx(styles.bar, n <= level && styles[TONE[level as 1 | 2 | 3 | 4]])} />
        ))}
      </div>
      <p className={cx(styles.text, level > 0 && styles.textOn)} aria-live="polite">{texto}</p>
    </div>
  );
}
