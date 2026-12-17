import { ReactNode, useEffect, useId, useRef } from 'react';
import { X } from '@phosphor-icons/react';
import { cx } from '../../utils/cx';
import { usePresence } from '../../utils/usePresence';
import { FOCUSABLE_SELECTOR } from '../../utils/focusable';
import styles from './Drawer.module.css';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  /** Título (também é o nome acessível do painel). */
  title: string;
  /** Texto de apoio sob o título (associado via `aria-describedby`). */
  subtitle?: string;
  /** Conteúdo: só ele rola; cabeçalho e rodapé ficam fixos. */
  children?: ReactNode;
  /**
   * Botões do rodapé fixo, normalmente `<Button>`s (ação principal à direita).
   * Mesma regra do `Dialog`: **nunca crie um botão "Fechar"**. Painel só de leitura não tem `actions`
   * e fecha pelo X do cabeçalho (ou Esc/clique fora). Use rótulos específicos (Cancelar, Salvar…).
   */
  actions?: ReactNode;
  /** Largura no desktop: `sm` 400px, `md` 560px (padrão), `lg` 720px. No celular ocupa a largura toda. */
  size?: 'sm' | 'md' | 'lg';
  /** Lado de onde o painel entra no desktop. Padrão `right`. No celular, sempre de baixo para cima. */
  side?: 'right' | 'left';
  /**
   * Chamado antes de fechar pelo X, Esc ou clique fora. Retorne `false` para impedir (ex.: há alterações não
   * salvas: abra um `Dialog` de confirmação e só chame `onClose` se a pessoa confirmar).
   */
  onBeforeClose?: () => boolean | void;
  /** Rótulo do botão de fechar (i18n). */
  closeLabel?: string;
  className?: string;
}

/**
 * Painel lateral modal para ver ou editar um registro **sem perder o contexto da lista** (ex.: detalhes de uma
 * linha da tabela, formulário de edição). Entra pela direita no desktop e de baixo para cima no celular.
 * Prende o foco, fecha com Esc/clique fora, trava o scroll do fundo e devolve o foco a quem abriu.
 * Para confirmações e tarefas curtas, use `Dialog`.
 */
export function Drawer({
  open, onClose, title, subtitle, children, actions, size = 'md', side = 'right', onBeforeClose,
  closeLabel = 'Fechar', className,
}: DrawerProps) {
  const titleId = useId();
  const subtitleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(() => {});
  closeRef.current = () => { if (onBeforeClose?.() === false) return; onClose(); };

  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement as HTMLElement | null;
    const el = panelRef.current;
    const focusables = () => Array.from(el?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? [])
      // Ignora o que estiver dentro de outro diálogo aberto por cima (ex.: confirmação de descarte)
      .filter((n) => n.closest('[role="dialog"]') === el);
    // Foco inicial no painel (não no X): o leitor de tela anuncia o título e a pessoa segue com Tab
    el?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      // Um Dialog aberto por cima do painel cuida do próprio teclado
      const inner = (document.activeElement as HTMLElement | null)?.closest('[role="dialog"]');
      if (inner && inner !== el) return;
      if (e.key === 'Escape') { closeRef.current(); return; }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) { e.preventDefault(); return; }
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === el)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus?.();
    };
  }, [open]);

  // Saída animada: o painel desliza para fora junto com o fade do overlay
  const { mounted, closing } = usePresence(open);
  if (!mounted) return null;

  return (
    <div className={cx(styles.overlay, styles[side], closing && styles.overlayClosing)} onMouseDown={(e) => { if (e.target === e.currentTarget) closeRef.current(); }}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitle ? subtitleId : undefined}
        tabIndex={-1}
        className={cx(styles.panel, styles[size], closing && styles.panelClosing, className)}
      >
        <div className={styles.header}>
          <div className={styles.headings}>
            <h2 id={titleId} className={styles.title}>{title}</h2>
            {subtitle && <p id={subtitleId} className={styles.subtitle}>{subtitle}</p>}
          </div>
          <button className={styles.closeBtn} onClick={() => closeRef.current()} aria-label={closeLabel} type="button">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {children != null && <div className={styles.body}>{children}</div>}
        {actions && <div className={styles.footer}>{actions}</div>}
      </div>
    </div>
  );
}
