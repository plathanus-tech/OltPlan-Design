import { useEffect, useState } from 'react';
import { motion, prefersReducedMotion } from '../tokens/motion';

/**
 * Mantém um elemento montado por `exitMs` depois de `open` virar `false`, para a animação de saída rodar antes de
 * ele sair do DOM. Com movimento reduzido, sai na hora.
 *
 * - `mounted`: renderize o elemento enquanto for `true`.
 * - `closing`: `true` durante a saída (aplique a classe de saída e ignore interações).
 *
 * `exitMs` padrão = `--duration-exit` (mesmo tempo das animações de saída).
 */
export function usePresence(open: boolean, exitMs: number = motion.durationExit) {
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) { setMounted(true); return; }
    if (prefersReducedMotion()) { setMounted(false); return; }
    const t = window.setTimeout(() => setMounted(false), exitMs);
    return () => window.clearTimeout(t);
  }, [open, exitMs]);

  return { mounted: open || mounted, closing: !open && mounted };
}
