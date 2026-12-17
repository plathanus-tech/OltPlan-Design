import { ChangeEvent, InputHTMLAttributes, ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { FormField } from '../FormField/FormField';
import { cx } from '../../utils/cx';
import {
  InputMask, caretAfterDigits, caretBeforeLastDigits, formatDigits, formatValue, maskInputAttrs, onlyDigits,
} from '../../utils/masks';
import styles from './Input.module.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Rótulo visível. Sem `label`, passe `aria-label` para manter o campo acessível. */
  label?: string;
  /** Ação ao lado do rótulo (ex.: botão de ajuda). Fica fora do `<label>`. */
  labelAction?: ReactNode;
  /** Campo opcional: mostra “(opcional)” ao lado do rótulo (os obrigatórios não levam marcação). */
  optional?: boolean;
  /** Texto do marcador de campo opcional (i18n). */
  optionalLabel?: string;
  /** Densidade do rótulo (ver `FormField`): `sm` para filtros de tabela. Não confundir com o atributo nativo `size`. */
  fieldSize?: 'md' | 'sm';
  /** Texto de ajuda exibido abaixo do campo. Aceita um link no meio do texto. */
  helperText?: ReactNode;
  /** Mensagem de erro. Marca o campo como inválido (`aria-invalid`). Aceita um link no meio do texto. */
  error?: ReactNode;
  /** Mensagem de sucesso (ignorada se houver `error`). */
  success?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  /**
   * Torna `iconRight` um botão clicável em vez de um ícone decorativo — use para ações como
   * mostrar/ocultar senha. Exige `iconRightLabel` para o botão ter nome acessível.
   */
  onIconRightClick?: () => void;
  /** Nome acessível do botão de `iconRight` (obrigatório quando `onIconRightClick` é usado). */
  iconRightLabel?: string;
  /** Estado de alternância do botão de `iconRight` (`aria-pressed`), ex.: senha visível. Omita em ações simples. */
  iconRightPressed?: boolean;
  /** Oculta o ícone da mensagem de erro. Útil quando o indicador
   *  visual de erro é fornecido por outro elemento (ex: Feedback block). */
  hideErrorIcon?: boolean;
  /**
   * Máscara brasileira aplicada enquanto digita (e ao colar): `cpf`, `cnpj`, `cpf-cnpj` (troca sozinho pela
   * quantidade de dígitos), `phone` (fixo e celular), `cep` e `currency` (R$, da direita para a esquerda).
   * Abre o teclado numérico no celular. Valida só o formato: para CPF/CNPJ use `isValidCpf`/`isValidCnpj`.
   * Para datas, use o `DatePicker`.
   */
  mask?: InputMask;
  /** Com `mask`: recebe o valor sem formatação (`raw`: só dígitos; em `currency`, `"1234.56"`) e o formatado. */
  onValueChange?: (raw: string, formatted: string) => void;
}

export function Input({
  label, helperText, error, success, iconLeft, iconRight, onIconRightClick, iconRightLabel, iconRightPressed,
  hideErrorIcon, className, id, required, optional, optionalLabel, labelAction, fieldSize, mask, onValueChange, ...props
}: InputProps) {
  const masked = useMaskedValue(mask, props, onValueChange);
  if (import.meta.env.DEV && !label && !props['aria-label'] && !props['aria-labelledby']) {
    console.warn('Input: forneça `label` ou `aria-label` para que o campo tenha um nome acessível.');
  }
  if (import.meta.env.DEV && onIconRightClick && !iconRightLabel) {
    console.warn('Input: forneça `iconRightLabel` para que o botão de `iconRight` tenha um nome acessível.');
  }
  return (
    <FormField
      label={label} helperText={helperText} error={error} success={success}
      required={required} optional={optional} optionalLabel={optionalLabel} labelAction={labelAction}
      size={fieldSize} hideErrorIcon={hideErrorIcon} id={id} className={className}
    >
      {(control) => (
        <div className={cx(styles.inputWrap, Boolean(iconLeft) && styles.hasLeft, Boolean(iconRight) && styles.hasRight)}>
          {iconLeft && <span className={styles.iconLeft} aria-hidden="true">{iconLeft}</span>}
          <input className={styles.input} {...control} {...props} {...masked} />
          {iconRight && (
            onIconRightClick ? (
              <button type="button" className={styles.iconRightBtn} onClick={onIconRightClick}
                aria-label={iconRightLabel} aria-pressed={iconRightPressed} disabled={props.disabled}
              >
                {iconRight}
              </button>
            ) : (
              <span className={styles.iconRight} aria-hidden="true">{iconRight}</span>
            )
          )}
        </div>
      )}
    </FormField>
  );
}

/**
 * Mantém o campo formatado e o cursor no lugar certo: conta os dígitos antes do cursor (ou depois, na moeda)
 * e o recoloca após o mesmo dígito. Apagar um separador (ponto, traço) apaga o dígito vizinho.
 */
function useMaskedValue(
  mask: InputMask | undefined,
  props: InputHTMLAttributes<HTMLInputElement>,
  onValueChange?: (raw: string, formatted: string) => void,
) {
  const ref = useRef<HTMLInputElement>(null);
  const caret = useRef<number | null>(null);
  const controlled = props.value !== undefined;
  const [inner, setInner] = useState(() => (mask ? formatValue(mask, String(props.defaultValue ?? '')).formatted : ''));

  useLayoutEffect(() => {
    const el = ref.current;
    if (caret.current !== null && el && document.activeElement === el) el.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  });

  if (!mask) return {};
  const shown = controlled ? formatValue(mask, String(props.value ?? '')).formatted : inner;

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const el = e.target;
    const typed = el.value;
    const pos = el.selectionStart ?? typed.length;
    let digits = onlyDigits(typed);
    let before = onlyDigits(typed.slice(0, pos)).length;
    const inputType = (e.nativeEvent as InputEvent).inputType;
    // Apagou só um separador: apaga o dígito ao lado, senão a máscara o recolocaria e nada mudaria
    if (mask !== 'currency' && digits === onlyDigits(shown) && typed.length < shown.length) {
      if (inputType === 'deleteContentBackward' && before > 0) {
        digits = digits.slice(0, before - 1) + digits.slice(before);
        before -= 1;
      } else if (inputType === 'deleteContentForward') {
        digits = digits.slice(0, before) + digits.slice(before + 1);
      }
    }
    const result = formatDigits(mask, digits);
    const next = mask === 'currency'
      ? caretBeforeLastDigits(result.formatted, onlyDigits(typed.slice(pos)).length)
      : caretAfterDigits(result.formatted, Math.min(before, result.digits.length));
    el.value = result.formatted;
    el.setSelectionRange(next, next);
    caret.current = next;
    if (!controlled) setInner(result.formatted);
    props.onChange?.(e);
    onValueChange?.(result.raw, result.formatted);
  };

  return {
    ref,
    value: shown,
    defaultValue: undefined,
    onChange,
    inputMode: props.inputMode ?? maskInputAttrs[mask].inputMode,
    autoComplete: props.autoComplete ?? maskInputAttrs[mask].autoComplete,
  };
}
