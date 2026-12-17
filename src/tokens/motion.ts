/**
 * Espelho em JS dos tokens de motion (`tokens.css`), para o que precisa do tempo em milissegundos:
 * saída animada (`usePresence`), reorganização de listas (FLIP) etc. Mantenha igual ao CSS.
 */
export const motion = {
  durationExit: 100,
  durationFast: 150,
  durationNormal: 250,
  durationSlow: 400,
  delayContent: 60,
  /** Curvas em formato CSS, para estilos aplicados por JS. Preferir `var(--ease-*)` no CSS. */
  easeStandard: 'ease',
  easeEnter: 'cubic-bezier(0.2, 0.8, 0.3, 1)',
  easeExit: 'cubic-bezier(0.4, 0, 1, 1)',
  easeSpring: 'cubic-bezier(0.3, 1.35, 0.5, 1)',
} as const;

/** `true` quando o sistema pede movimento reduzido (animações por JS devem pular o movimento). */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
