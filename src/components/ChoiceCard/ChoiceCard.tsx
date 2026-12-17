import { ReactNode, useId } from 'react';
import { Check } from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import styles from './ChoiceCard.module.css';

export interface ChoiceCardOption {
  value: string;
  /** Nome da opção (vira o rótulo do campo de rádio). */
  title: string;
  /** Texto de apoio sob o nome. */
  description?: string;
  /** Destaque no canto (ex.: `Badge`). */
  badge?: ReactNode;
  /** Conteúdo livre dentro do cartão (preço, lista de benefícios). */
  children?: ReactNode;
  /** Conteúdo recolhível abaixo do cartão (ex.: `Accordion` com o que o plano inclui). Fica fora do rádio para poder ter botões. */
  details?: ReactNode;
}

export interface ChoiceCardGroupProps {
  name: string;
  /** Título do grupo (legenda). */
  label: string;
  options: ChoiceCardOption[];
  value?: string;
  onChange?: (value: string) => void;
  /** Seleção múltipla: vira um grupo de caixas de marcação (uma opção não desmarca a outra). Use `values` e `onChangeValues`. */
  multiple?: boolean;
  values?: string[];
  onChangeValues?: (values: string[]) => void;
  /** Mensagem de erro; associa-se ao grupo. */
  error?: string;
  /** Texto do selo da opção escolhida (i18n). `false` esconde o selo (borda, fundo e marca já indicam a escolha). */
  selectedLabel?: string | false;
  className?: string;
}

/**
 * Escolha de uma opção entre cartões grandes (ex.: perfil, plano). É um grupo de rádio: teclado e leitor de
 * tela iguais ao `RadioButton`. A opção escolhida ganha borda de marca, fundo suave e o selo “Selecionado”
 * (a cor não é a única pista).
 */
export function ChoiceCardGroup({ name, label, options, value, onChange, multiple = false, values = [], onChangeValues, error, selectedLabel = 'Selecionado', className }: ChoiceCardGroupProps) {
  const errId = useId();
  return (
    <fieldset className={cx(styles.fieldset, multiple && styles.fieldsetMultiple, className)} aria-describedby={error ? errId : undefined}>
      <legend className={styles.legend}>{label}</legend>
      <div className={styles.list}>
        {options.map((o) => {
          const checked = multiple ? values.includes(o.value) : value === o.value;
          return (
            <div key={o.value} className={cx(styles.card, checked && styles.checked, multiple && styles.multiple, error && !checked && styles.invalid)}>
              <label className={styles.area}>
              <input
                className={styles.input} type={multiple ? 'checkbox' : 'radio'} name={name} value={o.value} checked={checked}
                aria-invalid={error ? true : undefined}
                onChange={() => (multiple ? onChangeValues?.(checked ? values.filter((v) => v !== o.value) : [...values, o.value]) : onChange?.(o.value))}
              />
              <span className={styles.head}>
                <span className={styles.circle} aria-hidden="true">{multiple && checked && <Check size={12} weight="bold" />}</span>
                <span className={styles.titles}>
                  <span className={styles.title}>{o.title}</span>
                  {o.description && <span className={styles.description}>{o.description}</span>}
                </span>
                {o.badge && <span className={styles.badge}>{o.badge}</span>}
              </span>
              {o.children && <span className={styles.body}>{o.children}</span>}
              {checked && !multiple && selectedLabel !== false && <span className={styles.selo}>{selectedLabel}</span>}
              </label>
              {o.details && <div className={styles.details}>{o.details}</div>}
            </div>
          );
        })}
      </div>
      {error && <p id={errId} className={styles.error} role="alert">{error}</p>}
    </fieldset>
  );
}
