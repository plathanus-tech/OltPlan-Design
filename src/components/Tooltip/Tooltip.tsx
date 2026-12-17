import { cloneElement, ReactElement, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../../utils/cx';
import styles from './Tooltip.module.css';

export interface TooltipProps {
  /** Texto curto de apoio. Não coloque conteúdo essencial ou interativo aqui. */
  content: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  /** Elemento focável (botão, link, input) que recebe `aria-describedby`. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  /**
   * `false`: a dica só repete o nome que o elemento já tem (`aria-label`), como num menu recolhido. Não vira
   * descrição, para o leitor de tela não ler o mesmo texto duas vezes.
   */
  describe?: boolean;
  /** O envoltório ocupa a largura toda (para itens de lista/menu que são `width: 100%`). */
  fullWidth?: boolean;
}

const MARGEM = 8; // distância mínima da borda da janela (px)
const DISTANCIA = 8; // espaço entre o elemento e a dica (px)

/**
 * Dica contextual: aparece em hover/foco, permanece ao pairar sobre ela e fecha com Esc.
 * É desenhada fora do fluxo (portal no <body>, posição fixa), então nunca é cortada por cards, tabelas ou
 * áreas com rolagem; se faltar espaço no lado pedido, inverte; e fica sempre dentro da janela.
 */
export function Tooltip({ content, placement = 'top', children, describe = true, fullWidth = false }: TooltipProps) {
  const id = useId();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const fecharEm = useRef<number>();
  const [hover, setHover] = useState(false);
  const [foco, setFoco] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number; seta: number; lado: TooltipProps['placement'] }>({ x: 0, y: 0, seta: 0, lado: placement });
  const aberta = (hover || foco) && !dismissed;

  const abrirHover = () => {
    if (!window.matchMedia('(hover: hover)').matches) return; // no toque o hover "gruda" após o tap
    window.clearTimeout(fecharEm.current); setHover(true);
  };
  const fecharHover = () => { window.clearTimeout(fecharEm.current); fecharEm.current = window.setTimeout(() => { setHover(false); setDismissed(false); }, 80); };
  useEffect(() => () => window.clearTimeout(fecharEm.current), []);

  const posicionar = useCallback(() => {
    const w = wrapperRef.current, t = tipRef.current;
    if (!w || !t) return;
    const a = w.getBoundingClientRect(), tw = t.offsetWidth, th = t.offsetHeight;
    const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
    let lado = placement;
    if (lado === 'top' && a.top - DISTANCIA - th < MARGEM && vh - a.bottom - DISTANCIA - th >= MARGEM) lado = 'bottom';
    else if (lado === 'bottom' && vh - a.bottom - DISTANCIA - th < MARGEM && a.top - DISTANCIA - th >= MARGEM) lado = 'top';
    else if (lado === 'left' && a.left - DISTANCIA - tw < MARGEM && vw - a.right - DISTANCIA - tw >= MARGEM) lado = 'right';
    else if (lado === 'right' && vw - a.right - DISTANCIA - tw < MARGEM && a.left - DISTANCIA - tw >= MARGEM) lado = 'left';
    const limitar = (v: number, max: number) => Math.min(Math.max(v, MARGEM), Math.max(MARGEM, max - MARGEM));
    let x: number, y: number, seta: number;
    if (lado === 'top' || lado === 'bottom') {
      x = limitar(a.left + a.width / 2 - tw / 2, vw - tw + MARGEM);
      y = lado === 'top' ? a.top - DISTANCIA - th : a.bottom + DISTANCIA;
      seta = a.left + a.width / 2 - x;
    } else {
      y = limitar(a.top + a.height / 2 - th / 2, vh - th + MARGEM);
      x = lado === 'left' ? a.left - DISTANCIA - tw : a.right + DISTANCIA;
      seta = a.top + a.height / 2 - y;
    }
    setPos({ x, y, seta, lado });
  }, [placement]);

  useLayoutEffect(() => {
    if (!aberta) return undefined;
    posicionar();
    window.addEventListener('scroll', posicionar, true);
    window.addEventListener('resize', posicionar);
    return () => { window.removeEventListener('scroll', posicionar, true); window.removeEventListener('resize', posicionar); };
  }, [aberta, posicionar, content]);

  const dica = (
    <span
      ref={tipRef} id={id} role="tooltip"
      className={cx(styles.tip, styles[pos.lado ?? placement], aberta && styles.open)}
      style={{ left: pos.x, top: pos.y, ['--seta' as string]: `${pos.seta}px` }}
      aria-hidden={describe ? undefined : true}
      onMouseEnter={abrirHover} onMouseLeave={fecharHover}
    >
      <span className={styles.arrow} aria-hidden="true" />
      {content}
    </span>
  );

  return (
    <span
      ref={wrapperRef}
      className={cx(styles.wrapper, fullWidth && styles.fullWidth)}
      onMouseEnter={abrirHover}
      onMouseLeave={fecharHover}
      onFocus={(e) => { if ((e.target as HTMLElement).matches(':focus-visible')) setFoco(true); }}
      onBlur={() => { setFoco(false); setDismissed(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape' && aberta) { e.stopPropagation(); setDismissed(true); } }}
    >
      {describe ? cloneElement(children, { 'aria-describedby': id }) : children}
      {createPortal(dica, document.body)}
    </span>
  );
}
