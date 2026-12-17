/**
 * V2 · Centralização: as atividades da rotina começam espalhadas e, conforme a seção entra na tela e a pessoa rola, convergem para o OltPlan.
 * O movimento acompanha a rolagem (nada trava, nada repete, nada roda sozinho): só atualiza a variável --p (0 a 1) enquanto a seção está à vista.
 * Com "reduzir movimento" no sistema, aparece direto no estado final. As peças são categorias da rotina, não integrações nem logotipos de órgãos.
 */
import { ChartLineUp, ClipboardText, Files, Receipt, UsersThree, WarningCircle } from '@phosphor-icons/react';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { prefersReducedMotion } from '../../../../tokens/motion';
import { Logo } from '../../Logo';
import { CENTRAL_V2 } from './conteudoV2';
import s from './SiteV2.module.css';

const ICONE: Record<string, ReactNode> = {
  orcamentos: <ClipboardText size={24} />, notas: <Receipt size={24} />, faturamento: <ChartLineUp size={24} />,
  debitos: <WarningCircle size={24} />, folha: <UsersThree size={24} />, guias: <Files size={24} />,
};
/** De onde cada peça parte (deslocamento e giro em relação ao lugar final) e em que ponto da rolagem começa a se mover. */
const ORIGEM: Array<{ dx: string; dy: string; r: string; ini: number }> = [
  { dx: '-15rem', dy: '-7rem', r: '-7deg', ini: 0 },
  { dx: '1rem', dy: '-10rem', r: '4deg', ini: 0.05 },
  { dx: '15rem', dy: '-6rem', r: '-4deg', ini: 0.1 },
  { dx: '-13rem', dy: '9rem', r: '6deg', ini: 0.15 },
  { dx: '2rem', dy: '11rem', r: '-5deg', ini: 0.2 },
  { dx: '14rem', dy: '8rem', r: '5deg', ini: 0.25 },
];

export function CentralizacaoV2() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') { el.style.setProperty('--p', '1'); return undefined; }
    let quadro = 0;
    let escutando = false;
    const atualizar = () => {
      quadro = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 só depois que o cabeçalho OltPlan já está todo à vista; 1 quando o centro do palco chega perto do meio da tela
      const p = (0.7 * vh - r.top) / (0.25 * vh + r.height / 2);
      el.style.setProperty('--p', String(Math.min(1, Math.max(0, p))));
    };
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(atualizar); };
    const escutar = (ligar: boolean) => {
      if (ligar === escutando) return;
      escutando = ligar;
      const f = ligar ? window.addEventListener : window.removeEventListener;
      f.call(window, 'scroll', pedir, { passive: true } as AddEventListenerOptions);
      f.call(window, 'resize', pedir);
    };
    const obs = new IntersectionObserver(([e]) => { escutar(e.isIntersecting); atualizar(); }, { rootMargin: '10% 0px 10% 0px' });
    obs.observe(el);
    atualizar();
    return () => { obs.disconnect(); escutar(false); if (quadro) cancelAnimationFrame(quadro); };
  }, []);

  return (
    <div className={s.central} ref={ref}>
      <div className={s.centralPainel}>
        <div className={s.centralFundo} aria-hidden="true" />
        <div className={s.centralTopo}><Logo fundo="escuro" /></div>
        <ul className={s.pecas} aria-label="O que o OltPlan reúne">
          {CENTRAL_V2.map((c, i) => (
            <li key={c.id} className={s.peca} style={{ '--dx': ORIGEM[i].dx, '--dy': ORIGEM[i].dy, '--r': ORIGEM[i].r, '--ini': ORIGEM[i].ini } as CSSProperties}>
              <span className={s.pecaIcone} aria-hidden="true">{ICONE[c.id]}</span>
              {c.rotulo}
            </li>
          ))}
        </ul>
        <p className={s.centralTexto}>Organiza e acompanha tudo em um só app. Quando for preciso pagar, parcelar ou transmitir, ele indica o portal do órgão</p>
      </div>
    </div>
  );
}
