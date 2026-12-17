import { CSSProperties, ReactNode, RefObject, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../../utils/cx';
import { usePresence } from '../../utils/usePresence';
import styles from './Popover.module.css';

export interface PopoverProps {
  /** Controla a visibilidade do painel. */
  open: boolean;
  /** Chamado ao pressionar Esc ou clicar fora (o foco volta ao botão no Esc). */
  onClose: () => void;
  /**
   * Elemento que abre o popover (botão) ou um wrapper em volta dele. O painel se posiciona sob o controle de dentro
   * (botão/link/campo) e cliques no wrapper não contam como "fora".
   */
  anchorRef: RefObject<HTMLElement>;
  /** Nome acessível do painel. */
  label: string;
  /** Alinhamento da borda do painel com a do botão. */
  align?: 'start' | 'end';
  /** Menu de ações: a largura se ajusta ao item mais longo (mínimo de 160px), em vez da largura padrão de 352px, e fica dentro da margem da tela. Os itens (botões/links) ficam alinhados à esquerda. */
  fit?: boolean;
  /** Lado do botão em que o painel abre. `bottom` (padrão): abaixo. `right`: ao lado do botão, alinhado ao topo dele (ex.: subitens de um menu lateral recolhido). */
  side?: 'bottom' | 'right';
  children: ReactNode;
}

/**
 * Elemento real que abre o painel: o primeiro controle dentro de `anchorRef` (ou o próprio). Assim um wrapper
 * (ex.: `<span ref>` em volta do Button) esticado pelo layout não desloca o painel nem recebe o foco de volta.
 */
const anchorControl = (anchor: HTMLElement | null) =>
  anchor?.matches('button, [href], input') ? anchor : anchor?.querySelector<HTMLElement>('button, [href], input') ?? anchor;

/** Há um campo com menu próprio (Dropdown, MultiSelect, DatePicker) aberto dentro do painel? */
const hasOpenMenu = (panel: HTMLElement | null) => Boolean(panel?.querySelector('[aria-expanded="true"]'));

/**
 * Painel flutuante ancorado a um botão, para controles de apoio (ex.: filtros de uma tabela). Renderiza em um portal
 * (não é cortado por overflow), fecha com Esc e ao clicar fora, e devolve o foco ao botão. Campos com menu próprio
 * (Dropdown, MultiSelect, DatePicker) funcionam dentro dele: enquanto um menu do painel está aberto, o clique fora e
 * o Esc fecham só esse menu. Para conteúdo que exige decisão ou foco preso, use `Dialog`.
 */
export function Popover({ open, onClose, anchorRef, label, align = 'end', fit = false, side = 'bottom', children }: PopoverProps) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties>();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  // Saída animada: o painel fica montado por um instante depois de fechar
  const { mounted, closing } = usePresence(open);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const r = anchorControl(anchorRef.current)?.getBoundingClientRect();
      if (!r) return;
      // Colado ao controle: só o respiro mínimo de --spacing-xs (4px) entre a borda dele e o painel.
      // Alinha pela borda pedida e depois corrige para o painel caber na tela (margem de 16px), em qualquer largura.
      const vw = document.documentElement.clientWidth;
      const margin = 16;
      const w = panelRef.current?.offsetWidth ?? 0;
      const wanted = align === 'end' ? r.right - w : r.left;
      const left = Math.max(margin, Math.min(wanted, vw - w - margin));
      // Aberto de dentro de um Dialog (ex.: "i" numa lista do modal): fica acima dele
      const noDialog = !!anchorControl(anchorRef.current)?.closest('[role="dialog"]');
      // Sem espaço abaixo (ex.: botão perto da barra de navegação do celular), abre acima do controle
      const vh = document.documentElement.clientHeight;
      const barras = [...document.querySelectorAll('nav')].map((n) => (getComputedStyle(n).position === 'fixed' ? n.getBoundingClientRect().top : vh)).filter((t) => t > vh / 2);
      const limite = Math.min(vh, ...barras) - margin;
      const h = panelRef.current?.offsetHeight ?? 0;
      if (side === 'right') {
        const h = panelRef.current?.offsetHeight ?? 0;
        setStyle({ top: Math.max(margin, Math.min(r.top, vh - h - margin)), left: Math.min(r.right + 4, vw - w - margin), zIndex: noDialog ? 'calc(var(--z-overlay) + 5)' : undefined });
        return;
      }
      const abreAcima = r.bottom + 4 + h > limite && r.top - 4 - h >= margin;
      setStyle({ top: abreAcima ? r.top - 4 - h : r.bottom + 4, left, zIndex: noDialog ? 'calc(var(--z-overlay) + 5)' : undefined });
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => { window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); };
  }, [open, align, side, anchorRef]);

  useEffect(() => {
    if (!open) return;
    const close = (restoreFocus: boolean) => {
      onCloseRef.current();
      if (restoreFocus) anchorControl(anchorRef.current)?.focus();
    };
    const down = (e: MouseEvent) => {
      const t = e.target as Node;
      if (panelRef.current?.contains(t) || anchorRef.current?.contains(t)) return;
      if (hasOpenMenu(panelRef.current)) return; // o clique é do menu aberto (em portal), que se fecha sozinho
      close(false);
    };
    const key = (e: KeyboardEvent) => {
      // Esc já tratado por um menu interno (Dropdown/MultiSelect chamam preventDefault) ou menu ainda aberto: não fecha o painel
      if (e.key !== 'Escape' || e.defaultPrevented || hasOpenMenu(panelRef.current)) return;
      e.stopPropagation(); // fase de captura: o Esc fecha só o painel, não o Dialog em que ele estiver
      e.preventDefault();
      close(true);
    };
    document.addEventListener('mousedown', down, true);
    document.addEventListener('keydown', key, true);
    panelRef.current?.querySelector<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')?.focus();
    return () => { document.removeEventListener('mousedown', down, true); document.removeEventListener('keydown', key, true); };
  }, [open, anchorRef]);

  if (!mounted) return null;
  return createPortal(
    <div
      ref={panelRef} id={id} role="dialog" aria-label={label} style={style}
      className={cx(styles.panel, fit && styles.fit, (align === 'start' || side === 'right') && styles.start, closing && styles.closing)}
      aria-hidden={closing || undefined}
    >
      {children}
    </div>,
    document.body,
  );
}
