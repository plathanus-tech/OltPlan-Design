/**
 * Movimento do site: revelar ao rolar e a conversa animada do Assistente.
 * Só CSS com os tokens de motion (`--duration-*`, `--ease-*`); sem biblioteca. Com "reduzir movimento" no sistema, tudo aparece parado.
 */
import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Sparkle } from '@phosphor-icons/react';
import { Card } from '../../../../index';
import { prefersReducedMotion } from '../../../../tokens/motion';
import chat from '../conta/Assistente.module.css';
import styles from './Site.module.css';

type Tag = 'div' | 'li' | 'article' | 'section' | 'header' | 'p';

/** Mostra o conteúdo com uma entrada suave quando ele chega à tela (uma vez). `de` é de onde ele vem; `n` escalona irmãos. */
export function Revelar({ tag = 'div', de = 'baixo', n = 0, className, children }: { tag?: Tag; de?: 'baixo' | 'esquerda' | 'direita'; n?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') { setVisivel(true); return undefined; }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisivel(true); obs.disconnect(); } }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const classe = [styles.revelar, styles[`de${de[0].toUpperCase()}${de.slice(1)}`], visivel ? styles.visivel : '', className].filter(Boolean).join(' ');
  return createElement(tag, { ref, className: classe, style: { '--n': n } as CSSProperties }, children);
}

const CONVERSA: Array<{ eu: boolean; texto: string }> = [
  { eu: true, texto: 'Como sei se estou perto de ultrapassar meu limite de faturamento?' },
  { eu: false, texto: 'Em Faturamento e limite você vê quanto já usou do limite anual do MEI e a previsão até dezembro. O app avisa quando você chega perto do limite.' },
  { eu: true, texto: 'Como regularizo um débito?' },
  { eu: false, texto: 'Em Débitos você vê o que está em aberto. O OltPlan só consulta: para pagar ou parcelar, você segue para o portal do órgão.' },
];

/** Roda a conversa em loop: a pessoa pergunta, o Assistente "digita" e responde. Com "reduzir movimento", mostra tudo parado. */
function useConversa(roteiro: Array<{ eu: boolean; texto: string }>) {
  const parado = prefersReducedMotion();
  const [qtd, setQtd] = useState(parado ? roteiro.length : 0);
  const [digitando, setDigitando] = useState(false);

  useEffect(() => {
    if (parado) return undefined;
    let vivo = true;
    const timers: number[] = [];
    const esperar = (ms: number) => new Promise<void>((ok) => { timers.push(window.setTimeout(ok, ms)); });
    (async () => {
      while (vivo) {
        setQtd(0);
        await esperar(800);
        for (let i = 0; i < roteiro.length && vivo; i += 1) {
          if (!roteiro[i].eu) { setDigitando(true); await esperar(1400); setDigitando(false); }
          if (!vivo) return;
          setQtd(i + 1);
          await esperar(roteiro[i].eu ? 900 : 2600);
        }
        await esperar(2600);
      }
    })();
    return () => { vivo = false; timers.forEach(window.clearTimeout); };
  }, [parado, roteiro]);

  return { qtd, digitando };
}

/** Conversa com o Assistente que vai aparecendo, como se a tela estivesse rolando, e recomeça em loop. */
export function ConversaAnimada() {
  const { qtd, digitando } = useConversa(CONVERSA);

  return (
    <Card compactHeader title={<span className={styles.tituloConversa}><Sparkle size={24} aria-hidden="true" />Assistente OltPlan</span>}>
      <ol className={`${chat.lista} ${styles.conversa}`}>
        {CONVERSA.slice(0, qtd).map((m, i) => (
          <li key={i} className={`${chat.linha} ${m.eu ? chat.linhaEu : chat.linhaIa} ${styles.mensagem}`}>
            <p className={`${chat.balao} ${m.eu ? chat.balaoEu : chat.balaoIa}`}>{m.texto}</p>
          </li>
        ))}
        {digitando && (
          <li className={`${chat.linha} ${chat.linhaIa} ${styles.mensagem}`} aria-hidden="true">
            <p className={`${chat.balao} ${chat.balaoIa} ${styles.digitando}`}><span /><span /><span /></p>
          </li>
        )}
      </ol>
    </Card>
  );
}

/** Arrastar com o mouse para rolar uma faixa horizontal (no toque a rolagem já funciona). Um arrasto não dispara o clique dos links dentro. */
export function useArrastar<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const est = useRef({ ativo: false, moveu: false, x: 0, esq: 0 });
  return {
    ref,
    onPointerDown: (e: React.PointerEvent<T>) => {
      const el = ref.current;
      if (e.pointerType !== 'mouse' || e.button !== 0 || !el || el.scrollWidth <= el.clientWidth) return;
      est.current = { ativo: true, moveu: false, x: e.clientX, esq: el.scrollLeft };
    },
    onPointerMove: (e: React.PointerEvent<T>) => {
      const el = ref.current;
      if (!est.current.ativo || !el) return;
      const dx = e.clientX - est.current.x;
      if (Math.abs(dx) > 4) est.current.moveu = true;
      if (est.current.moveu) el.scrollLeft = est.current.esq - dx;
    },
    onPointerUp: () => { est.current.ativo = false; },
    onPointerLeave: () => { est.current.ativo = false; },
    onClickCapture: (e: React.MouseEvent<T>) => { if (est.current.moveu) { e.preventDefault(); e.stopPropagation(); est.current.moveu = false; } },
    onDragStart: (e: React.DragEvent<T>) => e.preventDefault(),
  };
}
