import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Feedback, FeedbackProps } from '../Feedback/Feedback';
import { cx } from '../../utils/cx';
import { motion, prefersReducedMotion } from '../../tokens/motion';
import styles from './Toast.module.css';

export interface ToastOptions {
  type?: FeedbackProps['type'];
  message: string;
  title?: string;
  /**
   * Tempo até sumir, em ms. Padrão: tempo de leitura calculado a partir do texto
   * (`5000ms + 300ms por palavra` de `title` + `message`). `0` = fechamento manual.
   * Erro sem `duration` não some sozinho (fechamento manual); com `duration` explícito some nesse tempo —
   * use `readingDuration(title, message)` para dar tempo de ler com calma.
   * Não inclua dados pessoais na mensagem: ela pode ser vista por quem estiver perto da tela.
   */
  duration?: number;
}

interface ToastItem extends ToastOptions {
  id: number;
  /** `null` = não some sozinho (fechamento manual obrigatório). */
  totalDuration: number | null;
  /** Saindo: fica na tela pelo tempo da animação de saída (--duration-exit) antes de ser removido. */
  leaving?: boolean;
}

interface ToastContextValue {
  show: (options: ToastOptions) => void;
  /** Fecha os avisos que não somem sozinhos (erros, por padrão). Use ao trocar de tela, para o aviso da tela anterior não ficar. Avisos que somem sozinhos seguem seu curso. */
  clearPersistent: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const BASE_DURATION_MS = 5000;
const MS_PER_WORD = 300;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** Tempo de leitura confortável (ms) para o texto de um toast: 5 s + 300 ms por palavra. */
export function readingDuration(title: string | undefined, message: string): number {
  return BASE_DURATION_MS + countWords(`${title ?? ''} ${message}`) * MS_PER_WORD;
}

/** Calcula por quanto tempo o toast fica visível antes de somar sozinho (`null` = nunca). */
function computeDuration(options: ToastOptions): number | null {
  // Erro sem `duration` explícito não some sozinho: precisa de fechamento.
  if (options.type === 'error' && options.duration == null) return null;
  if (options.duration != null) return options.duration > 0 ? options.duration : null;
  // Aviso mantém o padrão histórico de exigir fechamento manual, a menos que `duration` seja informado.
  if (options.type === 'warning') return null;
  const words = countWords(`${options.title ?? ''} ${options.message}`);
  return BASE_DURATION_MS + words * MS_PER_WORD;
}

/** Envolva o app (ou a área que dispara toasts) uma única vez. */
export function ToastProvider({ children, dismissLabel = 'Fechar notificação' }: { children: ReactNode; dismissLabel?: string }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(0);
  const toastsRef = useRef<ToastItem[]>([]);
  toastsRef.current = toasts;
  // Estado do temporizador de cada toast, para poder pausar/retomar sem perder o tempo já decorrido.
  const timers = useRef(new Map<number, { timeoutId: number; remaining: number; startedAt: number }>());

  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer) { window.clearTimeout(timer.timeoutId); timers.current.delete(id); }
    if (prefersReducedMotion()) { setToasts(list => list.filter(x => x.id !== id)); return; }
    setToasts(list => list.map(x => (x.id === id ? { ...x, leaving: true } : x)));
    window.setTimeout(() => setToasts(list => list.filter(x => x.id !== id)), motion.durationExit);
  }, []);

  const scheduleDismiss = useCallback((id: number, ms: number) => {
    const timeoutId = window.setTimeout(() => { timers.current.delete(id); dismiss(id); }, ms);
    timers.current.set(id, { timeoutId, remaining: ms, startedAt: Date.now() });
  }, [dismiss]);

  /** Mouse sobre o toast ou foco do teclado em qualquer elemento dentro dele: trava a contagem. */
  const pause = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (!timer) return;
    window.clearTimeout(timer.timeoutId);
    const remaining = Math.max(timer.remaining - (Date.now() - timer.startedAt), 0);
    timers.current.set(id, { ...timer, remaining });
  }, []);

  /** Mouse sai ou o foco sai do toast: retoma de onde parou. */
  const resume = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (!timer) return;
    if (timer.remaining <= 0) { dismiss(id); return; }
    scheduleDismiss(id, timer.remaining);
  }, [dismiss, scheduleDismiss]);

  const show = useCallback((options: ToastOptions) => {
    const id = nextId.current++;
    const totalDuration = computeDuration(options);
    setToasts(list => [...list, { ...options, id, totalDuration }]);
    if (totalDuration != null) scheduleDismiss(id, totalDuration);
  }, [scheduleDismiss]);

  const clearPersistent = useCallback(() => {
    toastsRef.current.filter(t => t.totalDuration == null && !t.leaving).forEach(t => dismiss(t.id));
  }, [dismiss]);

  // Limpa temporizadores pendentes se o Provider for desmontado.
  useEffect(() => () => { timers.current.forEach(t => window.clearTimeout(t.timeoutId)); }, []);

  const value = useMemo(() => ({ show, clearPersistent }), [show, clearPersistent]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className={styles.region}>
        {toasts.map(t => (
          <div
            key={t.id}
            className={cx(styles.toast, t.leaving && styles.leaving)}
            aria-hidden={t.leaving || undefined}
            onMouseEnter={() => pause(t.id)}
            onMouseLeave={() => resume(t.id)}
            onFocus={() => pause(t.id)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) resume(t.id); }}
          >
            <Feedback
              type={t.type ?? 'info'} message={t.message} title={t.title}
              dismissible onDismiss={() => dismiss(t.id)} dismissLabel={dismissLabel}
            />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** `const { show } = useToast(); show({ type: 'success', message: 'Salvo!' })` */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast deve ser usado dentro de <ToastProvider>.');
  return ctx;
}
