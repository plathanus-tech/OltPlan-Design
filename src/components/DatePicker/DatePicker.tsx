import { ChangeEvent, KeyboardEvent, ReactNode, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CalendarBlank, CaretDown, CaretLeft, CaretRight } from '@phosphor-icons/react';
import { Button } from '../Button/Button';
import { FormField } from '../FormField/FormField';
import { cx } from '../../utils/cx';
import { usePresence } from '../../utils/usePresence';
import { FOCUSABLE_SELECTOR } from '../../utils/focusable';
import {
  RANGE_SEPARATOR, addDays, addMonths, clampDate, daysBetween, firstOfMonth, formatDisplay, formatRange, fromISO, isSameDay,
  maskDigits, maskRange, monthIndex, orderDates, parseDisplay, parseRange, startOfDay, toISO,
} from './dateUtils';
import styles from './DatePicker.module.css';

interface InlineOption { label: string; value: string; }

/**
 * Seletor compacto de mês/ano do cabeçalho do calendário — mesmo padrão visual e de teclado
 * do componente `Dropdown` (menu, opções, seta que inverte), só que sem o `FormField` ao redor
 * (não há label visível aqui) e num tamanho mais compacto, adequado ao cabeçalho.
 */
function InlineSelect({ options, value, ariaLabel, onChange, className }: {
  options: InlineOption[]; value: string; ariaLabel: string; onChange: (value: string) => void; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selectedIndex = options.findIndex(o => o.value === value);
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  useEffect(() => {
    if (open && active >= 0) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active, listId]);

  const openMenu = () => { setActive(selectedIndex >= 0 ? selectedIndex : 0); setOpen(true); };
  const commit = (i: number) => { const opt = options[i]; if (opt) onChange(opt.value); setOpen(false); };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); open ? setActive(i => Math.min(i + 1, last)) : openMenu(); break;
      case 'ArrowUp':   e.preventDefault(); open ? setActive(i => Math.max(i - 1, 0)) : openMenu(); break;
      case 'Home':      if (open) { e.preventDefault(); setActive(0); } break;
      case 'End':       if (open) { e.preventDefault(); setActive(last); } break;
      case 'Enter':
      case ' ':         e.preventDefault(); open ? commit(active) : openMenu(); break;
      case 'Escape':    if (open) { e.preventDefault(); e.stopPropagation(); setOpen(false); } break;
      case 'Tab':       setOpen(false); break;
    }
  };

  return (
    <div ref={ref} className={cx(styles.selectAnchor, open && styles.open, className)}>
      <button
        type="button"
        role="combobox"
        className={styles.select}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
      >
        <span>{selected?.label}</span>
        <CaretDown size={14} className={styles.selectChevron} aria-hidden="true" />
      </button>
      {open && (
        <ul id={listId} role="listbox" aria-label={ariaLabel} className={styles.selectMenu}>
          {options.map((opt, i) => (
            <li
              key={opt.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={opt.value === value}
              data-active={i === active}
              className={styles.selectOption}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => commit(i)}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export interface DatePickerLabels {
  openCalendar: string;
  calendar: string;
  previousMonth: string;
  nextMonth: string;
  month: string;
  year: string;
  today: string;
  clear: string;
  invalid: string;
  outOfRange: string;
  /** Período: nome do calendário. */
  calendarRange: string;
  /** Período: anunciado junto do dia que inicia o período. */
  rangeStart: string;
  /** Período: anunciado junto do dia que termina o período. */
  rangeEnd: string;
  /** Período: anúncio depois de marcar o início. */
  chooseEnd: string;
  /** Período: erro quando passa de `maxRange` dias; `{n}` é trocado pelo limite. */
  rangeTooLong: string;
  last7Days: string;
  thisMonth: string;
  lastMonth: string;
}

const DEFAULT_LABELS: DatePickerLabels = {
  openCalendar: 'Abrir calendário',
  calendar: 'Escolher data',
  previousMonth: 'Mês anterior',
  nextMonth: 'Próximo mês',
  month: 'Mês',
  year: 'Ano',
  today: 'Hoje',
  clear: 'Limpar',
  invalid: 'Data inválida.',
  outOfRange: 'Data fora do período permitido.',
  calendarRange: 'Escolher período',
  rangeStart: 'início do período',
  rangeEnd: 'fim do período',
  chooseEnd: 'Agora escolha a data final.',
  rangeTooLong: 'O período pode ter no máximo {n} dias.',
  last7Days: 'Últimos 7 dias',
  thisMonth: 'Este mês',
  lastMonth: 'Mês passado',
};

/** Período em ISO local. Strings vazias = sem período. */
export interface DateRange { start: string; end: string; }
const EMPTY_RANGE: DateRange = { start: '', end: '' };

interface DatePickerBaseProps {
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
  /** Menor data permitida (ISO). */
  min?: string;
  /** Maior data permitida (ISO). */
  max?: string;
  /** Idioma/formato (ex.: 'pt-BR', 'en-US'). Também define a ordem dia/mês/ano digitada. */
  locale?: string;
  /** 0 = domingo (padrão) · 1 = segunda. */
  weekStartsOn?: 0 | 1;
  /** Dica do formato digitado; ajuste ao trocar `locale`. */
  placeholder?: string;
  /** Atalhos no rodapé do calendário: “Hoje” e “Limpar”; no período, “Últimos 7 dias”, “Este mês”, “Mês passado” e “Limpar”. */
  showShortcuts?: boolean;
  /** Textos de acessibilidade/mensagens (i18n). */
  labels?: Partial<DatePickerLabels>;
  className?: string;
  /** Atributo `autocomplete` do campo (ex.: `bday` para data de nascimento). */
  autoComplete?: string;
  /** `sm`: campo compacto de 36px (área de toque de 44px mantida) com texto Body/S, para filtros de tabela. */
  size?: 'md' | 'sm';
}

export interface DatePickerSingleProps extends DatePickerBaseProps {
  /** `single` (padrão): uma data. `range`: período “de / até” num único campo. */
  mode?: 'single';
  /** Data selecionada em ISO local `YYYY-MM-DD` ('' = vazio). */
  value?: string;
  onChange?: (value: string) => void;
  maxRange?: never;
}

export interface DatePickerRangeProps extends DatePickerBaseProps {
  /** Período “de / até”: um campo, dois meses lado a lado no desktop (um no celular). */
  mode: 'range';
  /** Período em ISO local: `{ start: 'YYYY-MM-DD', end: 'YYYY-MM-DD' }`. */
  value?: DateRange;
  /** Chamado com o período completo (início e fim, já em ordem) ou vazio ao limpar. */
  onChange?: (value: DateRange) => void;
  /** Máximo de dias do período, contando início e fim. Dias além do limite ficam desabilitados no calendário. */
  maxRange?: number;
}

export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

/** Semanas do mês: dias do mês com `null` nas sobras antes/depois. */
function buildWeeks(year: number, month: number, weekStartsOn: number) {
  const leading = (new Date(year, month, 1).getDay() - weekStartsOn + 7) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<Date | null> = [
    ...Array<null>(leading).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}

/**
 * Seleção de data: campo digitável com máscara + calendário acessível (teclado completo).
 * Valor em ISO `YYYY-MM-DD`. Prefira-o a `<input type="date">`, cujo calendário é do navegador
 * e não segue a identidade visual. Com `mode="range"`, seleciona um período (início e fim) num único campo.
 */
export function DatePicker(props: DatePickerProps) {
  const {
    label, 'aria-label': ariaLabel, helperText, error, required, optional, optionalLabel, labelAction, disabled = false,
    min, max, locale = 'pt-BR', weekStartsOn = 0, showShortcuts = true,
    labels: labelsProp, className, autoComplete, size = 'md',
  } = props;
  if (import.meta.env.DEV && !label && !ariaLabel) {
    console.warn('DatePicker: forneça `label` ou `aria-label` para que o campo tenha um nome acessível.');
  }
  const isRange = props.mode === 'range';
  const placeholder = props.placeholder ?? (isRange ? `dd/mm/aaaa${RANGE_SEPARATOR}dd/mm/aaaa` : 'dd/mm/aaaa');
  const labels = { ...DEFAULT_LABELS, ...labelsProp };
  const minDate = useMemo(() => fromISO(min), [min]);
  const maxDate = useMemo(() => fromISO(max), [max]);
  const today = startOfDay(new Date());

  // Valores dos dois modos (só um é usado)
  const singleValue = isRange ? '' : ((props as DatePickerSingleProps).value ?? '');
  const rangeValue = isRange ? ((props as DatePickerRangeProps).value ?? EMPTY_RANGE) : EMPTY_RANGE;
  const maxRange = isRange ? (props as DatePickerRangeProps).maxRange : undefined;
  const emitSingle = (v: string) => (props as DatePickerSingleProps).onChange?.(v);
  const emitRange = (v: DateRange) => (props as DatePickerRangeProps).onChange?.(v);
  const selected = fromISO(singleValue);
  const rangeStart = fromISO(rangeValue.start);
  const rangeEnd = fromISO(rangeValue.end);
  const displayText = () => (isRange ? formatRange(rangeStart, rangeEnd, locale) : formatDisplay(selected, locale));

  const [text, setText] = useState(displayText);
  const [touchedInvalid, setTouchedInvalid] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState<Date>(() => (isRange ? rangeStart : selected) ?? clampDate(today, minDate, maxDate));
  // Primeiro mês exibido (no período em telas largas, são dois meses a partir dele)
  const [view, setView] = useState<Date>(() => firstOfMonth(cursor));
  const [twoMonths, setTwoMonths] = useState(false);
  // Período: início marcado, aguardando o fim; e o dia sob o mouse (prévia do intervalo)
  const [pending, setPending] = useState<Date | null>(null);
  const [hover, setHover] = useState<Date | null>(null);
  const monthCount = twoMonths ? 2 : 1;

  const anchorRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  // Posição do calendário (portal com posição fixa), calculada a partir do campo e do tamanho do próprio calendário.
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const focusDay = useRef(false);

  // Mantém o texto sincronizado quando `value` muda por fora.
  useEffect(() => { setText(displayText()); setTouchedInvalid(null); },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [singleValue, rangeValue.start, rangeValue.end, locale]);

  // Fecha ao clicar fora.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!anchorRef.current?.contains(t) && !popupRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  // Leva o foco ao dia do cursor após navegação por teclado / abertura.
  useEffect(() => {
    if (open && focusDay.current) {
      focusDay.current = false;
      popupRef.current?.querySelector<HTMLButtonElement>('[data-cursor="true"]')?.focus();
    }
  });

  // Prende o foco dentro do calendário enquanto aberto (diálogo modal — padrão WAI-ARIA APG).
  useEffect(() => {
    if (!open) return;
    const popup = popupRef.current;
    const focusables = () => Array.from(popup?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []);

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const allowed = (d: Date) => (!minDate || d >= minDate) && (!maxDate || d <= maxDate);
  /** Motivo de um período não ser aceito (fora de min/max ou maior que `maxRange`), ou null. */
  const rangeProblem = (a: Date, b: Date) => {
    if (!allowed(a) || !allowed(b)) return labels.outOfRange;
    if (maxRange && daysBetween(a, b) > maxRange) return labels.rangeTooLong.replace('{n}', String(maxRange));
    return null;
  };

  const commit = (d: Date | null) => {
    emitSingle(d ? toISO(d) : '');
    setText(formatDisplay(d, locale));
    setTouchedInvalid(null);
  };
  const commitRange = (a: Date | null, b: Date | null) => {
    emitRange(a && b ? { start: toISO(a), end: toISO(b) } : EMPTY_RANGE);
    setText(formatRange(a, b, locale));
    setTouchedInvalid(null);
  };

  /** Move o cursor e, se ele sair dos meses visíveis, desloca a visão só o necessário. */
  const goTo = (next: Date, nextView: Date = view, count = monthCount) => {
    const c = clampDate(next, minDate, maxDate);
    let v = firstOfMonth(nextView);
    if (monthIndex(c) < monthIndex(v)) v = firstOfMonth(c);
    else if (monthIndex(c) > monthIndex(v) + count - 1) v = new Date(c.getFullYear(), c.getMonth() - (count - 1), 1);
    setCursor(c);
    setView(v);
  };

  const onTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTouchedInvalid(null);
    if (isRange) {
      const masked = maskRange(e.target.value, locale);
      setText(masked);
      if (masked === '') { emitRange(EMPTY_RANGE); return; }
      const r = parseRange(masked, locale);
      if (r && !rangeProblem(r.start, r.end)) { emitRange({ start: toISO(r.start), end: toISO(r.end) }); goTo(r.start); }
      return;
    }
    const masked = maskDigits(e.target.value, locale);
    setText(masked);
    if (masked === '') { emitSingle(''); return; }
    const parsed = parseDisplay(masked, locale);
    if (parsed && allowed(parsed)) { emitSingle(toISO(parsed)); goTo(parsed); }
  };

  const onTextBlur = () => {
    if (text === '') return;
    if (isRange) {
      const r = parseRange(text, locale);
      setTouchedInvalid(r ? rangeProblem(r.start, r.end) : labels.invalid);
      return;
    }
    const parsed = parseDisplay(text, locale);
    if (!parsed) setTouchedInvalid(labels.invalid);
    else if (!allowed(parsed)) setTouchedInvalid(labels.outOfRange);
  };

  // O calendário vai num portal no <body> (position: fixed), acima de Dialog e rodapés, sem ser cortado por contêineres
  // com overflow. Fica sempre ligado ao campo: abaixo dele, ou acima quando falta espaço abaixo. A direção é escolhida
  // ao abrir e mantida enquanto aberto (não “pula” durante a rolagem); ao rolar, o calendário acompanha o campo.
  // Em telas estreitas (≤ 640px) fica centralizado na horizontal; nas largas, alinhado ao campo e dentro da tela.
  const direction = useRef<'below' | 'above'>('below');
  // Saída animada do calendário (mesmo padrão do Popover e dos menus)
  const { mounted: calendarMounted, closing: calendarClosing } = usePresence(open);
  useLayoutEffect(() => {
    if (!open) return;
    let first = true;
    const place = () => {
      if (!anchorRef.current || !popupRef.current) return;
      const a = anchorRef.current.getBoundingClientRect();
      // offsetWidth/Height ignoram a escala da animação de entrada (getBoundingClientRect mediria menor e deixaria sair da tela)
      const p = { width: popupRef.current.offsetWidth, height: popupRef.current.offsetHeight };
      const gap = 16;
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      const left = vw <= 640 ? (vw - p.width) / 2 : Math.min(Math.max(a.left, gap), Math.max(gap, vw - p.width - gap));
      if (first) {
        // Abaixo se couber; senão acima se couber; senão o lado com mais espaço
        const roomBelow = vh - a.bottom - gap;
        const roomAbove = a.top - gap;
        direction.current = p.height + 4 <= roomBelow ? 'below'
          : p.height + 4 <= roomAbove ? 'above'
          : roomBelow >= roomAbove ? 'below' : 'above';
        first = false;
      }
      const top = direction.current === 'below' ? a.bottom + 4 : a.top - 4 - p.height;
      setPos((c) => (c && c.top === top && c.left === left ? c : { top, left }));
    };
    place();
    // O tamanho do calendário muda depois da primeira medida (dois meses, fontes): reposiciona para não sair da tela
    const ro = typeof ResizeObserver !== 'undefined' && popupRef.current ? new ResizeObserver(place) : null;
    if (ro && popupRef.current) ro.observe(popupRef.current);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => { ro?.disconnect(); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); };
  }, [open]);

  const openCalendar = () => {
    // Período: dois meses lado a lado quando há largura (tablet/desktop); no celular, um só
    const two = isRange && window.matchMedia('(min-width: 768px)').matches;
    const c = clampDate((isRange ? rangeStart : selected) ?? today, minDate, maxDate);
    setTwoMonths(two);
    setCursor(c);
    setView(firstOfMonth(c));
    setPending(null);
    setHover(null);
    focusDay.current = true;
    setOpen(true);
  };

  const closeCalendar = (returnFocus = true) => {
    setOpen(false);
    setPending(null);
    setHover(null);
    if (returnFocus) triggerRef.current?.focus();
  };

  const move = (next: Date) => { focusDay.current = true; goTo(next); };

  const onGridKeyDown = (e: KeyboardEvent) => {
    const step: Record<string, () => Date> = {
      ArrowLeft: () => addDays(cursor, -1),
      ArrowRight: () => addDays(cursor, 1),
      ArrowUp: () => addDays(cursor, -7),
      ArrowDown: () => addDays(cursor, 7),
      Home: () => addDays(cursor, -((cursor.getDay() - weekStartsOn + 7) % 7)),
      End: () => addDays(cursor, 6 - ((cursor.getDay() - weekStartsOn + 7) % 7)),
      PageUp: () => addMonths(cursor, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(cursor, e.shiftKey ? 12 : 1),
    };
    const fn = step[e.key];
    if (fn) { e.preventDefault(); move(fn()); }
  };

  const onAnchorKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); closeCalendar(); }
  };

  const onDayClick = (d: Date) => {
    if (!isRange) { commit(d); closeCalendar(); return; }
    // 1º clique marca o início; 2º marca o fim (se vier antes do início, as pontas se invertem)
    if (!pending) { setPending(d); setHover(null); setCursor(d); return; }
    const [a, b] = orderDates(pending, d);
    commitRange(a, b);
    closeCalendar();
  };

  // Estrutura dos meses exibidos
  const viewYear = view.getFullYear();
  const viewMonth = view.getMonth();
  const monthFormat = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' });
  const months = Array.from({ length: monthCount }, (_, i) => {
    const m = new Date(viewYear, viewMonth + i, 1);
    return { key: monthIndex(m), label: monthFormat.format(m), weeks: buildWeeks(m.getFullYear(), m.getMonth(), weekStartsOn) };
  });
  const monthLabel = months.map((m) => m.label).join(RANGE_SEPARATOR);
  const monthNames = useMemo(
    () => Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2000, i, 1))),
    [locale],
  );
  const weekdays = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const d = new Date(2024, 0, 7 + ((i + weekStartsOn) % 7)); // 7/jan/2024 = domingo
    return {
      short: new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(d),
      long: new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(d),
    };
  }), [locale, weekStartsOn]);

  const currentYear = today.getFullYear();
  const yearMin = Math.min(minDate?.getFullYear() ?? currentYear - 100, viewYear);
  const yearMax = Math.max(maxDate?.getFullYear() ?? currentYear + 20, new Date(viewYear, viewMonth + monthCount - 1, 1).getFullYear());
  const years = Array.from({ length: yearMax - yearMin + 1 }, (_, i) => yearMin + i);

  const dayFormat = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const prevMonthDisabled = minDate ? new Date(viewYear, viewMonth, 0) < minDate : false;
  const nextMonthDisabled = maxDate ? new Date(viewYear, viewMonth + monthCount, 1) > maxDate : false;

  /**
   * Cabeçalho de um mês: seletores de mês/ano próprios. Com dois meses (período no desktop), cada calendário tem o
   * seu: o 1º leva a seta “anterior” e o 2º a “próximo”; trocar o mês/ano do 2º desloca os dois (o 1º fica um antes).
   * Com um mês só, o cabeçalho tem as duas setas.
   */
  const renderHeader = (offset: number) => {
    const shown = new Date(viewYear, viewMonth + offset, 1);
    const y = shown.getFullYear(), mo = shown.getMonth();
    const showPrev = offset === 0;
    const showNext = offset === monthCount - 1;
    // Leva o mês escolhido para a posição `offset`; o cursor vai para o mesmo dia nesse mês
    const jump = (target: Date) => {
      const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
      goTo(new Date(target.getFullYear(), target.getMonth(), Math.min(cursor.getDate(), lastDay)),
        new Date(target.getFullYear(), target.getMonth() - offset, 1));
    };
    return (
      <div className={styles.header}>
        {showPrev && (
          <button
            type="button" className={styles.navBtn} aria-label={labels.previousMonth}
            disabled={prevMonthDisabled} onClick={() => goTo(addMonths(cursor, -1), addMonths(view, -1))}
          >
            <CaretLeft size={18} aria-hidden="true" />
          </button>
        )}
        <div className={styles.selects}>
          <InlineSelect
            className={styles.monthAnchor}
            ariaLabel={monthCount > 1 ? `${labels.month} (${offset + 1}º calendário)` : labels.month}
            value={String(mo)}
            options={monthNames.map((n, i) => ({ label: n, value: String(i) }))}
            onChange={(v) => jump(new Date(y, +v, 1))}
          />
          <InlineSelect
            className={styles.yearAnchor}
            ariaLabel={monthCount > 1 ? `${labels.year} (${offset + 1}º calendário)` : labels.year}
            value={String(y)}
            options={years.map(yy => ({ label: String(yy), value: String(yy) }))}
            onChange={(v) => jump(new Date(+v, mo, 1))}
          />
        </div>
        {showNext && (
          <button
            type="button" className={styles.navBtn} aria-label={labels.nextMonth}
            disabled={nextMonthDisabled} onClick={() => goTo(addMonths(cursor, 1), addMonths(view, 1))}
          >
            <CaretRight size={18} aria-hidden="true" />
          </button>
        )}
      </div>
    );
  };

  // Faixa destacada do período: o salvo, ou a prévia entre o início marcado e o dia sob o mouse/cursor
  const band: [Date, Date] | null = !isRange ? null
    : pending ? orderDates(pending, hover ?? cursor)
    : rangeStart && rangeEnd ? [rangeStart, rangeEnd] : null;
  const dayDisabled = (d: Date) => !allowed(d) || Boolean(pending && maxRange && daysBetween(pending, d) > maxRange);

  const rangeShortcuts: Array<{ label: string; range: [Date, Date] }> = isRange ? [
    { label: labels.last7Days, range: [addDays(today, -6), today] },
    { label: labels.thisMonth, range: [new Date(currentYear, today.getMonth(), 1), new Date(currentYear, today.getMonth() + 1, 0)] },
    { label: labels.lastMonth, range: [new Date(currentYear, today.getMonth() - 1, 1), new Date(currentYear, today.getMonth(), 0)] },
  ] : [];

  return (
    <FormField
      label={label} helperText={helperText} error={error ?? touchedInvalid ?? undefined}
      required={required} optional={optional} optionalLabel={optionalLabel} labelAction={labelAction}
      className={className} size={size}
    >
      {(control) => (
        <div ref={anchorRef} className={styles.anchor} onKeyDown={onAnchorKeyDown}>
          <div
            className={styles.inputWrap}
            // Faixas de toque extras do tamanho `sm` (pseudo-elementos do wrapper): o toque nelas foca o campo.
            onMouseDown={(e) => {
              if (e.target !== e.currentTarget || disabled) return;
              e.preventDefault();
              e.currentTarget.querySelector('input')?.focus();
            }}
          >
            <input
              {...control}
              type="text"
              inputMode="numeric"
              className={cx(styles.input, size === 'sm' && styles.inputSm)}
              value={text}
              placeholder={placeholder}
              disabled={disabled}
              autoComplete={autoComplete}
              aria-label={label ? undefined : ariaLabel}
              onChange={onTextChange}
              onBlur={onTextBlur}
            />
            <button
              ref={triggerRef}
              type="button"
              className={styles.trigger}
              disabled={disabled}
              aria-label={labels.openCalendar}
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={() => (open ? closeCalendar(false) : openCalendar())}
            >
              <CalendarBlank size={18} aria-hidden="true" />
            </button>
          </div>

          {calendarMounted && createPortal(
            <div
              ref={popupRef} role="dialog" aria-modal="true" aria-label={isRange ? labels.calendarRange : labels.calendar}
              className={cx(styles.popup, twoMonths && styles.popupWide, calendarClosing && styles.popupClosing)}
              data-direction={direction.current}
              // Antes de medir: invisível (opacity, não visibility, para o foco inicial no dia funcionar)
              style={pos ? { top: pos.top, left: pos.left } : { top: 0, left: 0, opacity: 0, pointerEvents: 'none' }}
            >
              <span className={styles.srOnly} aria-live="polite">{monthLabel}</span>
              {isRange && (
                <span className={styles.srOnly} aria-live="polite">
                  {pending ? `${labels.rangeStart}: ${dayFormat.format(pending)}. ${labels.chooseEnd}` : ''}
                </span>
              )}

              <div className={styles.months} onMouseLeave={() => setHover(null)}>
                {months.map((m, i) => (
                  <div key={m.key} className={styles.month}>
                    {renderHeader(i)}
                    <table className={styles.grid} role="grid" aria-label={m.label} onKeyDown={onGridKeyDown}>
                      <thead>
                        <tr>
                          {weekdays.map(w => (
                            <th key={w.long} scope="col" className={styles.weekday} abbr={w.long}>{w.short}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {m.weeks.map((week, wi) => (
                          <tr key={wi}>
                            {week.map((d, di) => {
                              if (!d) return <td key={di} className={styles.cell} />;
                              const isCursor = isSameDay(d, cursor);
                              const isStart = band ? isSameDay(d, band[0]) : false;
                              const isEnd = band ? isSameDay(d, band[1]) : false;
                              const within = band ? d >= band[0] && d <= band[1] : false;
                              const pressed = isRange
                                ? (pending ? isSameDay(d, pending) : isStart || isEnd)
                                : (selected ? isSameDay(d, selected) : false);
                              const edge = pending
                                ? (isSameDay(d, pending) ? labels.rangeStart : '')
                                : isStart && isEnd ? `${labels.rangeStart}, ${labels.rangeEnd}`
                                : isStart ? labels.rangeStart : isEnd ? labels.rangeEnd : '';
                              const single = isStart && isEnd;
                              return (
                                <td
                                  key={di} role="gridcell" aria-selected={isRange ? within : pressed}
                                  className={cx(
                                    styles.cell,
                                    within && !single && styles.band,
                                    isStart && !single && styles.bandStart,
                                    isEnd && !single && styles.bandEnd,
                                  )}
                                >
                                  <button
                                    type="button"
                                    className={cx(styles.day, isSameDay(d, today) && styles.today)}
                                    aria-label={edge ? `${dayFormat.format(d)}, ${edge}` : dayFormat.format(d)}
                                    aria-pressed={pressed}
                                    aria-current={isSameDay(d, today) ? 'date' : undefined}
                                    data-cursor={isCursor}
                                    tabIndex={isCursor ? 0 : -1}
                                    disabled={dayDisabled(d)}
                                    onMouseEnter={pending ? () => setHover(d) : undefined}
                                    onFocus={pending ? () => setHover(null) : undefined}
                                    onClick={() => onDayClick(d)}
                                  >
                                    {d.getDate()}
                                  </button>
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>

              {showShortcuts && (
                <div className={styles.footer}>
                  {isRange ? (
                    <div className={styles.shortcuts}>
                      {rangeShortcuts.map((s) => (
                        <Button
                          key={s.label} size="sm" variant="ghost" disabled={Boolean(rangeProblem(...s.range))}
                          onClick={() => { commitRange(...s.range); closeCalendar(); }}
                        >
                          {s.label}
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <Button
                      size="sm" variant="ghost" disabled={!allowed(today)}
                      onClick={() => { commit(clampDate(today, minDate, maxDate)); closeCalendar(); }}
                    >
                      {labels.today}
                    </Button>
                  )}
                  <Button
                    size="sm" variant="ghost"
                    onClick={() => { if (isRange) commitRange(null, null); else commit(null); closeCalendar(); }}
                  >
                    {labels.clear}
                  </Button>
                </div>
              )}
            </div>,
            document.body,
          )}
        </div>
      )}
    </FormField>
  );
}
