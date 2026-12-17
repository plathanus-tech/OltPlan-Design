import { ChangeEvent, KeyboardEvent, ReactNode, RefObject, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Clock } from '@phosphor-icons/react';
import { FormField } from '../FormField/FormField';
import { useFloatingMenu } from '../Dropdown/useFloatingMenu';
import { cx } from '../../utils/cx';
import { usePresence } from '../../utils/usePresence';
import styles from './TimePicker.module.css';

export interface TimePickerLabels {
  openList: string;
  list: string;
  invalid: string;
  outOfRange: string;
}

const DEFAULT_LABELS: TimePickerLabels = {
  openList: 'Abrir lista de horários',
  list: 'Horários',
  invalid: 'Horário inválido.',
  outOfRange: 'Horário fora do período permitido.',
};

export interface TimePickerProps {
  /** Horário em 24h `HH:mm` ('' = vazio). */
  value?: string;
  onChange?: (value: string) => void;
  /** Rótulo visível (recomendado). Sem ele, passe `aria-label`. */
  label?: string;
  'aria-label'?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  /** Campo opcional: mostra “(opcional)” ao lado do rótulo. */
  optional?: boolean;
  /** Texto do marcador de campo opcional (i18n). */
  optionalLabel?: string;
  /** Ação ao lado do rótulo (ex.: botão de ajuda). Fica fora do `<label>`. */
  labelAction?: ReactNode;
  disabled?: boolean;
  /** Menor horário permitido (`HH:mm`). */
  min?: string;
  /** Maior horário permitido (`HH:mm`). */
  max?: string;
  /** Intervalo, em minutos, entre os horários da lista (1–60). Não limita o que a pessoa pode digitar. */
  step?: number;
  /** Dica do formato digitado. */
  placeholder?: string;
  /** Textos de acessibilidade/mensagens (i18n). */
  labels?: Partial<TimePickerLabels>;
  className?: string;
  /** `sm`: campo compacto de 36px (área de toque de 44px mantida) com texto Body/S, para filtros de tabela. */
  size?: 'md' | 'sm';
}

const pad = (n: number) => String(n).padStart(2, '0');
const format = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

/** `HH:mm` → minutos do dia, ou null se inválido. */
function parse(text: string | undefined): number | null {
  const m = /^(\d{2}):(\d{2})$/.exec(text ?? '');
  if (!m) return null;
  const h = +m[1], min = +m[2];
  return h < 24 && min < 60 ? h * 60 + min : null;
}

/** Máscara `HH:mm` a partir dos dígitos digitados. */
function mask(text: string): string {
  let d = text.replace(/\D/g, '').slice(0, 4);
  if (d.length === 1 && +d > 2) d = `0${d}`; // "3" → "03"
  return d.length > 2 ? `${d.slice(0, 2)}:${d.slice(2)}` : d;
}

/**
 * Seleção de horário: campo digitável com máscara `HH:mm` + lista de horários (combobox, teclado completo).
 * Valor em 24h `HH:mm`. Prefira-o a `<input type="time">`, cujo seletor é do navegador e não segue a identidade visual.
 */
export function TimePicker({
  value = '', onChange, label, 'aria-label': ariaLabel, helperText, error, required, optional, optionalLabel, labelAction,
  disabled = false, min, max, step = 15, placeholder = 'hh:mm', labels: labelsProp, className, size = 'md',
}: TimePickerProps) {
  if (import.meta.env.DEV && !label && !ariaLabel) {
    console.warn('TimePicker: forneça `label` ou `aria-label` para que o campo tenha um nome acessível.');
  }
  const labels = { ...DEFAULT_LABELS, ...labelsProp };
  const minM = parse(min) ?? 0;
  const maxM = parse(max) ?? 23 * 60 + 59;
  const stepM = Math.min(Math.max(Math.round(step) || 15, 1), 60);

  const [text, setText] = useState(value);
  const [touchedInvalid, setTouchedInvalid] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const listId = useId();
  const anchorRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const { style: menuStyle, placement } = useFloatingMenu(open, anchorRef, menuRef, () => setOpen(false));
  const { mounted: menuMounted, closing: menuClosing } = usePresence(open);

  // Mantém o texto sincronizado quando `value` muda por fora.
  useEffect(() => { setText(value); setTouchedInvalid(null); }, [value]);

  const options = useMemo(() => {
    const out: number[] = [];
    const first = Math.ceil(minM / stepM) * stepM;
    for (let t = first; t <= maxM; t += stepM) out.push(t);
    return out;
  }, [minM, maxM, stepM]);

  /** Índice do primeiro horário da lista ≥ `minutes` (ou o último). */
  const nearest = (minutes: number | null) => {
    if (options.length === 0) return -1;
    if (minutes == null) return 0;
    const i = options.findIndex(t => t >= minutes);
    return i === -1 ? options.length - 1 : i;
  };

  useEffect(() => {
    if (open && active >= 0) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active, listId]);

  const inRange = (m: number) => m >= minM && m <= maxM;

  const commit = (minutes: number) => {
    const v = format(minutes);
    setText(v);
    setTouchedInvalid(null);
    onChange?.(v);
    setOpen(false);
  };

  const openList = () => {
    if (disabled || options.length === 0) return;
    setActive(nearest(parse(text)));
    setOpen(true);
  };

  const onTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const masked = mask(e.target.value);
    setText(masked);
    setTouchedInvalid(null);
    if (masked === '') { onChange?.(''); return; }
    const parsed = parse(masked);
    if (parsed != null && inRange(parsed)) {
      onChange?.(masked);
      if (open) setActive(nearest(parsed));
    }
  };

  const onBlur = () => {
    if (text === '') return;
    const parsed = parse(text);
    if (parsed == null) setTouchedInvalid(labels.invalid);
    else if (!inRange(parsed)) setTouchedInvalid(labels.outOfRange);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const last = options.length - 1;
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); open ? setActive(i => Math.min(i + 1, last)) : openList(); break;
      case 'ArrowUp':   e.preventDefault(); open ? setActive(i => Math.max(i - 1, 0)) : openList(); break;
      case 'Home':      if (open) { e.preventDefault(); setActive(0); } break;
      case 'End':       if (open) { e.preventDefault(); setActive(last); } break;
      case 'Enter':     if (open && active >= 0) { e.preventDefault(); commit(options[active]); } break;
      case 'Escape':    if (open) { e.preventDefault(); e.stopPropagation(); setOpen(false); } break;
      case 'Tab':       setOpen(false); break;
    }
  };

  const shownError = error ?? touchedInvalid ?? undefined;
  const selectedMinutes = parse(value);

  return (
    <FormField
      label={label} helperText={helperText} error={shownError}
      required={required} optional={optional} optionalLabel={optionalLabel} labelAction={labelAction}
      className={className} size={size}
    >
      {(control) => (
        <div ref={anchorRef} className={styles.anchor}>
          <div
            className={styles.inputWrap}
            // Faixas de toque extras do tamanho `sm` (pseudo-elementos do wrapper): o toque nelas foca o campo.
            onMouseDown={(e) => {
              if (e.target !== e.currentTarget || disabled) return;
              e.preventDefault();
              inputRef.current?.focus();
            }}
          >
            <input
              {...control}
              ref={inputRef}
              type="text"
              inputMode="numeric"
              role="combobox"
              aria-haspopup="listbox"
              aria-autocomplete="none"
              aria-expanded={open}
              aria-controls={open ? listId : undefined}
              aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
              className={cx(styles.input, size === 'sm' && styles.inputSm)}
              value={text}
              placeholder={placeholder}
              disabled={disabled}
              autoComplete="off"
              aria-label={label ? undefined : ariaLabel}
              onChange={onTextChange}
              onBlur={onBlur}
              onKeyDown={onKeyDown}
            />
            {/* Atalho para o mouse/toque; o teclado usa o próprio campo (seta ↓), por isso fora da ordem de Tab. */}
            <button
              type="button"
              tabIndex={-1}
              className={styles.trigger}
              disabled={disabled}
              aria-label={labels.openList}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => { inputRef.current?.focus(); open ? setOpen(false) : openList(); }}
            >
              <Clock size={18} aria-hidden="true" />
            </button>
          </div>

          {menuMounted && createPortal(
            <>
              <div className={cx(styles.backdrop, menuClosing && styles.backdropClosing)} aria-hidden="true" onClick={() => setOpen(false)} />
              <ul
                ref={menuRef as RefObject<HTMLUListElement>}
                id={listId}
                role="listbox"
                aria-label={labels.list}
                data-placement={placement}
                className={cx(styles.menu, menuClosing && styles.menuClosing)}
                style={menuStyle}
              >
                {options.map((t, i) => (
                  <li
                    key={t}
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={t === selectedMinutes}
                    data-active={i === active}
                    className={styles.option}
                    onMouseEnter={() => setActive(i)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => commit(t)}
                  >
                    {format(t)}
                  </li>
                ))}
              </ul>
            </>,
            document.body,
          )}
        </div>
      )}
    </FormField>
  );
}
