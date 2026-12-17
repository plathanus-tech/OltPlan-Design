import { KeyboardEvent, MouseEvent, ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CaretDown, X } from '@phosphor-icons/react';
import { FormField } from '../FormField/FormField';
import { Checkbox } from '../Checkbox/Checkbox';
import { cx } from '../../utils/cx';
import { usePresence } from '../../utils/usePresence';
import type { DropdownOption } from '../Dropdown/Dropdown';
import { useFloatingMenu } from '../Dropdown/useFloatingMenu';
import menu from '../Dropdown/Dropdown.module.css';
import styles from './MultiSelect.module.css';

export interface MultiSelectProps {
  /** Opções disponíveis (mesmo formato do `Dropdown`; `description` aparece sob o nome). */
  options: DropdownOption[];
  /** Valores selecionados. */
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Rótulo visível (recomendado). Sem ele, passe `aria-label`. */
  label?: string;
  /** Ação ao lado do rótulo (ex.: botão de ajuda). Fica fora do `<label>`. */
  labelAction?: ReactNode;
  'aria-label'?: string;
  /** Texto de ajuda exibido abaixo do campo. */
  helperText?: string;
  /** Mensagem de erro. Marca o campo como inválido (`aria-invalid`). */
  error?: string;
  /** Repassa `required` ao campo (sem marcação visual: obrigatório é o padrão). */
  required?: boolean;
  /** Campo opcional: mostra “(opcional)” ao lado do rótulo. */
  optional?: boolean;
  /** Texto do marcador de campo opcional (i18n). */
  optionalLabel?: string;
  className?: string;
  /** Nome acessível do botão de remover de cada tag (i18n). Padrão: “Remover {rótulo}”. */
  removeLabel?: (optionLabel: string) => string;
  /** Texto quando não há opções disponíveis (mesmo padrão do Dropdown). */
  emptyText?: string;
  /** Ícone decorativo acima do texto de lista vazia. */
  emptyIcon?: ReactNode;
  /** Ação contextual (ex.: link) abaixo do texto vazio; fecha o menu ao ser acionada. */
  emptyAction?: ReactNode;
  /**
   * Textos do contador de itens que não couberam (i18n). `visible` é o que aparece (“+3”);
   * `spoken` é lido pelo leitor de tela (“e mais 3 selecionados”).
   */
  moreLabels?: { visible?: (n: number) => string; spoken?: (n: number) => string };
}

/**
 * Seleção de várias opções: o menu (checkboxes) continua aberto a cada escolha e as selecionadas aparecem como tags
 * removíveis dentro do campo. O campo tem **altura fixa** (uma linha): as tags que não cabem viram o contador “+N”
 * (todas continuam marcadas no menu). Mesmo visual, posicionamento (portal, abre para cima se faltar espaço, folha
 * inferior no mobile) e teclado do Dropdown.
 */
export function MultiSelect({
  options, value, onChange, placeholder = 'Selecione', disabled = false, label, labelAction, 'aria-label': ariaLabel,
  helperText, error, required, optional, optionalLabel, className, removeLabel = (l) => `Remover ${l}`,
  emptyText = 'Nenhum resultado', emptyIcon, emptyAction, moreLabels,
}: MultiSelectProps) {
  const moreVisible = moreLabels?.visible ?? ((n: number) => `+${n}`);
  const moreSpoken = moreLabels?.spoken ?? ((n: number) => `e mais ${n} ${n === 1 ? 'selecionado' : 'selecionados'}`);
  if (import.meta.env.DEV && !label && !ariaLabel) {
    console.warn('MultiSelect: forneça `label` ou `aria-label` para que o campo tenha um nome acessível.');
  }
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const selected = options.filter((o) => value.includes(o.value));

  /* ── Quantas tags cabem numa linha ──────────────────────────────────────
     Uma camada invisível renderiza todas as tags (e o contador) só para medir larguras reais;
     a linha visível mostra as que cabem + “+N”. Recalcula quando o campo muda de largura. */
  const valuesRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [fit, setFit] = useState(selected.length);
  const selectedKey = selected.map((o) => o.value).join('|');
  useLayoutEffect(() => {
    const box = valuesRef.current;
    const measure = measureRef.current;
    if (!box || !measure) return;
    const calc = () => {
      const tags = Array.from(measure.querySelectorAll<HTMLElement>('[data-measure-tag]'));
      const counter = measure.querySelector<HTMLElement>('[data-measure-more]');
      const gap = parseFloat(getComputedStyle(box).columnGap) || 0;
      const avail = box.clientWidth;
      let used = 0;
      let n = 0;
      for (let i = 0; i < tags.length; i++) {
        const w = tags[i].offsetWidth + (i > 0 ? gap : 0);
        const rest = tags.length - (i + 1);
        const reserve = rest > 0 ? gap + (counter?.offsetWidth ?? 0) : 0;
        if (used + w + reserve > avail) break;
        used += w;
        n++;
      }
      // Pelo menos uma tag (truncada com reticências) quando há seleção.
      setFit(Math.max(Math.min(n, tags.length), tags.length ? 1 : 0));
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(box);
    return () => ro.disconnect();
  }, [selectedKey, disabled]);
  const shown = selected.slice(0, fit);
  const hidden = selected.length - shown.length;
  // Reposiciona quando o campo cresce com as tags.
  const { style: menuStyle, placement } = useFloatingMenu(open, ref, menuRef, () => setOpen(false), [value.length]);
  const { mounted: menuMounted, closing: menuClosing } = usePresence(open);

  useEffect(() => {
    if (open && active >= 0) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active, listId]);

  const openMenu = () => { setActive(0); setOpen(true); };
  const toggle = (v: string) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  const remove = (e: MouseEvent, v: string) => { e.stopPropagation(); onChange(value.filter((x) => x !== v)); };

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget) return;   // teclas dos botões de remover não abrem/fecham o menu
    const last = options.length - 1;
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); open ? setActive((i) => Math.min(i + 1, last)) : openMenu(); break;
      case 'ArrowUp':   e.preventDefault(); open ? setActive((i) => Math.max(i - 1, 0)) : openMenu(); break;
      case 'Home':      if (open) { e.preventDefault(); setActive(0); } break;
      case 'End':       if (open) { e.preventDefault(); setActive(last); } break;
      case 'Enter':
      case ' ':         e.preventDefault(); if (!open) openMenu(); else if (options[active]) toggle(options[active].value); break;
      case 'Escape':    if (open) { e.preventDefault(); e.stopPropagation(); setOpen(false); } break;
      case 'Tab':       setOpen(false); break;
    }
  };

  return (
    <FormField
      label={label} labelAction={labelAction} helperText={helperText} error={error} required={required}
      optional={optional} optionalLabel={optionalLabel} className={className}
    >
      {(control) => (
        <div ref={ref} className={cx(menu.anchor, open && styles.open)}>
          <div
            {...control}
            role="combobox"
            tabIndex={disabled ? -1 : 0}
            className={styles.trigger}
            aria-label={label ? undefined : ariaLabel}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
            aria-disabled={disabled || undefined}
            onClick={() => { if (!disabled) { if (open) setOpen(false); else openMenu(); } }}
            onKeyDown={onKeyDown}
          >
            <span ref={valuesRef} className={styles.values}>
              {selected.length === 0 && <span className={styles.placeholder}>{placeholder}</span>}
              {shown.map((o) => (
                <span key={o.value} className={styles.tag}>
                  <span className={styles.tagLabel}>{o.label}</span>
                  {!disabled && (
                    <button type="button" className={styles.tagRemove} aria-label={removeLabel(o.label)} onClick={(e) => remove(e, o.value)}>
                      <X size={12} aria-hidden="true" />
                    </button>
                  )}
                </span>
              ))}
              {hidden > 0 && (
                <span className={styles.more}>
                  <span aria-hidden="true">{moreVisible(hidden)}</span>
                  <span className={styles.srOnly}>{moreSpoken(hidden)}</span>
                </span>
              )}
              {/* Camada de medição: invisível, fora da árvore de acessibilidade e sem foco */}
              <span ref={measureRef} className={styles.measure} aria-hidden="true">
                {selected.map((o) => (
                  <span key={o.value} data-measure-tag className={styles.tag}>
                    <span className={styles.tagLabel}>{o.label}</span>
                    {!disabled && <span className={styles.tagRemove} />}
                  </span>
                ))}
                <span data-measure-more className={styles.more}>{moreVisible(selected.length)}</span>
              </span>
            </span>
            <span className={styles.chevron} aria-hidden="true"><CaretDown size={16} /></span>
          </div>
          {menuMounted && createPortal(
            <>
              <div className={cx(menu.backdrop, menuClosing && menu.backdropClosing)} aria-hidden="true" onClick={() => setOpen(false)} />
              <ul
                ref={menuRef} id={listId} role="listbox" aria-multiselectable="true" aria-label={label ?? ariaLabel}
                data-placement={placement} className={cx(menu.menu, menuClosing && menu.menuClosing)} style={menuStyle}
              >
                {options.map((opt, i) => {
                  const on = value.includes(opt.value);
                  return (
                    <li
                      key={opt.value} id={`${listId}-${i}`} role="option" aria-selected={on} data-active={i === active}
                      className={cx(menu.option, styles.option)}
                      onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => toggle(opt.value)}
                    >
                      <span className={styles.optionCheck} aria-hidden="true">
                        <Checkbox checked={on} readOnly tabIndex={-1} aria-hidden="true" />
                      </span>
                      <span className={menu.optionText}>
                        <span>{opt.label}</span>
                        {opt.description && <span className={menu.optionDesc}>{opt.description}</span>}
                      </span>
                    </li>
                  );
                })}
                {options.length === 0 && (
                  <li role="presentation" className={menu.empty}>
                    {emptyIcon && <span className={menu.emptyIcon} aria-hidden="true">{emptyIcon}</span>}
                    {emptyText}
                    {emptyAction && <span className={menu.emptyAction} onClick={() => setOpen(false)}>{emptyAction}</span>}
                  </li>
                )}
              </ul>
            </>,
            document.body,
          )}
        </div>
      )}
    </FormField>
  );
}
