/** Moldura das stories do site: escolhe a página e deixa navegar entre elas. Só para stories. */
import { useEffect, useState } from 'react';
import { Inicio } from './Inicio';
import { InicioV2 } from './InicioV2';
import { Planos } from './Planos';
import { PerguntasFrequentes } from './PerguntasFrequentes';
import { Legal } from './Legal';
import { SiteShell, criarContaNoApp, entrarNoApp, type RotaSite, type SiteCtx } from './SiteShell';
import { avisarNavegador } from '../storyDaRota';

export function MolduraSite({ inicial = 'site-inicio', ciclo, categoria, versao = 'v1' }: { inicial?: RotaSite; ciclo?: 'mensal' | 'anual'; categoria?: string; /** `v2`: página inicial em proposta de evolução, para comparar com a atual. */ versao?: 'v1' | 'v2' }) {
  const [rota, setRota] = useState<RotaSite>(inicial);
  const [ancora, setAncora] = useState<string | undefined>();
  const ctx: SiteCtx = {
    ir: (r, a) => { setRota(r); setAncora(a); avisarNavegador(r === 'site-inicio' && versao === 'v2' ? 'v-site-inicio-v2' : r); },
    criarConta: criarContaNoApp, entrar: entrarNoApp,
  };
  // Troca de página: volta ao topo, ou rola até a seção pedida
  useEffect(() => {
    if (ancora) { document.getElementById(ancora)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    window.scrollTo({ top: 0 });
  }, [rota, ancora]);
  return (
    <SiteShell rota={rota} ctx={ctx}>
      {rota === 'site-inicio' && (versao === 'v2' ? <InicioV2 ctx={ctx} /> : <Inicio ctx={ctx} />)}
      {rota === 'site-planos' && <Planos ctx={ctx} cicloInicial={ciclo} />}
      {rota === 'site-faq' && <PerguntasFrequentes ctx={ctx} categoriaInicial={categoria} />}
      {rota === 'site-termos' && <Legal tipo="termos" />}
      {rota === 'site-privacidade' && <Legal tipo="privacidade" />}
    </SiteShell>
  );
}
