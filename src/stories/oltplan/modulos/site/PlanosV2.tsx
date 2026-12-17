/**
 * V2 · Planos: três planos com hierarquia (o mais completo em destaque), preço e periodicidade em evidência e alternância mensal/anual.
 * Nomes, valores e recursos são PROVISÓRIOS (só compõem a proposta visual, ver `PLANOS_V2`). Os botões levam ao cadastro, como na V1.
 */
import { Check } from '@phosphor-icons/react';
import { Button, Tab } from '../../../../index';
import { PLANOS_V2 } from './conteudoV2';
import type { SiteCtx } from './SiteShell';
import s from './SiteV2.module.css';

const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function ListaV2({ ciclo, ctx }: { ciclo: 'mensal' | 'anual'; ctx: SiteCtx }) {
  return (
    <ul className={s.planos}>
      {PLANOS_V2.map((p) => {
        const economia = p.mensal * 12 - p.anual;
        return (
          <li key={p.id} className={s.planoItem}>
            <article className={`${s.plano} ${p.destaque ? s.planoDestaque : ''}`} aria-labelledby={`plano-${p.id}`}>
              <header className={s.planoTopo}>
                {p.destaque && <span className={s.planoSelo}>Recomendado</span>}
                <h3 id={`plano-${p.id}`} className={s.planoNome}>{p.nome}</h3>
                <p className={s.planoPublico}>{p.publico}</p>
              </header>
              <div className={s.precoBloco}>
                <p className={s.preco}>{brl(ciclo === 'mensal' ? p.mensal : p.anual)}<span className={s.precoPeriodo}>{ciclo === 'mensal' ? 'por mês' : 'por ano'}</span></p>
                <p className={s.precoApoio}>
                  {ciclo === 'anual' ? `Equivale a ${brl(p.anual / 12)} por mês · economia de ${brl(economia)} no ano` : 'Cobrança mensal'}
                </p>
              </div>
              <div className={s.planoLista}>
                {p.heranca && <p className={s.planoRotulo}>{p.heranca}</p>}
                <ul className={s.planoRecursos}>
                  {p.recursos.map((r) => <li key={r}><Check size={20} aria-hidden="true" />{r}</li>)}
                </ul>
              </div>
              <Button
                size="lg" variant={p.destaque ? 'primary' : 'secondary'}
                className={`${s.planoBotao} ${p.destaque ? s.planoBotaoDestaque : ''}`} onClick={ctx.criarConta} aria-label={`Contratar ${p.nome}`}
              >Contratar</Button>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

export function PlanosV2({ ctx, cicloInicial = 'mensal' }: { ctx: SiteCtx; cicloInicial?: 'mensal' | 'anual' }) {
  return (
    <div className={s.ciclo}>
      <Tab aria-label="Forma de cobrança" defaultIndex={cicloInicial === 'anual' ? 1 : 0} tabs={[
        { label: 'Mensal', content: <ListaV2 ciclo="mensal" ctx={ctx} /> },
        { label: 'Anual', content: <ListaV2 ciclo="anual" ctx={ctx} /> },
      ]} />
    </div>
  );
}
