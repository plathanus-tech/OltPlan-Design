import { Children, isValidElement, ReactNode, useEffect, useId, useRef } from 'react';
import { X } from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import { usePresence } from '../../utils/usePresence';
import { FOCUSABLE_SELECTOR } from '../../utils/focusable';
import styles from './Dialog.module.css';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  /** Título (também é o nome acessível do diálogo). */
  title: string;
  /** Texto de apoio sob o título (associado via `aria-describedby`). */
  subtitle?: string;
  /** Faixa fixa logo abaixo do cabeçalho, que não rola com o corpo (ex.: o `Stepper` de um assistente em etapas). */
  headerExtra?: ReactNode;
  /** Conteúdo do corpo. Pode ser omitido quando título e subtítulo bastam. */
  children?: ReactNode;
  /**
   * Botões do rodapé, normalmente `<Button>`s (ação principal à direita).
   * **Nunca crie um botão "Fechar"**: diálogo só de leitura não tem `actions` e fecha pelo X do cabeçalho
   * (ou Esc/clique fora). Use rótulos de ação específicos (Cancelar, Confirmar, Salvar…).
   */
  actions?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Classe extra para ajuste pontual de largura (ex.: `max-width` entre dois tamanhos). */
  className?: string;
  /** Rótulo do botão de fechar (i18n). */
  closeLabel?: string;
  /**
   * Em telas estreitas (≤ 640px) abre como bottom sheet: ancorado no rodapé, largura total e altura
   * limitada à viewport. Em telas maiores é o diálogo centralizado de sempre.
   */
  sheet?: boolean;
}

/** Texto de todos os nós de texto dentro de um ReactNode (para checar rótulos de botões). */
function textOf(node: ReactNode): string {
  return Children.toArray(node).map(child => {
    if (typeof child === 'string' || typeof child === 'number') return String(child);
    return isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : '';
  }).join(' ');
}

/** Rótulos genéricos de "fechar" que não devem aparecer como botão no rodapé (o X do cabeçalho já fecha). */
const FORBIDDEN_FOOTER_LABEL = /^(fechar|close|fechar janela|fechar diálogo)$/i;

/** Aviso em desenvolvimento: botão "Fechar" no rodapé. Retorna true se encontrou. */
function hasCloseButton(actions: ReactNode): boolean {
  return Children.toArray(actions).some(child => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return false;
    return FORBIDDEN_FOOTER_LABEL.test(textOf(child.props.children).trim()) || hasCloseButton(child.props.children);
  });
}

/**
 * Diálogo modal: prende o foco, fecha com Esc/clique fora, trava o scroll do fundo
 * e devolve o foco ao elemento que o abriu.
 */
export function Dialog({
  open, onClose, title, subtitle, headerExtra, children, actions, size = 'md', className, closeLabel = 'Fechar', sheet = false,
}: DialogProps) {
  const titleId = useId();
  const subtitleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement as HTMLElement | null;
    const el = dialogRef.current;
    const focusables = () => Array.from(el?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []);
    (focusables()[0] ?? el)?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { if (!e.defaultPrevented) onCloseRef.current(); return; }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) { e.preventDefault(); return; }
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus?.();
    };
  }, [open]);

  // Saída animada: overlay e janela somem juntos antes de sair do DOM
  const { mounted, closing } = usePresence(open);
  if (!mounted) return null;

  if (import.meta.env.DEV && actions && hasCloseButton(actions)) {
    console.warn(
      `[Dialog "${title}"] Não use botão "Fechar" no rodapé. Diálogo só de leitura fecha pelo X do cabeçalho: omita \`actions\`.`,
    );
  }

  return (
    <div className={cx(styles.overlay, sheet && styles.overlaySheet, closing && styles.overlayClosing)} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitle ? subtitleId : undefined}
        tabIndex={-1}
        className={cx(styles.dialog, styles[size], sheet && styles.dialogSheet, closing && styles.dialogClosing, className)}
      >
        <div className={styles.header}>
          <div className={styles.headings}>
            <h2 id={titleId} className={styles.title}>{title}</h2>
            {subtitle && <p id={subtitleId} className={styles.subtitle}>{subtitle}</p>}
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label={closeLabel} type="button"><X size={18} aria-hidden="true" /></button>
        </div>
        {headerExtra && <div className={styles.headerExtra}>{headerExtra}</div>}
        {children != null && <div className={styles.body}>{children}</div>}
        {actions && <div className={styles.footer}>{actions}</div>}
      </div>
    </div>
  );
}
