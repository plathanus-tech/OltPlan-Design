/**
 * V2 · Demonstração do Assistente: uma pergunta, a resposta e o campo para continuar a conversa.
 * Acontece uma vez, quando a conversa aparece na tela (sem laço). Com "reduzir movimento" já aparece completa. Dados fictícios, só para olhar.
 */
import { PaperPlaneTilt, Sparkle } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';
import { Button, Card, Input } from '../../../../index';
import { prefersReducedMotion } from '../../../../tokens/motion';
import chat from '../conta/Assistente.module.css';
import s from './SiteV2.module.css';

const PERGUNTA = 'Como sei se estou perto de ultrapassar meu limite de faturamento?';
const RESPOSTA = 'Em Faturamento e limite você vê quanto já usou do limite anual do MEI e a previsão até dezembro. O app avisa quando você chega perto do limite.';

export function ConversaV2() {
  const parado = prefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // 0: vazio · 1: pergunta · 2: digitando · 3: resposta
  const [passo, setPasso] = useState(parado ? 3 : 0);

  useEffect(() => {
    const el = ref.current;
    if (parado || !el || typeof IntersectionObserver === 'undefined') { setPasso(3); return undefined; }
    const timers: number[] = [];
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      timers.push(window.setTimeout(() => setPasso(1), 300), window.setTimeout(() => setPasso(2), 1300), window.setTimeout(() => setPasso(3), 2700));
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => { obs.disconnect(); timers.forEach(window.clearTimeout); };
  }, [parado]);

  return (
    <div ref={ref}>
      <Card compactHeader title={<span className={s.conversaTitulo}><Sparkle size={24} aria-hidden="true" />Assistente OltPlan</span>}>
        <div className={s.conversa}>
          <ol className={`${chat.lista} ${s.conversaLista}`}>
            {passo >= 1 && <li className={`${chat.linha} ${chat.linhaEu} ${s.mensagem}`}><p className={`${chat.balao} ${chat.balaoEu}`}>{PERGUNTA}</p></li>}
            {passo === 2 && (
              <li className={`${chat.linha} ${chat.linhaIa} ${s.mensagem}`} aria-hidden="true">
                <p className={`${chat.balao} ${chat.balaoIa} ${s.digitando}`}><span /><span /><span /></p>
              </li>
            )}
            {passo >= 3 && <li className={`${chat.linha} ${chat.linhaIa} ${s.mensagem}`}><p className={`${chat.balao} ${chat.balaoIa}`}>{RESPOSTA}</p></li>}
          </ol>
          <div className={s.composer}>
            <Input aria-label="Escreva sua pergunta" placeholder="Continue a conversa" readOnly tabIndex={-1} />
            <Button iconOnly aria-label="Enviar" tabIndex={-1} iconLeft={<PaperPlaneTilt size={20} aria-hidden="true" />} />
          </div>
        </div>
      </Card>
    </div>
  );
}
