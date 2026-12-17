import { ReactNode, useId } from 'react';
import { XCircle } from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import styles from './RadioButton.module.css';

export interface RadioOption {
  label: string;
  value: string;
  /** Complemento do rótulo: texto menor e mais claro, embaixo. */
  description?: string;
  /** Desabilita só esta opção (o grupo continua ativo). Use a `description` para explicar o motivo. */
  disabled?: boolean;
}

export interface RadioButtonProps {
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  /** Nome do grupo (obrigatório para agrupar os rádios). */
  name: string;
  /** Legenda do grupo (`<legend>`). */
  label?: string;
  disabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
  /** Mensagem de erro do grupo. Marca as opções como inválidas (`aria-invalid`), no mesmo padrão visual do Input. */
  error?: string;
  /** Ação junto da legenda (ex.: botão só de ícone "Sobre este campo" que abre uma explicação): fica logo depois da última palavra, mesmo quando a pergunta quebra em linhas. */
  labelAction?: ReactNode;
}

/** Grupo de rádios: escolha única entre poucas opções visíveis (até ~5). */
export function RadioButton({ options, value, onChange, name, label, disabled = false, orientation = 'vertical', error, labelAction }: RadioButtonProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const labelId = `${id}-label`;
  // A última palavra e a ação quebram juntas: o ícone nunca fica sozinho numa linha.
  const cut = label ? label.lastIndexOf(' ') + 1 : 0;
  return (
    <fieldset
      className={styles.fieldset} disabled={disabled} aria-describedby={error ? errorId : undefined}
      aria-labelledby={label && labelAction ? labelId : undefined}
    >
      {/* Com ação, a legenda vira um rótulo ligado por aria-labelledby (o <legend> não aceita vizinho na mesma linha) */}
      {label && (labelAction
        ? <div className={styles.label}><span id={labelId}>{label.slice(0, cut)}</span><span className={styles.ultimaPalavra}>{label.slice(cut)}<span className={styles.labelAction}>{labelAction}</span></span></div>
        : <legend className={styles.label}>{label}</legend>)}
      <div className={cx(styles.group, orientation === 'horizontal' && styles.horizontal)}>
        {options.map(opt => (
          <label key={opt.value} className={cx(styles.option, value === opt.value && styles.checked, (disabled || opt.disabled) && styles.disabled)}>
            <input
              type="radio" className={styles.input} name={name} value={opt.value} checked={value === opt.value} disabled={disabled || opt.disabled}
              aria-invalid={error ? true : undefined}
              onChange={() => onChange?.(opt.value)}
            />
            <span className={styles.circle} aria-hidden="true" />
            <span className={styles.optionText}>
              <span className={styles.optionLabel}>{opt.label}</span>
              {opt.description && <span className={styles.optionDescription}>{opt.description}</span>}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <span id={errorId} className={styles.error} aria-live="polite">
          <XCircle size={14} className={styles.msgIcon} aria-hidden="true" />
          {error}
        </span>
      )}
    </fieldset>
  );
}
